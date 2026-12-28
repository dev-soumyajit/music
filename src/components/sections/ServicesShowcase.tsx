"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { TransitionLink } from "@/components/layout/PageTransition";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn, pad2 } from "@/lib/utils";
import type { MediaAsset, Service } from "@/types/content";

export interface ServiceItem {
  service: Service;
  media: MediaAsset;
}

interface ServicesShowcaseProps {
  items: ServiceItem[];
  className?: string;
}

/**
 * Index of services as oversized editorial rows.
 *
 * Pointer devices: a photograph trails the cursor and wipes between services
 * as rows are hovered. Touch and reduced-motion: each row carries its own
 * inline photograph instead.
 */
export function ServicesShowcase({ items, className }: ServicesShowcaseProps) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [follows, setFollows] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      const preview = el?.querySelector<HTMLElement>("[data-preview]");
      if (!el || !preview) return;

      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktopMotion} and (hover: hover) and (pointer: fine)`, () => {
        setFollows(true);
        gsap.set(preview, { xPercent: -50, yPercent: -50 });
        const x = gsap.quickTo(preview, "x", { duration: 0.7, ease: "power3.out" });
        const y = gsap.quickTo(preview, "y", { duration: 0.7, ease: "power3.out" });
        const rotate = gsap.quickTo(preview, "rotation", { duration: 0.9, ease: "power3.out" });
        let lastX = 0;

        const onMove = (event: PointerEvent) => {
          const bounds = el.getBoundingClientRect();
          const px = event.clientX - bounds.left;
          x(px);
          y(event.clientY - bounds.top);
          // A little lean in the direction of travel.
          rotate(gsap.utils.clamp(-6, 6, (px - lastX) * 0.35));
          lastX = px;
        };
        el.addEventListener("pointermove", onMove);
        return () => {
          el.removeEventListener("pointermove", onMove);
          setFollows(false);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={cn("relative", className)} onPointerLeave={() => setActive(null)}>
      <ul className="border-t border-line">
        {items.map(({ service, media }, i) => (
          <li key={service.id} className="border-b border-line">
            <TransitionLink
              href={`/services/${service.slug}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="group grid grid-cols-12 items-center gap-x-4 gap-y-5 py-8 md:gap-x-8 md:py-12"
            >
              <span className="t-numeral col-span-2 text-sm text-accent md:col-span-1">{pad2(i + 1)}</span>
              <span className="col-span-10 md:col-span-6">
                <span
                  className={cn(
                    "t-h2 block transition-[transform,opacity] duration-700 ease-[var(--ease-out-soft)] lg:group-hover:translate-x-4",
                    active !== null && active !== i && "lg:opacity-35",
                  )}
                >
                  {service.title}
                </span>
              </span>
              <span className="col-span-12 text-muted md:col-span-4">
                <span className="block font-serif text-xl italic text-ink">{service.tagline}</span>
                <span className="mt-2 block text-sm">{service.summary}</span>
              </span>
              <span className="hidden justify-end md:col-span-1 md:flex">
                <ArrowUpRight
                  className="h-7 w-7 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:rotate-45"
                  strokeWidth={1}
                  aria-hidden="true"
                />
              </span>

              {/* Inline photograph for touch / reduced motion */}
              {!follows ? (
                <span className="relative col-span-12 block aspect-[16/9] overflow-hidden bg-graphite md:col-span-10 md:col-start-2 lg:aspect-[21/9]">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="(min-width: 768px) 80vw, 100vw"
                    placeholder={media.blurDataURL ? "blur" : "empty"}
                    blurDataURL={media.blurDataURL}
                    className="object-cover"
                  />
                </span>
              ) : null}
            </TransitionLink>
          </li>
        ))}
      </ul>

      {/* Cursor-following preview */}
      <div
        data-preview=""
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-0 top-0 z-10 aspect-[4/5] w-[22vw] max-w-[24rem] overflow-hidden transition-[clip-path,opacity] duration-700 ease-[var(--ease-cinema)]",
          follows ? "block" : "hidden",
          active === null
            ? "opacity-0 [clip-path:inset(50%_50%_50%_50%)]"
            : "opacity-100 [clip-path:inset(0%_0%_0%_0%)]",
        )}
      >
        {items.map(({ service, media }, i) => (
          <Image
            key={service.id}
            src={media.src}
            alt=""
            fill
            sizes="24vw"
            className={cn(
              "object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out-soft)]",
              active === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
            )}
          />
        ))}
      </div>
    </div>
  );
}
