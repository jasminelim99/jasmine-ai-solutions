/* ==========================================================================
   Jasmine AI Solutions — Business Assessment form
   Validation + UI states. Delivery is handled by js/form-submit.js.
   ========================================================================== */
(function () {
  "use strict";

  var form = document.getElementById("assessment-form");
  if (!form) return;

  var alertBox = document.getElementById("form-alert");
  var successBox = document.getElementById("form-success");
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitLabel = submitBtn ? submitBtn.innerHTML : "";

  /* ---------- Date: no past dates ---------- */
  var dateInput = form.elements.preferredDate;
  function todayISO() {
    var d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  }
  if (dateInput) dateInput.min = todayISO();

  /* ---------- Character counter ---------- */
  var challenges = form.elements.challenges;
  var counter = document.getElementById("challenges-count");
  if (challenges && counter) {
    var updateCount = function () { counter.textContent = challenges.value.length + " / " + challenges.maxLength; };
    challenges.addEventListener("input", updateCount);
    updateCount();
  }

  /* ---------- Q3 platforms: required, "None" exclusive, "Other" detail ---------- */
  var platformsField = document.getElementById("platforms-field");
  var platformBoxes = Array.prototype.slice.call(form.querySelectorAll('input[name="platforms"]'));
  var noneBox = form.querySelector('input[name="platforms"][data-exclusive]');
  var otherBox = form.querySelector('input[name="platforms"][data-other]');
  var otherWrap = document.getElementById("other-detail");
  var otherInput = form.elements.platformsOther;
  var platformsTouched = false;

  function showMsg(id, message) {
    var el = document.getElementById(id);
    if (!el) return;
    el.querySelector("span").textContent = message || "";
    el.style.display = message ? "flex" : "none";
  }

  function syncOther() {
    var on = otherBox && otherBox.checked;
    otherWrap.hidden = !on;
    otherInput.required = !!on;
    if (!on) {
      otherInput.value = "";
      otherInput.removeAttribute("aria-invalid");
      otherInput.classList.remove("is-invalid");
      showMsg("platformsOther-error", "");
    }
  }

  function validatePlatforms() {
    var checked = platformBoxes.filter(function (b) { return b.checked; });
    var msg = checked.length ? "" : "Please select at least one option, or choose “None of the above”.";
    showMsg("platforms-error", msg);
    var otherMsg = "";
    if (otherBox.checked && !otherInput.value.trim()) otherMsg = "Please tell us which other platforms you use.";
    showMsg("platformsOther-error", otherMsg);
    otherInput.setAttribute("aria-invalid", String(!!otherMsg));
    otherInput.classList.toggle("is-invalid", !!otherMsg);
    platformsField.setAttribute("aria-invalid", String(!!msg));
    platformsField.classList.toggle("has-error", !!msg);
    return !msg && !otherMsg;
  }

  platformBoxes.forEach(function (box) {
    box.addEventListener("change", function () {
      if (box.checked) {
        if (box === noneBox) {
          platformBoxes.forEach(function (b) { if (b !== noneBox) b.checked = false; });
        } else if (noneBox) {
          noneBox.checked = false;
        }
      }
      syncOther();
      if (box === otherBox && box.checked) otherInput.focus();
      platformsTouched = true;
      validatePlatforms();
    });
  });
  otherInput.addEventListener("input", function () { if (platformsTouched) validatePlatforms(); });
  syncOther();

  /* ---------- Validators ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function normalisePhone(v) { return v.replace(/[\s\-().]/g, ""); }
  function isValidPhone(v) {
    var p = normalisePhone(v);
    // Malaysian mobile: 01X-XXXXXXX(X), +601X..., 601X...
    if (/^(\+?60|0)1\d{8,9}$/.test(p)) return true;
    // Other international numbers with country code
    return /^\+[1-9]\d{7,14}$/.test(p);
  }

  var rules = {
    industry: function (v) {
      if (!v.trim()) return "Please tell us which industry your business is in.";
      if (v.trim().length < 2) return "Please enter a little more detail.";
    },
    location: function (v) {
      if (!v.trim()) return "Please tell us where your business is based.";
    },
    challenges: function (v) {
      if (!v.trim()) return "Please share the main challenges you're facing.";
      if (v.trim().length < 10) return "A few more words will help us understand your situation.";
    },
    budget: function (v) {
      if (!v.trim()) return "Please share an estimated budget (a rough range is fine).";
    },
    fullName: function (v) {
      if (!v.trim()) return "Please enter your full name.";
      if (v.trim().length < 2) return "Please enter your full name.";
    },
    whatsapp: function (v) {
      if (!v.trim()) return "Please enter your WhatsApp number.";
      if (!isValidPhone(v)) return "Please enter a valid number, e.g. 012-345 6789 or +60 12-345 6789.";
    },
    email: function (v) {
      if (!v.trim()) return "Please enter your email address.";
      if (!EMAIL_RE.test(v.trim())) return "Please enter a valid email address, e.g. name@company.com.";
    },
    preferredDate: function (v) {
      if (!v) return "Please choose a preferred date.";
      if (v < todayISO()) return "Please choose today or a future date.";
    },
  };

  function fieldWrap(input) { return input.closest(".field"); }

  function setError(name, message) {
    var input = form.elements[name];
    if (!input) return;
    var wrap = fieldWrap(input);
    var errEl = document.getElementById(name + "-error");
    var invalid = !!message;
    input.setAttribute("aria-invalid", String(invalid));
    input.classList.toggle("is-invalid", invalid);
    if (errEl) errEl.querySelector("span").textContent = message || "";
    if (wrap) {
      // A wrapper can contain several inputs (contact details) — keep error if any is invalid
      var anyInvalid = wrap.querySelector('[aria-invalid="true"]');
      wrap.classList.toggle("has-error", !!anyInvalid);
    }
    if (errEl) errEl.style.display = invalid ? "flex" : "none";
  }

  function validateField(name) {
    var input = form.elements[name];
    if (!input || !rules[name]) return true;
    var msg = rules[name](input.value || "");
    setError(name, msg);
    return !msg;
  }

  // Validate on blur; re-validate on input once a field has shown an error
  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    if (!input) return;
    input.addEventListener("blur", function () { if (input.value) validateField(name); });
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") validateField(name);
    });
  });

  function showAlert(type, title, text) {
    alertBox.className = "form-alert form-alert--" + type + " is-visible";
    alertBox.innerHTML =
      window.jasIcon(type === "error" ? "alert" : "info") +
      "<div><strong>" + title + "</strong><p>" + text + "</p></div>";
    alertBox.setAttribute("role", type === "error" ? "alert" : "status");
    alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function hideAlert() { alertBox.className = "form-alert"; alertBox.innerHTML = ""; }

  function collect() {
    var platforms = Array.prototype.map.call(form.querySelectorAll('input[name="platforms"]:checked'), function (c) { return c.value; });
    return {
      industry: form.elements.industry.value.trim(),
      location: form.elements.location.value.trim(),
      platforms: platforms,
      platformsOther: otherBox.checked ? otherInput.value.trim() : "",
      challenges: form.elements.challenges.value.trim(),
      budget: form.elements.budget.value.trim(),
      contact: {
        fullName: form.elements.fullName.value.trim(),
        whatsapp: normalisePhone(form.elements.whatsapp.value.trim()),
        email: form.elements.email.value.trim(),
      },
      preferredConsultationDate: form.elements.preferredDate.value,
    };
  }

  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    submitBtn.innerHTML = loading ? "Submitting…" : submitLabel;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    hideAlert();

    // Honeypot (spam bots fill hidden fields)
    if (form.elements.company_website && form.elements.company_website.value) return;

    var firstInvalid = null;
    Object.keys(rules).forEach(function (name) {
      if (!validateField(name) && !firstInvalid) firstInvalid = form.elements[name];
      // Q3 sits between Q2 and Q4 — check it in question order
      if (name === "location") {
        platformsTouched = true;
        if (!validatePlatforms() && !firstInvalid) {
          firstInvalid = otherBox.checked && !otherInput.value.trim() ? otherInput : platformBoxes[0];
        }
      }
    });

    if (firstInvalid) {
      showAlert("error", "Please check the highlighted fields.", "A few required answers are missing or need a small correction.");
      setTimeout(function () { firstInvalid.focus({ preventScroll: true }); firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" }); }, 350);
      return;
    }

    setLoading(true);
    window.JasForms.submit("business-assessment", collect()).then(function (result) {
      setLoading(false);
      if (result.status === "sent") {
        form.hidden = true;
        successBox.classList.add("is-visible");
        successBox.setAttribute("tabindex", "-1");
        successBox.focus();
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (result.status === "not_configured") {
        showAlert(
          "notice",
          "Form integration not yet connected — your answers have not been sent.",
          "This assessment form is ready, but it still needs to be connected to a backend, CRM or WhatsApp workflow before submissions can be received. Your answers are still on this page."
        );
      } else {
        showAlert("error", "Something went wrong — your assessment was not sent.", (result.message || "") + " Your answers are still on this page, so you can try again.");
      }
    });
  });
})();
