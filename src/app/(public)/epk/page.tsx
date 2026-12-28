import type { Metadata } from "next";
import { Download } from "lucide-react";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { PressQuotes } from "@/components/sections/PressQuotes";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { pad2 } from "@/lib/utils";
import {
  getBiography,
  getEpkHighlights,
  getMedia,
  getMediaMany,
  getPressDocuments,
  getPressQuotes,
  getSiteSettings,
} from "@/services/content";

export const metadata: Metadata = {
  title: "Press Kit",
  description:
    "Electronic press kit for Rob Maletick — performance highlights, biography, radio quotes, stage plot and input list.",
};

export default async function EpkPage() {
  const [settings, biography, highlights, documents, quotes, heroImage, photos] = await Promise.all([
    getSiteSettings(),
    getBiography(),
    getEpkHighlights(),
    getPressDocuments(),
    getPressQuotes(),
    getMedia("portrait-steps-tenor"),
    getMediaMany(["live-soprano-blue", "live-blues-alley", "live-capsule-stage"]),
  ]);

  return (
    <>
      <PageHero
        variant="split"
        label="Electronic press kit"
        title="Press kit"
        intro="Rob is available for your event or concert. Please contact us for pricing and Rob’s rider."
        media={heroImage}
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <ArrowLink href="/contact?type=booking" variant="solid">
            Request pricing &amp; rider
          </ArrowLink>
        </div>
      </PageHero>

      <section data-theme="light" aria-labelledby="highlights-heading">
        <div className="shell section-y">
          <div className="grid-12 gap-y-12">
            <div className="col-span-12 lg:col-span-4">
              <SectionLabel>Performance highlights</SectionLabel>
              <SplitReveal as="h2" className="t-h2 mt-8">
                At a glance
              </SplitReveal>
              <span id="highlights-heading" className="sr-only">
                Performance highlights
              </span>
            </div>
            <Reveal as="ol" stagger className="col-span-12 border-t border-line lg:col-span-7 lg:col-start-6">
              {highlights.map((highlight, i) => (
                <li key={highlight} className="flex items-baseline gap-6 border-b border-line py-7">
                  <span className="t-numeral text-sm text-accent">{pad2(i + 1)}</span>
                  <span className="t-h3">{highlight}</span>
                </li>
              ))}
            </Reveal>
          </div>

          <div className="grid-12 mt-[var(--spacing-stack)] gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <SectionLabel>Short biography</SectionLabel>
            </div>
            <Reveal className="col-span-12 space-y-5 lg:col-span-7 lg:col-start-6">
              {biography.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "t-lede" : "text-muted"}>
                  {p}
                </p>
              ))}
              <p className="t-label !mt-8 text-accent">{settings.roles.join(" · ")}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section data-theme="dark" aria-labelledby="downloads-heading">
        <div className="shell section-y">
          <SectionLabel>Downloads</SectionLabel>
          <SplitReveal as="h2" className="t-h1 mt-8">
            Technical &amp; press
          </SplitReveal>
          <span id="downloads-heading" className="sr-only">
            Downloads
          </span>
          <Reveal as="ul" stagger className="mt-14 border-t border-line">
            {documents.map((doc) => (
              <li key={doc.id} className="border-b border-line">
                <a
                  href={doc.href}
                  download
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-8 md:grid-cols-12"
                >
                  <span className="t-h3 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:translate-x-3 md:col-span-5">
                    {doc.title}
                  </span>
                  <span className="col-start-1 text-sm text-muted md:col-span-4 md:col-start-auto">{doc.description}</span>
                  <span className="t-label col-start-1 text-muted md:col-span-2 md:col-start-auto">
                    {doc.fileType} · {doc.size}
                  </span>
                  <span className="col-start-2 row-span-3 row-start-1 flex h-12 w-12 items-center justify-center justify-self-end rounded-full border border-line transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-surface md:col-span-1 md:col-start-auto md:row-span-1 md:row-start-auto">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">Download</span>
                  </span>
                </a>
              </li>
            ))}
          </Reveal>

          <div className="mt-[var(--spacing-stack)] grid-12 items-start gap-y-8">
            {photos.map((photo, i) => (
              <ImageReveal
                key={photo.id}
                media={photo}
                sizes="(min-width: 768px) 33vw, 100vw"
                ratio={i === 0 ? "4 / 5" : "4 / 3"}
                from={i === 1 ? "bottom" : i === 0 ? "left" : "right"}
                parallax={6}
                showCredit
                className={
                  i === 0
                    ? "col-span-12 md:col-span-4"
                    : i === 1
                      ? "col-span-12 md:col-span-4 md:mt-28"
                      : "col-span-12 md:col-span-4 md:mt-10"
                }
              />
            ))}
          </div>
          <div className="mt-10">
            <ArrowLink href="/gallery">More photographs</ArrowLink>
          </div>
        </div>
      </section>

      <PressQuotes quotes={quotes} theme="light" label="What radio says" />
      <ContactSection />
    </>
  );
}
