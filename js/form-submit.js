/* ==========================================================================
   Jasmine AI Solutions — Form submission adapter
   ---------------------------------------------------------------------------
   The ONLY place that knows where form data goes. To connect a backend, CRM
   or WhatsApp workflow, set SITE_CONFIG.form in js/config.js, or add a new
   provider below. The UI only shows "success" when a provider confirms it.

   Returns a Promise resolving to one of:
     { status: "sent" }                     – delivery confirmed by the server
     { status: "not_configured" }           – no integration connected yet
     { status: "error", message: "..." }    – delivery failed
   ========================================================================== */
window.JasForms = (function () {
  "use strict";

  var providers = {
    none: function () {
      return Promise.resolve({ status: "not_configured" });
    },

    endpoint: function (payload, opts) {
      if (!opts.endpoint) return Promise.resolve({ status: "not_configured" });
      var headers = Object.assign({ "Content-Type": "application/json", Accept: "application/json" }, opts.headers || {});
      return fetch(opts.endpoint, { method: "POST", headers: headers, body: JSON.stringify(payload) })
        .then(function (res) {
          if (res.ok) return { status: "sent" };
          return { status: "error", message: "The server responded with status " + res.status + "." };
        })
        .catch(function () {
          return { status: "error", message: "We couldn't reach the server. Please check your connection and try again." };
        });
    },

    // Example for later:
    // crm: function (payload, opts) { ... return { status: "sent" } only on confirmed success ... }
  };

  function submit(formName, payload) {
    var opts = (window.SITE_CONFIG && window.SITE_CONFIG.form) || { provider: "none" };
    var provider = providers[opts.provider] || providers.none;
    var envelope = {
      form: formName,
      submittedAt: new Date().toISOString(),
      page: window.location.pathname,
      data: payload,
    };
    return provider(envelope, opts);
  }

  return { submit: submit, providers: providers };
})();
