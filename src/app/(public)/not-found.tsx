import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { primaryNav } from "@/config/navigation";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section data-theme="dark" className="flex min-h-svh items-end">
      <div className="shell pb-[calc(var(--player-height)+3rem)] pt-40">
        <p className="t-label flex items-center gap-4 text-accent">
          <span className="t-numeral">404</span>
          <span className="h-px w-10 bg-current" aria-hidden="true" />
          Page not found
        </p>
        <h1 className="t-display mt-6 uppercase">
          Wrong <span className="text-accent">note</span>
        </h1>
        <p className="t-lede mt-8 max-w-[34ch] text-muted">
          The page you were looking for isn’t here. It may have moved, or the link may be out of
          tune.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
          <ArrowLink href="/" variant="solid">
            Back to the start
          </ArrowLink>
          {primaryNav.map((item) => (
            <ArrowLink key={item.href} href={item.href}>
              {item.label}
            </ArrowLink>
          ))}
        </div>
      </div>
    </section>
  );
}
