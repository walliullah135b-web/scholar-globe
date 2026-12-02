# Scholar Globe

Interactive, production-grade 3D Earth Globe Scholarship Finder built with React, Vite, Tailwind CSS, and `react-globe.gl`.

## Features

- **3D globe exploration**: Natural Earth 110m country polygons, hover/click selection, smooth camera focus, orbit drag + zoom.
- **Visualization modes**: Scholarship Count, Deadline Radar (closing-soon rings), Funding Surplus.
- **Smart search & filters**: Keyword search, natural-language parsing (e.g. "fully funded bachelor's no IELTS"), degree/funding/deadline/field filters, quick toggles, sort options.
- **Eligibility profile**: Home country, degree, GPA, English status, budget; match badges and Eligible Only filtering.
- **3D flight arcs**: From profile home country to selected/hovered destination.
- **Country drawer**: Matching scholarships, living cost, post-study visa, detailed cards with net out-of-pocket math.
- **Compare & tracker**: Side-by-side comparison (2–4 scholarships) and local application Kanban tracker with notes.
- **Shareable state**: Active filters synced to URL query params; hero overlay bypassed for shared filtered links.
- **Persistence**: Profile and tracker saved in `localStorage`.

## Tech Stack

- React + Vite
- Tailwind CSS
- `react-globe.gl` / Three.js
- `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

## Build / Lint

```bash
npm run lint
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com/new), import the repo.
3. Framework preset: **Vite** (auto-detected).
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy. `vercel.json` includes SPA rewrites and static asset cache headers.

## Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare Dashboard, go to **Workers & Pages > Create > Pages > Connect to Git**.
3. Select the repo.
4. Framework preset: **Vite/React**.
5. Build command: `npm run build`
6. Build output directory: `dist`
7. Deploy. `public/_redirects` provides SPA fallback routing.

## Notes

- GeoJSON country polygons are loaded from the Natural Earth 110m dataset URL used by `react-globe.gl` examples.
- Scholarship data is a curated local sample dataset in `src/data/scholarships.js` for demo/product use; verify details on official portals before applying.
