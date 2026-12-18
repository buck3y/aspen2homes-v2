# Aspen II Homes — v2

Reservation-funnel website for Aspen II Homes, a new-construction homebuilder in Tehachapi, California.

## Description

The whole site exists to get one buyer to reserve one home: **The California Ranch**,
first release, reserving now. Everything else on the site is trust and objection
handling behind that goal. The homepage states the business in three buckets — the
home for sale, the homes they can build, and floor plans done in the past — then a
real customer review and common questions.

It is deliberately plain: visible labels, no dropdowns in the main nav, no trackers
until a visitor explicitly consents, OS-only dark mode, and no invented social
proof. Every third-party claim (BuildZoom score 116, top 2% of California licensed
contractors, the linked customer review) is verifiable by clicking through.

Stack: Next.js 16 App Router with standalone output, React 19, TypeScript,
Tailwind CSS 4, leaflet for the service-area map, Geist type family. No cloud
services: leads go to a self-hosted Postgres database, optional email is a
notification on top, never the store.

## Getting Started

### Dependencies

* Node.js 20.9+ (`node -v`) — Next 16 requires it
* npm (bundled with Node)
* Postgres for lead storage (self-hosted; the site runs fine without one, but
  every form submission then fails loudly by design)
* A reverse proxy (Caddy or nginx) in production for TLS; not needed locally

### Installing

* Clone the repo and install packages

```bash
git clone https://github.com/buck3y/aspen2homes-v2.git
cd aspen2homes-v2
npm ci
```

* Copy the example env file and fill in what you have (all of it is optional for
  a look-see; `DATABASE_URL` is what makes forms work)

```bash
cp .env.example .env.local
```

* Create the leads table once (needs `DATABASE_URL` set or a local Postgres)

```bash
psql "$DATABASE_URL" -f sql/schema.sql
```

### Executing program

* Development server:

```bash
npm run dev          # http://localhost:3000
```

* Production, standalone bundle (this is what runs on the VPS):

```bash
npm run build
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/static
HOSTNAME=127.0.0.1 PORT=3111 node .next/standalone/server.js
```

* Full VPS walkthrough (systemd unit, Caddy/nginx, Postgres, smoke test): see
  `DEPLOY.md`.

Env vars:

| Var | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string; stores leads in the `leads` table |
| `RESEND_API_KEY` | Optional: email-notify each lead via Resend |
| `LEAD_NOTIFY_EMAIL` | Optional: where those emails go |
| `LEAD_FROM_EMAIL` | Optional: Resend sender address |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (canonical tags, sitemap, OG). Baked at build time |
| `NEXT_PUBLIC_GA4_ID` | Optional: Google tag id; loads only after cookie consent |
| `NEXT_PUBLIC_CLARITY_ID` | Optional: Microsoft Clarity id; same consent gate |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional: Meta pixel id; same consent gate |

## Help

* **Form returns 502 / "call us" error.** Working as designed: with no
  `DATABASE_URL` and no working Resend key nothing is configured, so the endpoint
  refuses instead of dropping the lead. Set the vars and restart.
* **Page looks stale after a deploy.** `NEXT_PUBLIC_SITE_URL` and the analytics ids
  are build-time; rebuild after changing them. Hard-refresh browsers (Ctrl+Shift+R).
* **Build fails with a half-written `.next`.** Known flake: `rm -rf .next && npm run build`.
* **Port already in use.** `pkill -f "next[-]server"` or pick another port with
  `npm start -- -p <port>`.
* **Where is the content?** All copy, plans, pricing and availability live in
  `lib/site.ts` (single source of truth) plus `data/captions.json` for photo
  captions. Photos and blueprints are under `public/assets/`.

## Authors

* Myles — owner and deployer, Aspen II Homes, Inc. (Tehachapi, CA) — CSLB #1004058
* Built with Pi, running on local hardware (no cloud model used for content)

## Version History

* 0.2
    * Reservation funnel: one home, one action, every CTA pointing at the reserve form
    * Legal and privacy pass: CCPA-aware privacy page, terms, SMS terms, consent-gated
      analytics, `llms.txt`, JSON-LD
    * Trust from real sources only: BuildZoom score badge, one verifiable customer review
    * Mobile cinematic hero, sticky call/reserve bar, accessible nav and forms
    * See [commit history](https://github.com/buck3y/aspen2homes-v2/commits/main)
* 0.1
    * Initial rebuild of the static site: pages, plans, gallery, lead API

## License

Proprietary — Aspen II Homes, Inc. All rights reserved. Private repository; not
licensed for reuse.

## Acknowledgments

* [BuildZoom](https://www.buildzoom.com/contractor/aspen-ii-homes-ca) — license
  verification and the score/review data shown on the site
* [leaflet](https://leafletjs.com/) and OpenStreetMap contributors — the service-area map
* [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) and
  [Tailwind CSS](https://tailwindcss.com/) — typography and styling pipeline
