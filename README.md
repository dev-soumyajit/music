# Rob Maletick Music — Website Redesign

Premium, cinematic redesign of https://www.robmaletickmusic.com/ — concept: **The Art of Sound**.

**Current phase: Phase 1 (frontend only).** No database, CMS, authentication or backend API exists yet.

## Stack
Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · GSAP 3.15 (ScrollTrigger, SplitText, @gsap/react) · Lenis · Lucide React · next/image · next/font (Oswald, Cormorant Garamond, Space Grotesk, Manrope) · sharp (asset pipeline, dev only)

## Install and run
```bash
npm install
npm run dev        # development — http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm run assets     # regenerate optimized images + manifest from public/assets/originals
```

## Structure
```
src/app/(public)/   public routes + shared layout (header, player, transitions)
src/components/     layout / sections / animation / music / gallery / ui
src/data/           typed local content (Phase 1 data source)
src/services/       data-access layer — the only place pages read content from
src/types/          content models
src/config/         navigation
src/lib/            gsap setup, utilities
src/styles/         design tokens + global CSS
public/assets/      originals (untouched) + optimized images, albums, music, branding, documents
scripts/            asset pipeline
docs/               project documentation
```

## Documentation
- [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md) — start here: status, tasks, how to resume
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/ASSET_INVENTORY.md](docs/ASSET_INVENTORY.md)
- [docs/PHASE_2_PLAN.md](docs/PHASE_2_PLAN.md)
- [docs/CHANGELOG.md](docs/CHANGELOG.md)

## Known limitations
- The contact form does not send or store anything (Phase 2). It says so and never shows a success state.
- The old site has no verified social profiles, email address or Spotify/Apple links — see ASSET_INVENTORY "Missing".
- "Back Home" has no official cover artwork; a typographic plate is shown instead.
- SEO work (Open Graph images, sitemap, structured data) is deferred to Phase 2 by client request.
- `public/assets/originals` (~100 MB) ships with the site; move it to object storage in Phase 2.
