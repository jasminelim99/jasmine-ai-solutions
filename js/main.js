/* ==========================================================================
   Jasmine AI Solutions — Site interactions
   Mobile menu, sticky header, FAQ accordion, section highlight, sticky
   mobile bar, screenshot tabs,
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
  function menuLabel(open) {
    var key = open ? "a11y.closeMenu" : "a11y.openMenu";
    return window.JasI18n ? window.JasI18n.t(key) : (open ? "Close menu" : "Open menu");
  }
  document.addEventListener("jas:langchange", function () {
    if (toggle) toggle.setAttribute("aria-label", menuLabel(body.classList.contains("menu-open")));
  });
  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", menuLabel(open));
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
  // Sections ease in as they scroll into view; cards in a row follow one another.
  // Skipped for "reduce motion"; the assessment form is never hidden.
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm && "IntersectionObserver" in window) {
    document.querySelectorAll("main .section-head, main .flow-demo, main .device-stage, main .faq-list, main .cta-panel, main .section-cta").forEach(function (el) {
      el.classList.add("reveal");
    });
    document.querySelectorAll("main .grid, main .steps, main .example-grid, main .demo-grid").forEach(function (group) {
      Array.prototype.forEach.call(group.children, function (el, i) {
        el.classList.add("reveal");
        el.style.setProperty("--d", i);
      });
    });
  }
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.classList.add("is-visible");
          io.unobserve(el);
          // Once it has arrived, drop the reveal classes so hover effects work normally.
          setTimeout(function () { el.classList.remove("reveal", "is-visible"); el.style.removeProperty("--d"); }, 1400);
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

  /* ---------- Sticky mobile bar: after the hero, hidden at the form ---------- */
  var bar = document.querySelector(".sticky-bar");
  var hero = document.querySelector(".hero");
  var assess = document.getElementById("assessment");
  if (bar && hero && "IntersectionObserver" in window) {
    var pastHero = false, atForm = false;
    var update = function () { bar.classList.toggle("is-visible", pastHero && !atForm); };
    new IntersectionObserver(function (e) { pastHero = !e[0].isIntersecting; update(); }).observe(hero);
    if (assess) new IntersectionObserver(function (e) { atForm = e[0].isIntersecting; update(); }, { rootMargin: "0px 0px -30% 0px" }).observe(assess);
  }

  /* ---------- Highlight the nav link for the section in view ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[href^="#"]'));
  if (navLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    navLinks.forEach(function (l) { byId[l.getAttribute("href").slice(1)] = l; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (l) { l.classList.remove("is-current"); l.removeAttribute("aria-current"); });
        var l = byId[en.target.id];
        if (l) { l.classList.add("is-current"); l.setAttribute("aria-current", "true"); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ---------- Hero mascot video ---------- */
  // Respect "reduce motion" (show the still poster) and pause while off-screen to save battery.
  var mascot = document.querySelector(".hero-mascot-video");
  if (mascot) {
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var tryPlay = function () { var p = mascot.play(); if (p && p.catch) p.catch(function () {}); };
    if (still) {
      mascot.removeAttribute("autoplay");
      mascot.pause();
    } else {
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (e) { if (e[0].isIntersecting) tryPlay(); else mascot.pause(); }).observe(mascot);
      }
      // If the browser blocked autoplay (e.g. iPhone/iPad Low Power Mode), start on the visitor's first touch or scroll.
      var EVENTS = ["touchend", "click", "keydown", "scroll"];
      var kick = function () { if (mascot.paused) tryPlay(); };
      EVENTS.forEach(function (ev) { window.addEventListener(ev, kick, { passive: true }); });
      mascot.addEventListener("playing", function () {
        EVENTS.forEach(function (ev) { window.removeEventListener(ev, kick); });
      }, { once: true });
    }
  }
})();

/* AI demo videos: play while visible, full screen on request */
(function () {
  var vids = document.querySelectorAll("[data-demo-video]");
  if (!vids.length) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  vids.forEach(function (v) {
    if (reduce || !("IntersectionObserver" in window)) { v.controls = true; return; }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          v.preload = "auto";
          var p = v.play();
          if (p && p.catch) p.catch(function () { v.controls = true; });
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: 0.35 }).observe(v);
  });
  document.querySelectorAll("[data-demo-full]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var box = btn.parentNode, v = box.querySelector("video");
      if (!v) return;
      v.currentTime = 0;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
      var native = function () { if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); };
      if (box.requestFullscreen) box.requestFullscreen().catch(native);
      else if (box.webkitRequestFullscreen) box.webkitRequestFullscreen();
      else native();
    });
  });

  /* Step captions: a bar under each video, plus a text track for the
     native player (iPhone full screen), both following the page language */
  var tr = function (k) { return window.JasI18n && window.JasI18n.t ? window.JasI18n.t(k) : k; };
  document.querySelectorAll("[data-demo-steps]").forEach(function (bar) {
    var v = bar.parentNode.querySelector("video");
    if (!v) return;
    var steps = bar.getAttribute("data-demo-steps").split("|").map(function (x) {
      var i = x.indexOf(" ");
      return { at: parseFloat(x.slice(0, i)), key: x.slice(i + 1) };
    });
    var num = bar.querySelector(".demo-step-n"), txt = bar.querySelector(".demo-step-t");
    var cur = -1;
    var show = function (force) {
      var t = v.currentTime || 0, n = 0;
      for (var i = 0; i < steps.length; i++) if (t >= steps[i].at) n = i;
      if (n === cur && !force) return;
      cur = n;
      num.textContent = (n + 1) + "/" + steps.length;
      txt.setAttribute("data-i18n", steps[n].key);
      txt.textContent = tr(steps[n].key);
    };
    var track = null;
    var fillTrack = function () {
      if (!v.addTextTrack || !window.VTTCue) return;
      if (!track) { track = v.addTextTrack("captions", "Steps", document.documentElement.lang || "en"); track.mode = "hidden"; }
      while (track.cues && track.cues.length) track.removeCue(track.cues[0]);
      steps.forEach(function (st, i) {
        var end = i + 1 < steps.length ? steps[i + 1].at : 600;
        track.addCue(new VTTCue(st.at, end, (i + 1) + "/" + steps.length + "  " + tr(st.key)));
      });
    };
    v.addEventListener("timeupdate", function () { show(false); });
    v.addEventListener("seeked", function () { show(false); });
    v.addEventListener("loadedmetadata", fillTrack);
    v.addEventListener("webkitbeginfullscreen", function () { if (track) track.mode = "showing"; });
    v.addEventListener("webkitendfullscreen", function () { if (track) track.mode = "hidden"; });
    document.addEventListener("jas:langchange", function () { show(true); fillTrack(); });
    show(true);
  });
})();
