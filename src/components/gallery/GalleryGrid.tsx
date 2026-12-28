"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn, pad2 } from "@/lib/utils";
import type { MediaAsset, MediaCategory } from "@/types/content";
import { Lightbox } from "./Lightbox";

interface GalleryGridProps {
  items: MediaAsset[];
  categories: { id: MediaCategory; label: string }[];
  /** Show at most this many photographs per filter (homepage teaser). */
  limit?: number;
  className?: string;
}

type Filter = MediaCategory | "all";

/**
 * Asymmetric photography gallery: a masonry of natural-ratio frames with
 * staggered column offsets, category filtering and a full-screen lightbox.
 */
export function GalleryGrid({ items, categories, limit, className }: GalleryGridProps) {
  const root = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const visible = useMemo(() => {
    const filtered = filter === "all" ? items : items.filter((m) => m.category === filter);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [filter, items, limit]);

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["all", items.length]]);
    for (const c of categories) map.set(c.id, items.filter((m) => m.category === c.id).length);
    return map;
  }, [categories, items]);

  // Frames wipe open as they enter; re-runs whenever the filter changes.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((tile, i) => {
          const frame = tile.querySelector("[data-tile-frame]");
          const image = tile.querySelector("[data-tile-image]");
          gsap.set(tile, { autoAlpha: 1 });
          gsap
            .timeline({
              delay: (i % 3) * 0.08,
              scrollTrigger: { trigger: tile, start: "top 92%", once: true },
            })
            .fromTo(
              frame,
              { clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut" },
            )
            .fromTo(image, { scale: 1.3 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0);
        });
      });
    },
    { scope: root, dependencies: [filter], revertOnUpdate: true },
  );

  const filters: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...categories];

  return (
    <div ref={root} className={className}>
      <div role="group" aria-label="Filter photographs" className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-5">
        {filters.map((f) => {
          const selected = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(f.id)}
              className={cn(
                "t-label relative py-2 transition-colors duration-300",
                selected ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {f.label}
              <sup className="t-numeral ml-1.5 text-[0.6rem] text-accent">{pad2(counts.get(f.id) ?? 0)}</sup>
              <span
                className={cn(
                  "absolute inset-x-0 -bottom-[calc(1.25rem+1px)] h-px origin-left bg-accent transition-transform duration-500 ease-[var(--ease-out-soft)]",
                  selected ? "scale-x-100" : "scale-x-0",
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photographs
      </p>

      <ul className="mt-10 columns-2 gap-x-4 md:mt-14 md:gap-x-8 lg:columns-3 [&>li:nth-child(3n+2)]:lg:pt-16">
        {visible.map((item, i) => (
          <li key={item.id} data-tile="" data-reveal="" className="mb-4 break-inside-avoid md:mb-8">
            <button
              type="button"
              onClick={(event) => {
                lastTrigger.current = event.currentTarget;
                setOpenIndex(i);
              }}
              aria-label={`Open photograph: ${item.alt}`}
              className="group block w-full text-left"
            >
              <span
                data-tile-frame=""
                className="relative block overflow-hidden bg-graphite"
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
              >
                <span data-tile-image="" className="absolute inset-0 block">
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 31vw, 48vw"
                    placeholder={item.blurDataURL ? "blur" : "empty"}
                    blurDataURL={item.blurDataURL}
                    className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
                  />
                </span>
              </span>
              <span className="mt-3 flex items-baseline justify-between gap-4">
                <span className="font-serif text-base italic md:text-lg">{item.caption}</span>
                <span className="t-label shrink-0 text-[0.6rem] text-muted" aria-hidden="true">
                  {categories.find((c) => c.id === item.category)?.label}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        items={visible}
        index={openIndex}
        onChange={setOpenIndex}
        onClose={() => {
          setOpenIndex(null);
          lastTrigger.current?.focus();
        }}
      />
    </div>
  );
}
