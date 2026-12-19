import type { Metadata } from "next";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/manrope";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const siteUrl = "https://hotel2-three.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Hotel Benizia, Asaba | Independent Website Proposal", template: "%s | Hotel Benizia" },
  description: "An independent website proposal for Hotel Benizia in Asaba, Delta State. Explore room concepts, try a booking demo and find the hotel.",
  robots: { index: false, follow: false },
  icons: { icon: { url: "/icon.svg?icon.0hk9y55c7k3y2.svg", type: "image/svg+xml", sizes: "any" } },
  openGraph: {
    title: "Hotel Benizia, Asaba",
    siteName: "Hotel Benizia",
    description: "Explore the rooms, location and sample booking experience in this independent website concept.",
    type: "website",
    locale: "en_NG",
    images: [{
      url: "/opengraph-image.jpg?opengraph-image.44hu8x5b-7mzq.jpg",
      type: "image/jpeg", width: 1200, height: 630,
      alt: "Hotel Benizia, Asaba. Independent website proposal with a burgundy wordmark and illustrative hotel façade.",
    }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
