"use client";

import Image from "next/image";
import { useRef } from "react";
import { getEntranceDelay } from "@/components/layout/PageTransition";
import { EASE, gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { MediaAsset } from "@/types/content";

interface ImageRevealProps {
  media: MediaAsset;
  /** Responsive sizes hint for next/image. */
  sizes: string;
  /** CSS aspect-ratio override, e.g. "4 / 5". Defaults to the photo's own ratio. */
  ratio?: string;
  /** Direction the mask opens from. */
  from?: "bottom" | "left" | "right" | "top";
  /** Parallax travel as a percentage of the frame height (0 disables). */
  parallax?: number;
  priority?: boolean;
  immediate?: boolean;
  delay?: number;
  className?: string;
  imageClassName?: string;
  /** Show the photographer credit under the frame when the asset has one. */
  showCredit?: boolean;
}

const CLIP_FROM: Record<NonNullable<ImageRevealProps["from"]>, string> = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/**
 * Photograph with a clip-path reveal (the frame wipes open while the image
 * settles from a slight zoom) and optional scroll parallax. The frame's
 * aspect-ratio is reserved up-front, so there is no layout shift.
 */
export function ImageReveal({
  media,
  sizes,
  ratio,
  from = "bottom",
  parallax = 0,
  priority = false,
  immediate = false,
  delay = 0,
  className,
  imageClassName,
  showCredit = false,
}: ImageRevealProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const frame = el.querySelector<HTMLElement>("[data-frame]");
      const inner = el.querySelector<HTMLElement>("[data-inner]");
      if (!frame || !inner) return;

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set(el, { autoAlpha: 1 });
        const tl = gsap.timeline({
          delay: delay + (immediate ? getEntranceDelay() : 0),
          scrollTrigger: immediate ? undefined : { trigger: el, start: "top 85%", once: true },
        });
        tl.fromTo(
          frame,
          { clipPath: CLIP_FROM[from] },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: EASE.cinema },
        ).fromTo(inner, { scale: 1.28 }, { scale: 1, duration: 1.9, ease: EASE.out }, 0);

        if (parallax) {
          gsap.fromTo(
            inner,
            { yPercent: -parallax },
            {
              yPercent: parallax,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
      });
    },
    { scope: root },
  );

  return (
    <figure ref={root} className={cn("relative", className)} data-reveal="">
      <div
        data-frame=""
        className="relative overflow-hidden bg-graphite"
        style={{ aspectRatio: ratio ?? `${media.width} / ${media.height}` }}
      >
        {/* Oversized when parallaxing so the travel never exposes an edge. */}
        <div
          data-inner=""
          className="absolute inset-x-0"
          style={parallax ? { top: `-${parallax}%`, bottom: `-${parallax}%` } : { top: 0, bottom: 0 }}
        >
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes={sizes}
            priority={priority}
            placeholder={media.blurDataURL ? "blur" : "empty"}
            blurDataURL={media.blurDataURL}
            className={cn("object-cover", imageClassName)}
          />
        </div>
      </div>
      {showCredit && media.credit ? (
        <figcaption className="t-label mt-3 text-muted">Photo — {media.credit}</figcaption>
      ) : null}
    </figure>
  );
}
