/* ==========================================================================
   Jasmine AI Solutions — Shared components
   Renders the icon set, header (navigation) and footer on every page so they
   stay identical. Each page sets <body data-page="home|assessment|ai|web">.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || { brand: {}, contact: {} };

  /* ---------------- Icon set (minimal line icons) ---------------- */
  var ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
    message: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
    shuffle: '<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8.5-3 8.5h18S18 15 18 8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/><path d="M1 14h6M9 8h6M17 16h6"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    handshake: '<path d="M11 17l2 2a1.4 1.4 0 0 0 2-2"/><path d="M14 14l2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a5.8 5.8 0 0 1 7.3-.7l.5.3a2 2 0 0 0 1.4.3L21 6"/><path d="M21 3v8h-2"/><path d="M3 3l1 1 6.5 0"/><path d="M3 4v8h2l4 4a1.4 1.4 0 0 0 2-2"/>',
    bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M8.5 13h.01M15.5 13h.01M9.5 16.5h5"/><circle cx="12" cy="3.5" r="1"/>',
    flow: '<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><rect x="15" y="3" width="6" height="6" rx="1.5"/><path d="M9 6h6M18 9v6M6 9v5a4 4 0 0 0 4 4h5"/>',
    sequence: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1.2"/><circle cx="4" cy="12" r="1.2"/><circle cx="4" cy="18" r="1.2"/>',
    layers: '<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 2h6v4H9z"/><path d="M9 12h6M9 16h4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    whatsapp: '<path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-1.9-1-1 .9a4 4 0 0 1-2.3-2.3l.9-1-1-1.9z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-4-6.3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0 5 5L22 13.6l-8.4 8.4-2.3-2.3 2.6-2.6-2.4-2.4-2.6 2.6L2 10.4 10.4 2l2.3 2.3z"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
    plug: '<path d="M9 2v6M15 2v6"/><path d="M6 8h12v4a6 6 0 0 1-12 0z"/><path d="M12 18v4"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    filter: '<path d="M3 4h18l-7 8.5V19l-4 2v-8.5z"/>',
    expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    whatsappflow: '<path d="M4 6h10M4 12h16M4 18h7"/><circle cx="18" cy="6" r="2"/><circle cx="15" cy="18" r="2"/>',
    inbox: '<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5.5 5h13L21 13v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5z"/>',
    funnel: '<path d="M3 5h18l-6.5 8v6l-5 2v-8z"/>',
    devices: '<rect x="2" y="4" width="15" height="11" rx="2"/><rect x="15" y="9" width="7" height="12" rx="1.5"/><path d="M6 19h7"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  };

  function injectSprite() {
    if (document.getElementById("jas-icons")) return;
    var symbols = Object.keys(ICONS)
      .map(function (k) { return '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + ICONS[k] + "</symbol>"; })
      .join("");
    var wrap = document.createElement("div");
    wrap.innerHTML = '<svg id="jas-icons" xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">' + symbols + "</svg>";
    document.body.insertBefore(wrap.firstChild, document.body.firstChild);
  }

  function icon(name, cls) {
    return '<svg class="icon ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }
  window.jasIcon = icon;

  /* ---------------- Navigation model (single landing page) ---------------- */
  var I18N = window.JasI18n || { t: function (k) { return k; }, apply: function () {} };
  var t = I18N.t;
  // Translatable text: <span data-i18n="key">current text</span>
  function tx(key, tag, vars) {
    var v = vars ? " data-i18n-vars='" + JSON.stringify(vars) + "'" : "";
    return "<" + (tag || "span") + ' data-i18n="' + key + '"' + v + ">" + t(key, vars) + "</" + (tag || "span") + ">";
  }

  var NAV = [
    { key: "nav.home", href: "#top" },
    { key: "nav.solutions", href: "#solutions" },
    { key: "nav.how", href: "#how-it-works" },
    { key: "nav.about", href: "#about" },
    { key: "nav.faq", href: "#faq" },
  ];
  var CTA = { key: "cta.assessment", href: "#assessment" };

  function waNumber() { return ((cfg.contact || {}).whatsappNumber || "").replace(/\D/g, ""); }
  function waHref(text) {
    var n = waNumber();
    if (!n) return "#assessment";
    return "https://wa.me/" + n + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  window.jasWaHref = waHref;

  function logoHTML() {
    return (
      '<a class="logo" href="#top" aria-label="' + t("a11y.logo") + '" data-i18n-attr="aria-label:a11y.logo">' +
      '<img class="logo-mark" src="/assets/images/icons/mascot-mark.png" alt="" width="36" height="36" decoding="async">' +
      '<span class="logo-text"><strong>Jasmine</strong> <span>AI Solutions</span></span></a>'
    );
  }

  // Compact EN | 中 switch in the header; stays in sync with the footer selector
  // because both use data-set-lang (see js/i18n.js).
  function headerLangHTML() {
    var lang = I18N.getLang ? I18N.getLang() : "en";
    return (
      '<div class="lang-toggle" role="group" aria-label="Language / 语言">' +
      '<button type="button" data-set-lang="en" lang="en" aria-label="English" aria-pressed="' + (lang === "en") + '">EN</button>' +
      '<span class="lang-sep" aria-hidden="true"></span>' +
      '<button type="button" data-set-lang="zh" lang="zh-Hans" aria-label="中文" aria-pressed="' + (lang === "zh") + '">中</button>' +
      "</div>"
    );
  }

  function renderHeader(el) {
    var items = NAV.map(function (n) { return '<li><a class="nav-link" href="' + n.href + '">' + tx(n.key) + "</a></li>"; }).join("");
    var wa = waNumber()
      ? '<a class="wa-link" href="' + waHref(t("wa.hello")) + '" data-wa-hello target="_blank" rel="noopener" aria-label="WhatsApp ' + ((cfg.contact || {}).whatsappDisplay || "") + '">' + icon("whatsapp") + "<span>WhatsApp</span></a>"
      : "";
    el.outerHTML =
      '<header class="site-header">' +
      '<div class="container header-inner">' + logoHTML() +
      '<nav class="main-nav" id="main-nav" aria-label="' + t("a11y.mainNav") + '" data-i18n-attr="aria-label:a11y.mainNav">' +
      '<ul class="nav-list">' + items + "</ul>" +
      '<a class="btn btn-primary" href="' + CTA.href + '">' + tx(CTA.key) + "</a>" +
      "</nav>" +
      '<div class="header-actions">' + headerLangHTML() + wa +
      '<a class="btn btn-primary btn-sm" href="' + CTA.href + '">' + tx(CTA.key) + "</a>" +
      '<button class="menu-toggle" type="button" aria-label="' + t("a11y.openMenu") + '" aria-expanded="false" aria-controls="main-nav">' +
      '<span class="bars" aria-hidden="true"><span></span><span></span><span></span></span></button>' +
      "</div></div></header>";
  }

  function renderFooter(el) {
    var c = cfg.contact || {};
    var year = String(new Date().getFullYear());
    var quick = [["nav.home", "#top"], ["nav.solutions", "#solutions"], ["nav.about", "#about"], ["footer.assessment", "#assessment"]]
      .map(function (l) { return '<li><a href="' + l[1] + '">' + tx(l[0]) + "</a></li>"; }).join("");
    var contact = waNumber()
      ? '<li><a href="' + waHref(t("wa.hello")) + '" data-wa-hello target="_blank" rel="noopener">' + icon("whatsapp") + tx("footer.wa", "span", { number: c.whatsappDisplay || waNumber() }) + "</a></li>"
      : "";
    if (c.email) contact += '<li><a href="mailto:' + c.email + '">' + icon("mail") + c.email + "</a></li>";
    var lang = I18N.getLang ? I18N.getLang() : "en";
    var langSwitch =
      '<div class="footer-lang" role="group" aria-labelledby="footer-lang-label">' +
      '<span class="footer-lang-label" id="footer-lang-label">' + tx("footer.language") + "</span>" +
      '<div class="lang-switch">' +
      '<button class="lang-btn" type="button" data-set-lang="en" lang="en" aria-pressed="' + (lang === "en") + '">English</button>' +
      '<button class="lang-btn" type="button" data-set-lang="zh" lang="zh-Hans" aria-pressed="' + (lang === "zh") + '">中文</button>' +
      "</div></div>";
    el.outerHTML =
      '<footer class="site-footer"><div class="container">' +
      '<div class="footer-top">' +
      '<div class="footer-brand">' + logoHTML() + tx("footer.tagline", "p") + "</div>" +
      '<div class="footer-col">' + tx("footer.quick", "h4") + "<ul>" + quick + "</ul></div>" +
      '<div class="footer-col">' + tx("footer.contact", "h4") + "<ul>" + contact + "</ul></div>" +
      "</div>" +
      langSwitch +
      '<div class="footer-bottom">' + tx("footer.rights", "span", { year: year }) + tx("footer.country") + "</div>" +
      "</div></footer>" +
      // Sticky conversion bar (mobile only; shown by main.js)
      '<div class="sticky-bar" aria-label="' + t("a11y.quickActions") + '" data-i18n-attr="aria-label:a11y.quickActions">' +
      '<a class="btn btn-primary" href="' + CTA.href + '">' + tx(CTA.key) + "</a>" +
      (waNumber() ? '<a class="btn btn-whatsapp" href="' + waHref(t("wa.hello")) + '" data-wa-hello target="_blank" rel="noopener" aria-label="' + t("wa.chat") + '" data-i18n-attr="aria-label:wa.chat">' + icon("whatsapp") + "</a>" : "") +
      "</div>";
  }

  /* ---------------- Boot ---------------- */
  injectSprite();
  var page = document.body.getAttribute("data-page") || "";
  var h = document.querySelector('[data-component="header"]');
  var f = document.querySelector('[data-component="footer"]');
  if (h) renderHeader(h);
  if (f) renderFooter(f);

  // Render any inline icon placeholders: <i data-icon="clock"></i>
  document.querySelectorAll("[data-icon]").forEach(function (node) {
    node.outerHTML = icon(node.getAttribute("data-icon"), node.getAttribute("class") || "");
  });

  // Show the visitor's saved language (English by default) across the page.
  I18N.apply();
})();
