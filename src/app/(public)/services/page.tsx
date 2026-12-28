import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { getMedia, getServices } from "@/services/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Live performance, audio-visual production, recording and clinics from Rob Maletick and Rob Maletick Productions.",
};

export default async function ServicesPage() {
  const [services, heroImage] = await Promise.all([getServices(), getMedia("av-monitor-world")]);
  const items = await Promise.all(
    services.map(async (service) => ({ service, media: await getMedia(service.imageId) })),
  );

  return (
    <>
      <PageHero
        variant="cover"
        label="Services"
        title="Services"
        intro="Saxophonist, producer, engineer, clinician. Four ways to work with Rob — on stage, behind the console, in the studio and in the classroom."
        media={heroImage}
      />
      <section data-theme="light" aria-label="All services">
        <div className="shell section-y">
          <ServicesShowcase items={items} />
        </div>
      </section>
      <ContactSection heading="Let’s talk" body="Tell us about your event, meeting or project and we will reply within 48 hours." />
    </>
  );
}
