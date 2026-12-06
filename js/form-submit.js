/* ==========================================================================
   Jasmine AI Solutions — Form delivery
   ---------------------------------------------------------------------------
   The ONLY place that knows where assessment answers go. Configure it in
   js/config.js (SITE_CONFIG.form). Providers return a Promise resolving to:
     { status: "handoff", url, message, opened } – WhatsApp opened with the
                                                  answers; NOT sent until the
                                                  visitor presses Send there
     { status: "sent" }                          – a server confirmed receipt
     { status: "not_configured" }                – nothing connected
     { status: "error", message: "..." }         – delivery failed
   To add a CRM or database later, set form.endpoint (copy is POSTed in the
   background alongside WhatsApp) or switch provider to "endpoint".
   ========================================================================== */
window.JasForms = (function () {
  "use strict";

  function cfg() { return window.SITE_CONFIG || {}; }

  /* ---------- WhatsApp message ---------- */
  function formatDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
  }

  function buildMessage(data) {
    var c = data.contact || {};
    return [
      "*Business Assessment – Jasmine AI Solutions*",
      "",
      "*1. Industry:* " + data.industry,
      "*2. Location:* " + data.location,
      "*3. Platforms used:* " + (data.platforms || []).join(", "),
      "*4. Biggest challenges:* " + data.challenges,
      "*5. Estimated budget:* " + data.budget,
      "*6. Contact details:*",
      "Name: " + c.fullName,
      "WhatsApp: " + c.whatsapp,
      "Email: " + c.email,
      "*7. Preferred consultation date:* " + formatDate(data.preferredConsultationDate),
    ].join("\n");
  }

  function whatsappUrl(message) {
    var n = ((cfg().contact || {}).whatsappNumber || "").replace(/\D/g, "");
    if (!n) return "";
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(message);
  }

  /* ---------- Optional background copy to a CRM / webhook ---------- */
  function postToEndpoint(envelope, opts) {
    if (!opts.endpoint) return Promise.resolve({ status: "not_configured" });
    var headers = Object.assign({ "Content-Type": "application/json", Accept: "application/json" }, opts.headers || {});
    return fetch(opts.endpoint, { method: "POST", headers: headers, body: JSON.stringify(envelope) })
      .then(function (res) {
        return res.ok ? { status: "sent" } : { status: "error", message: "The server responded with status " + res.status + "." };
      })
      .catch(function () {
        return { status: "error", message: "We couldn't reach the server. Please check your connection and try again." };
      });
  }

  var providers = {
    none: function () { return Promise.resolve({ status: "not_configured" }); },

    endpoint: postToEndpoint,

    // Opens WhatsApp synchronously (inside the click) so browsers don't block it.
    whatsapp: function (envelope, opts) {
      var message = buildMessage(envelope.data);
      var url = whatsappUrl(message);
      if (!url) return Promise.resolve({ status: "not_configured" });
      var win = null;
      try { win = window.open(url, "_blank"); if (win) win.opener = null; } catch (e) { win = null; }
      // `opened` is false when a pop-up blocker stopped it; the UI always
      // offers a manual "Open WhatsApp" link as well.
      if (opts.endpoint) postToEndpoint(envelope, opts); // background copy, never blocks WhatsApp
      return Promise.resolve({ status: "handoff", url: url, message: message, opened: !!win });
    },
  };

  function submit(formName, payload) {
    var opts = cfg().form || { provider: "none" };
    var provider = providers[opts.provider] || providers.none;
    var envelope = { form: formName, submittedAt: new Date().toISOString(), page: window.location.pathname, data: payload };
    return provider(envelope, opts);
  }

  return { submit: submit, providers: providers, buildMessage: buildMessage, whatsappUrl: whatsappUrl };
})();
