# Jerry Zheng · Portfolio

An event-banner style portfolio with original painted scenery, built with Next.js and deployed on Vercel.

Visitors move through banners in order: Introduction, Experience, Coursework, then each project. Each project has a handbook with the full write-up, and Excuse Queue has a small "roll for an excuse" demo. The Résumé button in the top bar opens a readable résumé right on the page.

All artwork is original and generated in code (`src/lib/scene.ts`), so there are no image assets to manage.

## Stack

- Next.js (App Router) + TypeScript
- Plain CSS (`src/app/globals.css`)
- Fonts: Cinzel and Nunito through `next/font`

## Editing content

Everything shown on the site lives in `src/data/content.ts`: about text, experience, coursework, skills, projects, résumé and the sample excuses.

To offer a PDF download, put the file at `public/resume.pdf` and set `ME.resumePdf` to `"/resume.pdf"`.

## Scripts

```bash
npm install
npm run dev     # local dev server on http://localhost:3000
npm run build   # production build
npm run lint
```

Each banner has its own link, like `/#laneforge`.

## History

The original Valorant-inspired static site is preserved in git history (tag `v1-valorant` once pushed).
