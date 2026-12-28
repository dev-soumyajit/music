"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { getEntranceDelay } from "@/components/layout/PageTransition";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

interface RevealProps {
  as?: "div" | "section" | "ul" | "ol" | "li" | "p" | "span" | "figure" | "dl" | "footer";
  children: ReactNode;
  className?: string;
  /** Animate each direct child in sequence instead of the wrapper. */
  stagger?: boolean;
  delay?: number;
  /** Travel distance in px. */
  y?: number;
  immediate?: boolean;
}

/**
 * Fade-and-rise entrance for a block, or a staggered entrance for its direct
 * children. One ScrollTrigger per instance, created and reverted by useGSAP.
 */
export function Reveal({
  as = "div",
  children,
  className,
  stagger = false,
  delay = 0,
  y = 36,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const targets = stagger ? Array.from(el.children) : el;
        if (stagger) gsap.set(el, { autoAlpha: 1 });
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            stagger: stagger ? 0.08 : 0,
            delay: delay + (immediate ? getEntranceDelay() : 0),
            scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
          },
        );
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
