import { Reveal } from "@/components/animation/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";
import type { PressQuote } from "@/types/content";

interface PressQuotesProps {
  quotes: PressQuote[];
  theme?: "dark" | "light";
  label?: string;
}

/** Radio and press quotations set as large editorial pull-quotes. */
export function PressQuotes({ quotes, theme = "light", label = "On the air" }: PressQuotesProps) {
  if (quotes.length === 0) return null;
  return (
    <section data-theme={theme} aria-label="Press quotes">
      <div className="shell section-y">
        <SectionLabel>{label}</SectionLabel>
        <div className="mt-12 grid gap-x-16 gap-y-16 lg:grid-cols-12">
          {quotes.map((quote, i) => (
            <Reveal
              as="figure"
              key={quote.id}
              className={cn(i % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:pt-32")}
            >
              <span className="block font-serif text-[5rem] leading-[0.5] text-accent" aria-hidden="true">
                “
              </span>
              <blockquote className={cn("mt-2", i % 2 === 0 ? "t-h3" : "t-lede")}>
                <p>{quote.quote}</p>
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                <span>
                  <span className="t-label block">{quote.author}</span>
                  <span className="mt-1 block text-sm text-muted">{quote.outlet}</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
