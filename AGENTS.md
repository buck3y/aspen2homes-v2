<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:project-testing-notes -->

## Briefing for agents testing this repo

**Running it locally.** `npm run build`, then `npm start -- -p 3111`. To stop a server:
`pkill -f "next[-]server"` (the bracket is deliberate; a looser pattern kills your own shell).
The project uses `output: standalone`, so production serves with
`node .next/standalone/server.js`, not `npm start`. If a build leaves `.next` half-written,
`rm -rf .next` before rebuilding. For screenshots without a browser MCP, the cached
headless Chromium at `~/.cache/ms-playwright/chromium-*/chrome-linux64/chrome` works with
`--headless --screenshot=out.png --window-size=W,H`.

**Behaviors that look like bugs but are deliberate. Do not "fix" these:**
- `POST /api/lead` returns 502 with a "call us" message until `DATABASE_URL` is set and
  `sql/schema.sql` applied. A lead must never be dropped silently; the loud 502 is the design.
- Theme follows the OS via `prefers-color-scheme`. There is no toggle and there must not be one.
- Analytics load only after consent; off by default.
- `/accessibility` and `/thank-you` are 404 by design (removed, zero inbound links).
  `/available-homes` and `/areas/tehachapi` are 307 redirect stubs preserving old-site URLs.
- The hero is a five-slide reel; each slide carries a chip naming the home shown and its
  status. Six-second crossfade; under `prefers-reduced-motion` it holds the first slide.
- Sunrise View Residence (`sunrise-view-residence`) images are artist renderings, labeled as such, and
  it is excluded from the past-plans strip. Never present them as photos.
- Trust claims are externally verified (BuildZoom 116, top 2%; five Google reviews plus one
  BuildZoom review). Do not invent or round up numbers, and do not add review scores.

**Design decisions the user made explicitly. Reverting any of these is a failed test:**
- No serif display face. A Playfair experiment was built and rejected; the site is Geist only.
- No added explanatory blocks: no pricing caveats, step lists, spec tables, stats, eyebrows.
- The hero is a cinematic full-bleed photo with dark gradient and cream copy at every
  breakpoint (64vh on phones).
- One capture point per journey: the reserve funnel and `/contact`. Forms elsewhere were
  removed on purpose.
- No em dashes in visible prose. The logo is never retyped; light/dark variants swap via
  `.only-light` / `.only-dark`.

**Next.js 16 gotcha:** `images.qualities` now defaults to `[75]` and coerces any `quality`
prop to the nearest allowed value. This repo sets `qualities: [75, 90]`; keep it or photos
ship at q75 with compression artifacts.

**Out of scope for testing:** the VPS deploy, DNS, lead delivery (blocked on env vars),
real finished-home photography, and ten business facts the user still owes (lot, utilities,
inclusions, warranty, deposit, owner name). Absence of these is known and expected.

<!-- END:project-testing-notes -->
