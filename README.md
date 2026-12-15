# Jasmine AI Solutions — Landing Page (V2.0)

A single responsive landing page for Malaysian SME owners. Its goal is to get visitors to complete the Business Assessment, which hands their answers to WhatsApp.

- **Palette:** Primary #7650D9, Deep #5436B5, Lavender #C7B5FF, Soft Lavender #F1EBFF, Light BG #FCFAFF, Dark Text #17152A, Muted #77738A.
- **Fonts:** Plus Jakarta Sans for headings and Inter for body.
- **Muted text:** on tinted sections it is darkened slightly to #6B6780 to keep 4.5:1 contrast.

All tokens are in `css/tokens.css`. There is no build step or framework.

## Page sections (`index.html`)
| Anchor | Section |
|---|---|
| `#top` | Hero: portrait, link cards, CTAs |
| (band) | Platforms strip: WhatsApp, Instagram, Facebook, TikTok (小红书 icon kept in `assets/images/platforms/` for later) |
| `#business-challenges` | Challenges (three cards) |
| `#solutions` | AI Auto-Reply & Follow-Up · Website Development |
| `#ai-flow` | Demo videos `#ai-demos` (`assets/video/demos/`, wedding + beauty, cropped and sped up from screen recordings) + animated example flow (beauty centre, clearly labelled as an example) + link to the real workflow canvas + three feature cards |
| `#website` | Website desktop/mobile sample + live website examples (`#website-examples`, screenshots in `assets/images/samples/examples/`) + two cards |
| `#how-it-works` | Three steps |
| `#about` | Meet Jasmine |
| `#assessment` | Business Assessment form (8 questions) |
| `#faq` | FAQ (four questions) |

`assessment.html`, `ai-solutions.html`, `website-development.html` and `about.html` are redirect stubs. They forward old links to the matching anchor on `index.html`.

## Structure
```
css/tokens.css        Design tokens
css/styles.css        Components and responsive rules (breakpoints 1180/1024/860/760/640)
js/config.js          <- EDIT HERE: WhatsApp number, form delivery, feature flags
js/components.js      Header, footer, mobile sticky bar, icon set
js/main.js            Mobile menu, FAQ accordion, reveal animations, sticky bar, nav highlight
js/form-submit.js     Form delivery: WhatsApp hand-off, optional CRM/webhook
js/assessment-form.js Validation and on-page messages
js/i18n.js            Language switching (English / 中文)
js/i18n/en.js, zh.js  Translations
assets/images/        Founder crops, mascot, system/ (AI canvas), samples/ (website sample)
assets/images/icons/  Favicons, Apple Touch Icon, home-screen icons, nav mascot
favicon.ico           Default favicon (browsers request /favicon.ico)
site.webmanifest      Add to Home Screen name, colours and icons
```

## How the assessment works
1. The visitor fills in all eight questions. Every field is validated, and Q3 needs at least one platform.
2. **Submit & Open WhatsApp** builds a formatted message with every answer and opens `wa.me/60182044589` with that message filled in.
3. **Nothing is sent until the visitor presses Send in WhatsApp.** The page says so. It also shows an "Open WhatsApp" link, in case a pop-up blocker stopped the new tab, and a "Copy answers" button.

The page never shows a "submitted" success message in WhatsApp mode.

### Adding a CRM or database later
All delivery code is in `js/form-submit.js` and is configured by `SITE_CONFIG.form` in `js/config.js`:
- **Keep WhatsApp and also store a copy:** set `form.endpoint` (plus `form.headers` if needed). The same answers are POSTed as JSON in the background.
- **Backend only:** set `form.provider = "endpoint"`. The success message appears only when the server returns a 2xx response.

## Replacing images
- **AI canvas:** `assets/images/system/ai-flow-canvas.jpg` (about 2:1). It only shows the "Beauty Centre" demo flow.
- **Website sample:** `assets/images/samples/website-desktop.jpg` (1440×900) and `website-mobile.jpg` (780×1688). These are screenshots of this site and are labelled "Sample design / Not a client project". When a real client project is available (with permission), swap the files and update the caption in the `#website` section.
- **Founder:** `assets/images/founder-*.jpg`, which are crops of the original photo.

## App icon (mascot)
The purple robot mascot is the site icon. The original is `assets/images/jasmine-ai-mascot.jpg` (1024×1024).
- **Browser tab:** `favicon.ico` (16/32/48) plus `icons/favicon-16.png` and `favicon-32.png`.
- **iPhone / iPad:** `/apple-touch-icon.png` at the site root (180×180, white background; iOS rounds the corners).
- **Android / Add to Home Screen:** `site.webmanifest` with `icons/icon-192.png`, `/icon.png` (512×512) and `icon-maskable-512.png` (extra padding so Android can crop it to a circle).
- **Navigation logo:** `icons/mascot-mark.png`, shown at 36px beside the brand name in the header and footer.

To change the icon, replace these files with new ones of the same sizes and names. Browsers cache icons, so a new one can take a while to appear.

## Hero mascot video
The animated mascot on the right of the hero is `assets/video/jasmine-mascot.webm` (most browsers) with `jasmine-mascot.mp4` as the fallback (Safari/iPhone). `jasmine-mascot-poster.jpg` shows while it loads, and for visitors who turn on "reduce motion".
- Made from the original Kling clip: 720×1280, no sound, played forward then backward so the loop has no jump (10 s).
- Autoplays muted, loops, plays inline, no controls; pauses when scrolled out of view.
- To replace it, keep the same file names and a 9:16 shape.

## Platform icons
`assets/images/platforms/*.svg`. WhatsApp, TikTok and Facebook are the CC0 logos bundled with the design-taste skill (gilbarbara/logos); Instagram is the same set recoloured; 小红书 is a simple text mark. Shown only to say which apps the work is built around, not as partnerships.

## Motion
Sections fade up once as they scroll into view (`.reveal` in `js/main.js`), the hero copy enters on load, and the example flow steps light up in turn. All of it turns off for visitors with "reduce motion" on.

## Preview locally
```
python3 -m http.server 8000   # then open http://localhost:8000
```

## Not included on purpose
- No testimonials, statistics or client results.
- No social media links. Add them to the footer in `js/components.js` once you have real URLs.

## Design skills for Claude Code
`.claude/skills/` holds seven design skills: frontend-design, landing-page-design, ui-ux-pro-max, responsive-design, impeccable, design-taste-frontend and gpt-taste (gpt-taste runs only when asked for by name). `skills-lock.json` records where the last three came from; `npx skills update` refreshes them. Claude Code sessions opened on this repository load them automatically. They are development tools only and are not part of the website.

## Languages (English / 中文)
There are two language switches, "EN | 中" in the header and "Language / 语言" in the footer, and they stay in sync. It changes all text on the page straight away, without reloading. The choice is saved in the visitor's browser (localStorage `jas-lang`), and English is the default.
- **Translations:** `js/i18n/en.js` (English source) and `js/i18n/zh.js` (Simplified Chinese). Both files use the same keys.
- **Page text:** elements carry `data-i18n="key"`. Attributes use `data-i18n-attr="placeholder:key"`.
- **Switching logic:** `js/i18n.js`. Other scripts call `JasI18n.t(key)` and listen for the `jas:langchange` event.
- **To edit wording:** change the value in both files. To add new text, add the same key to both files and mark the element with `data-i18n`.
- **Assessment form:** error messages, notices and the WhatsApp message follow the visitor's language. Q3 values stay in English in the data, so a future CRM gets consistent values.

## Deploying (Vercel)
Live site: https://jasmine-ai-solutions.vercel.app. Production tracks the `claude/jasmine-ai-website-design-h1ulpb` branch, so every push to it redeploys the site.

This is a static site, so there is no build command and no environment variables. Settings live in `js/config.js`.
- `vercel.json` sets security headers and caching for `assets/`.
- `.vercelignore` keeps `.claude/` and `README.md` off the live site.
- `404.html` is the not-found page.

In Vercel, import the GitHub repository with Framework Preset **Other** and leave the build and output settings empty.
