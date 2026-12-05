# Jasmine AI Solutions — Website

A four-page static website built on the **Natural Minimalist** design system (Sage Green, Cream, Warm Beige, Deep Green; Playfair Display + DM Sans). It needs no build step or framework.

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
assets/images/        Founder portrait crops, logo, botanical illustration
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
To swap a photo, overwrite the file with your own image under the same name, or change the `src` in the page. Each hero photo also has a `--focus` value in its HTML, which sets the part of the photo that stays in view.

| File | Used on | Source |
|---|---|---|
| `assets/images/founder-hero.jpg`, `founder-portrait.jpg`, `founder-avatar.jpg` | Homepage hero and founder section, About page, founder strips, Assessment reviewer | Jasmine’s own portrait (lavender backdrop warmed to cream; the person is unchanged) |
| `assets/images/founder-original.jpg` | Not used on the site | The untouched original portrait, kept so the backdrop change can be undone |
| `assets/images/system/ai-workflow-canvas.jpg` | AI page showcase, homepage and About service cards | Jasmine’s own workflow canvas screenshot |
| `assets/images/system/ai-assistant-workspace.jpg` | AI page “Inside the System” | Jasmine’s own AI assistant workspace screenshot (phone number blurred) |
| `assets/images/stock/assessment-workspace.jpg` | Business Assessment | Unsplash photo `1501504905252-473c47e087f8` |
| `assets/images/stock/website-design-laptop.jpg` | Website Development hero, homepage and About service cards | Unsplash photo `1499951360447-b19be8fe80f5` |

The two system screenshots were trimmed only at the edges (the iPad home bar and a thin top line). To replace them, use screenshots of a similar width; captions are in `ai-solutions.html`.

The stock photos are free under the Unsplash License, which needs no attribution. Their originals are at `https://images.unsplash.com/photo-<id>`.
