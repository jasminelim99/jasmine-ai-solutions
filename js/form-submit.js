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
  var I18N = window.JasI18n;
  function t(key, vars) { return I18N ? I18N.t(key, vars) : key; }

  /* ---------- WhatsApp message ---------- */
  function formatDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString(I18N ? I18N.dateLocale() : "en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
  }

  // The message is written in the visitor's current language. Platform values stay
  // in English in the data (for a CRM) and are translated only for the message.
  function buildMessage(data) {
    var c = data.contact || {};
    var zh = I18N && I18N.getLang() === "zh";
    var sep = zh ? "：" : ": ";
    function q(key, value) { return "*" + t(key) + (zh ? "：" : ":") + "* " + value; }
    var platforms = (data.platforms || []).map(function (p) { return t("platform." + p); });
    return [
      t("msg.title"),
      "",
      q("msg.q1", data.industry),
      q("msg.q2", data.location),
      q("msg.q3", platforms.join(zh ? "、" : ", ")),
      q("msg.q4", data.challenges),
      q("msg.aiGoals", data.aiGoals),
      q("msg.q5", data.budget),
      "*" + t("msg.q6") + (zh ? "：" : ":") + "*",
      t("msg.name") + sep + c.fullName,
      t("msg.wa") + sep + c.whatsapp,
      t("msg.email") + sep + c.email,
      q("msg.q7", formatDate(data.preferredConsultationDate)),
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
        return res.ok ? { status: "sent" } : { status: "error", messageKey: "alert.serverStatus", vars: { status: res.status } };
      })
      .catch(function () {
        return { status: "error", messageKey: "alert.network" };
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
    var envelope = { form: formName, submittedAt: new Date().toISOString(), page: window.location.pathname, language: I18N ? I18N.getLang() : "en", data: payload };
    return provider(envelope, opts);
  }

  return { submit: submit, providers: providers, buildMessage: buildMessage, whatsappUrl: whatsappUrl };
})();
