# Technical Program Manager Portfolio

An editorial, zero-build-step portfolio website crafted for **Technical Project / Program Managers** and ready to host directly on **GitHub Pages**.

## Features

- **Warm Architectural Light & Obsidian Dark Themes** — toggle persisted in `localStorage`
- **Single-File Personalization** — edit `data/profile.js` to swap your name, portrait, metrics, case studies, timeline, experience, essays, and links
- **Interactive Case Studies** — domain filter tabs (`All`, `Infrastructure`, `Platform & AI`, `Reliability`) and modal reader with executive context, scope, risk register table, and measured outcomes
- **Multi-Year Delivery Roadmap** — interactive 2022–2026 track timeline linked to case study modals
- **Four-Phase Operating Model** — interactive stepper detailing program artifacts and operating cadence
- **Field Notes Reader & Print-Ready PDF** — built-in `@media print` stylesheet for saving a clean PDF summary
- **GitHub Pages Ready** — includes `.nojekyll` and `.github/workflows/pages.yml`

## Quick Customization

1. Replace the sample imagery inside `assets/` with your own headshot and project visuals (keep the filenames or update paths in `data/profile.js`).
2. Edit `data/profile.js` with your real name, email, LinkedIn/GitHub URLs, programs, and experience.
3. Update the `<title>` and `<meta>` tags inside `index.html` for SEO and social previews.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository (for example `<your-username>.github.io` or `tpm-portfolio`).
2. In your repository on GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main` (or run the workflow manually) — your site will publish automatically.
