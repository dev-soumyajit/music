import { inquiryLinks } from "@/config/navigation";
import { getMedia, getProducts, getSiteSettings } from "@/services/content";
import { ContactCTA } from "./ContactCTA";

interface ContactSectionProps {
  heading?: string;
  body?: string;
}

/** Data-bound closing section shared by the homepage and interior pages. */
export async function ContactSection({
  heading = "Book Rob",
  body = "Rob is available for your event or concert. Send your requests for concerts, clinics and interviews.",
}: ContactSectionProps) {
  const [settings, products, media] = await Promise.all([
    getSiteSettings(),
    getProducts(),
    getMedia("live-blues-alley-sepia"),
  ]);

  return (
    <ContactCTA
      heading={heading}
      body={body}
      settings={settings}
      media={media}
      merchUrl={products[0]?.url}
      inquiries={inquiryLinks}
    />
  );
}
