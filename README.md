# Yogesh Saini — Developer Portfolio

[![Verify and deploy portfolio](https://github.com/Saini-Yogesh/Portfolio/actions/workflows/pages.yml/badge.svg)](https://github.com/Saini-Yogesh/Portfolio/actions/workflows/pages.yml)

Personal portfolio showcasing my work as a **Full-Stack Developer & Data Engineer** — featuring experience, projects, technical skills, competitive programming profiles, and a contact form.

**Live site:** [saini-yogesh.github.io/Portfolio](https://saini-yogesh.github.io/Portfolio/)

<img width="1920" height="911" alt="Yogesh Saini Portfolio preview" src="https://github.com/user-attachments/assets/ef58af1b-9c5a-406d-87b1-8381e0c2230f" />

---

## Highlights

- **Warm Editorial Light & Dark Theme** — Consistent *Studio Paper* (light) and *Warm Obsidian* (dark) design tokens with persisted preference, zero flash on load, and WCAG AA contrast across both modes.
- **Interactive 3D Tech Globe** — Lightweight HTML5 2D Canvas Fibonacci sphere (`~1.9 KiB` gzip) with pointer drag rotation, theme-aware connecting lines, and automatic pausing when off-screen or hidden.
- **Zero-Latency Scroll Reveals** — Single shared `IntersectionObserver` driving GPU-composited `transform`/`opacity` transitions with full `prefers-reduced-motion` support.
- **Performance & Accessibility First** — Non-render-blocking typography with metric-adjusted fallbacks, responsive WebP images, tree-shaken inline SVG icons (`react-icons`), semantic landmarks, keyboard navigation, and skip links.
- **Automated CI/CD & Budgets** — GitHub Actions runs tests, production builds, asset-link validation, and strict JS/CSS/image size budgets before publishing to GitHub Pages.

## Tech Stack

- **Frontend:** React 18, Vite 7, CSS Custom Properties, HTML5 2D Canvas
- **Icons & Contact:** `react-icons`, `@emailjs/browser`
- **Testing:** Vitest, React Testing Library, `jsdom`
- **CI/CD & Hosting:** GitHub Actions, GitHub Pages, Dependabot

## Local Development

Requires **Node.js 22.13+** (22 LTS) or **Node.js 24 LTS**.

```sh
git clone https://github.com/Saini-Yogesh/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite dev server at `/` |
| `npm test` | Run the Vitest + Testing Library test suite |
| `npm run build` | Build the production bundle into `dist/` (with `/Portfolio/` base path) |
| `npm run verify` | Verify required `dist/` files, asset links, manifest icons, and size budgets |
| `npm run preview` | Preview the production build locally under `/Portfolio/` |

## Project Structure

```text
.
├── .github/
│   ├── workflows/pages.yml   # Test, build, verify, and deploy to GitHub Pages
│   └── dependabot.yml        # Weekly npm & GitHub Actions update PRs
├── public/                   # Static assets, WebP/favicon images, manifest, SEO files
├── scripts/
│   └── verify-dist.mjs       # Post-build link checker & gzip/image budget guard
└── src/
    ├── components/           # Navbar, HeroSection, TechGlobe, About, Education,
    │                         # Skills, Tape, Experience, Project, Achievement,
    │                         # CodingProfiles, Form, Contact, ScrollToTopButton
    ├── ThemeContext.jsx      # Light/dark theme state & persistence
    ├── index.css             # Design tokens, font fallbacks, and scroll-reveal rules
    └── App.test.jsx          # Core UI, accessibility, and form submission tests
```

## Deployment (GitHub Pages)

In repository **Settings → Pages**, set **Source** to **GitHub Actions**:

- **Pull requests** run dependency install, security audit, unit tests, production build, and `npm run verify`.
- **Pushes to `main`** (excluding `README.md`-only edits) run the full verification pipeline, publish a bundle-size summary to the workflow run, and deploy `dist/` to GitHub Pages.

## Connect

- **Portfolio:** [saini-yogesh.github.io/Portfolio](https://saini-yogesh.github.io/Portfolio/)
- **GitHub:** [github.com/Saini-Yogesh](https://github.com/Saini-Yogesh)
- **LinkedIn:** [linkedin.com/in/yogesh-saini-203153265](https://www.linkedin.com/in/yogesh-saini-203153265/)
- **Email:** [yogesh.saini4002@gmail.com](mailto:yogesh.saini4002@gmail.com)
