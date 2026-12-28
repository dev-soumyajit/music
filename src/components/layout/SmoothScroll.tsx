"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";
import { gsap, MQ, ScrollTrigger } from "@/lib/gsap";

interface ScrollControl {
  /** Scrolls the page; falls back to native scrolling when Lenis is off. */
  scrollTo: (target: number | HTMLElement, options?: { immediate?: boolean }) => void;
  /** Freezes page scroll (menus, lightbox). Calls are reference-counted. */
  lock: () => void;
  unlock: () => void;
}

const ScrollContext = createContext<ScrollControl | null>(null);

export function useScrollControl(): ScrollControl {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useScrollControl must be used inside <SmoothScroll>");
  return ctx;
}

/**
 * Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger and
 * Lenis share one clock. Lenis animates the real document scroll position —
 * keyboard, touch and scrollbar input stay native — and it is not created at
 * all for visitors who prefer reduced motion.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia(MQ.motion);
    const tick = (time: number) => lenisRef.current?.raf(time * 1000);

    const start = () => {
      if (lenisRef.current) return;
      const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      lenisRef.current = lenis;
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      if (locks.current > 0) lenis.stop();
    };

    const stop = () => {
      gsap.ticker.remove(tick);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };

    const sync = () => (mq.matches ? start() : stop());
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);

  const scrollTo = useCallback<ScrollControl["scrollTo"]>((target, options) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { immediate: options?.immediate, force: true });
      return;
    }
    const top =
      typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: "auto" });
  }, []);

  const lock = useCallback(() => {
    locks.current += 1;
    if (locks.current === 1) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = "hidden";
    }
  }, []);

  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) {
      document.documentElement.style.overflow = "";
      lenisRef.current?.start();
    }
  }, []);

  const value = useMemo(() => ({ scrollTo, lock, unlock }), [scrollTo, lock, unlock]);

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}
