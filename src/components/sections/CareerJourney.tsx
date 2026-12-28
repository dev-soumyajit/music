"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn, pad2 } from "@/lib/utils";
import type { Achievement, MediaAsset } from "@/types/content";

export interface JourneyChapter {
  achievement: Achievement;
  media: MediaAsset;
}

interface CareerJourneyProps {
  index?: string;
  heading: string;
  chapters: JourneyChapter[];
}

/**
 * Career storytelling.
 *
 * Desktop with motion: the section pins for the length of the story; scroll
 * position selects the active chapter, and photographs wipe over one another.
 * The page keeps scrolling natively throughout — nothing is snapped or
 * captured. Phones and reduced-motion visitors get the same chapters as a
 * plain vertical sequence (see .journey-stage / .journey-list in globals.css).
 */
export function CareerJourney({ index = "02", heading, chapters }: CareerJourneyProps) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const count = chapters.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        const stage = root.current?.querySelector<HTMLElement>("[data-stage]");
        if (!stage) return;
        gsap.fromTo(
          "[data-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => `+=${window.innerHeight * count * 0.75}`,
              pin: true,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const next = Math.min(count - 1, Math.floor(self.progress * count));
                setActive((prev) => (prev === next ? prev : next));
              },
            },
          },
        );
      });
    },
    { scope: root, dependencies: [count] },
  );

  return (
    <section ref={root} data-theme="dark" aria-labelledby="journey-heading">
      {/* ── Pinned stage ─────────────────────────────────────────────── */}
      <div className="journey-stage">
        <div data-stage="" className="relative h-screen overflow-hidden">
          <div className="shell grid-12 h-full items-center">
            <div className="col-span-5 flex h-full flex-col justify-between py-28">
              <div>
                <SectionLabel index={index}>Career Journey</SectionLabel>
                <h2 id="journey-heading" className="t-h3 mt-6 max-w-[22ch] text-muted">
                  {heading}
                </h2>
              </div>

              <div className="relative min-h-[22rem]">
                {chapters.map(({ achievement }, i) => (
                  <article
                    key={achievement.id}
                    className={cn(
                      "absolute inset-x-0 bottom-0 transition-[opacity,transform] duration-700 ease-[var(--ease-out-soft)]",
                      i === active
                        ? "translate-y-0 opacity-100 delay-200"
                        : i < active
                          ? "pointer-events-none -translate-y-8 opacity-0"
                          : "pointer-events-none translate-y-8 opacity-0",
                    )}
                  >
                    <p className="t-label text-accent">{achievement.marker}</p>
                    <h3 className="t-h2 mt-5 max-w-[12ch]">{achievement.title}</h3>
                    <p className="mt-7 max-w-[44ch] text-muted">{achievement.body}</p>
                  </article>
                ))}
              </div>

              <div className="flex items-center gap-6">
                <p className="t-numeral text-sm" aria-hidden="true">
                  <span className="text-accent">{pad2(active + 1)}</span>
                  <span className="text-muted"> / {pad2(count)}</span>
                </p>
                <div className="h-px flex-1 bg-line">
                  <div data-progress="" className="h-full origin-left scale-x-0 bg-accent" />
                </div>
              </div>
            </div>

            <div className="col-span-6 col-start-7 flex h-full items-center">
              <div className="relative h-[72vh] w-full overflow-hidden bg-graphite">
                {chapters.map(({ achievement, media }, i) => (
                  <div
                    key={achievement.id}
                    className="absolute inset-0 transition-[clip-path] duration-[1100ms] ease-[var(--ease-cinema)]"
                    style={{
                      zIndex: i,
                      clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                    }}
                  >
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="50vw"
                      placeholder={media.blurDataURL ? "blur" : "empty"}
                      blurDataURL={media.blurDataURL}
                      className={cn(
                        "object-cover transition-transform duration-[1600ms] ease-[var(--ease-out-soft)]",
                        i === active ? "scale-100" : i < active ? "scale-105" : "scale-125",
                      )}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stacked sequence (phones, tablets, reduced motion) ───────── */}
      <div className="journey-list shell section-y">
        <SectionLabel index={index}>Career Journey</SectionLabel>
        <p className="t-h3 mt-6 max-w-[22ch] text-muted">{heading}</p>
        <ol className="mt-14 space-y-20 md:mt-20 md:space-y-28">
          {chapters.map(({ achievement, media }, i) => (
            <li key={achievement.id} className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
              <ImageReveal
                media={media}
                sizes="(min-width: 768px) 45vw, 100vw"
                ratio="5 / 4"
                from={i % 2 === 0 ? "left" : "right"}
                className={cn("md:col-span-6", i % 2 === 1 && "md:order-2 md:col-start-7")}
              />
              <Reveal className={cn("md:col-span-5", i % 2 === 0 ? "md:col-start-8" : "md:order-1 md:col-start-1")}>
                <p className="t-label text-accent">
                  <span className="t-numeral mr-4 text-muted">{pad2(i + 1)}</span>
                  {achievement.marker}
                </p>
                <h3 className="t-h2 mt-4">{achievement.title}</h3>
                <p className="mt-5 max-w-[46ch] text-muted">{achievement.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
