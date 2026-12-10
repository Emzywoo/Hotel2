import type { Metadata } from "next";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/manrope";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const host = process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: "Hotel Benizia, Asaba | Independent Website Proposal", template: "%s | Hotel Benizia" },
  description: "An independent website proposal for Hotel Benizia in Asaba, Delta State. Explore room concepts, try a booking demo and find the hotel.",
  robots: { index: false, follow: false },
  openGraph: { siteName: "Hotel Benizia, Asaba", description: "Independent website proposal", type: "website", locale: "en_NG" },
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
