# PrajAvi — Developer Portfolio

Personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Geist** typography, featuring section-based UI components, motion and scroll/cursor interactions, structured profile/project data, and SEO support (`robots.ts` and `sitemap.ts`).


## Highlights & Sections
* **Hero & Layout Chrome:** Custom navigation (`Nav`), cursor (`Cursor`), scroll progress (`ScrollProgress`), and motion wrapper (`MotionProvider`) with Geist Sans & Geist Mono fonts.
* **Career & Work:** Dedicated sections for **About**, **Experience**, **Achievements**, **Projects**, and **Tech Stack**.
* **Contact & SEO:** Contact section alongside dynamic metadata in `src/app/layout.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts`.

## Tech Stack
* **Framework:** Next.js 16 (App Router, Turbopack)
* **Language:** TypeScript (TSX)
* **Styling & Fonts:** PostCSS / CSS (`globals.css`), `geist` (`GeistSans`, `GeistMono`)
* **Deployment:** Vercel

## Project Structure
```text
├── public/                 # Static assets
├── src/
│   ├── app/                # App Router pages, globals.css, layout.tsx, robots.ts, sitemap.ts
│   ├── components/         # Section & UI components (about, achievements, contact, experience, hero, layout, projects, stack, ui)
│   ├── data/               # Structured portfolio data (e.g., profile)
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Shared utilities and helpers
├── next.config.mjs
├── package.json
└── tsconfig.json
