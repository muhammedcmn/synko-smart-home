# SYNKO — Smart Home Ecosystem Website (TR / EN)

Minimalist, responsive, bilingual (**Turkish & English**) smart home web application built with **Astro 5** and **Tailwind CSS v4**, faithfully translating the **SYNKO** industrial UI/UX case study into production code.

- **Live Site:** https://muhammedcmn.github.io/synko-smart-home/
- **GitHub Repository:** https://github.com/muhammedcmn/synko-smart-home
- **Walkthrough Video (YouTube):** https://youtu.be/2V3NkKCm2Xo
- **Reference Design:** [SYNKO — Smart Home Website & Dashboard](https://www.behance.net/gallery/259161539/SYNKO-Smart-Home-Website-Dashboard) by **Yana Meshko** (Behance)

## Features

- **Design Fidelity & Single-Source Tokens (`src/styles/tokens.css`):** Exact SYNKO monochrome palette (`#161616`, `#8A8D90`, `#BFC1C3`, `#FFFFFF`, `#F3F4F5` + WCAG AA accessible light-mode muted `#595C60`), self-hosted `Montserrat` (400 / 500 / 600), 12-column desktop grid, 6-column tablet grid, and 1-column mobile-first stack.
- **Full Bilingual Architecture (TR / EN):** Every page has a Turkish default route and an English equivalent route with page-preserving language switching (`/` ↔ `/en/`, `/ekosistem/` ↔ `/en/ecosystem/`, `/magaza/` ↔ `/en/shop/`, `/senaryolar/ev-guvenligi/` ↔ `/en/scenarios/home-security/`, `/iletisim/` ↔ `/en/contact/`).
- **Pages:**
  1. **Home / Ana Sayfa** — Asymmetric hero with oversized `SYNKO` wordmark, interactive 4-subsystem hub diagram, live interactive room/scene smart home dashboard simulator, dark automation band, monochrome product mosaic, modular showcase, and numbered FAQ accordion (`01–06`).
  2. **Ecosystem / Ekosistem** — System architecture overview, 4 visual pillars (Comfort, Security, Automation, Energy efficiency), and open-protocol matrix (`Matter 1.3`, `Thread Mesh`, `Zigbee 3.0`, `Local-First`, `AES-256`).
  3. **Shop / Mağaza** — 8 modular smart home products with category filters, price sorting, and a live **Setup Estimator**.
  4. **Scenario Detail / Ev Güvenliği** — Full specification table, home-scale pricing selector (`€ 549 / € 789 / € 1,190`), interactive bundle gallery, and related scenarios.
  5. **Contact / İletişim** — Validated accessible contact form with inline error states, simulated sending disabled state, and status confirmation.
  6. **Custom 404** — Stark monochrome `404` page with built-in TR/EN toggle and automatic route-language detection.
- **Accessibility & Motion:** Semantic HTML landmarks, logical `h1–h6` order, skip-to-content link, `44px+` touch targets, keyboard navigation (`Tab`, `Enter`, `Esc`), visible focus rings, and full `prefers-reduced-motion` support.
- **SEO & GEO:** Unique per-page `<title>` and `<meta description>`, `hreflang` alternates, Open Graph / Twitter Cards (`og-image.png`), JSON-LD structured data (`Organization`, `FAQPage`, `BreadcrumbList`, `ItemList`, `Product`, `ContactPage`), `sitemap-index.xml`, `sitemap.xml`, `robots.txt`, and `llms.txt`.
- **Performance:** Static Astro output, zero heavy client JS frameworks, optimized WebP assets via `sharp` with lazy loading below the fold, and self-hosted Montserrat fonts.

## Tech Stack

- **Framework:** Astro 5 (`output: 'static'`)
- **Styling:** Tailwind CSS v4 + custom CSS design tokens
- **Typography:** `@fontsource/montserrat` (SIL Open Font License)
- **Image Optimization:** `sharp` (WebP conversion & responsive sizing)
- **SEO Integration:** `@astrojs/sitemap`
- **Hosting & CI/CD:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Regenerate optimized WebP images (if source assets change):

```bash
npm run optimize:images
```

## Lighthouse Results

Measured directly against the live GitHub Pages URL (`https://muhammedcmn.github.io/synko-smart-home/`):

| Profile | Performance | Accessibility | Best Practices | SEO |
| --- | :---: | :---: | :---: | :---: |
| **Mobile** | **100** / 100 | **100** / 100 | **100** / 100 | **100** / 100 |
| **Desktop** | **99** / 100 | **100** / 100 | **100** / 100 | **100** / 100 |

Verified responsive checks across `390 px`, `768 px`, and `1440 px` on all routes (`/` TR, `/en/`, `/ekosistem/`, `/magaza/`, `/senaryolar/ev-guvenligi/`, `/iletisim/`, `/gizlilik/`, `/kullanim-kosullari/`, `/404.html`): **27 / 27 PASS — 0 horizontal overflow, 0 broken images, 0 console errors**.

## Credits & Attribution

- **UI/UX Reference Design:** Yana Meshko — *SYNKO: Smart Home Website & Dashboard* (`https://www.behance.net/gallery/259161539/SYNKO-Smart-Home-Website-Dashboard`)
- **Font:** Montserrat by Julieta Ulanovsky, Sol Matas, Juan Pablo del Peral, Jacques Le Bailly (SIL Open Font License)
- **Product & Architectural Imagery:** Cohesive monochrome visuals generated specifically for this academic project and optimized to WebP.
