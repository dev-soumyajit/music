import type { Metadata } from "next";
import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { EventList } from "@/components/sections/EventList";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { bookingHref } from "@/config/navigation";
import { dateParts, todayISO } from "@/lib/utils";
import { getEventFormats, getEventsSplit, getMedia } from "@/services/content";
import type { LiveEvent } from "@/types/content";

export const metadata: Metadata = {
  title: "Live",
  description:
    "Rob Maletick live — appearances as a soloist, in duo, with the RM Band and with Jazz Infuzion across D.C., Maryland and Virginia.",
};

// Re-evaluate "upcoming vs past" at most hourly without a redeploy.
export const revalidate = 3600;

function groupByMonth(events: LiveEvent[]) {
  const groups = new Map<string, { title: string; events: LiveEvent[] }>();
  for (const event of events) {
    const d = dateParts(event.date);
    const key = event.date.slice(0, 7);
    if (!groups.has(key)) groups.set(key, { title: `${d.monthLong} ${d.year}`, events: [] });
    groups.get(key)!.events.push(event);
  }
  return [...groups.entries()].map(([key, group]) => ({ key, ...group }));
}

export default async function LivePage() {
  const [formats, split, heroImage] = await Promise.all([
    getEventFormats(),
    getEventsSplit(todayISO()),
    getMedia("stage-bethesda-blues-jazz"),
  ]);
  const upcomingGroups = groupByMonth(split.upcoming);
  const pastGroups = groupByMonth(split.past);

  return (
    <>
      <PageHero
        variant="cover"
        label="Appearances"
        title="Live"
        intro="Solo, duo, full band. Clubs, festivals and private rooms across Washington, Maryland, Virginia and beyond."
        media={heroImage}
      />

      <section data-theme="dark" aria-labelledby="upcoming-heading">
        <div className="shell section-y">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-7">
              <SectionLabel>Upcoming</SectionLabel>
              <SplitReveal as="h2" className="t-h1 mt-8">
                {split.upcoming.length > 0 ? "On stage next" : "Between sets"}
              </SplitReveal>
              <span id="upcoming-heading" className="sr-only">
                Upcoming appearances
              </span>
            </div>
            <Reveal as="dl" stagger className="col-span-12 grid grid-cols-2 gap-x-8 gap-y-6 lg:col-span-4 lg:col-start-9 lg:pt-4">
              {formats.map((format) => (
                <div key={format.id}>
                  <dt className="t-label text-accent">{format.label}</dt>
                  <dd className="mt-1 text-sm text-muted">{format.description}</dd>
                </div>
              ))}
            </Reveal>
          </div>

          {split.upcoming.length > 0 ? (
            <>
              <p className="t-label mt-14 border-l-2 border-accent pl-4 text-muted">
                Please confirm dates and times with the venue prior to attending.
              </p>
              {upcomingGroups.map((group) => (
                <div key={group.key} className="mt-14">
                  <h3 className="t-label mb-5 text-accent">{group.title}</h3>
                  <EventList events={group.events} formats={formats} />
                </div>
              ))}
            </>
          ) : (
            <Reveal className="mt-14 grid gap-8 border-y border-line py-12 md:grid-cols-12 md:py-16">
              <p className="t-h3 md:col-span-7">
                No public dates are announced right now. More dates will be announced soon — stay
                tuned.
              </p>
              <div className="md:col-span-4 md:col-start-9">
                <p className="text-muted">
                  Rob is available for your event or concert. Ask about solo, duo and full-band
                  formats.
                </p>
                <ArrowLink href={bookingHref} variant="solid" className="mt-6">
                  Book Rob
                </ArrowLink>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {pastGroups.length > 0 ? (
        <section data-theme="light" aria-labelledby="past-heading">
          <div className="shell section-y">
            <SectionLabel>Archive</SectionLabel>
            <SplitReveal as="h2" className="t-h2 mt-8">
              Past appearances
            </SplitReveal>
            <span id="past-heading" className="sr-only">
              Past appearances
            </span>
            {pastGroups.map((group) => (
              <div key={group.key} className="mt-14">
                <h3 className="t-label mb-5 text-accent">{group.title}</h3>
                <EventList events={group.events} formats={formats} past />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <ContactSection heading="Book the band" />
    </>
  );
}
