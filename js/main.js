/* ==========================================================================
   Jasmine AI Solutions — Site interactions
   Mobile menu, dropdown, sticky header, FAQ accordion, reveal-on-scroll,
   and feature flags for future sections.
   ========================================================================== */
(function () {
  "use strict";

  var body = document.body;
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("main-nav");
  var mobileQuery = window.matchMedia("(max-width: 1024px)");

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
  }
  if (toggle) {
    toggle.addEventListener("click", function () { setMenu(!body.classList.contains("menu-open")); });
  }
  if (nav) {
    nav.addEventListener("click", function (e) {
      var link = e.target.closest("a");
      if (link) setMenu(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setMenu(false);
      closeDropdowns();
    }
  });
  mobileQuery.addEventListener("change", function (e) { if (!e.matches) setMenu(false); });

  /* ---------- Dropdown (click/keyboard + touch) ---------- */
  function closeDropdowns(except) {
    document.querySelectorAll(".nav-item--has-dropdown.is-open").forEach(function (item) {
      if (item !== except) {
        item.classList.remove("is-open");
        item.querySelector(".nav-link").setAttribute("aria-expanded", "false");
      }
    });
  }
  document.querySelectorAll(".nav-item--has-dropdown > .nav-link").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var item = btn.parentElement;
      var open = !item.classList.contains("is-open");
      closeDropdowns(item);
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-item--has-dropdown")) closeDropdowns();
  });

  /* ---------- Header shadow on scroll ---------- */
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item, i) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    if (!q || !a) return;
    var id = a.id || "faq-a-" + i;
    a.id = id;
    q.setAttribute("aria-controls", id);
    q.setAttribute("aria-expanded", item.classList.contains("is-open") ? "true" : "false");
    q.addEventListener("click", function () {
      var open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      q.setAttribute("aria-expanded", String(open));
    });
  });

  /* ---------- Feature flags ----------
     <section data-feature="aiDemos">           shown only when the flag is true
     <section data-feature-fallback="aiDemos">  shown while the flag is false   */
  var features = (window.SITE_CONFIG && window.SITE_CONFIG.features) || {};
  document.querySelectorAll("[data-feature]").forEach(function (el) {
    el.hidden = !features[el.getAttribute("data-feature")];
  });
  document.querySelectorAll("[data-feature-fallback]").forEach(function (el) {
    el.hidden = !!features[el.getAttribute("data-feature-fallback")];
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Tabs (screenshot viewer) ---------- */
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
        if (next === null) return;
        e.preventDefault();
        var t = tabs[(next + tabs.length) % tabs.length];
        select(t); t.focus();
      });
    });
  });
})();
