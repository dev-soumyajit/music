"use client";

import { useRef } from "react";
import { useScrollControl } from "@/components/layout/SmoothScroll";
import { CoverArt } from "@/components/music/CoverArt";
import { PlayButton } from "@/components/music/PlayButton";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { pad2 } from "@/lib/utils";
import type { ExternalLink, MediaAsset, Release, Track } from "@/types/content";

export interface RailItem {
  release: Release;
  cover?: MediaAsset;
  /** First playable track of the release, if any audio is hosted. */
  playable?: Track;
}

interface DiscographyRailProps {
  index?: string;
  heading: string;
  intro: string;
  items: RailItem[];
  /** Closing plate copy. */
  outro: { title: string; body: string };
  streaming: ExternalLink[];
}

const KIND_LABEL: Record<Release["kind"], string> = {
  single: "Single",
  album: "Album",
  appearance: "Guest appearance",
};

/**
 * Horizontal exhibition of releases.
 *
 * Desktop with motion: the section pins and vertical scroll walks the rail
 * sideways (a transform driven by ScrollTrigger — the page itself still
 * scrolls natively). Everywhere else the rail is an ordinary swipeable,
 * snap-scrolling strip.
 */
export function DiscographyRail({
  index = "03",
  heading,
  intro,
  items,
  outro,
  streaming,
}: DiscographyRailProps) {
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useScrollControl();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        const section = root.current;
        const rail = section?.querySelector<HTMLElement>("[data-rail]");
        if (!section || !rail) return;

        rail.dataset.pinned = "true";
        const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth);

        const tween = gsap.to(rail, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.fromTo(
          "[data-rail-progress]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, scrub: true } },
        );

        // Covers drift against the rail for depth.
        gsap.utils.toArray<HTMLElement>("[data-rail-cover]").forEach((cover) => {
          gsap.fromTo(
            cover,
            { xPercent: 9 },
            {
              xPercent: -9,
              ease: "none",
              scrollTrigger: { trigger: cover, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });

        // Keyboard users: bring a focused panel into view by scrolling the page.
        const onFocus = (event: FocusEvent) => {
          const st = tween.scrollTrigger;
          const panel = (event.target as HTMLElement).closest<HTMLElement>("[data-rail-panel]");
          if (!st || !panel || distance() === 0) return;
          const progress = Math.min(1, panel.offsetLeft / distance());
          scrollTo(st.start + progress * (st.end - st.start));
        };
        rail.addEventListener("focusin", onFocus);

        return () => {
          rail.removeEventListener("focusin", onFocus);
          delete rail.dataset.pinned;
          gsap.set(rail, { clearProps: "transform" });
        };
      });
    },
    { scope: root, dependencies: [items.length] },
  );

  return (
    <section ref={root} data-theme="light" className="overflow-x-clip" aria-labelledby="discography-heading">
      <div className="flex flex-col justify-center py-[var(--spacing-section)] lg:h-screen lg:py-0">
        <div className="shell mb-10 flex items-end justify-between lg:mb-[4vh]">
          <SectionLabel index={index}>Discography</SectionLabel>
          <p className="t-label hidden text-muted md:block" aria-hidden="true">
            {pad2(items.length)} works — <span className="lg:hidden">swipe</span>
            <span className="hidden lg:inline">scroll</span>
          </p>
        </div>

        <div data-rail="" className="rail items-stretch gap-[6vw] px-[var(--spacing-gutter)] lg:gap-[7vw]">
          {/* Opening plate */}
          <div data-rail-panel="" className="flex w-[82vw] flex-col justify-center md:w-[52vw] lg:w-[36vw]">
            <h2 id="discography-heading" className="t-h1">
              {heading}
            </h2>
            <p className="mt-8 max-w-[40ch] text-muted">{intro}</p>
          </div>

          {items.map(({ release, cover, playable }, i) => (
            <article
              key={release.id}
              data-rail-panel=""
              className="grid w-[82vw] grid-cols-1 items-center gap-8 md:w-[72vw] md:grid-cols-2 md:gap-[4vw] lg:w-[64vw]"
            >
              <div className="overflow-hidden">
                <div data-rail-cover="">
                  <CoverArt
                    title={release.title}
                    meta={[release.year, release.label ?? release.artist].join(" · ")}
                    cover={cover ? { src: cover.src, blurDataURL: cover.blurDataURL, alt: cover.alt } : undefined}
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 34vw, 82vw"
                    className="lg:max-h-[62vh]"
                  />
                </div>
              </div>
              <div>
                <p className="t-label flex items-center gap-4 text-accent">
                  <span className="t-numeral text-muted">{pad2(i + 1)}</span>
                  {KIND_LABEL[release.kind]} · {release.year}
                </p>
                <h3 className="t-h2 mt-5">{release.title}</h3>
                {release.kind === "appearance" ? (
                  <p className="mt-3 font-serif text-xl italic text-muted">{release.artist}</p>
                ) : null}
                <p className="mt-6 max-w-[38ch] text-muted">{release.summary}</p>
                <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-6">
                  {playable ? <PlayButton trackId={playable.id} trackTitle={playable.title} /> : null}
                  <ArrowLink href={`/music/${release.slug}`}>View release</ArrowLink>
                </div>
              </div>
            </article>
          ))}

          {/* Closing plate */}
          <div data-rail-panel="" className="flex w-[82vw] flex-col justify-center md:w-[52vw] lg:w-[34vw]">
            <p className="t-h2 italic">{outro.title}</p>
            <p className="mt-6 max-w-[36ch] text-muted">{outro.body}</p>
            <div className="mt-9 flex flex-col items-start gap-5">
              {streaming.map((link) => (
                <ArrowLink key={link.url} href={link.url} external>
                  {link.label}
                </ArrowLink>
              ))}
              <ArrowLink href="/music">All music</ArrowLink>
            </div>
          </div>
        </div>

        <div className="shell mt-[5vh] hidden lg:block" aria-hidden="true">
          <div className="h-px w-full bg-line">
            <div data-rail-progress="" className="h-full origin-left scale-x-0 bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
