"use client";

import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import type { MediaAsset } from "@/types/content";

interface ServicesIntroProps {
  index?: string;
  heading: string;
  body: string;
  media: MediaAsset;
}

/**
 * Section opener for services. A framed photograph grows into a full-bleed
 * cinematic band as it crosses the viewport (scrubbed clip-path), while the
 * image itself eases out of a zoom.
 */
export function ServicesIntro({ index = "05", heading, body, media }: ServicesIntroProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const band = root.current?.querySelector<HTMLElement>("[data-band]");
        if (!band) return;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: band, start: "top 92%", end: "center center", scrub: true },
        });
        tl.fromTo(
          band,
          { clipPath: "inset(14% 16% 14% 16%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none" },
        ).fromTo("[data-band-image]", { scale: 1.3 }, { scale: 1, ease: "none" }, 0);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <div className="shell grid-12 items-end gap-y-8 pt-[var(--spacing-section)]">
        <div className="col-span-12 lg:col-span-8">
          <SectionLabel index={index}>Production Services</SectionLabel>
          <SplitReveal as="h2" className="t-h1 mt-8 max-w-[11ch]">
            {heading}
          </SplitReveal>
        </div>
        <Reveal as="p" className="col-span-12 text-muted lg:col-span-4 lg:pb-3">
          {body}
        </Reveal>
      </div>

      <figure className="mt-14 md:mt-20">
        <div data-band="" className="relative h-[56vh] overflow-hidden bg-graphite md:h-[82vh]">
          <div data-band-image="" className="absolute inset-0">
            <Image
              src={media.src}
              alt={media.alt}
              fill
              sizes="100vw"
              placeholder={media.blurDataURL ? "blur" : "empty"}
              blurDataURL={media.blurDataURL}
              className="object-cover"
            />
          </div>
        </div>
        {media.caption ? (
          <figcaption className="shell t-label mt-4 text-muted">{media.caption}</figcaption>
        ) : null}
      </figure>
    </div>
  );
}
