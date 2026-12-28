# Architecture

## Folder structure
```
src/app/(public)/   public routes + shared layout
src/components/     layout / sections / animation / music / gallery / ui
src/data/           typed local content (+ generated/image-manifest.json)
src/services/       data-access layer
src/types/          content models
src/config/         navigation, inquiry links
src/lib/            gsap setup, utilities
src/styles/         design tokens + global CSS
scripts/            asset pipeline
public/assets/      originals + images, albums, music, branding, documents
```

## Data flow
`src/data/*.ts` → `src/services/content.ts` (async getters) → server pages → props → components.
Components never import from `src/data`. Phase 2 swaps the getter bodies for Prisma queries; signatures stay.

## Content models (`src/types/content.ts`)
`SiteSettings` `Biography` `MediaAsset` `Release` `Track` `LiveEvent` `EventFormatInfo` `Service` `Product` `Achievement` `PressQuote` `PressDocument` `Affiliation` `NavItem`. Stable ids (`release-…`, `track-…`, `event-YYYY-MM-DD-…`) and slugs.

## Rendering
Server Components by default; every page is static (SSG for `[slug]`). `/` and `/live` revalidate hourly. Client Components only where interaction or animation needs them.

## Layout shell (`app/(public)/layout.tsx`)
`SmoothScroll` → `PageTransition` → `PlayerProvider` → Header / main / Footer / Player. The shell never unmounts, which keeps audio playing across navigation.

## Animation
- `src/lib/gsap.ts` registers ScrollTrigger, SplitText, useGSAP once; exports shared media queries `MQ`.
- Every animation lives in `useGSAP` + `gsap.matchMedia()` → automatic cleanup, no duplicate triggers, nothing animates under `prefers-reduced-motion`.
- `.motion` is set on `<html>` by an inline script only when motion is allowed. `[data-reveal]` elements are pre-hidden only under `.motion`, so reduced-motion / no-JS visitors always see content.
- Lenis runs on the GSAP ticker (`lenis.on('scroll', ScrollTrigger.update)`), is not created under reduced motion, and leaves touch/keyboard scrolling native.
- Primitives: `SplitReveal` (text mask), `Reveal` (fade/stagger), `ImageReveal` (clip-path + parallax), `ScrollMarquee` (scrubbed type).
- Set pieces: `Hero` (mask reveal, char rise, parallax) · `CareerJourney` (pinned; scroll selects the chapter; stacked list below 1024px or with reduced motion) · `DiscographyRail` (pinned horizontal scrub; native snap-scroll otherwise) · `ServicesIntro` (expanding band) · `ServicesShowcase` (cursor-following preview; inline images on touch) · `Lightbox`.
- `PageTransition`: curtain covers → `router.push` → curtain lifts. Use `TransitionLink` for internal links. Back/forward and reduced motion skip it. 6 s failsafe.

## Styling
Fonts: Oswald (`--font-poster`, `t-display`), Cormorant Garamond (`--font-serif`, `t-h1…t-lede`), Space Grotesk (`t-label`), Manrope (body). Tailwind 4; tokens in `src/styles/globals.css` (`@theme`): palette, fluid type scale, spacing (`gutter`, `section`, `stack`). Utilities: `t-display/h1/h2/h3/lede/label`, `shell`, `section-y`, `grid-12`. Sections set `data-theme="dark|light|oxblood"`; use `bg-surface text-ink text-muted border-line text-accent`. Brass is the accent on dark, oxblood on ivory (brass fails contrast there).

## Music player
`PlayerProvider` owns one `<audio preload="none">`; state mirrors real element events only. `Player` = docked bar, minimize, queue, seek, volume, Media Session.

## Assets
`scripts/optimize-assets.mjs` reads `public/assets/originals`, writes WebP to `public/assets/{images,albums,branding}` and the manifest. Editorial metadata (alt, caption, credit, category) is in `src/data/media.ts`.

## Phase 2 integration points
- `src/services/content.ts` — replace with DB queries.
- `ContactForm.handleSubmit` — call the booking API; only then add a success state.
- Manifest + `media.ts` — become a Media table with storage URLs (`images.remotePatterns`).
- CMS mutations call `revalidatePath` / `revalidateTag`.
