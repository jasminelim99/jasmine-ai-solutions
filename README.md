# Jasmine AI Solutions — Website

A five-page static website (Home, Business Assessment, AI Flow & Sequence Design, Website Development, About Founder) on a lavender design system: Primary Purple #7655D9, Deep Purple #5637B8, Lavender #A994F4, Light Lavender #EEE9FF, Soft Background #F7F4FF, Dark Navy #17152B; Sora headings + DM Sans body. All colours, type and spacing live in `css/tokens.css`. It needs no build step or framework.

## Pages
| File | Page |
|---|---|
| `index.html` | Homepage (hero, challenges, solutions, how it works, why choose us, About Founder, FAQ, CTA) |
| `assessment.html` | Business Assessment form (7 questions) |
| `ai-solutions.html` | AI Flow & Sequence Design |
| `website-development.html` | Website Development |
| `about.html` | About Founder (linked from the menu and every “More About Jasmine” button) |

## Structure
```
css/tokens.css        Design tokens: colours, type, spacing, radii, shadows
css/styles.css        Shared components and responsive rules
js/config.js          <- EDIT HERE: contact details, form integration, feature flags
js/components.js      Shared header/nav, footer and icon set (same on every page)
js/main.js            Mobile menu, dropdown, FAQ accordion, reveal animations, feature flags
js/form-submit.js     Form delivery adapter (where to connect a backend, CRM or WhatsApp)
js/assessment-form.js Assessment validation and UI states
assets/images/        Founder portrait crops, logo, system screenshots
```

## Preview locally
```
python3 -m http.server 8000   # then open http://localhost:8000
```

## Before going live
1. **Contact details**: set `contact.whatsappNumber`, `whatsappDisplay` and `email` in `js/config.js`. Until then, the footer shows "details coming soon".
2. **Form integration**: set `form.provider = "endpoint"` and `form.endpoint` to your backend, CRM webhook or form service. Until then, a valid submission shows a clear "not yet connected — your answers have not been sent" notice. The success message appears **only** when the endpoint returns a successful response.
3. **Future sections**: once real content exists, switch on `features.aiDemos`, `features.websitePortfolio` or `features.testimonials` and fill in the commented card templates in the HTML. Until then, the placeholders are clearly labelled "Coming Soon" or "Design preview".

## Editing content
- FAQ: edit the `.faq-item` blocks in `index.html`.
- Founder text and photos: the `#founder` section in `index.html` and the `about.html` page; the images are `assets/images/founder-*.jpg`.
- Brand colours and fonts: `css/tokens.css`.

## Photos (all replaceable)
To swap a photo, overwrite the file with your own image under the same name, or change the `src` in the page.

| File | Used on | Source |
|---|---|---|
| `assets/images/founder-hero.jpg` | Homepage hero, About page | Jasmine’s own portrait (cropped only, colours unchanged) |
| `assets/images/founder-portrait.jpg` | Homepage “Meet Jasmine” | Jasmine’s own portrait (cropped only) |
| `assets/images/founder-avatar.jpg` | Homepage name card, Assessment “Reviewed by Jasmine” | Jasmine’s own portrait (cropped only) |
| `assets/images/founder-original.jpg` | Not shown on the site | Full original portrait, kept for future crops |
| `assets/images/system/ai-workflow-canvas.jpg` | Homepage hero, AI page hero and screenshots | Jasmine’s own workflow canvas screenshot |
| `assets/images/system/ai-assistant-workspace.jpg` | Homepage solutions, AI page screenshots | Jasmine’s own AI assistant workspace screenshot (phone number blurred) |

The website “layout previews” are drawn in CSS (`.mock` in `css/styles.css`) and labelled as previews. They are not client projects. To show real projects, set `SITE_CONFIG.features.websitePortfolio = true` in `js/config.js` and add cards to the Portfolio section in `website-development.html`.
