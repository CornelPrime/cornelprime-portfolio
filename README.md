# cornelprime-portfolio

Ifoghale Cornelius's technical portfolio: systems, open source work and CV.

It is a static site with no API, database, analytics or font service. `pnpm build` writes plain files to `out/`, and any
web server can host them.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:47090
pnpm build        # writes out/
pnpm start        # serves out/ on :3000 with the production security headers
```

No configuration is needed locally. For production, set `NEXT_PUBLIC_SITE_URL` at build time so canonical links, the
sitemap and link previews use the real address (see `.env.example`).

## Change the content

| What | Where |
|---|---|
| Jobs, skills, certifications, contact links | `src/content/person.ts` |
| Projects: text, colour and icon | `src/content/work.ts` |
| Pull requests shown on the front page | `src/content/open-source.ts` |
| Logo | `src/components/logo.tsx`, `src/app/icon.svg`, and files to share in `public/logo*.svg` |
| Downloadable CV | `public/Ifoghale-Cornelius-CV.pdf`, kept separately from the CV page. `pnpm cv:pdf` overwrites it with a print of that page |
| Simplified diagrams | `overview` in `work.ts`. Keep them to people and capabilities, not real components |
| The 3D chip, project pieces and icons | `src/components/iso.tsx` |
| Colours and type | The variables at the top of `src/app/globals.css` |
| Link preview image | `public/og.png`, 1200 by 630 |

## Checks

`pnpm lint`, `pnpm typecheck` and `pnpm check:out`. The last one fails if a built page loads anything from another origin,
ships over 120 kB of script or has a broken internal link.

## Deploy

The Dockerfile builds the files and serves them with nginx on port 3000. `nginx.conf` sends a content security policy that
blocks every other origin.
