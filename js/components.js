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

  /* ---------------- Navigation model ---------------- */
  var NAV = [
    { label: "Home", href: "index.html", page: "home" },
    {
      label: "Solutions",
      href: "index.html#solutions",
      page: "solutions",
      children: [
        { label: "AI Flow & Sequence Design", desc: "Smarter conversations and follow-ups", href: "ai-solutions.html", page: "ai", icon: "flow" },
        { label: "Website Development", desc: "Professional business websites", href: "website-development.html", page: "web", icon: "monitor" },
      ],
    },
    { label: "How It Works", href: "index.html#how-it-works" },
    { label: "About Founder", href: "about.html", page: "about" },
    { label: "FAQ", href: "index.html#faq" },
  ];
  var CTA = { label: "Get Your Business Assessment", href: "assessment.html" };

  function logoHTML() {
    return (
      '<a class="logo" href="index.html" aria-label="Jasmine AI Solutions — Home">' +
      '<img class="logo-mark" src="assets/images/logo-mark.svg" alt="" width="36" height="36">' +
      '<span class="logo-text"><strong>Jasmine</strong> <span>AI Solutions</span></span></a>'
    );
  }

  function renderHeader(el, page) {
    var items = NAV.map(function (item, i) {
      if (item.children) {
        var active = item.children.some(function (c) { return c.page && c.page === page; });
        var kids = item.children
          .map(function (c) {
            var cur = c.page && c.page === page ? ' aria-current="page"' : "";
            return (
              '<li><a href="' + c.href + '"' + cur + '><span class="dd-icon">' + icon(c.icon, "icon-sm") + "</span>" +
              "<span><strong>" + c.label + "</strong><small>" + c.desc + "</small></span></a></li>"
            );
          })
          .join("");
        return (
          '<li class="nav-item nav-item--has-dropdown' + (active ? " is-active" : "") + '">' +
          '<button class="nav-link" type="button" aria-expanded="false" aria-controls="dd-' + i + '">' + item.label +
          '<svg class="chev icon" aria-hidden="true"><use href="#i-chevron"></use></svg></button>' +
          '<ul class="dropdown" id="dd-' + i + '">' + kids + "</ul></li>"
        );
      }
      var current = item.page && item.page === page ? ' aria-current="page"' : "";
      return '<li class="nav-item"><a class="nav-link" href="' + item.href + '"' + current + ">" + item.label + "</a></li>";
    }).join("");

    el.outerHTML =
      '<header class="site-header" id="top">' +
      '<div class="container header-inner">' +
      logoHTML() +
      '<nav class="main-nav" id="main-nav" aria-label="Main navigation">' +
      '<ul class="nav-list">' + items + "</ul>" +
      '<a class="btn btn-primary btn-sm" href="' + CTA.href + '">' + CTA.label + "</a>" +
      "</nav>" +
      '<button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav">' +
      '<span class="bars" aria-hidden="true"><span></span><span></span><span></span></span></button>' +
      "</div></header>";
  }

  function contactItem(type) {
    var c = cfg.contact || {};
    if (type === "whatsapp") {
      if (c.whatsappNumber) {
        return '<li>' + icon("whatsapp") + '<a href="https://wa.me/' + encodeURIComponent(c.whatsappNumber) + '" target="_blank" rel="noopener">' + (c.whatsappDisplay || "WhatsApp") + "</a></li>";
      }
      return "<li>" + icon("whatsapp") + '<span class="placeholder-text">WhatsApp: coming soon</span></li>';
    }
    if (c.email) {
      return "<li>" + icon("mail") + '<a href="mailto:' + c.email + '">' + c.email + "</a></li>";
    }
    return "<li>" + icon("mail") + '<span class="placeholder-text">Email: coming soon</span></li>';
  }

  function renderFooter(el) {
    var links = NAV.map(function (n) { return '<li><a href="' + n.href + '">' + n.label + "</a></li>"; }).join("");
    var year = new Date().getFullYear();
    el.outerHTML =
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="footer-top">' +
      '<div class="footer-brand">' + logoHTML() +
      "<p>" + (cfg.brand.description || "") + "</p></div>" +
      '<div class="footer-col"><h4>Navigation</h4><ul>' + links + "</ul></div>" +
      '<div class="footer-col"><h4>Solutions</h4><ul>' +
      '<li><a href="ai-solutions.html">AI Flow &amp; Sequence Design</a></li>' +
      '<li><a href="website-development.html">Website Development</a></li>' +
      '<li><a href="assessment.html">Business Assessment</a></li></ul></div>' +
      '<div class="footer-col"><h4>Contact</h4><ul class="footer-contact">' + contactItem("whatsapp") + contactItem("email") + "</ul>" +
      '<a class="btn btn-light btn-sm" href="' + CTA.href + '">' + CTA.label + "</a></div>" +
      "</div>" +
      '<div class="footer-bottom"><span>&copy; ' + year + " Jasmine AI Solutions. All rights reserved.</span><span>Based in Malaysia</span></div>" +
      "</div></footer>";
  }

  /* ---------------- Boot ---------------- */
  injectSprite();
  var page = document.body.getAttribute("data-page") || "";
  var h = document.querySelector('[data-component="header"]');
  var f = document.querySelector('[data-component="footer"]');
  if (h) renderHeader(h, page);
  if (f) renderFooter(f);

  // Render any inline icon placeholders: <i data-icon="clock"></i>
  document.querySelectorAll("[data-icon]").forEach(function (node) {
    node.outerHTML = icon(node.getAttribute("data-icon"), node.getAttribute("class") || "");
  });
})();
