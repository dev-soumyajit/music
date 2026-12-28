import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { getGallery, getGalleryCategories } from "@/services/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs of Rob Maletick — live performances, portraits, backstage moments and production work.",
};

export default async function GalleryPage() {
  const [items, categories] = await Promise.all([getGallery(), getGalleryCategories()]);

  return (
    <>
      <PageHero
        label="Gallery"
        title="Gallery"
        intro="Stages, portraits and the rooms in between. Select any photograph to view it full screen."
      />
      <section data-theme="dark" aria-label="Photographs">
        <div className="shell pb-[var(--spacing-section)]">
          <GalleryGrid items={items} categories={categories} />
        </div>
      </section>
      <ContactSection />
    </>
  );
}
