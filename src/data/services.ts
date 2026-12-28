import type { Service } from "@/types/content";

/**
 * Services. "Audio-Visual Production" is taken from the dedicated page on the
 * existing website. The other three are derived from the roles the site
 * states (saxophonist, producer, engineer, clinician), the performance
 * formats on the Appearances page and the contact page ("concerts, clinics,
 * interviews"). They deliberately avoid claims the source does not make —
 * expanded copy is listed as missing content in docs/ASSET_INVENTORY.md.
 */
export const services: Service[] = [
  {
    id: "service-live-performance",
    slug: "live-performance",
    title: "Live Performance",
    tagline: "From a single horn to the full band.",
    summary:
      "Rob is available for your event or concert — as a soloist, a duo, with the RM Band or with Jazz Infuzion.",
    description: [
      "Rob is available for your event or concert. Performance highlights include events for two U.S. Presidents, national tours with EWF Tribute Band, Christian de Mesones, Rob Zinn and his own band, and thousands of private shows — as well as performances in Japan, Germany and Iceland.",
      "Choose the format that suits the room. Pricing and Rob’s rider are available on request, and the stage plot and input list can be downloaded from the press kit.",
    ],
    capabilities: [
      "Solo — Rob with tracks",
      "Duo — Rob with a pianist",
      "RM Band — Rob with his band",
      "Jazz Infuzion — Rob with the Jazz Infuzion band",
    ],
    imageId: "live-capsule-stage",
    secondaryImageIds: ["live-trio-stage", "band-old-ox-brewery"],
    inquiryType: "booking",
  },
  {
    id: "service-audio-visual-production",
    slug: "audio-visual-production",
    title: "Audio-Visual Production",
    tagline: "Dynamic video. Stunning lighting. Crisp, clean audio.",
    summary:
      "Rob Maletick Productions has provided high-quality audio-visual services to discerning clients for over 20 years.",
    description: [
      "Rob Maletick Productions has been providing high-quality audio-visual services to discerning clients for over 20 years.",
      "Focusing on dynamic video, stunning lighting and crisp, clean audio, we have helped to produce remarkable events and meetings for all our clients.",
    ],
    capabilities: ["Video", "Lighting", "Audio", "Events & meetings"],
    clients: [
      "The National Association of CEOs",
      "The White House",
      "Appian Software",
      "Valo Park Conference Center and Business Park",
      "Air Line Pilots Association, Int’l",
      "The National Conference Center",
      "The Barns at Wolf Trap",
      "Miranda Curtis — Stellar and Dove Award nominee",
      "The Special Occasions Band",
      "Bree Ivey Ensemble",
    ],
    imageId: "av-general-session",
    secondaryImageIds: ["av-monitor-world", "av-ballroom-stage"],
    inquiryType: "production",
  },
  {
    id: "service-recording-production",
    slug: "recording-production",
    title: "Recording & Production",
    tagline: "A producer’s ear and an engineer’s hands.",
    summary:
      "Beyond the horn, Rob works as a producer and engineer — bringing three decades of stage and studio experience to recorded music.",
    description: [
      "Rob is a saxophonist, producer and engineer. His own recordings have been featured on radio and television around the world, and his saxophone can be heard on releases by other artists — including the Billboard number one “Hispanica”.",
      "Get in touch to talk about your recording, a session saxophone part or a production project.",
    ],
    capabilities: ["Session saxophone", "Production", "Engineering"],
    imageId: "live-soprano-blue",
    secondaryImageIds: ["live-club-tenor"],
    inquiryType: "production",
  },
  {
    id: "service-clinics-education",
    slug: "clinics-education",
    title: "Clinics & Education",
    tagline: "Passing it on.",
    summary:
      "A conservatory-trained clinician, Rob accepts requests for clinics alongside concerts and interviews.",
    description: [
      "Rob studied Jazz and Classical Performance at Shenandoah Conservatory, and has spent more than thirty years performing across jazz, rock, gospel, R&B, country and classical music. As a clinician he shares that experience with students and ensembles.",
      "Send a request for a clinic and we will reply within 48 hours.",
    ],
    capabilities: ["Clinics", "Guest soloist appearances", "Interviews"],
    imageId: "orchestra-soloist",
    secondaryImageIds: ["pavilion-portrait"],
    inquiryType: "clinic",
  },
];
