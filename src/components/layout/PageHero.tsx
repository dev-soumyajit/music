import Image from "next/image";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";
import type { MediaAsset } from "@/types/content";

interface PageHeroProps {
  label: string;
  title: string;
  intro?: string;
  media?: MediaAsset;
  /**
   * "cover": photograph fills the frame behind the title.
   * "split": title on the left, portrait photograph on the right.
   * "type":  typography only.
   */
  variant?: "cover" | "split" | "type";
  theme?: "dark" | "light";
  children?: React.ReactNode;
}

/** Opening frame for interior pages. Clears the fixed header and sets the page <h1>. */
export function PageHero({
  label,
  title,
  intro,
  media,
  variant = "type",
  theme = "dark",
  children,
}: PageHeroProps) {
  if (variant === "cover" && media) {
    return (
      <section data-theme="dark" className="relative flex min-h-[78svh] items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={media.src}
            alt={media.alt}
            fill
            priority
            sizes="100vw"
            placeholder={media.blurDataURL ? "blur" : "empty"}
            blurDataURL={media.blurDataURL}
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(to_top,rgb(11_11_11/0.96)_0%,rgb(11_11_11/0.6)_45%,rgb(11_11_11/0.45)_100%),linear-gradient(to_right,rgb(11_11_11/0.7)_0%,rgb(11_11_11/0)_65%)]"
            aria-hidden="true"
          />
        </div>
        <div className="shell relative pb-14 pt-40 md:pb-20">
          <Reveal immediate>
            <SectionLabel>{label}</SectionLabel>
          </Reveal>
          <SplitReveal as="h1" by="chars" immediate className="t-display mt-6 uppercase">
            {title}
          </SplitReveal>
          {intro ? (
            <Reveal immediate delay={0.5} as="p" className="t-lede mt-8 max-w-[36ch] text-bone/90">
              {intro}
            </Reveal>
          ) : null}
          {children}
          {media.credit ? (
            <p className="mt-8 text-[0.65rem] uppercase tracking-[0.18em] text-bone/55">Photo — {media.credit}</p>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section data-theme={theme} className="relative overflow-hidden">
      <div className="shell grid-12 items-end gap-y-12 pb-14 pt-36 md:pb-20 md:pt-48">
        <div className={cn("col-span-12", variant === "split" && media ? "lg:col-span-7" : "lg:col-span-10")}>
          <Reveal immediate>
            <SectionLabel>{label}</SectionLabel>
          </Reveal>
          <SplitReveal as="h1" by="chars" immediate className="t-display mt-6 uppercase">
            {title}
          </SplitReveal>
          {intro ? (
            <Reveal immediate delay={0.5} as="p" className="t-lede mt-8 max-w-[38ch] text-muted">
              {intro}
            </Reveal>
          ) : null}
          {children}
        </div>
        {variant === "split" && media ? (
          <ImageReveal
            media={media}
            sizes="(min-width: 1024px) 34vw, 100vw"
            ratio="4 / 5"
            priority
            immediate
            delay={0.2}
            parallax={8}
            showCredit
            className="col-span-12 sm:col-span-8 lg:col-span-4 lg:col-start-9"
          />
        ) : null}
      </div>
    </section>
  );
}
