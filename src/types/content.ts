/**
 * Content models.
 *
 * These types are the contract between the data layer (src/services) and the
 * presentation layer (src/components). Phase 2 will back them with Prisma
 * models; field names are chosen so they can map 1:1 to database columns.
 */

export type ID = string;
export type Slug = string;
/** ISO-8601 calendar date, e.g. "2026-03-28". */
export type ISODate = string;

export type AuthorizationStatus =
  /** Published by the client on their own website / press kit. */
  | "client-published"
  /** Needs explicit confirmation from the client before launch. */
  | "needs-confirmation";

export type MediaCategory = "live" | "portraits" | "moments" | "production";

export interface MediaAsset {
  id: ID;
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
  alt: string;
  caption?: string;
  /** Photographer / studio credit, shown wherever the image is featured. */
  credit?: string;
  category: MediaCategory;
  authorization: AuthorizationStatus;
}

export type StreamingPlatform =
  | "amazon-music"
  | "spotify"
  | "apple-music"
  | "youtube"
  | "bandcamp"
  | "other";

export interface ExternalLink {
  label: string;
  url: string;
  platform?: StreamingPlatform;
}

export interface Track {
  id: ID;
  slug: Slug;
  title: string;
  artist: string;
  releaseId: ID;
  trackNumber?: number;
  /** Seconds. */
  duration?: number;
  composer?: string;
  /** Self-hosted, client-authorized audio. Absent when no file is available. */
  audioSrc?: string;
}

export type ReleaseKind = "single" | "album" | "appearance";

export interface Release {
  id: ID;
  slug: Slug;
  title: string;
  kind: ReleaseKind;
  /** Primary credited artist (differs from Rob for guest appearances). */
  artist: string;
  year: number;
  releaseDate?: ISODate;
  label?: string;
  producer?: string;
  summary: string;
  description: string[];
  /** Media asset id of the official cover. Absent → typographic plate. */
  coverId?: ID;
  credits?: { role: string; name: string }[];
  highlights?: string[];
  links: ExternalLink[];
  /** Tracks we hold; may be a partial listing of the full release. */
  trackIds: ID[];
  tracklistComplete: boolean;
}

export type EventFormat =
  | "solo"
  | "duo"
  | "rm-band"
  | "jazz-infuzion"
  | "guest"
  | "tribute";

export interface LiveEvent {
  id: ID;
  date: ISODate;
  /** Local start time as published, e.g. "8:00 PM". */
  time?: string;
  title: string;
  format: EventFormat;
  /** Ensemble or artist Rob appears with, when not leading. */
  withAct?: string;
  venue?: string;
  city: string;
  region: string;
  isPrivate: boolean;
  ticketUrl?: string;
}

export interface EventFormatInfo {
  id: EventFormat;
  label: string;
  description: string;
}

export interface Service {
  id: ID;
  slug: Slug;
  title: string;
  /** Short editorial line used on index layouts. */
  tagline: string;
  summary: string;
  description: string[];
  capabilities: string[];
  clients?: string[];
  imageId: ID;
  secondaryImageIds?: ID[];
  /** Pre-selects the inquiry type on the contact form. */
  inquiryType: InquiryType;
}

export interface Product {
  id: ID;
  slug: Slug;
  title: string;
  description: string;
  storeName: string;
  url: string;
}

export interface Achievement {
  id: ID;
  /** Display label for the chapter, e.g. "2022" or "The White House". */
  marker: string;
  title: string;
  body: string;
  imageId: ID;
}

export interface PressQuote {
  id: ID;
  quote: string;
  author: string;
  outlet: string;
}

export interface PressDocument {
  id: ID;
  title: string;
  description: string;
  href: string;
  fileType: "PDF";
  /** Human-readable size, e.g. "10.2 MB". */
  size: string;
}

export interface Affiliation {
  name: string;
  url: string;
}

export type InquiryType = "booking" | "production" | "clinic" | "press" | "general";

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteSettings {
  name: string;
  legalName: string;
  roles: string[];
  tagline: string;
  description: string;
  url: string;
  phone?: string;
  email?: string;
  location: string;
  responseTime: string;
  socials: ExternalLink[];
  streaming: ExternalLink[];
  affiliations: Affiliation[];
  collaborators: string[];
}

export interface Biography {
  lede: string;
  paragraphs: string[];
  facts: { label: string; value: string }[];
}
