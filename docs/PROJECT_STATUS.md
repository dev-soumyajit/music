# Project Status

_Last updated: 2026-12-29_

## Overview
Redesign of robmaletickmusic.com (Wix) as a Next.js site. Two phases: **Phase 1 frontend** (this), **Phase 2 backend/CMS** (not started — do not start without explicit instruction).

## Current phase / status
Phase 1 — implemented, production build passing. The responsive re-check after the last round of fixes is still open (see unchecked items).

## Phase 1 — Frontend
- [x] Old-site analysis (9 pages + Wix page data) and asset migration
- [x] Project initialization (Next 16, TS, Tailwind 4, GSAP, Lenis, Lucide)
- [x] Asset pipeline (`npm run assets`) — WebP derivatives, blur placeholders, logo mark, app icon
- [x] Design tokens, typography, layout primitives, grain
- [x] Types, local data, data-access layer
- [x] Layout: header + full-screen menu, footer, Lenis, page-transition curtain
- [x] Persistent music player (4 tracks, real playback)
- [x] Homepage: hero, artist, pinned career journey, horizontal discography, live, services, gallery, contact
- [x] Routes: /about /music /music/[slug] /live /gallery /services /services/[slug] /merch /epk /contact + 404
- [x] Gallery filter + lightbox (keyboard, swipe)
- [x] Contact form (frontend only, honest "not sent" state)
- [x] Desktop verification at 1440×900 (home, about, music, release, live, gallery viewed; interactions scripted)
- [ ] View /services, /services/[slug], /merch, /epk, /contact page layouts (they return 200 and build, but were not visually reviewed)
- [x] Home re-checked at 390px after the final fixes and font change (no overflow, header + player visible)
- [ ] Re-verify tablet (820) and interior pages on phone
- [ ] Re-verify reduced-motion pass after the final fixes
- [ ] Confirm the page-transition curtain visually (fixed after it was found invisible; not re-captured)
- [ ] Real-device test (iOS Safari, Android Chrome), Firefox, Safari desktop
- [ ] Accessibility audit with a screen reader / axe
- [ ] Client content confirmations (see ASSET_INVENTORY "Missing / to confirm")

## Phase 2 — Deferred (not started)
- [ ] PostgreSQL + Prisma
- [ ] Admin authentication / roles
- [ ] Custom CMS + admin dashboard
- [ ] Media uploads / object storage
- [ ] Contact & booking API, inquiry management, email notifications
- [ ] SEO: OG images, sitemap, robots, JSON-LD (deferred by client request)

## Known bugs / caveats
- Hero name overlaps the saxophone at ~1440px wide (intentional overlap, legible; revisit if the client dislikes it).
- First visit shows the curtain intro (~1.4 s) before content; this delays LCP by design.
- First request for each image size is slow on this machine (slow E: drive); cached afterwards.
- A route-level `loading.tsx` was removed because it turned 404s into 200s; there is no route loading UI (all pages are static).

## Technical blockers
None.

## Key decisions
- Removed `cacheComponents` / `partialPrefetching` from the scaffolded config: all pages are static, simpler.
- `/` and `/live` use `revalidate = 3600` so "upcoming vs past" stays correct without redeploying.
- Semantic colours are `@theme inline` so `[data-theme]` sections re-theme utilities.
- Spacing token is `--spacing-stack` (NOT `--spacing-block`: that generates a clashing `inline-block` utility).
- `.rail` is `position: relative` so sr-only labels inside it don't widen the page.
- Photographer watermarks are not removed; credits are stored and shown.
- All 2026 dates on the old site are now in the past, so the live sections show an empty state plus the archive.

## Routes
`/` `/about` `/music` `/music/beautiful-daze` `/music/back-home` `/music/hispanica` `/live` `/gallery` `/services` `/services/{live-performance,audio-visual-production,recording-production,clinics-education}` `/merch` `/epk` `/contact` · anything else → 404

## Test results (2026-12-29)
- `tsc --noEmit`: pass
- `eslint`: pass, 0 warnings
- `next build`: pass, 19 static pages
- HTTP: all routes 200; `/nope`, `/music/nope`, `/services/nope` → 404
- Scripted headless-Chrome test @1440 (before the final CSS fixes): menu open/Escape/focus return ✔ · player play/next/seek/minimize ✔ · audio keeps playing across navigation (same element) ✔ · gallery filter + lightbox arrows/wrap/Escape/focus return ✔ · contact validation + "not sent" notice ✔ · console: no errors/warnings
- Horizontal overflow: 0 at 1440. An overflow at 820px / reduced motion was traced to the rail and fixed — **the fix has not been re-measured**.
- Not tested: real devices, Safari/Firefox, screen readers.

## Next recommended task
`npm run dev`, then check `/` at 390px, 820px and with reduced motion; then view the five unreviewed interior pages.

## How to resume
1. Read README.md, this file, ARCHITECTURE.md, latest CHANGELOG entry.
2. `npm install && npm run dev`.
3. Continue from the first unchecked item above. Don't rebuild finished features.
