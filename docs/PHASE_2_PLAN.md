# Phase 2 Plan

Planning only — nothing in this file is implemented.

## Stack
PostgreSQL + Prisma. Auth.js (credentials or magic link) with roles `ADMIN` and `EDITOR`. Object storage (S3 / R2) for media and audio. Resend or Postmark for email.

## Database entities
`User(role)` · `SiteSettings` (singleton) · `MediaAsset(url, width, height, blur, alt, caption, credit, category, authorization)` · `Release(slug, kind, year, …, coverId)` · `Track(releaseId, trackNumber, duration, audioAssetId)` · `Event(date, time, title, format, venue, city, region, isPrivate, ticketUrl)` · `Service(slug, …, imageId)` + `ServiceClient` · `Achievement` · `PressQuote` · `PressDocument` · `Product` · `Inquiry(type, name, email, phone, eventDate, location, message, status)`.
Content tables also get `status (DRAFT | PUBLISHED)`, `publishedAt`, `sortOrder`. Fields mirror `src/types/content.ts`.

## CMS routes
`/admin` dashboard and `/admin/{releases,tracks,events,gallery,services,press,settings,inquiries}` in a separate `(admin)` route group, protected by a proxy/middleware check plus a role check inside every server action.

## Replacing local data
Rewrite the function bodies in `src/services/content.ts` with Prisma queries (keep the signatures). Seed the database from `src/data/*` with a one-off script, then delete `src/data`.

## Media storage
Signed direct uploads; sharp processing with the same settings as `scripts/optimize-assets.mjs`; store dimensions and blur placeholder. Add `images.remotePatterns`. Move `public/assets/originals` out of the deployment.

## Publishing
Draft → published with `publishedAt`; public getters filter on `PUBLISHED`. Preview via Next draft mode.

## Booking inquiries and email
`POST /api/inquiries` (zod validation, rate limit, honeypot) → `Inquiry` row → notification email to Rob + auto-reply to the sender. Only then does `ContactForm` get a real success state. Admin inbox with status (new / replied / archived).

## Cache revalidation
Tag queries (`releases`, `events`, …); CMS mutations call `revalidateTag`. Drop the hourly `revalidate` on `/` and `/live` once events revalidate on write (keep a daily one so dates roll into the archive).

## SEO (deferred from Phase 1 by client request)
OG images, `sitemap.ts`, `robots.ts`, JSON-LD (MusicGroup, MusicAlbum, Event), redirects from the old Wix URLs: `/my-songs` → `/music`, `/appearences` → `/live`, `/audio-visual-production-services` → `/services/audio-visual-production`.

## Deployment and environment
Vercel or a Node host. `DATABASE_URL`, `AUTH_SECRET`, `STORAGE_*`, `EMAIL_API_KEY`, `NEXT_PUBLIC_SITE_URL`. Run `prisma migrate deploy` in CI.
