"use client";

import { getImageProps } from "next/image";
import { useRef } from "react";
import { getEntranceDelay } from "@/components/layout/PageTransition";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { EASE, gsap, MQ, useGSAP } from "@/lib/gsap";
import type { MediaAsset } from "@/types/content";

interface HeroProps {
  /** First and last name — set on separate lines. */
  name: [string, string];
  roles: string[];
  intro: string;
  /** Landscape crop for tablets and desktops. */
  wide: MediaAsset;
  /** Square/portrait-friendly frame for phones. */
  tall: MediaAsset;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

function Chars({ text }: { text: string }) {
  return (
    <span className="block overflow-hidden" aria-hidden="true">
      {text.toUpperCase().split("").map((char, i) => (
        <span key={i} data-hero-char="" className="inline-block will-change-transform">
          {char}
        </span>
      ))}
    </span>
  );
}

/**
 * Cinematic opening frame: the photograph wipes open from the bottom while
 * settling out of a zoom, the name rises letter by letter, and the whole
 * composition drifts apart in parallax as the visitor scrolls away.
 */
export function Hero({ name, roles, intro, wide, tall, primaryCta, secondaryCta }: HeroProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set("[data-reveal]", { autoAlpha: 1 });

        gsap
          .timeline({ delay: getEntranceDelay() })
          .fromTo(
            "[data-hero-media]",
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: EASE.cinema },
          )
          .fromTo("[data-hero-zoom]", { scale: 1.4 }, { scale: 1, duration: 2.6, ease: EASE.out }, 0)
          .fromTo(
            "[data-hero-char]",
            { yPercent: 115 },
            { yPercent: 0, duration: 1.3, ease: EASE.out, stagger: 0.045 },
            0.55,
          )
          .fromTo(
            "[data-hero-fade]",
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 },
            1.25,
          );

        // Parallax on the way out: image sinks, title lifts.
        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-drift]", { yPercent: 14, ease: "none", scrollTrigger: scrub });
        gsap.to("[data-hero-title]", { yPercent: -18, ease: "none", scrollTrigger: scrub });
        gsap.to("[data-hero-shade]", { opacity: 1, ease: "none", scrollTrigger: scrub });
      });
    },
    { scope: root },
  );

  const alt = wide.alt;
  const common = { alt, sizes: "100vw", priority: true, quality: 85 } as const;
  const {
    props: { srcSet: wideSrcSet },
  } = getImageProps({ ...common, src: wide.src, width: wide.width, height: wide.height });
  const {
    props: { srcSet: tallSrcSet, ...img },
  } = getImageProps({ ...common, src: tall.src, width: tall.width, height: tall.height });

  return (
    <section
      ref={root}
      data-theme="dark"
      className="relative h-svh min-h-[40rem] overflow-hidden"
      aria-label="Introduction"
    >
      <div data-hero-media="" data-reveal="" className="absolute inset-0">
        <div data-hero-drift="" className="absolute inset-0">
          <picture data-hero-zoom="" className="block h-full w-full">
            <source media="(min-width: 768px)" srcSet={wideSrcSet} sizes="100vw" />
            <source srcSet={tallSrcSet} sizes="100vw" />
            <img
              {...img}
              alt={alt}
              className="h-full w-full object-cover object-[64%_30%] md:object-[50%_40%]"
            />
          </picture>
        </div>
        {/* Legibility: floor gradient + left vignette, both part of the grade. */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_top,rgb(11_11_11/0.94)_0%,rgb(11_11_11/0.5)_38%,rgb(11_11_11/0)_66%),linear-gradient(to_right,rgb(11_11_11/0.55)_0%,rgb(11_11_11/0)_55%),linear-gradient(to_bottom,rgb(11_11_11/0.55)_0%,rgb(11_11_11/0)_22%)]"
          aria-hidden="true"
        />
        <div data-hero-shade="" className="absolute inset-0 bg-obsidian opacity-0" aria-hidden="true" />
      </div>

      <div
        className="shell relative z-10 flex h-full flex-col justify-end"
        style={{ paddingBottom: "calc(var(--player-height) + clamp(1.5rem, 3vw, 2.75rem))" }}
      >
        <p data-hero-fade="" data-reveal="" className="t-label mb-5 flex flex-wrap gap-x-4 gap-y-1 text-brass md:mb-7">
          {roles.map((role, i) => (
            <span key={role} className="flex items-center gap-4">
              {i > 0 ? <span className="h-px w-5 bg-brass/60" aria-hidden="true" /> : null}
              {role}
            </span>
          ))}
        </p>

        <h1 data-hero-title="" className="t-display max-md:text-[21vw]" aria-label={name.join(" ")}>
          <Chars text={name[0]} />
          <span className="block md:pl-[0.5em]">
            <Chars text={name[1]} />
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p data-hero-fade="" data-reveal="" className="t-lede max-w-[30ch] text-bone/90">
            {intro}
          </p>
          <div data-hero-fade="" data-reveal="" className="flex flex-col gap-4 md:items-end">
            <div className="flex flex-wrap items-center gap-4">
              <ArrowLink href={primaryCta.href} variant="solid">
                {primaryCta.label}
              </ArrowLink>
              <ArrowLink href={secondaryCta.href} variant="frame">
                {secondaryCta.label}
              </ArrowLink>
            </div>
            {wide.credit ? (
              <p className="text-[0.62rem] uppercase tracking-[0.18em] text-bone/55">
                Photo — {wide.credit}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div
        data-hero-fade=""
        data-reveal=""
        className="absolute right-[var(--spacing-gutter)] top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex"
        aria-hidden="true"
      >
        <span className="t-label [writing-mode:vertical-rl]">Scroll</span>
        <span className="scroll-cue" />
      </div>

    </section>
  );
}
