import type { Metadata } from "next";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { ScrollMarquee } from "@/components/animation/ScrollMarquee";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { PressQuotes } from "@/components/sections/PressQuotes";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { pad2 } from "@/lib/utils";
import {
  getAchievements,
  getBiography,
  getMedia,
  getPressQuotes,
  getSiteSettings,
} from "@/services/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of saxophonist Rob Maletick — Shenandoah Conservatory, thirty years of touring, performances at the White House and a Billboard number one.",
};

export default async function AboutPage() {
  const [settings, biography, achievements, quotes, heroImage, bandImage, sepia] = await Promise.all([
    getSiteSettings(),
    getBiography(),
    getAchievements(),
    getPressQuotes(),
    getMedia("live-tenor-profile"),
    getMedia("band-old-ox-brewery"),
    getMedia("portrait-rock-tenor"),
  ]);

  const [opening, ...paragraphs] = biography.paragraphs;

  return (
    <>
      <PageHero
        variant="split"
        label="About"
        title="The story"
        intro={biography.lede}
        media={heroImage}
      />

      <section data-theme="light" aria-label="Biography">
        <div className="shell section-y">
          <div className="grid-12 gap-y-14">
            <div className="col-span-12 lg:col-span-7">
              <SectionLabel>Biography</SectionLabel>
              <SplitReveal as="p" className="t-h3 mt-8">
                {opening}
              </SplitReveal>
              <Reveal stagger className="mt-12 grid gap-8 md:grid-cols-2 md:gap-10">
                {paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="text-muted">
                    {p}
                  </p>
                ))}
              </Reveal>
            </div>
            <div className="col-span-8 col-start-3 lg:col-span-4 lg:col-start-9 lg:pt-24">
              <ImageReveal media={sepia} sizes="(min-width: 1024px) 32vw, 66vw" ratio="4 / 5" parallax={8} from="right" />
            </div>
          </div>

          <Reveal as="dl" stagger className="mt-20 grid grid-cols-2 border-t border-line lg:grid-cols-4">
            {biography.facts.map((fact) => (
              <div key={fact.label} className="border-b border-line py-7 pr-6 lg:border-b-0">
                <dt className="t-label text-accent">{fact.label}</dt>
                <dd className="t-h3 mt-3 max-w-[16ch]">{fact.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section data-theme="dark" aria-labelledby="stages-heading" className="overflow-hidden">
        <div className="shell pt-[var(--spacing-section)]">
          <SectionLabel>Shared stages</SectionLabel>
          <h2 id="stages-heading" className="sr-only">
            Artists Rob has supported
          </h2>
          <Reveal as="ul" stagger y={24} className="mt-10 flex flex-wrap gap-x-[0.5em] gap-y-1 font-serif text-[clamp(1.9rem,5vw,5rem)] leading-[1.12] tracking-tight">
            {settings.collaborators.map((name, i) => (
              <li key={name} className={i % 2 === 1 ? "italic text-accent" : undefined}>
                {name}
                {i < settings.collaborators.length - 1 ? <span className="text-muted"> /</span> : null}
              </li>
            ))}
          </Reveal>
          <p className="mt-8 max-w-[52ch] text-muted">
            …and many other notable bands and artists, alongside his own band.
          </p>
        </div>
        <div className="shell py-[var(--spacing-stack)]">
          <ImageReveal media={bandImage} sizes="100vw" ratio="21 / 9" parallax={10} imageClassName="object-[50%_30%]" />
          <p className="t-label mt-4 text-muted">{bandImage.caption}</p>
        </div>
        <ScrollMarquee words={settings.roles} direction="right" className="pb-[var(--spacing-stack)]" />
      </section>

      <section data-theme="light" aria-labelledby="milestones-heading">
        <div className="shell section-y">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <SectionLabel>Milestones</SectionLabel>
              <SplitReveal as="h2" className="t-h2 mt-8">
                A career in six movements
              </SplitReveal>
              <span id="milestones-heading" className="sr-only">
                Milestones
              </span>
            </div>
            <Reveal as="ol" stagger className="col-span-12 border-t border-line lg:col-span-7 lg:col-start-6">
              {achievements.map((a, i) => (
                <li key={a.id} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line py-8 md:grid-cols-[4rem_12rem_1fr] md:gap-x-8">
                  <span className="t-numeral text-sm text-accent">{pad2(i + 1)}</span>
                  <span className="t-label pt-0.5 text-muted max-md:col-start-2">{a.marker}</span>
                  <span className="max-md:col-start-2 max-md:mt-3">
                    <span className="t-h3 block">{a.title}</span>
                    <span className="mt-3 block text-muted">{a.body}</span>
                  </span>
                </li>
              ))}
            </Reveal>
          </div>

          <div className="mt-20 border-t border-line pt-10">
            <p className="t-label text-accent">Affiliations</p>
            <ul className="mt-6 flex flex-wrap gap-x-12 gap-y-4">
              {settings.affiliations.map((a) => (
                <li key={a.url}>
                  <ArrowLink href={a.url} external>
                    {a.name}
                  </ArrowLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PressQuotes quotes={quotes} theme="dark" />
      <ContactSection />
    </>
  );
}
