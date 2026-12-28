"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { getEntranceDelay } from "@/components/layout/PageTransition";
import { EASE, gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";

interface SplitRevealProps {
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  children: ReactNode;
  className?: string;
  /** "lines" rises line by line; "chars" staggers each character. */
  by?: "lines" | "chars";
  delay?: number;
  /** Above-the-fold text: plays on mount (after the page curtain) instead of on scroll. */
  immediate?: boolean;
}

/**
 * Text-mask reveal. Text is split into lines (or characters) and each piece
 * rises from behind its own clipping mask. SplitText re-splits on resize and
 * after web fonts load, and keeps the original text exposed to screen readers.
 */
export function SplitReveal({
  as = "div",
  children,
  className,
  by = "lines",
  delay = 0,
  immediate = false,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const entrance = immediate ? getEntranceDelay() : 0;
        gsap.set(el, { autoAlpha: 1 });
        const split = SplitText.create(el, {
          type: by === "chars" ? "lines,chars" : "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(by === "chars" ? self.chars : self.lines, {
              yPercent: 110,
              duration: by === "chars" ? 1.1 : 1.2,
              ease: EASE.out,
              stagger: by === "chars" ? 0.035 : 0.09,
              delay: delay + entrance,
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
            }),
        });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  const Tag = as as ElementType;
  return (
    <Tag ref={ref} className={className} data-reveal="">
      {children}
    </Tag>
  );
}
