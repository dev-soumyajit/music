import type { Release, Track } from "@/types/content";

/**
 * Discography.
 *
 * Only releases that can be verified from the client's own material are
 * listed: the "Beautiful Daze" one-sheet, the audio hosted on the existing
 * website (ID3 tags name the album "Back Home", 2006, C.A.R. Records) and the
 * biography ("Hispanica"). The existing site mentions "three solo recordings";
 * the remaining titles are documented as missing content in
 * docs/ASSET_INVENTORY.md.
 */
export const tracks: Track[] = [
  {
    id: "track-beautiful-daze",
    slug: "beautiful-daze",
    title: "Beautiful Daze",
    artist: "Rob Maletick",
    releaseId: "release-beautiful-daze",
    trackNumber: 1,
    duration: 245,
    audioSrc: "/assets/music/beautiful-daze.mp3",
  },
  {
    id: "track-give-it-back",
    slug: "give-it-back",
    title: "Give It Back",
    artist: "Rob Maletick",
    releaseId: "release-back-home",
    trackNumber: 2,
    duration: 285,
    audioSrc: "/assets/music/give-it-back.mp3",
  },
  {
    id: "track-trafalgar-square",
    slug: "trafalgar-square",
    title: "Trafalgar Square",
    artist: "Rob Maletick",
    releaseId: "release-back-home",
    trackNumber: 6,
    duration: 359,
    audioSrc: "/assets/music/trafalgar-square.mp3",
  },
  {
    id: "track-h-flat",
    slug: "h-flat",
    title: "H Flat",
    artist: "Rob Maletick",
    releaseId: "release-back-home",
    trackNumber: 9,
    duration: 297,
    composer: "Glenn Douglas",
    audioSrc: "/assets/music/h-flat.mp3",
  },
];

const listen = [
  {
    label: "Amazon Music",
    url: "https://amazon.com/Rob-Maletick/e/B000APN8PY",
    platform: "amazon-music" as const,
  },
];

export const releases: Release[] = [
  {
    id: "release-beautiful-daze",
    slug: "beautiful-daze",
    title: "Beautiful Daze",
    kind: "single",
    artist: "Rob Maletick",
    year: 2020,
    releaseDate: "2020-10-26",
    producer: "Preston Glass",
    summary: "An upbeat return to the spotlight, produced by hitmaker Preston Glass.",
    description: [
      "“Beautiful Daze” marks Rob’s return to being a solo artist after taking time off to support other artists — you might have seen him performing with Rob Zinn, Christian de Mesones, Kevin Howard and the band Phaze II.",
      "Produced by hitmaker Preston Glass, it is an upbeat song that makes everyone want to dance. Rob hopes the song inspires everyone to stay positive.",
    ],
    coverId: "cover-beautiful-daze",
    credits: [
      { role: "Saxophone", name: "Rob Maletick" },
      { role: "Producer", name: "Preston Glass" },
    ],
    links: listen,
    trackIds: ["track-beautiful-daze"],
    tracklistComplete: true,
  },
  {
    id: "release-back-home",
    slug: "back-home",
    title: "Back Home",
    kind: "album",
    artist: "Rob Maletick",
    year: 2006,
    label: "C.A.R. Records",
    summary: "A full-length set of original contemporary jazz — groove first, melody always.",
    description: [
      "Released on C.A.R. Records in 2006, “Back Home” is one of Rob’s solo recordings, heard on radio and television and in live concerts from Japan to Germany, Iceland, South Africa and Brazil.",
      "Three selections from the album are available to hear in full here.",
    ],
    credits: [{ role: "Saxophone", name: "Rob Maletick" }],
    links: listen,
    trackIds: ["track-give-it-back", "track-trafalgar-square", "track-h-flat"],
    tracklistComplete: false,
  },
  {
    id: "release-hispanica",
    slug: "hispanica",
    title: "Hispanica",
    kind: "appearance",
    artist: "Christian de Mesones feat. Bob James",
    year: 2022,
    summary: "Rob’s saxophone on a Billboard number one.",
    description: [
      "In 2022 Rob was honored to appear on “Hispanica” by smooth-jazz bassist Christian de Mesones, featuring legend Bob James.",
      "The song went to number one in the United States on the Billboard jazz chart and made the top ten in Europe.",
    ],
    credits: [
      { role: "Artist", name: "Christian de Mesones" },
      { role: "Featuring", name: "Bob James" },
      { role: "Saxophone", name: "Rob Maletick" },
    ],
    highlights: ["No. 1 — Billboard jazz chart (U.S.)", "Top 10 in Europe"],
    links: [],
    trackIds: [],
    tracklistComplete: false,
  },
];
