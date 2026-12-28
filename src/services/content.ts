/**
 * Data-access layer.
 *
 * Pages and sections read content ONLY through these functions — never by
 * importing from src/data directly. Every function is async so Phase 2 can
 * swap the local sources for Prisma queries without touching a component.
 */
import { achievements } from "@/data/career";
import { eventFormats, events } from "@/data/events";
import {
  brandAssets,
  galleryCategories,
  galleryOrder,
  hiddenFromGallery,
  mediaAssets,
} from "@/data/media";
import { releases, tracks } from "@/data/music";
import { services } from "@/data/services";
import {
  biography,
  epkHighlights,
  pressDocuments,
  pressQuotes,
  products,
  siteSettings,
} from "@/data/site";
import type {
  Achievement,
  Biography,
  EventFormatInfo,
  LiveEvent,
  MediaAsset,
  MediaCategory,
  PressDocument,
  PressQuote,
  Product,
  Release,
  Service,
  SiteSettings,
  Track,
} from "@/types/content";

// ── Settings & brand ────────────────────────────────────────────────────────

export async function getSiteSettings(): Promise<SiteSettings> {
  return siteSettings;
}

export async function getBrandAssets() {
  return brandAssets;
}

export async function getBiography(): Promise<Biography> {
  return biography;
}

// ── Media ───────────────────────────────────────────────────────────────────

const mediaById = new Map(mediaAssets.map((m) => [m.id, m]));

export async function getMedia(id: string): Promise<MediaAsset> {
  const asset = mediaById.get(id);
  if (!asset) throw new Error(`Unknown media asset: ${id}`);
  return asset;
}

export async function getMediaMany(ids: string[]): Promise<MediaAsset[]> {
  return Promise.all(ids.map(getMedia));
}

export async function getGallery(): Promise<MediaAsset[]> {
  const ordered = galleryOrder.map((id) => mediaById.get(id)).filter((m): m is MediaAsset => !!m);
  // Anything not explicitly ordered still appears, after the curated run.
  const rest = mediaAssets.filter(
    (m) => !galleryOrder.includes(m.id) && !hiddenFromGallery.has(m.id),
  );
  return [...ordered, ...rest];
}

export async function getGalleryCategories(): Promise<{ id: MediaCategory; label: string }[]> {
  return galleryCategories;
}

// ── Music ───────────────────────────────────────────────────────────────────

/** Releases in curated order: Rob's own releases first, then guest appearances. */
export async function getReleases(): Promise<Release[]> {
  return releases;
}

export async function getReleaseBySlug(slug: string): Promise<Release | undefined> {
  return releases.find((r) => r.slug === slug);
}

export async function getTracks(): Promise<Track[]> {
  return tracks;
}

export async function getTracksForRelease(releaseId: string): Promise<Track[]> {
  return tracks
    .filter((t) => t.releaseId === releaseId)
    .sort((a, b) => (a.trackNumber ?? 0) - (b.trackNumber ?? 0));
}

/** Tracks with self-hosted audio, in the default queue order. */
export async function getPlayableTracks(): Promise<Track[]> {
  return tracks.filter((t) => !!t.audioSrc);
}

// ── Live ────────────────────────────────────────────────────────────────────

export async function getEvents(): Promise<LiveEvent[]> {
  return [...events].sort((a, b) => a.date.localeCompare(b.date));
}

export async function getEventFormats(): Promise<EventFormatInfo[]> {
  return eventFormats;
}

/** Splits events around `today` (ISO date). Upcoming ascending, past descending. */
export async function getEventsSplit(
  today: string,
): Promise<{ upcoming: LiveEvent[]; past: LiveEvent[] }> {
  const all = await getEvents();
  return {
    upcoming: all.filter((e) => e.date >= today),
    past: all.filter((e) => e.date < today).reverse(),
  };
}

// ── Services, career, press, merch ──────────────────────────────────────────

export async function getServices(): Promise<Service[]> {
  return services;
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  return services.find((s) => s.slug === slug);
}

export async function getAchievements(): Promise<Achievement[]> {
  return achievements;
}

export async function getPressQuotes(): Promise<PressQuote[]> {
  return pressQuotes;
}

export async function getPressDocuments(): Promise<PressDocument[]> {
  return pressDocuments;
}

export async function getEpkHighlights(): Promise<string[]> {
  return epkHighlights;
}

export async function getProducts(): Promise<Product[]> {
  return products;
}
