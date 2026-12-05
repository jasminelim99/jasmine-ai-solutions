/* ==========================================================================
   Jasmine AI Solutions — Site configuration
   ---------------------------------------------------------------------------
   Edit this file to update contact details and connect integrations.
   Nothing here is invented: empty values render as clearly marked
   placeholders until the official details are provided.
   ========================================================================== */
window.SITE_CONFIG = {
  brand: {
    name: "Jasmine AI Solutions",
    tagline: "Work Smarter. Automate Your Business.",
    description:
      "We help SMEs streamline operations, reduce repetitive tasks and improve customer experiences through practical AI solutions.",
  },

  contact: {
    // WhatsApp number in international format, digits only, e.g. "60123456789".
    // Leave empty until the official number is confirmed.
    whatsappNumber: "",
    whatsappDisplay: "", // e.g. "+60 12-345 6789"
    // Official business email, e.g. "hello@yourdomain.com".
    email: "",
  },

  form: {
    // Where the Business Assessment is sent.
    //   "none"     -> no backend connected yet. Visitors are told the form is
    //                 not connected and NO success message is shown.
    //   "endpoint" -> POST JSON to `endpoint` (your backend, CRM webhook,
    //                 Make/Zapier hook, Formspree, Google Apps Script, etc.).
    provider: "none",
    endpoint: "",
    // Optional extra headers for the endpoint (never put secret keys here —
    // this file is public).
    headers: {},
  },

  // Feature flags for future sections. Flip to true once real content exists.
  features: {
    aiDemos: false,          // Page 3 — live AI demos / screenshots
    websitePortfolio: false, // Page 4 — completed client website projects
    testimonials: false,     // Real client testimonials (with permission)
  },
};
