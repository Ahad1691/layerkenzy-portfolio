# LayerKenzy Portfolio

One-page portfolio for **LayerKenzy** — Social Media Manager, Growth Marketer & Content Strategist specializing in Web3.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All editable copy, case studies, videos, and X posts live in:

`src/data/content.ts`

- **Hero tagline options** are commented in `src/components/Hero.tsx`
- **Videos** — add/edit objects in the `videos` array (`type: "link"` for X, `"embed"` for YouTube/Vimeo)
- **X posts** — update `xPosts` snippets + links
- **Socials** — set `linkedInUrl` / `instagramUrl` in `siteConfig` when ready

## Deploy

```bash
npm run build
```

Deploy to Vercel — connect the repo or run `npx vercel`.
