# Peakline Roofing

Landing page for Peakline Roofing (Denver's hail-ready roofing contractor), built with React, Vite, Tailwind CSS, and TypeScript.

## Local Development

**Prerequisites:** Node.js 20+

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the local Vite dev server on port 3000
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Type-check with TypeScript (`tsc --noEmit`)

## Deploy on Vercel

This repository is pre-configured for Vercel with [vercel.json](./vercel.json):

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Import the GitHub repository in Vercel and deploy — no environment variables are required.
