import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { TransitionLink } from "@/components/layout/PageTransition";
import { CoverArt } from "@/components/music/CoverArt";
import { TrackList } from "@/components/music/TrackList";
import { ContactSection } from "@/components/sections/ContactSection";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { formatLongDate } from "@/lib/utils";
import { getMedia, getReleaseBySlug, getReleases, getTracksForRelease } from "@/services/content";
import type { Release } from "@/types/content";

const KIND_LABEL: Record<Release["kind"], string> = {
  single: "Single",
  album: "Album",
  appearance: "Guest appearance",
};

export async function generateStaticParams() {
  return (await getReleases()).map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/music/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const release = await getReleaseBySlug(slug);
  if (!release) return {};
  return {
    title: `${release.title} (${release.year})`,
    description: release.summary,
  };
}

export default async function ReleasePage({ params }: PageProps<"/music/[slug]">) {
  const { slug } = await params;
  const release = await getReleaseBySlug(slug);
  if (!release) notFound();

  const [tracks, cover, all] = await Promise.all([
    getTracksForRelease(release.id),
    release.coverId ? getMedia(release.coverId) : undefined,
    getReleases(),
  ]);
  const position = all.findIndex((r) => r.id === release.id);
  const next = all[(position + 1) % all.length];

  const facts = [
    { label: "Format", value: KIND_LABEL[release.kind] },
    {
      label: "Released",
      value: release.releaseDate ? formatLongDate(release.releaseDate) : String(release.year),
    },
    release.label ? { label: "Label", value: release.label } : null,
    release.producer ? { label: "Producer", value: release.producer } : null,
  ].filter((f): f is { label: string; value: string } => f !== null);

  return (
    <>
      <section data-theme="dark">
        <div className="shell grid-12 gap-y-12 pb-[var(--spacing-section)] pt-36 md:pt-44">
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <div className="md:sticky md:top-28">
              <Reveal immediate>
                <CoverArt
                  title={release.title}
                  meta={[release.year, release.label ?? release.artist].join(" · ")}
                  cover={cover ? { src: cover.src, blurDataURL: cover.blurDataURL, alt: cover.alt } : undefined}
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                  priority
                />
              </Reveal>
              {release.links.length > 0 ? (
                <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                  {release.links.map((link) => (
                    <li key={link.url}>
                      <ArrowLink href={link.url} external>
                        {link.label}
                      </ArrowLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-6 lg:col-start-7">
            <Reveal immediate>
              <TransitionLink href="/music" className="t-label link-wipe text-muted">
                ← All music
              </TransitionLink>
              <SectionLabel className="mt-10">
                {KIND_LABEL[release.kind]} · {release.year}
              </SectionLabel>
            </Reveal>
            <SplitReveal as="h1" immediate className="t-h1 mt-6">
              {release.title}
            </SplitReveal>
            <p className="mt-4 font-serif text-2xl italic text-muted">{release.artist}</p>

            <Reveal immediate delay={0.4} className="mt-10 space-y-5">
              {release.description.map((p, i) => (
                <p key={i} className={i === 0 ? "t-lede" : "max-w-[56ch] text-muted"}>
                  {p}
                </p>
              ))}
            </Reveal>

            {release.highlights?.length ? (
              <Reveal as="ul" stagger className="mt-10 border-t border-line">
                {release.highlights.map((h) => (
                  <li key={h} className="t-h3 border-b border-line py-5 text-accent">
                    {h}
                  </li>
                ))}
              </Reveal>
            ) : null}

            <Reveal as="dl" stagger className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="t-label text-accent">{fact.label}</dt>
                  <dd className="mt-2 font-serif text-2xl">{fact.value}</dd>
                </div>
              ))}
            </Reveal>

            {tracks.length > 0 ? (
              <div className="mt-16">
                <h2 className="t-label mb-5 text-muted">
                  {release.tracklistComplete ? "Track listing" : "Selected tracks"}
                </h2>
                <TrackList tracks={tracks} />
                {!release.tracklistComplete ? (
                  <p className="mt-4 text-sm text-muted">
                    Three selections from the album are available to hear here.
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="mt-16 border-l-2 border-accent pl-5 text-muted">
                This recording isn’t hosted on this site. Look for it on your streaming platform of
                choice.
              </p>
            )}

            {release.credits?.length ? (
              <div className="mt-16">
                <h2 className="t-label mb-5 text-muted">Credits</h2>
                <dl className="border-t border-line">
                  {release.credits.map((credit) => (
                    <div key={`${credit.role}-${credit.name}`} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                      <dt className="text-sm text-muted">{credit.role}</dt>
                      <dd className="font-serif text-xl">{credit.name}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {next && next.id !== release.id ? (
        <section data-theme="light" aria-label="Next release">
          <TransitionLink href={`/music/${next.slug}`} className="group block">
            <div className="shell flex flex-col gap-4 py-[var(--spacing-stack)] md:flex-row md:items-end md:justify-between">
              <div>
                <p className="t-label text-accent">Next release</p>
                <p className="t-h1 mt-4 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:translate-x-4">
                  {next.title}
                </p>
              </div>
              <p className="t-label text-muted">
                {KIND_LABEL[next.kind]} · {next.year} →
              </p>
            </div>
          </TransitionLink>
        </section>
      ) : null}

      <ContactSection />
    </>
  );
}
