# cornelprime-portfolio

Next.js 15 (App Router) — the personal site. Dark-first, editorial, text-forward.

## Run

```bash
cp .env.example .env.local
pnpm install
pnpm dev            # → http://localhost:47090
```

The API must be up (`cd ../cornelprime-infra && ./scripts/up.sh`). Ports live in an uncommon
block, 47080–47099, so nothing collides with your other containers.

## Notes

- **No hostname is hard-coded.** `src/lib/env.ts` parses configuration with Zod at import
  time, so a missing variable fails the *build*, not a user request (ADR-006).
- **Server components fetch over `API_INTERNAL_URL`**, so page renders never leave the box;
  the browser uses the public API host.
- **`safe()` wraps every API call** — a failed request degrades one section rather than
  blanking the page.
- **`@cornelprime/ui` is linked locally** until the registry namespace is settled (Q5).

## What's real vs. placeholder

Real: home, `/writing` index with tag filtering and pagination, `/writing/[slug]` with
JSON-LD and related posts, RSS, sitemap, robots, on-demand revalidation, 404.

Placeholder with honest empty states: `/work`, `/cv` (need the case-study and CV endpoints),
`/about` and `/uses` (need your words), `/contact` (needs the leads module and a decision on
which details go public).
