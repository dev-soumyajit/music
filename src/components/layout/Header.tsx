"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { bookingHref, primaryNav, secondaryNav } from "@/config/navigation";
import { EASE, gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { ExternalLink } from "@/types/content";
import { Logo } from "./Logo";
import { TransitionLink } from "./PageTransition";
import { useScrollControl } from "./SmoothScroll";

interface HeaderProps {
  logo: { src: string; width: number; height: number };
  roles: string[];
  phone?: string;
  location: string;
  streaming: ExternalLink[];
}

/**
 * Transparent site header + full-screen menu.
 *
 * The bar uses mix-blend-difference so the same bone-white marks stay legible
 * over both obsidian and ivory sections. It tucks away while scrolling down
 * and returns on the first scroll up.
 */
export function Header({ logo, roles, phone, location, streaming }: HeaderProps) {
  const pathname = usePathname();
  const { lock, unlock } = useScrollControl();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const ratio = logo.width / logo.height;

  // Past the top of the page the bar condenses into a floating glass pill.
  // ScrollTrigger only reports the scroll position; the morph itself is CSS
  // transitions (which the global reduced-motion rule turns off).
  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const next = self.scroll() > 80;
        setScrolled((prev) => (prev === next ? prev : next));
      },
    });
  });

  // Menu open/close timeline, built once.
  useGSAP(
    () => {
      const el = menu.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(
        { motion: MQ.motion, reduced: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const reduced = !!context.conditions?.reduced;
          const tl = gsap.timeline({ paused: true });
          if (reduced) {
            tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 });
          } else {
            tl.fromTo(
              el,
              { autoAlpha: 1, clipPath: "inset(0% 0% 100% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: EASE.cinema },
            )
              .fromTo(
                "[data-menu-link]",
                { yPercent: 115 },
                { yPercent: 0, duration: 1, ease: EASE.out, stagger: 0.06 },
                0.3,
              )
              .fromTo(
                "[data-menu-fade]",
                { autoAlpha: 0, y: 16 },
                { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06 },
                0.6,
              );
          }
          timeline.current = tl;
          return () => {
            timeline.current = null;
          };
        },
      );
    },
    { scope: menu },
  );

  useEffect(() => {
    const tl = timeline.current;
    if (!tl) return;
    if (open) {
      lock();
      tl.timeScale(1).play();
      closeButton.current?.focus();
      return () => unlock();
    }
    tl.timeScale(1.6).reverse();
  }, [open, lock, unlock]);

  // Escape closes; focus returns to the trigger.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        openButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Any navigation closes the menu.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        ref={bar}
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-[70] text-white",
          // At the top the bare marks blend against whatever is behind them;
          // the pill brings its own surface, so blending is switched off.
          !scrolled && "mix-blend-difference",
        )}
      >
        <div
          className={cn(
            "mx-auto flex items-center justify-between border transition-[max-width,width,margin,padding,background-color,border-color,border-radius] duration-700 ease-[var(--ease-out-soft)]",
            scrolled
              ? "pointer-events-auto mt-3 w-[calc(100%-1.5rem)] max-w-[64rem] rounded-full border-bone/15 bg-obsidian/70 py-2 pl-4 pr-5 backdrop-blur-md md:mt-4 md:py-2.5 md:pl-6 md:pr-7"
              : "mt-0 w-full max-w-[112rem] rounded-[2.5rem] border-transparent bg-transparent px-[var(--spacing-gutter)] py-5 md:py-7",
          )}
        >
          <TransitionLink
            href="/"
            aria-label="Rob Maletick — home"
            className="pointer-events-auto flex items-center gap-4"
          >
            <Logo
              src={logo.src}
              ratio={ratio}
              label=""
              className={cn("transition-[height] duration-700", scrolled ? "h-8 md:h-9" : "h-10 md:h-12")}
            />
            <span className="t-label hidden sm:block">Rob Maletick</span>
          </TransitionLink>

          <nav aria-label="Primary" className="pointer-events-auto hidden lg:block">
            <ul className={cn("flex items-center transition-[gap] duration-700", scrolled ? "gap-7" : "gap-9")}>
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <TransitionLink
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="t-label link-wipe aria-[current=page]:bg-[length:100%_1px]"
                  >
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="pointer-events-auto flex items-center gap-6 md:gap-9">
            <TransitionLink href={bookingHref} className="t-label link-wipe hidden sm:inline-block">
              Book Rob
            </TransitionLink>
            <button
              ref={openButton}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group t-label flex items-center gap-3"
            >
              <span>Menu</span>
              <span className="flex w-7 flex-col gap-[5px]" aria-hidden="true">
                <span className="h-px w-full bg-current transition-transform duration-500 group-hover:translate-x-1" />
                <span className="h-px w-full bg-current transition-transform duration-500 group-hover:-translate-x-1" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menu}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        data-theme="dark"
        data-lenis-prevent=""
        className="invisible fixed inset-0 z-[75] overflow-y-auto"
      >
        <div className="shell flex min-h-full flex-col">
          <div className="flex items-center justify-between py-5 md:py-7">
            <TransitionLink href="/" aria-label="Rob Maletick — home" className="flex items-center gap-4">
              <Logo src={logo.src} ratio={ratio} label="" className="h-10 text-bone md:h-12" />
              <span className="t-label hidden sm:block">Rob Maletick</span>
            </TransitionLink>
            <button
              ref={closeButton}
              type="button"
              onClick={() => {
                setOpen(false);
                openButton.current?.focus();
              }}
              className="group t-label flex items-center gap-3"
            >
              <span>Close</span>
              <span className="relative block h-7 w-7" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current transition-transform duration-500 group-hover:rotate-[135deg]" />
                <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </button>
          </div>

          <div className="grid flex-1 items-end gap-10 pb-10 pt-4 lg:grid-cols-12 lg:pb-12">
            <nav aria-label="Menu" className="lg:col-span-8">
              <ul>
                {[...primaryNav, ...secondaryNav].map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <TransitionLink
                      href={item.href}
                      data-menu-link=""
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "group flex items-baseline gap-5 py-1 font-serif leading-[1.02] tracking-tight transition-colors duration-500 hover:text-brass aria-[current=page]:text-brass",
                        i < primaryNav.length
                          ? "text-[clamp(2.4rem,min(7.6vw,10.5svh),7rem)]"
                          : "text-[clamp(1.5rem,min(3.4vw,4.6svh),3rem)] italic text-bone/80",
                      )}
                    >
                      <span className="t-numeral w-8 text-xs not-italic text-brass">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="transition-transform duration-700 ease-out group-hover:translate-x-3">
                        {item.label}
                      </span>
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-8 lg:col-span-4 lg:pb-3">
              <div data-menu-fade="">
                <p className="t-label mb-3 text-brass">Artist</p>
                <p className="font-serif text-2xl italic leading-snug">{roles.join(", ")}</p>
              </div>
              <div data-menu-fade="">
                <p className="t-label mb-3 text-brass">Booking</p>
                {phone ? (
                  <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="link-wipe block w-fit text-lg">
                    {phone}
                  </a>
                ) : null}
                <p className="mt-1 text-sm text-muted">{location}</p>
              </div>
              {streaming.length > 0 ? (
                <div data-menu-fade="">
                  <p className="t-label mb-3 text-brass">Listen</p>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    {streaming.map((link) => (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-wipe text-lg"
                        >
                          {link.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
