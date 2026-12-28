import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { EventFormatInfo, LiveEvent } from "@/types/content";
import { EventList } from "./EventList";

interface LivePreviewProps {
  index?: string;
  upcoming: LiveEvent[];
  recent: LiveEvent[];
  formats: EventFormatInfo[];
  bookingHref: string;
}

/**
 * Homepage live section. Shows upcoming dates when there are any; otherwise
 * an honest empty state followed by the most recent published appearances.
 */
export function LivePreview({ index = "04", upcoming, recent, formats, bookingHref }: LivePreviewProps) {
  const hasUpcoming = upcoming.length > 0;

  return (
    <section data-theme="dark" aria-labelledby="live-heading">
      <div className="shell section-y">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <SectionLabel index={index}>Live Performances</SectionLabel>
            <SplitReveal as="h2" className="t-h1 mt-8">
              {hasUpcoming ? "On stage next" : "Between sets"}
            </SplitReveal>
            <span id="live-heading" className="sr-only">
              Live performances
            </span>
          </div>
          <Reveal className="col-span-12 lg:col-span-4 lg:pb-3">
            <p className="text-muted">
              {hasUpcoming
                ? "Please confirm dates and times with the venue prior to attending."
                : "No public dates are announced right now. More dates will be announced soon — in the meantime, Rob is available for your event or concert."}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <ArrowLink href="/live">{hasUpcoming ? "All dates" : "Full calendar"}</ArrowLink>
              {hasUpcoming ? null : <ArrowLink href={bookingHref}>Book Rob</ArrowLink>}
            </div>
          </Reveal>
        </div>

        {hasUpcoming ? (
          <EventList events={upcoming} formats={formats} className="mt-14 md:mt-20" />
        ) : recent.length > 0 ? (
          <div className="mt-14 md:mt-20">
            <p className="t-label mb-6 text-muted">Recent appearances</p>
            <EventList events={recent} formats={formats} past />
          </div>
        ) : null}
      </div>
    </section>
  );
}
