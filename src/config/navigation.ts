import type { NavItem } from "@/types/content";

/** Primary navigation, in menu order. */
export const primaryNav: NavItem[] = [
  { label: "Music", href: "/music" },
  { label: "Live", href: "/live" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
];

/** Secondary destinations shown in the full-screen menu and footer. */
export const secondaryNav: NavItem[] = [
  { label: "Press Kit", href: "/epk" },
  { label: "Merch", href: "/merch" },
  { label: "Contact", href: "/contact" },
];

export const bookingHref = "/contact?type=booking";

/** Short label shown on the page-transition curtain for each route. */
export function routeLabel(pathname: string): string {
  if (pathname === "/") return "Rob Maletick";
  const all = [...primaryNav, ...secondaryNav];
  const match = all.find((n) => pathname === n.href || pathname.startsWith(`${n.href}/`));
  return match?.label ?? "Rob Maletick";
}

/** Inquiry entry points; each pre-selects a type on the contact form. */
export const inquiryLinks = [
  { label: "Booking inquiries", note: "Concerts, private events, festivals", href: "/contact?type=booking" },
  { label: "Production inquiries", note: "Audio-visual, recording, live sound", href: "/contact?type=production" },
  { label: "Clinics & press", note: "Clinics, interviews, media requests", href: "/contact?type=clinic" },
];
