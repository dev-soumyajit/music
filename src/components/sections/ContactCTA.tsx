import Image from "next/image";
import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { TransitionLink } from "@/components/layout/PageTransition";
import { ArrowLink } from "@/components/ui/ArrowLink";
import type { MediaAsset, SiteSettings } from "@/types/content";

interface ContactCTAProps {
  heading: string;
  body: string;
  settings: SiteSettings;
  /** Photograph toned into the oxblood field. */
  media?: MediaAsset;
  merchUrl?: string;
  inquiries: { label: string; note: string; href: string }[];
}

/** Closing call to action on an oxblood field. */
export function ContactCTA({ heading, body, settings, media, merchUrl, inquiries }: ContactCTAProps) {
  return (
    <section data-theme="oxblood" className="relative overflow-hidden" aria-labelledby="cta-heading">
      {media ? (
        <div className="absolute inset-0 opacity-25 mix-blend-multiply grayscale" aria-hidden="true">
          <Image src={media.src} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      ) : null}

      <div className="shell section-y relative">
        <p className="t-label flex items-center gap-4">
          <span className="h-px w-10 bg-current" aria-hidden="true" />
          Booking &amp; Contact
        </p>
        <SplitReveal as="h2" by="chars" className="t-display mt-8 uppercase">
          {heading}
        </SplitReveal>
        <span id="cta-heading" className="sr-only">
          Booking and contact
        </span>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="t-lede max-w-[26ch]">{body}</p>
            <p className="mt-6 text-sm text-muted">{settings.responseTime}</p>
            {settings.phone ? (
              <a
                href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
                className="t-h3 link-wipe mt-8 inline-block"
              >
                {settings.phone}
              </a>
            ) : null}
          </Reveal>

          <Reveal as="ul" stagger className="border-t border-line lg:col-span-7 lg:col-start-6">
            {inquiries.map((item) => (
              <li key={item.href} className="border-b border-line">
                <TransitionLink
                  href={item.href}
                  className="group flex items-center justify-between gap-6 py-7 md:py-9"
                >
                  <span>
                    <span className="t-h2 block transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:translate-x-4">
                      {item.label}
                    </span>
                    <span className="mt-2 block text-sm text-muted">{item.note}</span>
                  </span>
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-current transition-colors duration-500 group-hover:bg-bone group-hover:text-oxblood"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </TransitionLink>
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal className="mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-8">
          {settings.streaming.map((link) => (
            <ArrowLink key={link.url} href={link.url} external>
              {link.label}
            </ArrowLink>
          ))}
          {merchUrl ? (
            <ArrowLink href={merchUrl} external>
              Merch store
            </ArrowLink>
          ) : null}
          {settings.socials.map((link) => (
            <ArrowLink key={link.url} href={link.url} external>
              {link.label}
            </ArrowLink>
          ))}
          <ArrowLink href="/epk">Press kit</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
