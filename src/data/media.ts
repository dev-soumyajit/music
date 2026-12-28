import manifest from "./generated/image-manifest.json";
import type { MediaAsset, MediaCategory } from "@/types/content";

/**
 * Editorial metadata for every photograph migrated from the client's site.
 * Pixel data (src, dimensions, blur placeholder) comes from the generated
 * manifest written by scripts/optimize-assets.mjs.
 *
 * Captions describe only what is visible or documented (venue signage,
 * captions baked into the photograph). People other than Rob are not named
 * unless the source names them.
 */
interface MediaMeta {
  alt: string;
  caption?: string;
  credit?: string;
  category: MediaCategory;
  /** Excluded from the public gallery (crops, covers). */
  hidden?: boolean;
}

const meta: Record<string, MediaMeta> = {
  "live-tenor-spotlight": {
    alt: "Rob Maletick playing tenor saxophone on stage under a violet spotlight",
    caption: "Tenor, in the light",
    credit: "Vince Chapman Jr. / Prime Imagez Photography",
    category: "live",
  },
  "hero-wide": {
    alt: "Rob Maletick playing tenor saxophone on stage under a violet spotlight",
    credit: "Vince Chapman Jr. / Prime Imagez Photography",
    category: "live",
    hidden: true,
  },
  "live-tenor-profile": {
    alt: "Rob Maletick in profile playing tenor saxophone, lit in magenta",
    caption: "In profile",
    credit: "Tarsha Fitzgerald Productions",
    category: "live",
  },
  "live-soprano-blue": {
    alt: "Rob Maletick playing soprano saxophone against a blue stage screen",
    caption: "Soprano under blue",
    category: "live",
  },
  "stage-bethesda-blues-jazz": {
    alt: "A full band on stage at Bethesda Blues & Jazz Supper Club, seen from the audience",
    caption: "Bethesda Blues & Jazz Supper Club",
    category: "live",
  },
  "live-blues-alley": {
    alt: "Rob Maletick laughing on stage with a vocalist at Blues Alley",
    caption: "Blues Alley, Washington D.C.",
    category: "live",
  },
  "live-blues-alley-sepia": {
    alt: "Sepia photograph of Rob Maletick soloing with a band at Blues Alley",
    caption: "Blues Alley, in sepia",
    credit: "BnP cubed",
    category: "live",
  },
  "live-capsule-stage": {
    alt: "A band performing on a stage washed in purple light before a large projection",
    caption: "Full band, full colour",
    category: "live",
  },
  "live-trio-stage": {
    alt: "Rob Maletick on saxophone beside a guitarist and bassist on a concert stage",
    caption: "Front line",
    category: "live",
  },
  "live-outdoor-festival": {
    alt: "Rob Maletick with a band on an outdoor festival stage in front of a crowd",
    caption: "Festival afternoon",
    category: "live",
  },
  "live-club-tenor": {
    alt: "Rob Maletick playing tenor saxophone in a club alongside a vocalist and bassist",
    caption: "Club date",
    category: "live",
  },
  "live-2-silos": {
    alt: "Rob Maletick leaning back into a tenor saxophone solo on an outdoor stage with an American flag backdrop",
    caption: "2 Silos Brewing Co.",
    category: "live",
  },
  "portrait-sax-foreground": {
    alt: "Portrait of Rob Maletick looking past the keys of his saxophone, held toward the camera",
    caption: "Through the horn",
    category: "portraits",
  },
  "portrait-soprano-closeup": {
    alt: "Close portrait of Rob Maletick with a soprano saxophone, lit against black",
    caption: "Soprano study",
    category: "portraits",
  },
  "portrait-steps-tenor": {
    alt: "Rob Maletick seated on stone steps holding a tenor saxophone",
    caption: "On the steps",
    credit: "Prime Imagez Photography",
    category: "portraits",
  },
  "portrait-rock-tenor": {
    alt: "Rob Maletick leaning against a boulder with his tenor saxophone",
    caption: "Portrait with tenor",
    category: "portraits",
  },
  "white-house-holidays-2015": {
    alt: "Rob Maletick with a quintet in a formal room at the White House, captioned Holidays at the White House, 12.12.15",
    caption: "Holidays at the White House — December 12, 2015",
    category: "moments",
  },
  "band-old-ox-brewery": {
    alt: "Rob Maletick and six bandmates posing on stage at Old Ox Brewery",
    caption: "After the set, Old Ox Brewery",
    category: "moments",
  },
  "group-keystone-korner": {
    alt: "Rob Maletick with a group of musicians in front of a step-and-repeat banner",
    caption: "With the band",
    category: "moments",
  },
  "backstage-meeting": {
    alt: "Rob Maletick standing with a fellow musician on a theatre stage",
    caption: "On stage, after hours",
    category: "moments",
  },
  "pavilion-portrait": {
    alt: "Rob Maletick holding his tenor saxophone beside a colleague at an open-air pavilion concert",
    caption: "At the pavilion",
    category: "moments",
  },
  "orchestra-soloist": {
    alt: "Rob Maletick playing soprano saxophone as soloist in front of a seated orchestra under a timber pavilion",
    caption: "Soloist with orchestra",
    category: "moments",
  },
  "early-days": {
    alt: "An early photograph of Rob Maletick with a fellow musician against a blue wall",
    caption: "Early days",
    category: "moments",
  },
  "av-general-session": {
    alt: "A large conference general session with multiple projection screens and a full audience",
    caption: "General session — video, lighting, audio",
    category: "production",
  },
  "av-monitor-world": {
    alt: "Digital mixing consoles at the side of a stage looking out to a lit set",
    caption: "Monitor world",
    category: "production",
  },
  "av-ballroom-stage": {
    alt: "A stage with band backline and lighting trees set in a hotel ballroom",
    caption: "Ballroom stage, ready for doors",
    category: "production",
  },
  "cover-beautiful-daze": {
    alt: "Beautiful Daze single cover: Rob Maletick seated on steps with his saxophone",
    category: "portraits",
    hidden: true,
  },
};

type ManifestImage = { src: string; width: number; height: number; blurDataURL: string };
const images = manifest.images as Record<string, ManifestImage>;

export const mediaAssets: MediaAsset[] = Object.entries(meta).map(([id, m]) => {
  const file = images[id];
  if (!file) throw new Error(`Missing optimized image for "${id}". Run: npm run assets`);
  return {
    id,
    src: file.src,
    width: file.width,
    height: file.height,
    blurDataURL: file.blurDataURL,
    alt: m.alt,
    caption: m.caption,
    credit: m.credit,
    category: m.category,
    authorization: "client-published",
  };
});

export const hiddenFromGallery = new Set(
  Object.entries(meta)
    .filter(([, m]) => m.hidden)
    .map(([id]) => id),
);

/** Curated gallery running order — alternates orientation and subject. */
export const galleryOrder: string[] = [
  "live-tenor-profile",
  "stage-bethesda-blues-jazz",
  "portrait-sax-foreground",
  "live-blues-alley",
  "white-house-holidays-2015",
  "live-soprano-blue",
  "live-capsule-stage",
  "portrait-steps-tenor",
  "av-general-session",
  "live-blues-alley-sepia",
  "orchestra-soloist",
  "live-2-silos",
  "portrait-soprano-closeup",
  "band-old-ox-brewery",
  "live-tenor-spotlight",
  "av-monitor-world",
  "live-trio-stage",
  "backstage-meeting",
  "live-outdoor-festival",
  "portrait-rock-tenor",
  "av-ballroom-stage",
  "live-club-tenor",
  "group-keystone-korner",
  "pavilion-portrait",
  "early-days",
];

export const galleryCategories: { id: MediaCategory; label: string }[] = [
  { id: "live", label: "Live" },
  { id: "portraits", label: "Portraits" },
  { id: "moments", label: "Moments" },
  { id: "production", label: "Production" },
];

export const brandAssets = manifest.branding as {
  full: { src: string; width: number; height: number };
  mark: { src: string; width: number; height: number };
};
