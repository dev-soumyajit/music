import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Oswald, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.robmaletickmusic.com"),
  title: {
    default: "Rob Maletick — Saxophonist, Producer, Engineer, Clinician",
    template: "%s — Rob Maletick",
  },
  description:
    "International recording artist Rob Maletick — saxophonist, producer, engineer and clinician. Music, live appearances, production services and booking.",
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  colorScheme: "dark",
};

/**
 * Adds `.motion` to <html> before first paint when the visitor has not asked
 * for reduced motion. All pre-animation hiding in CSS hangs off this class,
 * so reduced-motion and no-JS visitors always get fully visible content.
 */
const motionFlag = `try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${oswald.variable} ${grotesk.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
