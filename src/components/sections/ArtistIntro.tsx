import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { ScrollMarquee } from "@/components/animation/ScrollMarquee";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Biography, MediaAsset } from "@/types/content";

interface ArtistIntroProps {
  biography: Biography;
  portrait: MediaAsset;
  detail: MediaAsset;
  genres: string[];
}

/** Ivory editorial introduction: a large serif statement set against an offset portrait pair. */
export function ArtistIntro({ biography, portrait, detail, genres }: ArtistIntroProps) {
  return (
    <section data-theme="light" className="relative overflow-hidden" aria-label="The Artist">
      <div className="shell section-y">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <SectionLabel index="01">The Artist</SectionLabel>
            <SplitReveal as="h2" className="t-h2 mt-8 max-w-[15ch] md:mt-12">
              {biography.lede}
            </SplitReveal>

            <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-12">
              <ImageReveal
                media={detail}
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 38vw, 70vw"
                ratio="4 / 5"
                from="left"
                parallax={8}
                className="w-[70%] md:col-span-5 md:w-full"
              />
              <Reveal className="md:col-span-7 md:pt-6">
                <p className="max-w-[46ch] text-muted">{biography.paragraphs[0]}</p>
                <p className="mt-5 max-w-[46ch] text-muted">{biography.paragraphs[2]}</p>
                <ArrowLink href="/about" className="mt-9">
                  Read the full story
                </ArrowLink>
              </Reveal>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pt-28">
            <ImageReveal
              media={portrait}
              sizes="(min-width: 1024px) 32vw, 100vw"
              ratio="2 / 3"
              parallax={10}
            />
          </div>
        </div>

        <Reveal as="dl" stagger className="mt-20 grid grid-cols-2 border-t border-line md:mt-28 lg:grid-cols-4">
          {biography.facts.map((fact) => (
            <div key={fact.label} className="border-b border-line py-7 pr-6 lg:border-b-0">
              <dt className="t-label text-accent">{fact.label}</dt>
              <dd className="t-h3 mt-3 max-w-[16ch]">{fact.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>

      <ScrollMarquee words={genres} className="pb-[var(--spacing-stack)]" />
    </section>
  );
}
