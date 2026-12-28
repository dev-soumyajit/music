import { primaryNav, secondaryNav } from "@/config/navigation";
import type { SiteSettings } from "@/types/content";
import { Logo } from "./Logo";
import { TransitionLink } from "./PageTransition";

interface FooterProps {
  settings: SiteSettings;
  logo: { src: string; width: number; height: number };
  year: number;
}

export function Footer({ settings, logo, year }: FooterProps) {
  return (
    <footer data-theme="dark" className="border-t border-line" style={{ paddingBottom: "var(--player-height)" }}>
      <div className="shell py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo
              src={logo.src}
              ratio={logo.width / logo.height}
              className="h-32 text-bone md:h-40"
            />
            <p className="t-label mt-8 text-muted">{settings.roles.join(" · ")}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 lg:col-span-4">
            <div>
              <p className="t-label mb-5 text-accent">Explore</p>
              <ul className="space-y-3">
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <TransitionLink href={item.href} className="link-wipe font-serif text-2xl">
                      {item.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="t-label mb-5 text-accent">More</p>
              <ul className="space-y-3">
                {secondaryNav.map((item) => (
                  <li key={item.href}>
                    <TransitionLink href={item.href} className="link-wipe font-serif text-2xl">
                      {item.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-3">
            <p className="t-label mb-5 text-accent">Affiliations</p>
            <ul className="space-y-3 text-sm">
              {settings.affiliations.map((a) => (
                <li key={a.url}>
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="link-wipe text-muted hover:text-ink">
                    {a.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {settings.legalName}. All rights reserved.
          </p>
          <p>{settings.location}</p>
        </div>
      </div>
    </footer>
  );
}
