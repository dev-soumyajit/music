import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";
import { PageHero } from "@/components/layout/PageHero";
import { TransitionLink } from "@/components/layout/PageTransition";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { pad2 } from "@/lib/utils";
import { getMedia, getMediaMany, getServiceBySlug, getServices } from "@/services/content";

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const [media, secondary, all] = await Promise.all([
    getMedia(service.imageId),
    getMediaMany(service.secondaryImageIds ?? []),
    getServices(),
  ]);
  const others = all.filter((s) => s.id !== service.id);

  return (
    <>
      <PageHero variant="cover" label="Services" title={service.title} intro={service.tagline} media={media} />

      <section data-theme="light" aria-label="Overview">
        <div className="shell section-y">
          <div className="grid-12 gap-y-14">
            <div className="col-span-12 lg:col-span-7">
              <SectionLabel>Overview</SectionLabel>
              <SplitReveal as="p" className="t-h3 mt-8">
                {service.description[0]}
              </SplitReveal>
              <Reveal className="mt-8 space-y-5">
                {service.description.slice(1).map((p, i) => (
                  <p key={i} className="max-w-[58ch] text-muted">
                    {p}
                  </p>
                ))}
                <ArrowLink href={`/contact?type=${service.inquiryType}`} variant="solid" className="!mt-10">
                  Start an inquiry
                </ArrowLink>
              </Reveal>
            </div>

            <div className="col-span-12 lg:col-span-4 lg:col-start-9">
              <p className="t-label text-accent">What’s offered</p>
              <Reveal as="ul" stagger className="mt-6 border-t border-line">
                {service.capabilities.map((capability, i) => (
                  <li key={capability} className="flex items-baseline gap-5 border-b border-line py-5">
                    <span className="t-numeral text-xs text-muted">{pad2(i + 1)}</span>
                    <span className="font-serif text-2xl">{capability}</span>
                  </li>
                ))}
              </Reveal>
            </div>
          </div>

          {secondary.length > 0 ? (
            <div className="mt-[var(--spacing-stack)] grid-12 items-start gap-y-8">
              {secondary.map((image, i) => (
                <ImageReveal
                  key={image.id}
                  media={image}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  ratio={i % 2 === 0 ? "4 / 3" : "4 / 5"}
                  from={i % 2 === 0 ? "left" : "bottom"}
                  parallax={6}
                  className={
                    i % 2 === 0
                      ? "col-span-12 md:col-span-7"
                      : "col-span-8 col-start-5 md:col-span-4 md:col-start-9 md:mt-24"
                  }
                />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {service.clients?.length ? (
        <section data-theme="dark" aria-labelledby="clients-heading">
          <div className="shell section-y">
            <SectionLabel>Recent clients</SectionLabel>
            <h2 id="clients-heading" className="sr-only">
              Recent clients
            </h2>
            <Reveal as="ul" stagger y={20} className="mt-10 grid border-t border-line md:grid-cols-2 md:gap-x-16">
              {service.clients.map((client) => (
                <li key={client} className="t-h3 border-b border-line py-6">
                  {client}
                </li>
              ))}
            </Reveal>
            <p className="mt-6 text-muted">…and many, many more.</p>
          </div>
        </section>
      ) : null}

      <section data-theme={service.clients?.length ? "light" : "dark"} aria-label="Other services">
        <div className="shell section-y">
          <SectionLabel>Also available</SectionLabel>
          <ul className="mt-10 border-t border-line">
            {others.map((other) => (
              <li key={other.id} className="border-b border-line">
                <TransitionLink
                  href={`/services/${other.slug}`}
                  className="group flex items-baseline justify-between gap-6 py-7"
                >
                  <span className="t-h2 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:translate-x-4">
                    {other.title}
                  </span>
                  <span className="hidden font-serif text-xl italic text-muted md:block">{other.tagline}</span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
