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
      "Practical AI and digital solutions for Malaysian SMEs.",
  },

  contact: {
    // WhatsApp number in international format, digits only, e.g. "60123456789".
    // Leave empty until the official number is confirmed.
    whatsappNumber: "60182044589",
    whatsappDisplay: "+60 18-204 4589",
    // Official business email, e.g. "hello@yourdomain.com".
    email: "",
  },

  form: {
    // How the Business Assessment is delivered.
    //   "whatsapp" -> (current) opens WhatsApp with the answers pre-filled.
    //                 Nothing is sent until the visitor presses Send there.
    //   "endpoint" -> POST JSON to `endpoint` (CRM webhook, database, form
    //                 service). Success is shown only when the server confirms.
    //   "none"     -> nothing connected; visitors are told nothing was sent.
    provider: "whatsapp",
    // Optional: also POST a copy to a CRM / webhook while using "whatsapp".
    // Leave empty until you have one.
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
