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
  var t = window.JasI18n ? window.JasI18n.t : function (k) { return k; };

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

  /* ---------- Q3 platforms: required, multiple selections ---------- */
  var platformsField = document.getElementById("platforms-field");
  var platformBoxes = Array.prototype.slice.call(form.querySelectorAll('input[name="platforms"]'));
  var platformsTouched = false;

  // Error messages are stored as translation keys so they can follow a language switch.
  function showMsg(id, key) {
    var el = document.getElementById(id);
    if (!el) return;
    el.setAttribute("data-msg-key", key || "");
    el.querySelector("span").textContent = key ? t(key) : "";
    el.style.display = key ? "flex" : "none";
  }

  function validatePlatforms() {
    var anyChecked = platformBoxes.some(function (b) { return b.checked; });
    var msg = anyChecked ? "" : "err.platforms";
    showMsg("platforms-error", msg);
    platformsField.setAttribute("aria-invalid", String(!!msg));
    platformsField.classList.toggle("has-error", !!msg);
    return !msg;
  }

  platformBoxes.forEach(function (box) {
    box.addEventListener("change", function () {
      platformsTouched = true;
      validatePlatforms();
    });
  });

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
      if (!v.trim()) return "err.industry";
      if (v.trim().length < 2) return "err.industryShort";
    },
    location: function (v) {
      if (!v.trim()) return "err.location";
    },
    challenges: function (v) {
      if (!v.trim()) return "err.challenges";
      if (v.trim().length < 10) return "err.challengesShort";
    },
    aiGoals: function (v) {
      if (!v.trim()) return "err.aiGoals";
    },
    budget: function (v) {
      if (!v.trim()) return "err.budget";
    },
    fullName: function (v) {
      if (v.trim().length < 2) return "err.name";
    },
    whatsapp: function (v) {
      if (!v.trim()) return "err.wa";
      if (!isValidPhone(v)) return "err.waInvalid";
    },
    email: function (v) {
      if (!v.trim()) return "err.email";
      if (!EMAIL_RE.test(v.trim())) return "err.emailInvalid";
    },
    preferredDate: function (v) {
      if (!v) return "err.date";
      if (v < todayISO()) return "err.datePast";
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
    if (errEl) {
      errEl.setAttribute("data-msg-key", message || "");
      errEl.querySelector("span").textContent = message ? t(message) : "";
    }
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

  // The alert is rebuilt from a render function, so it can be redrawn in the new language.
  var renderAlert = null;
  function drawAlert(type, title, text, extraHTML) {
    alertBox.className = "form-alert form-alert--" + type + " is-visible";
    alertBox.innerHTML =
      window.jasIcon(type === "error" ? "alert" : "whatsapp") +
      "<div><strong>" + title + "</strong><p>" + text + "</p>" + (extraHTML || "") + "</div>";
    alertBox.setAttribute("role", type === "error" ? "alert" : "status");
  }
  function showAlert(render) {
    renderAlert = render;
    render();
    alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function hideAlert() { renderAlert = null; alertBox.className = "form-alert"; alertBox.innerHTML = ""; }

  function collect() {
    var platforms = Array.prototype.map.call(form.querySelectorAll('input[name="platforms"]:checked'), function (c) { return c.value; });
    return {
      industry: form.elements.industry.value.trim(),
      location: form.elements.location.value.trim(),
      platforms: platforms,
      challenges: form.elements.challenges.value.trim(),
      aiGoals: form.elements.aiGoals.value.trim(),
      budget: form.elements.budget.value.trim(),
      contact: {
        fullName: form.elements.fullName.value.trim(),
        whatsapp: form.elements.whatsapp.value.trim().replace(/\s+/g, " "),
        email: form.elements.email.value.trim(),
      },
      preferredConsultationDate: form.elements.preferredDate.value,
    };
  }

  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    submitBtn.innerHTML = loading ? t("form.loading") : submitLabel;
    if (!loading && window.JasI18n) window.JasI18n.apply(submitBtn);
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
          firstInvalid = platformBoxes[0];
        }
      }
    });

    if (firstInvalid) {
      showAlert(function () { drawAlert("error", t("alert.checkTitle"), t("alert.checkText")); });
      setTimeout(function () { firstInvalid.focus({ preventScroll: true }); firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" }); }, 350);
      return;
    }

    setLoading(true);
    window.JasForms.submit("business-assessment", collect()).then(function (result) {
      setLoading(false);
      if (result.status === "handoff") {
        // WhatsApp has the answers, but nothing is sent until the visitor presses Send.
        showAlert(function () {
          drawAlert(
            "notice",
            t(result.opened ? "alert.openedTitle" : "alert.blockedTitle"),
            t(result.opened ? "alert.openedText" : "alert.blockedText"),
            '<div class="btn-row"><a class="btn btn-whatsapp btn-sm" href="' + result.url + '" target="_blank" rel="noopener">' +
              window.jasIcon("whatsapp") + t("alert.openWa") + "</a>" +
              '<button class="btn btn-secondary btn-sm" type="button" data-copy>' + t("alert.copy") + "</button></div>"
          );
          var copyBtn = alertBox.querySelector("[data-copy]");
          if (copyBtn) copyBtn.addEventListener("click", function () {
            var done = function () { copyBtn.textContent = t("alert.copied"); };
            if (navigator.clipboard) navigator.clipboard.writeText(result.message).then(done, function () {});
          });
        });
      } else if (result.status === "sent") {
        form.hidden = true;
        successBox.classList.add("is-visible");
        successBox.setAttribute("tabindex", "-1");
        successBox.focus();
      } else if (result.status === "not_configured") {
        showAlert(function () { drawAlert("error", t("alert.notConfiguredTitle"), t("alert.notConfiguredText")); });
      } else {
        showAlert(function () { drawAlert("error", t("alert.errorTitle"), (result.messageKey ? t(result.messageKey, result.vars) + " " : "") + t("alert.errorText")); });
      }
    });
  });

  /* ---------- Language switch: redraw visible messages ---------- */
  document.addEventListener("jas:langchange", function () {
    form.querySelectorAll("[data-msg-key]").forEach(function (el) {
      var key = el.getAttribute("data-msg-key");
      if (key) el.querySelector("span").textContent = t(key);
    });
    if (renderAlert) renderAlert();
  });
})();
