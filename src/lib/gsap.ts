"use client";

/**
 * Single GSAP entry point. Import gsap, ScrollTrigger, SplitText and useGSAP
 * from here so plugins are registered exactly once.
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

gsap.defaults({ ease: "power3.out", duration: 1 });

/** Media queries shared by every animation (used with gsap.matchMedia). */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktopMotion: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobileMotion: "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)",
} as const;

export const EASE = {
  cinema: "expo.inOut",
  out: "expo.out",
  soft: "power3.out",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
