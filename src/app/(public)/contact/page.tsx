import type { Metadata } from "next";
import { Suspense } from "react";
import { Reveal } from "@/components/animation/Reveal";
import { PageHero } from "@/components/layout/PageHero";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ContactForm } from "@/components/ui/ContactForm";
import { getProducts, getSiteSettings } from "@/services/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Booking, production and press inquiries for Rob Maletick. Requests for concerts, clinics and interviews.",
};

export default async function ContactPage() {
  const [settings, products] = await Promise.all([getSiteSettings(), getProducts()]);
  const tel = settings.phone?.replace(/[^\d+]/g, "");

  return (
    <>
      <PageHero
        theme="light"
        label="Booking & contact"
        title="Contact"
        intro="Please send your requests for concerts, clinics, interviews and production work."
      />

      <section data-theme="light" aria-label="Contact details and inquiry form">
        <div className="shell grid-12 gap-y-16 pb-[var(--spacing-section)]">
          <Reveal className="col-span-12 lg:col-span-4">
            <dl className="space-y-10 border-t border-line pt-8">
              {settings.phone ? (
                <div>
                  <dt className="t-label text-accent">Call or text</dt>
                  <dd className="mt-3">
                    <a href={`tel:${tel}`} className="t-h3 link-wipe">
                      {settings.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="t-label text-accent">Based in</dt>
                <dd className="mt-3 font-serif text-2xl">{settings.location}</dd>
              </div>
              <div>
                <dt className="t-label text-accent">Company</dt>
                <dd className="mt-3 font-serif text-2xl">{settings.legalName}</dd>
              </div>
              <div>
                <dt className="t-label text-accent">Elsewhere</dt>
                <dd className="mt-4 flex flex-col items-start gap-4">
                  {settings.streaming.map((link) => (
                    <ArrowLink key={link.url} href={link.url} external>
                      {link.label}
                    </ArrowLink>
                  ))}
                  {settings.socials.map((link) => (
                    <ArrowLink key={link.url} href={link.url} external>
                      {link.label}
                    </ArrowLink>
                  ))}
                  {products.map((product) => (
                    <ArrowLink key={product.id} href={product.url} external>
                      Merch — {product.storeName}
                    </ArrowLink>
                  ))}
                  <ArrowLink href="/epk">Press kit &amp; stage plot</ArrowLink>
                </dd>
              </div>
            </dl>
          </Reveal>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            {/* useSearchParams (inquiry type preselection) requires a Suspense boundary. */}
            <Suspense fallback={<p className="t-label text-muted">Loading form…</p>}>
              <ContactForm phone={settings.phone} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
