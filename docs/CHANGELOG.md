# Changelog

## 2026-12-29 — Phase 1 frontend built

**Completed**
- Analysed all 9 pages of the Wix site (HTML + page-data JSON); migrated the logo, 28 photos, 4 audio tracks and 2 PDFs; extracted the Beautiful Daze cover and a hi-res portrait from the one-sheet PDF.
- Scaffolded Next 16 / Tailwind 4; added GSAP, Lenis, Lucide; asset pipeline with sharp.
- Built the design system, data layer, layout shell, music player, all public routes, animations and documentation.

**Important files**
`scripts/optimize-assets.mjs` · `src/styles/globals.css` · `src/types/content.ts` · `src/data/*` · `src/services/content.ts` · `src/lib/gsap.ts` · `src/components/**` · `src/app/(public)/**`

**Bug fixes**
- Hero letters overlapping: the theme token `--spacing-block` generated an `inline-block { inline-size }` utility → renamed `--spacing-stack`.
- Ivory sections showed dark-theme text colours → semantic colours moved to `@theme inline`.
- Transition curtain never visible (a CSS transform fought GSAP) → CSS transform removed. Not re-captured after the fix.
- Page-wide horizontal overflow at tablet width / reduced motion (sr-only labels inside the rail) → `.rail { position: relative }`. Not re-measured after the fix.
- 404s returned 200 because of a route `loading.tsx` → removed.
- Menu links overflowed short viewports → sizes capped by `svh`.
- Rail snap ate the left gutter → `scroll-padding-inline`.
- Header now hides on scroll for reduced-motion visitors too (instant, no slide).
- Black frame cropped from the general-session photo.

**Technical decisions**
See PROJECT_STATUS → Key decisions.

**Remaining limitations**
Phone / tablet / reduced-motion re-check after the last fixes; five interior pages not visually reviewed; real-device and screen-reader testing; client content confirmations; contact form has no backend.

## 2026-12-29 — Typography change (client feedback)

**Completed**
- Replaced Bodoni Moda (hairlines too thin on screen) with **Oswald** for the largest titles (`t-display`: hero name, page titles, "Book Rob") and **Cormorant Garamond** for editorial headings and ledes. Space Grotesk (labels) and Manrope (body) unchanged.
- Serif sizes nudged up (Cormorant runs small); scroll marquee now uses the serif italic.

**Files**
`src/app/layout.tsx` · `src/styles/globals.css` · `src/components/animation/ScrollMarquee.tsx` · `src/components/sections/Hero.tsx` · `src/app/(public)/not-found.tsx`

**Verification**
Build, tsc and eslint pass. Home viewed at 1440 and 390 (no horizontal overflow; mobile header and player visible again, confirming the rail overflow fix at 390). `/about` loaded without console errors; other pages not re-viewed with the new fonts.

## 2026-12-29 — Pill navbar on scroll (client request)

**Completed**
- Header is a bare transparent bar at the top of the page (blend-difference marks) and condenses into a floating glass pill (rounded, blurred obsidian surface, hairline border) once the page is scrolled past 80px. It stays visible instead of hiding on scroll down.
- The morph is CSS transitions driven by a `scrolled` state from one ScrollTrigger; no slide animation, so it is the same under reduced motion (transitions disabled).

**Files**
`src/components/layout/Header.tsx`

**Verification**
Build, tsc, eslint pass. Viewed on `/` at 1440 (ivory and dark sections), 820 and 390: pill legible on both surfaces, no horizontal overflow. Menu open/close from the pill state not re-tested.
