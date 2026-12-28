"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { useScrollControl } from "@/components/layout/SmoothScroll";
import { EASE, gsap, MQ, useGSAP } from "@/lib/gsap";
import { pad2 } from "@/lib/utils";
import type { MediaAsset } from "@/types/content";

interface LightboxProps {
  items: MediaAsset[];
  /** Index of the open photograph, or null when closed. */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

const controlClass =
  "flex h-12 w-12 items-center justify-center border border-bone/25 text-bone transition-colors duration-300 hover:border-brass hover:text-brass";

/**
 * Full-screen photograph viewer built on the native <dialog>, which provides
 * the focus trap, Escape handling and background inertness. Arrow keys and
 * horizontal swipes move between photographs; each change wipes the new
 * image in from the direction of travel.
 */
export function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const direction = useRef<1 | -1>(1);
  const swipeStart = useRef<number | null>(null);
  const { lock, unlock } = useScrollControl();
  const open = index !== null;
  const item = open ? items[index] : undefined;
  const count = items.length;

  const go = useCallback(
    (step: 1 | -1) => {
      if (index === null || count < 2) return;
      direction.current = step;
      onChange((index + step + count) % count);
    },
    [count, index, onChange],
  );

  // Open / close the native dialog and freeze the page behind it.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      lock();
      return () => {
        unlock();
      };
    }
    if (!open && el.open) el.close();
  }, [open, lock, unlock]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, open]);

  // Image transition on every change.
  useGSAP(
    () => {
      if (!item) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const from = direction.current === 1 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";
        gsap.fromTo(
          "[data-lightbox-frame]",
          { clipPath: from },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: EASE.cinema },
        );
        gsap.fromTo(
          "[data-lightbox-image]",
          { scale: 1.12, xPercent: direction.current * 4 },
          { scale: 1, xPercent: 0, duration: 1.2, ease: EASE.out },
        );
        gsap.fromTo(
          "[data-lightbox-caption] > *",
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, delay: 0.25 },
        );
      });
    },
    { scope: dialog, dependencies: [item?.id], revertOnUpdate: true },
  );

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop area (the dialog itself) closes it.
        if (event.target === event.currentTarget) onClose();
      }}
      aria-label="Photograph viewer"
      data-lenis-prevent=""
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-obsidian/[0.97] p-0 text-bone backdrop:bg-obsidian"
    >
      {item ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-[var(--spacing-gutter)] py-5">
            <p className="t-numeral text-sm" aria-live="polite">
              <span className="text-brass">{pad2((index ?? 0) + 1)}</span>
              <span className="text-bone/60"> / {pad2(count)}</span>
              <span className="sr-only"> — {item.alt}</span>
            </p>
            <button type="button" onClick={onClose} aria-label="Close viewer" className={controlClass} autoFocus>
              <X className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative min-h-0 flex-1 touch-pan-y px-[var(--spacing-gutter)]"
            onPointerDown={(event) => {
              swipeStart.current = event.clientX;
            }}
            onPointerUp={(event) => {
              if (swipeStart.current === null) return;
              const delta = event.clientX - swipeStart.current;
              swipeStart.current = null;
              if (Math.abs(delta) > 60) go(delta < 0 ? 1 : -1);
            }}
          >
            <div data-lightbox-frame="" className="relative h-full w-full overflow-hidden">
              <div data-lightbox-image="" className="absolute inset-0">
                <Image
                  key={item.id}
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="100vw"
                  quality={85}
                  placeholder={item.blurDataURL ? "blur" : "empty"}
                  blurDataURL={item.blurDataURL}
                  className="object-contain"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between gap-6 px-[var(--spacing-gutter)] py-5">
            <div data-lightbox-caption="" className="min-w-0">
              {item.caption ? <p className="font-serif text-xl italic md:text-2xl">{item.caption}</p> : null}
              {item.credit ? <p className="t-label mt-2 text-bone/60">Photo — {item.credit}</p> : null}
            </div>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous photograph" className={controlClass}>
                <ChevronLeft className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next photograph" className={controlClass}>
                <ChevronRight className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
