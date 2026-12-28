import { Reveal } from "@/components/animation/Reveal";
import { cn, dateParts } from "@/lib/utils";
import type { EventFormatInfo, LiveEvent } from "@/types/content";

interface EventListProps {
  events: LiveEvent[];
  formats: EventFormatInfo[];
  /** Dim the rows slightly for archive listings. */
  past?: boolean;
  className?: string;
}

function venueLine(event: LiveEvent): string {
  if (event.isPrivate) return "Private event";
  return event.venue ?? "Venue to be announced";
}

/** Editorial list of appearances: oversized date, title, venue, place and time. */
export function EventList({ events, formats, past = false, className }: EventListProps) {
  const formatLabel = (id: LiveEvent["format"]) => formats.find((f) => f.id === id)?.label;

  return (
    <Reveal as="ol" stagger y={20} className={cn("border-t border-line", className)}>
      {events.map((event) => {
        const d = dateParts(event.date);
        const format = formatLabel(event.format);
        return (
          <li
            key={event.id}
            className="group relative grid grid-cols-[4.5rem_1fr] items-baseline gap-x-5 gap-y-1 border-b border-line py-6 md:grid-cols-12 md:gap-x-8 md:py-8"
          >
            {/* Brass hairline that draws across the row on hover */}
            <span
              className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-x-100"
              aria-hidden="true"
            />
            <time
              dateTime={event.date}
              className={cn("row-span-2 md:col-span-2 md:row-span-1", past && "text-muted")}
            >
              <span className="t-h2 t-numeral block leading-none">{d.day}</span>
              <span className="t-label mt-2 block">
                {d.month} <span className="text-muted">{d.weekday}</span>
              </span>
            </time>

            <div className="md:col-span-5">
              <p className="t-h3 transition-transform duration-700 ease-[var(--ease-out-soft)] md:group-hover:translate-x-3">
                {event.title}
              </p>
              <p className={cn("mt-1 text-sm", event.isPrivate ? "italic text-muted" : "text-muted")}>
                {venueLine(event)}
              </p>
            </div>

            <p className="col-start-2 text-sm md:col-span-3 md:col-start-auto md:text-base">
              {event.city}, {event.region}
            </p>

            <p className="t-label col-start-2 flex flex-wrap gap-x-4 gap-y-1 text-muted md:col-span-2 md:col-start-auto md:justify-end md:text-right">
              {event.time ? <span className="text-ink">{event.time}</span> : null}
              {format ? <span>{format}</span> : null}
            </p>
          </li>
        );
      })}
    </Reveal>
  );
}
