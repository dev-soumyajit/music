import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { ArtistIntro } from "@/components/sections/ArtistIntro";
import { CareerJourney } from "@/components/sections/CareerJourney";
import { ContactSection } from "@/components/sections/ContactSection";
import { DiscographyRail } from "@/components/sections/DiscographyRail";
import { Hero } from "@/components/sections/Hero";
import { LivePreview } from "@/components/sections/LivePreview";
import { ServicesIntro } from "@/components/sections/ServicesIntro";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { bookingHref } from "@/config/navigation";
import { todayISO } from "@/lib/utils";
import {
  getAchievements,
  getBiography,
  getEventFormats,
  getEventsSplit,
  getGallery,
  getGalleryCategories,
  getMedia,
  getReleases,
  getServices,
  getSiteSettings,
  getTracksForRelease,
} from "@/services/content";

// Re-evaluate "upcoming vs past" at most hourly without a redeploy.
export const revalidate = 3600;

const GENRES = ["Jazz", "R&B", "Gospel", "Rock", "Country", "Classical"];

export default async function HomePage() {
  const [settings, biography, achievements, releases, services, gallery, categories, formats, split] =
    await Promise.all([
      getSiteSettings(),
      getBiography(),
      getAchievements(),
      getReleases(),
      getServices(),
      getGallery(),
      getGalleryCategories(),
      getEventFormats(),
      getEventsSplit(todayISO()),
    ]);

  const [heroWide, heroTall, portrait, detail, servicesBand] = await Promise.all([
    getMedia("hero-wide"),
    getMedia("live-tenor-spotlight"),
    getMedia("portrait-sax-foreground"),
    getMedia("portrait-soprano-closeup"),
    getMedia("av-ballroom-stage"),
  ]);

  const chapters = await Promise.all(
    achievements.map(async (achievement) => ({
      achievement,
      media: await getMedia(achievement.imageId),
    })),
  );

  const railItems = await Promise.all(
    releases.map(async (release) => ({
      release,
      cover: release.coverId ? await getMedia(release.coverId) : undefined,
      playable: (await getTracksForRelease(release.id)).find((t) => t.audioSrc),
    })),
  );

  const serviceItems = await Promise.all(
    services.map(async (service) => ({ service, media: await getMedia(service.imageId) })),
  );

  const [first, ...rest] = settings.name.split(" ");

  return (
    <>
      <Hero
        name={[first, rest.join(" ")]}
        roles={settings.roles}
        intro="International recording artist. Over thirty years of jazz, soul and groove — on stage and in the studio."
        wide={heroWide}
        tall={heroTall}
        primaryCta={{ label: "Explore Music", href: "/music" }}
        secondaryCta={{ label: "Book Rob", href: bookingHref }}
      />

      <ArtistIntro biography={biography} portrait={portrait} detail={detail} genres={GENRES} />

      <CareerJourney
        heading="From the conservatory to the White House to the top of the Billboard jazz chart."
        chapters={chapters}
      />

      <DiscographyRail
        heading="Selected recordings"
        intro="Rob’s music has been enjoyed by hundreds of thousands of people all over the world — from Japan to Germany, Iceland, South Africa and Brazil."
        items={railItems}
        outro={{
          title: "Hear the rest.",
          body: "Rob’s original music is available on all major streaming platforms.",
        }}
        streaming={settings.streaming}
      />

      <LivePreview
        upcoming={split.upcoming.slice(0, 6)}
        recent={split.past.slice(0, 5)}
        formats={formats}
        bookingHref={bookingHref}
      />

      <section data-theme="light" aria-label="Production services">
        <ServicesIntro
          heading="Sound, light & picture"
          body="Beyond the horn: audio-visual production, recording, live performance and education — delivered with three decades of stage experience."
          media={servicesBand}
        />
        <div className="shell pb-[var(--spacing-section)] pt-[var(--spacing-stack)]">
          <ServicesShowcase items={serviceItems} />
          <div className="mt-12">
            <ArrowLink href="/services">All services</ArrowLink>
          </div>
        </div>
      </section>

      <section data-theme="dark" aria-labelledby="gallery-heading">
        <div className="shell section-y">
          <div className="grid-12 items-end gap-y-8">
            <div className="col-span-12 lg:col-span-8">
              <SectionLabel index="06">Gallery</SectionLabel>
              <SplitReveal as="h2" className="t-h1 mt-8">
                Moments in light
              </SplitReveal>
              <span id="gallery-heading" className="sr-only">
                Gallery
              </span>
            </div>
            <Reveal className="col-span-12 lg:col-span-4 lg:pb-3">
              <p className="text-muted">
                Stages, portraits and the rooms in between — a selection from thirty years of
                performances.
              </p>
              <ArrowLink href="/gallery" className="mt-6">
                Open the full gallery
              </ArrowLink>
            </Reveal>
          </div>
          <GalleryGrid items={gallery} categories={categories} limit={6} className="mt-14 md:mt-20" />
        </div>
      </section>

      <ContactSection />
    </>
  );
}
