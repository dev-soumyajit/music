"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
} from "react";
import { routeLabel } from "@/config/navigation";
import { EASE, gsap, ScrollTrigger } from "@/lib/gsap";
import { Logo } from "./Logo";
import { useScrollControl } from "./SmoothScroll";

/**
 * Shared between the curtain and entrance animations so a page's first
 * animation can wait until the curtain has started to lift.
 */
const transitionState = { firstLoadDone: false, viaCurtain: false };

/** Seconds an above-the-fold entrance should wait before playing. */
export function getEntranceDelay(): number {
  if (!transitionState.firstLoadDone) return 0.85;
  return transitionState.viaCurtain ? 0.5 : 0;
}

interface TransitionContextValue {
  navigate: (href: string) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function usePageTransition(): TransitionContextValue {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("usePageTransition must be used inside <PageTransition>");
  return ctx;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Page-transition curtain.
 *
 * Leaving: an obsidian panel rises to cover the page, then the route changes.
 * Arriving: the panel continues upward to reveal the new page. Browser
 * back/forward and reduced-motion visitors skip the curtain entirely.
 */
export function PageTransition({
  children,
  logo,
}: {
  children: React.ReactNode;
  logo: { src: string; width: number; height: number };
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollTo } = useScrollControl();
  const curtain = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const failsafe = useRef<number | undefined>(undefined);
  const [label, setLabel] = useState(() => routeLabel(pathname));

  const reveal = useCallback((delay: number) => {
    const el = curtain.current;
    if (!el) return;
    window.clearTimeout(failsafe.current);
    gsap.fromTo(
      el,
      { yPercent: 0, autoAlpha: 1 },
      {
        yPercent: -100,
        duration: 1.05,
        delay,
        ease: EASE.cinema,
        overwrite: true,
        onComplete: () => {
          gsap.set(el, { autoAlpha: 0, yPercent: 100 });
          busy.current = false;
          transitionState.viaCurtain = false;
          transitionState.firstLoadDone = true;
          ScrollTrigger.refresh();
        },
      },
    );
  }, []);

  // Runs on first load and after every route change.
  useEffect(() => {
    const el = curtain.current;
    if (!el) return;
    const isFirst = el.dataset.initial === "true";
    el.dataset.initial = "false";

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 0 });
      busy.current = false;
      transitionState.firstLoadDone = true;
      transitionState.viaCurtain = false;
      return;
    }

    if (isFirst) {
      reveal(0.35);
    } else if (busy.current) {
      scrollTo(0, { immediate: true });
      reveal(0.1);
    } else {
      // Back/forward navigation: no curtain, just re-measure triggers.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [pathname, reveal, scrollTo]);

  const navigate = useCallback(
    (href: string) => {
      const el = curtain.current;
      const targetPath = href.split(/[?#]/)[0] || "/";
      if (busy.current) return;

      if (targetPath === pathname) {
        // Same page (possibly a new query string): no curtain.
        router.push(href);
        if (!href.includes("?") && !href.includes("#")) scrollTo(0);
        return;
      }
      if (!el || prefersReducedMotion()) {
        router.push(href);
        return;
      }

      busy.current = true;
      transitionState.viaCurtain = true;
      setLabel(routeLabel(targetPath));
      router.prefetch(href);
      gsap.fromTo(
        el,
        { yPercent: 100, autoAlpha: 1 },
        {
          yPercent: 0,
          duration: 0.8,
          ease: EASE.cinema,
          overwrite: true,
          onComplete: () => {
            router.push(href);
            // Never leave the visitor behind a curtain if the route stalls.
            failsafe.current = window.setTimeout(() => reveal(0), 6000);
          },
        },
      );
    },
    [pathname, reveal, router, scrollTo],
  );

  useEffect(() => () => window.clearTimeout(failsafe.current), []);

  const value = useMemo(() => ({ navigate }), [navigate]);

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <div ref={curtain} className="curtain" data-initial="true" aria-hidden="true">
        <div className="flex h-full flex-col items-center justify-center gap-8">
          <Logo
            src={logo.src}
            ratio={logo.width / logo.height}
            className="h-20 text-bone md:h-28"
            label=""
          />
          <span className="h-px w-16 bg-brass" />
          <span className="t-label text-bone/80">{label}</span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** Internal link that plays the curtain before navigating. */
export function TransitionLink({ href, onClick, children, ...rest }: TransitionLinkProps) {
  const { navigate } = usePageTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === "_blank"
    ) {
      return;
    }
    event.preventDefault();
    navigate(href);
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
