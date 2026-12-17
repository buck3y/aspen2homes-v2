# Aspen II Homes — v2

Next.js rebuild of the Aspen II Homes marketing site (Tehachapi, CA new-construction homebuilder).
Replaces the static `aspen2` site and the first Astro build.

## Stack

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS 4 (`@theme` tokens in `app/globals.css`)
- Fonts: Fraunces (display) + Inter, self-hosted via `next/font`
- No database in the repo; leads go through `/api/lead`

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, all pages prerendered
```

## Lead delivery

`POST /api/lead` stores each lead in self-hosted Postgres and optionally emails it.
It fails loudly (502, form shows a "call us" error) if nothing is configured —
leads are never dropped silently.

Env vars (see DEPLOY.md for where they live on the VPS):

| Var | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string (stores to the `leads` table) |
| `RESEND_API_KEY` | Optional: email each lead via Resend |
| `LEAD_NOTIFY_EMAIL` | Optional: where lead emails go |
| `LEAD_FROM_EMAIL` | Optional: Resend sender |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (canonical tags, sitemap, OG) |

Apply the schema once with `psql "$DATABASE_URL" -f sql/schema.sql`. Without
`DATABASE_URL` (and no working Resend email) every submission 502s.

## Content

All copy, plans, pricing and availability live in `lib/site.ts` (single source of truth)
plus `data/captions.json` for photo captions. Photos and blueprints are in
`public/assets/`. Prices/availability were last confirmed September 2026 — update
`site.verified` and the `offer` block whenever the owner re-checks them.

## Pages

`/`, `/floor-plans` (+ 6 model pages), `/available-homes`, `/financing`, `/about`,
`/our-process`, `/areas`, `/contact`, `/privacy`, `/terms`, `/thank-you`, custom 404.
SEO: per-page metadata, JSON-LD (GeneralContractor + FAQ), `sitemap.xml`, `robots.txt`.
