"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ScrollMarqueeProps {
  /** Words set in alternating solid / outlined display type. */
  words: string[];
  className?: string;
  /** Scroll direction of the band. */
  direction?: "left" | "right";
}

/**
 * Scroll-triggered typography: an oversized band of words that travels
 * sideways in step with the page scroll (scrubbed, not auto-playing).
 * Decorative — hidden from assistive technology.
 */
export function ScrollMarquee({ words, className, direction = "left" }: ScrollMarqueeProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const band = el?.querySelector<HTMLElement>("[data-band]");
      if (!el || !band) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const from = direction === "left" ? 0 : -28;
        const to = direction === "left" ? -28 : 0;
        gsap.fromTo(
          band,
          { xPercent: from },
          {
            xPercent: to,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });
    },
    { scope: root },
  );

  const run = [...words, ...words, ...words];

  return (
    <div ref={root} className={cn("overflow-hidden py-[0.12em]", className)} aria-hidden="true">
      <div data-band="" className="flex w-max items-baseline gap-[0.35em] whitespace-nowrap will-change-transform">
        {run.map((word, i) => (
          <span key={i} className="flex items-baseline gap-[0.35em]">
            <span
              className={cn(
                "font-serif text-[length:var(--text-display)] font-medium italic leading-none tracking-tight",
                i % 2 === 1 && "text-outline",
              )}
            >
              {word}
            </span>
            <span className="font-serif text-[length:var(--text-display)] leading-none text-accent">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
