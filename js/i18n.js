/* ==========================================================================
   Jasmine AI Solutions — Language switching (English / 中文)
   ---------------------------------------------------------------------------
   Translations live in js/i18n/en.js and js/i18n/zh.js (same keys).
   Mark up translatable content with:
     data-i18n="key"                      element content (may contain <br>, <a>, …)
     data-i18n-attr="placeholder:key;alt:key"   attributes
     data-i18n-vars='{"year":"2026"}'     values for {placeholders}
     data-wa-hello                        WhatsApp link whose greeting follows the language
     data-set-lang="en|zh"                a button that switches language
   The chosen language is saved in localStorage ("jas-lang"); English is the default.
   Other scripts can call JasI18n.t(key) and listen for the "jas:langchange" event.
   ========================================================================== */
window.JasI18n = (function () {
  "use strict";

  var DICT = window.JAS_LANG || {};
  var STORAGE_KEY = "jas-lang";
  var SUPPORTED = ["en", "zh"];
  var HTML_LANG = { en: "en", zh: "zh-Hans" };
  var DATE_LOCALE = { en: "en-GB", zh: "zh-CN" };
  var lang = "en";

  try {
    var saved = window.localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.indexOf(saved) > -1) lang = saved;
  } catch (e) { /* storage blocked: stay on English */ }

  function fill(str, vars) {
    if (!vars) return str;
    return str.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }

  // Look up a key in the current language, falling back to English, then the key itself.
  function t(key, vars) {
    var v = (DICT[lang] || {})[key];
    if (v == null) v = (DICT.en || {})[key];
    if (v == null) return key;
    return fill(v, vars);
  }

  // Chinese headings: keep the last two characters with the closing punctuation,
  // so a lone character or question mark never ends up alone on a new line.
  function keepEnd(html) {
    return html.replace(/([\u4e00-\u9fff]{2}[，！？]?|[^\s<>]{2}[，！？])$/, '<span class="nobr">$1</span>');
  }

  function readVars(el) {
    var raw = el.getAttribute("data-i18n-vars");
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"), readVars(el));
      if (el.tagName === "TITLE") el.textContent = value;
      else el.innerHTML = lang === "zh" && /^H[1-3]$/.test(el.tagName) ? keepEnd(value) : value;
    });
    root.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var i = pair.indexOf(":");
        if (i > 0) el.setAttribute(pair.slice(0, i).trim(), t(pair.slice(i + 1).trim(), readVars(el)));
      });
    });
    if (window.jasWaHref) {
      root.querySelectorAll("[data-wa-hello]").forEach(function (a) { a.href = window.jasWaHref(t("wa.hello")); });
    }
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang));
    });
    document.documentElement.lang = HTML_LANG[lang];
  }

  function setLang(next) {
    if (SUPPORTED.indexOf(next) < 0 || next === lang) return;
    lang = next;
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* not saved; still switches */ }
    apply();
    document.dispatchEvent(new CustomEvent("jas:langchange", { detail: { lang: lang } }));
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-set-lang]");
    if (btn) setLang(btn.getAttribute("data-set-lang"));
  });

  return {
    t: t,
    apply: apply,
    setLang: setLang,
    getLang: function () { return lang; },
    dateLocale: function () { return DATE_LOCALE[lang]; },
  };
})();
