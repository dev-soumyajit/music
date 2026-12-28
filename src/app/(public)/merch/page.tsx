import type { Metadata } from "next";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getMedia, getProducts } from "@/services/content";

export const metadata: Metadata = {
  title: "Merch",
  description: "Official Rob Maletick merchandise, available through the RM Jazz store on Redbubble.",
};

export default async function MerchPage() {
  const [products, image] = await Promise.all([getProducts(), getMedia("live-2-silos")]);

  return (
    <>
      <PageHero
        label="Merch store"
        title="Merch"
        intro="Wear the music. The official store is hosted with a trusted print partner."
      />

      <section data-theme="dark" aria-label="Store">
        <div className="shell pb-[var(--spacing-section)]">
          {products.length === 0 ? (
            <p className="t-h3 border-y border-line py-14 text-muted">
              The store is being restocked. Please check back soon.
            </p>
          ) : (
            products.map((product) => (
              <div key={product.id} className="grid-12 items-center gap-y-12 border-t border-line pt-14">
                <div className="col-span-12 lg:col-span-6">
                  <SectionLabel>Hosted by {product.storeName}</SectionLabel>
                  <SplitReveal as="h2" className="t-h1 mt-8">
                    {product.title}
                  </SplitReveal>
                  <Reveal>
                    <p className="t-lede mt-8 max-w-[34ch] text-muted">{product.description}</p>
                    <ArrowLink href={product.url} external variant="solid" className="mt-10">
                      Visit the store
                    </ArrowLink>
                    <p className="mt-6 max-w-[48ch] text-sm text-muted">
                      You will leave this site. Orders, payment, shipping and returns are handled
                      entirely by {product.storeName}.
                    </p>
                  </Reveal>
                </div>
                <ImageReveal
                  media={image}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  ratio="4 / 5"
                  parallax={8}
                  from="right"
                  className="col-span-12 lg:col-span-5 lg:col-start-8"
                />
              </div>
            ))
          )}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
