# Omar Shanaa: portfolio

A static portfolio built with **Astro 6** and **Tailwind CSS 4**. It's English-only, but the language system is still in place, so a second language (Turkish, Arabic) can be added without touching components.
No framework runtime ships to the browser. The only JavaScript is a scroll reveal, the contact form enhancement and the darkroom demo slider.

- Live site: **https://omarsh123.github.io**

---

## Run it

Requires **Node 22.12+** (Astro 6). Tested on Node 22.16.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-checks (astro check), then builds to dist/
npm run preview    # serves dist/ locally
```

Quality checks. Run these with `npm run preview` running in another terminal; they use your installed Chrome:

```bash
npm run qa          # screenshots of 10 pages × 375/768/1440 × light/dark into screenshots/,
                    # plus console errors, failed requests, horizontal overflow, broken internal links
npm run lighthouse  # Lighthouse (mobile) on all 12 pages; HTML reports in lighthouse/
npm run assets      # regenerates public/og.png and apple-touch-icon.png
npm run cv          # rebuilds public/cv.pdf from cv/cv.html
```

## Edit content

All text lives in `src/content/` and `src/i18n/`. You don't need to touch a component.

| What | Where |
|---|---|
| Email, phone, WhatsApp, GitHub, LinkedIn, CV path, contact form key | `src/content/profile.json` (shared by every language) |
| Hero, About, Experience, Skills, Contact copy, page title/description | `src/content/site/en.json` |
| Projects (case studies) | `src/content/projects/en/*.md` |
| Buttons, nav, labels, form messages | `src/i18n/ui/en.json` |
| Portrait | replace `src/assets/portrait.png` (a transparent PNG looks best; .jpg/.webp also work) |
| CV | edit `cv/cv.html`, then `npm run cv` |

Content is validated at build time (`src/content.config.ts`). A missing or misspelled field fails the build with a message that names the file.

### Placeholders
- Write unknown values as `[PLACEHOLDER: …]` in frontmatter. They render with a dashed outline.
- Inside markdown, wrap gaps as `<mark class="todo">PLACEHOLDER: …</mark>`.
- TODO badges, `<mark class="todo">` text, and metadata rows and metrics that are still placeholders show in `npm run dev` and are hidden in the built site. Set `PUBLIC_SHOW_TODOS=true` to see them in a build (or `false` to hide them in dev).

## Add a project

1. Create `src/content/projects/en/<slug>.md`. Copy an existing project as a starting point.
2. Fill in the frontmatter:

```yaml
---
title: Lab Desk
summary: One line for the card and the case-study header.
group: dental            # dental | retail | graduation
order: 3                 # position inside its group
kind: Windows desktop · Commercial product
role: Design and development
status: In use at two labs
platform: Windows
year: "2025"
price: $150 one-time     # optional
stack: ["C#", "SQLite"]
cover: ../../../assets/projects/lab-desk.png   # optional; screenshot, ≥1600px wide
coverAlt: Lab Desk case board
art: lab                 # placeholder illustration when there's no cover: clinic | lab | retail | scheduler | darkroom
gallery:                 # optional extra screenshots
  - { src: ../../../assets/projects/lab-desk-2.png, alt: Invoice screen, caption: Monthly invoice per dentist }
metrics:                 # optional; only real numbers
  - { value: "40+", label: "cases a week" }
links:                   # optional
  - { label: Live demo, href: https://example.com }
draft: false             # true hides it without deleting
---

## The problem
…
## What I built
…
## Outcome
…
```

3. Save. The card, the case-study page (`/work/<slug>/`), prev/next links and the sitemap are generated.

Screenshots: save them in `src/assets/projects/` and point `cover:` (and `gallery:`) at them. Real covers are cropped from the top edge, so a 16:10 window capture fits best.

### Screenshot slideshows

When a project has a `cover:` and at least one `gallery:` image, its cover on the home page and on the case study becomes a crossfade slideshow: cover first, then the gallery in order (`src/components/ProjectCover.astro`).

- A frame changes every 4.2 s, and only while at least half the cover is on screen and the tab is visible. It holds while a mouse rests on the cover or the card link has keyboard focus.
- Frames after the first aren't downloaded until just before they're shown, so they add nothing to page load.
- The pause button sits in the cover's bottom-left corner. On cards it is outside the link (`SlideToggle.astro`).
- Without JavaScript, or with reduced motion turned on, the cover shows only the first frame and the controls are hidden.

Images go in `src/assets/` (not `public/`), so Astro can generate responsive AVIF/WebP sizes.

## Translations

- **Edit**: change the JSON or markdown for the locale (`en` / `ar`).
- **Add a language** (for example Turkish):
  1. `src/i18n/config.ts`: add `tr: { label: 'Türkçe', short: 'TR', dir: 'ltr', htmlLang: 'tr', ogLocale: 'tr_TR' }`, import `./ui/tr.json` and add it to `dictionaries`.
  2. Copy `src/i18n/ui/en.json` to `tr.json` and translate it.
  3. Copy `src/content/site/en.json` to `tr.json` and translate it.
  4. Add `src/content/projects/tr/*.md` (any you skip fall back to English).
  5. `astro.config.mjs`: add `tr: 'tr'` to the sitemap `locales`.

  Routes (`/tr/…`), the language switcher, `hreflang` tags and `og:locale` follow automatically.
- **RTL**: an Arabic version existed and was removed at your request (it's in git history: `git show ca0eccf:src/content/site/ar.json`). A locale with `dir: 'rtl'` gets `<html dir="rtl">`, and layouts use logical properties (`ms-`, `ps-`, `start-`, `border-s`), so they still mirror if you bring it back. You'd also need to re-add an Arabic display font and the `:lang(ar)` type rules.

## Deploy

**Live at https://omarsh123.github.io.** To publish changes, run `npm run deploy`: it builds the site and pushes `dist/` to the `gh-pages` branch of `Omarsh123/Omarsh123.github.io`, which GitHub Pages serves. Push `main` too, to keep the source on GitHub.

To move to another host instead: the output is plain static files in `dist/`. Set the environment variable **`SITE_URL`** to your domain on whichever host you use. Also update `public/robots.txt`.

**Vercel**: import the repo. Framework preset: Astro. Build command `npm run build`, output `dist`. Add `SITE_URL` under Settings → Environment Variables.

**Netlify**: New site from Git. Build command `npm run build`, publish directory `dist`. Add `SITE_URL` (and `NODE_VERSION=22`) under Site configuration → Environment variables. `404.html` is served automatically.

**Cloudflare Pages**: Create project → connect repo. Framework preset Astro, build command `npm run build`, output `dist`. Add `SITE_URL` and `NODE_VERSION=22` as environment variables.

All three serve `dist/404.html` for unknown URLs.

---

## Design decisions

**Direction.** Dark and electric: a near-black canvas, teal-mint and blue accents used as gradients and soft glows, rounded cards that lift and light up on hover, and large serif type. The hero centres the portrait in an arch with a rotating "Let's talk" badge, and a slow strip of the technologies used runs between the hero and the work. It leads with the commercial dental work, and each project is numbered.

**Type pairing.**
- **Fraunces** (display, Latin). A variable "soft serif" with an optical-size axis. At 144 opsz it has the high-contrast, slightly eccentric character of editorial headlines; the italic carries the accent words. It feels crafted rather than corporate, which suits an interior designer who writes software.
- **IBM Plex Sans Arabic** (text). A sober grotesque that's very legible at small sizes, which balances Fraunces. Only its Latin subset is downloaded; it also covers Arabic if that version comes back.
- All fonts are self-hosted from Fontsource with `unicode-range` subsets. Only the subsets a page uses are downloaded, and the ones needed above the fold are preloaded.

**Colour.** One light theme (there is no dark mode): background `#F4F7FA`, surfaces `#E8EDF3`, text `#0B0F14`, muted `#4B5768`, teal accent `#0A7558` and a blue second accent `#3E5BD8`. Every text pair is at least 4.8:1.

**Size.** On desktop the whole site is 25% larger than the browser default: the root font size grows from 100% at 1024px wide to 125% at 1440px and wider (`html` in `global.css`). Phones and tablets stay at 100%. Everything is sized in `rem`, so this one value scales text, spacing and buttons together, and a visitor's own browser text-size setting still applies.

**Motion.** Hover transitions (160ms) and a single scroll reveal on project cards. Everything is off under `prefers-reduced-motion`, and content is visible without JavaScript.

**Darkroom demo.** An interactive miniature on the Darkroom Studio page: six CSS blend modes, film grain, sepia, light leak and vignette, plus a before/after divider. Mode and effect state lives in native radio/checkbox inputs, styled with `:has()`. The divider is a real `<input type="range">`, so it works with keyboard, touch and screen readers. ~30 lines of JS.

### Other choices I made (you can change them)
- **Astro 6, not 7**: Astro 7 requires Node ≥ 22.23 and this machine has 22.16. Upgrading later is `npm i astro@latest` once Node is updated.
- **Vite pinned to 7** (dev dependency) so the Tailwind plugin and Astro share one Vite.
- **Placeholder covers** are drawn as SVG illustrations in the site colours, each with a TODO badge, instead of grey boxes, so the layout can be judged before screenshots exist.
- **Contact form**: Web3Forms (free, no backend). With no key it falls back to `mailto:`. With a key it posts with JS (inline success/error) and also works without JS.
- **WhatsApp** links to `wa.me/905362592484`. **Phone** for calls is `tel:+96176084602`.
- **Case-study pages** have prev/next navigation that wraps around.
- **404** has its own page, with the language switcher pointing at the home page.
- I removed eyebrow labels above headings and decorative section numbers after a design critique. Headings carry the sections on their own.

## Quality results (last run)

- `npm run build`: 0 errors, 0 warnings, 0 hints (`astro check` + build).
- QA script: 7 pages × 3 widths, no console errors, no failed requests, no horizontal overflow, no broken internal links.
- Lighthouse (mobile, simulated throttling), all 6 pages:

| | Performance | Accessibility | Best practices | SEO | CLS |
|---|---|---|---|---|---|
| All pages | 96–99 | 100 | 100 | 100 | 0 |

Covers use `astro:assets`, so they're served as responsive AVIF/WebP, and only the first one loads eagerly.

## Project structure

```
src/
  content/            ← all editable content
    profile.json        contact details, form key
    site/{en,ar}.json   page copy
    projects/{en,ar}/   one markdown file per project
  content.config.ts   content schemas (validation)
  i18n/               locale registry + UI strings
  components/         Hero, WorkSection, ProjectCard, ProjectCover, ProjectArt, About, Experience,
                      Skills, Contact, ContactForm, DarkroomDemo, SiteHeader, SiteFooter, Icon
  layouts/BaseLayout  meta, OG, hreflang, JSON-LD Person, fonts
  pages/[...lang]/    home + work/[slug] for every locale; 404.astro
  styles/global.css   design tokens, base, shared components
  scripts/            scroll reveal
public/               robots.txt, favicon, og.png, apple-touch-icon.png, cv.pdf
scripts/              asset generator, QA screenshots, Lighthouse runner, helpers
```

## Credits

- Compare-slider structure adapted from [Image Compare by 0xuser64bit](https://21st.dev/@0xuser64bit/components/image-compare) on 21st.dev, rewritten as a dependency-free Astro component.
- "Selected work" numbering influenced by [Featured Project Hero by ibrandify](https://21st.dev/@ibrandify/components/featured-project-hero).
- Icons: hand-drawn in the Lucide style (24px grid, 1.5 stroke) in `src/components/Icon.astro`.
