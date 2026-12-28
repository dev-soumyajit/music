import type { Metadata } from "next";
import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { PageHero } from "@/components/layout/PageHero";
import { TransitionLink } from "@/components/layout/PageTransition";
import { CoverArt } from "@/components/music/CoverArt";
import { PlayButton } from "@/components/music/PlayButton";
import { TrackList } from "@/components/music/TrackList";
import { ContactSection } from "@/components/sections/ContactSection";
import { PressQuotes } from "@/components/sections/PressQuotes";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn, pad2 } from "@/lib/utils";
import {
  getMedia,
  getPlayableTracks,
  getPressQuotes,
  getReleases,
  getSiteSettings,
  getTracksForRelease,
} from "@/services/content";
import type { Release } from "@/types/content";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Listen to Rob Maletick — Beautiful Daze, selections from Back Home and the Billboard number one Hispanica.",
};

const KIND_LABEL: Record<Release["kind"], string> = {
  single: "Single",
  album: "Album",
  appearance: "Guest appearance",
};

export default async function MusicPage() {
  const [settings, releases, playable, quotes] = await Promise.all([
    getSiteSettings(),
    getReleases(),
    getPlayableTracks(),
    getPressQuotes(),
  ]);

  const items = await Promise.all(
    releases.map(async (release) => ({
      release,
      cover: release.coverId ? await getMedia(release.coverId) : undefined,
      playable: (await getTracksForRelease(release.id)).find((t) => t.audioSrc),
    })),
  );

  const subtitles = Object.fromEntries(
    playable.map((t) => {
      const release = releases.find((r) => r.id === t.releaseId);
      return [t.id, release ? `${release.title} · ${release.year}` : ""];
    }),
  );

  return (
    <>
      <PageHero
        label="The Music"
        title="The music"
        intro="Rob’s music has been enjoyed by hundreds of thousands of people all over the world. From Japan to Germany, Iceland, South Africa and Brazil, his solo recordings have been featured on radio and television — and in live concerts too."
      />

      <section data-theme="dark" aria-labelledby="releases-heading">
        <div className="shell pb-[var(--spacing-section)]">
          <h2 id="releases-heading" className="sr-only">
            Releases
          </h2>
          <ol className="space-y-[var(--spacing-section)]">
            {items.map(({ release, cover, playable: first }, i) => (
              <li key={release.id} className="grid-12 items-center gap-y-10">
                <Reveal
                  className={cn(
                    "col-span-12 md:col-span-6 lg:col-span-5",
                    i % 2 === 1 && "md:order-2 md:col-start-7 lg:col-start-8",
                  )}
                >
                  <TransitionLink
                    href={`/music/${release.slug}`}
                    aria-label={`${release.title} — view release`}
                    className="group block overflow-hidden"
                  >
                    <CoverArt
                      title={release.title}
                      meta={[release.year, release.label ?? release.artist].join(" · ")}
                      cover={cover ? { src: cover.src, blurDataURL: cover.blurDataURL, alt: cover.alt } : undefined}
                      sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                      priority={i === 0}
                      className="transition-transform duration-[1400ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                    />
                  </TransitionLink>
                </Reveal>
                <div
                  className={cn(
                    "col-span-12 md:col-span-5",
                    i % 2 === 1 ? "md:order-1 md:col-start-1 lg:col-start-2" : "md:col-start-8",
                  )}
                >
                  <p className="t-label flex items-center gap-4 text-accent">
                    <span className="t-numeral text-muted">{pad2(i + 1)}</span>
                    {KIND_LABEL[release.kind]} · {release.year}
                  </p>
                  <SplitReveal as="h3" className="t-h1 mt-5">
                    {release.title}
                  </SplitReveal>
                  {release.kind === "appearance" ? (
                    <p className="mt-3 font-serif text-xl italic text-muted">{release.artist}</p>
                  ) : null}
                  <Reveal>
                    <p className="mt-7 max-w-[42ch] text-muted">{release.summary}</p>
                    <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-6">
                      {first ? <PlayButton trackId={first.id} trackTitle={first.title} /> : null}
                      <ArrowLink href={`/music/${release.slug}`}>View release</ArrowLink>
                    </div>
                  </Reveal>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-theme="light" aria-labelledby="listen-heading">
        <div className="shell section-y">
          <div className="grid-12 gap-y-12">
            <div className="col-span-12 lg:col-span-4">
              <SectionLabel>Listen now</SectionLabel>
              <SplitReveal as="h2" className="t-h2 mt-8">
                Full tracks, on this site
              </SplitReveal>
              <span id="listen-heading" className="sr-only">
                Listen now
              </span>
              <Reveal>
                <p className="mt-6 max-w-[38ch] text-muted">
                  Enjoy a few of Rob’s original songs here. The player stays with you as you move
                  around the site.
                </p>
                <ul className="mt-8 flex flex-col items-start gap-4">
                  {settings.streaming.map((link) => (
                    <li key={link.url}>
                      <ArrowLink href={link.url} external>
                        {link.label}
                      </ArrowLink>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6">
              <TrackList tracks={playable} subtitles={subtitles} numbering="position" />
            </Reveal>
          </div>
        </div>
      </section>

      <PressQuotes quotes={quotes} theme="dark" />
      <ContactSection />
    </>
  );
}
