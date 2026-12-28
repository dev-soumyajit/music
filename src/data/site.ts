import type { Biography, PressDocument, PressQuote, Product, SiteSettings } from "@/types/content";

/**
 * Site-wide settings. Every value here is taken from the client's existing
 * website or press kit — see docs/ASSET_INVENTORY.md for sources.
 */
export const siteSettings: SiteSettings = {
  name: "Rob Maletick",
  legalName: "Breaking Ground Entertainment, LLC",
  roles: ["Saxophonist", "Producer", "Engineer", "Clinician"],
  tagline: "The Art of Sound",
  description:
    "International recording artist Rob Maletick — saxophonist, producer, engineer and clinician. Over 30 years of jazz, R&B, gospel and soul, on stage and in the studio.",
  url: "https://www.robmaletickmusic.com",
  // Published on the "Beautiful Daze" one-sheet (2020). Confirm before launch.
  phone: "(703) 867-3224",
  // No public email address exists on the current website.
  email: undefined,
  location: "Washington, D.C. · Maryland · Virginia",
  responseTime: "We reply within 48 hours.",
  // The existing site links only to Wix placeholder profiles; no verified
  // artist social profiles are available yet.
  socials: [],
  streaming: [
    {
      label: "Amazon Music",
      url: "https://amazon.com/Rob-Maletick/e/B000APN8PY",
      platform: "amazon-music",
    },
  ],
  affiliations: [
    { name: "Loudoun Jazz Society", url: "http://www.LoudounJazzSociety.org" },
    { name: "Recording Academy", url: "https://www.recordingacademy.com/" },
    { name: "Antigua Winds", url: "http://www.AntiguaWinds.com" },
    { name: "MusiciansDC", url: "http://www.MusiciansDC.org" },
  ],
  collaborators: [
    "Angie Stone",
    "Crystal Waters",
    "Martha Munizzi",
    "Christian de Mesones",
    "Rob Zinn",
    "Nick Colionne",
    "Donnie McClurkin",
    "The Special Occasions Band",
    "Youthful Spirits",
  ],
};

export const biography: Biography = {
  lede: "For over thirty years, Rob Maletick has used his saxophones to move a room.",
  paragraphs: [
    "International recording artist Rob Maletick has been entertaining audiences for over 30 years. His career is extremely diverse and spans many genres, including jazz, rock, gospel, R&B, country and classical music.",
    "He studied Jazz and Classical Performance at Shenandoah Conservatory in Winchester, Virginia. Since then, Rob has traveled the world with his own band and in support of artists such as Angie Stone, Crystal Waters, Martha Munizzi, Christian de Mesones, Rob Zinn, Nick Colionne, The Special Occasions Band, Youthful Spirits, Donnie McClurkin and many other notable bands and artists.",
    "His most memorable performances have been for Presidents Barack Obama and Bill Clinton at the White House.",
    "In 2022 Rob was honored to appear on the song “Hispanica” by smooth-jazz bassist Christian de Mesones, featuring legend Bob James — which went to number one in the United States on the Billboard jazz chart and made the top ten in Europe. You can hear Rob’s original music on all major streaming platforms.",
  ],
  facts: [
    { label: "On stage", value: "30+ years" },
    { label: "Training", value: "Shenandoah Conservatory" },
    { label: "Honors", value: "Best Emerging Male Artist, 2021 — Indie Music Channel" },
    { label: "Abroad", value: "Japan · Germany · Iceland" },
  ],
};

export const pressQuotes: PressQuote[] = [
  {
    id: "quote-jay-lang",
    quote:
      "If you’ve been sleeping on Rob Maletick you can wake up now. A Hampton Roads fav, he’s got that soulful groove in his music that makes you move yo neck!",
    author: "Jay Lang",
    outlet: "Smooth 88.1 WHOV, Hampton Roads",
  },
  {
    id: "quote-doc-hardy",
    quote:
      "“Beautiful Daze” is a contemporary jazz delight, a beautiful, open and bright smooth jazz melody over a steady, svelte groove. The track displays Rob’s technical and artistic excellence and left me wanting more.",
    author: "Doc Hardy",
    outlet: "Soul on Ice, 89.5 WPKN FM, Bridgeport CT",
  },
];

export const pressDocuments: PressDocument[] = [
  {
    id: "doc-one-sheet",
    title: "Beautiful Daze — One Sheet",
    description: "Release one-sheet with radio quotes and artist summary.",
    href: "/assets/documents/beautiful-daze-one-sheet.pdf",
    fileType: "PDF",
    size: "10.2 MB",
  },
  {
    id: "doc-stage-plot",
    title: "RM Band — Stage Plot & Input List",
    description: "2021 stage plot, 22-channel input list and monitor requirements.",
    href: "/assets/documents/rm-band-2021-stage-plot.pdf",
    fileType: "PDF",
    size: "5.3 MB",
  },
];

export const epkHighlights: string[] = [
  "Performances for two U.S. Presidents at the White House",
  "National tours with EWF Tribute Band, Christian de Mesones, Rob Zinn and his own band",
  "Thousands of private shows",
  "International appearances in Japan, Germany and Iceland",
];

export const products: Product[] = [
  {
    id: "product-redbubble-store",
    slug: "redbubble-store",
    title: "The RM Jazz Store",
    description:
      "Official Rob Maletick merchandise is produced and fulfilled by Redbubble. Browse the full range and order directly from the store.",
    storeName: "Redbubble",
    url: "https://www.redbubble.com/people/rmjazz/shop",
  },
];
