import type { Metadata } from "next";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hotel Benizia, Asaba | Independent Website Proposal",
  description: "An independent website proposal for Hotel Benizia in Asaba, Delta State. Explore room concepts, prepare a stay enquiry and find the hotel.",
  robots: { index: false, follow: false },
  openGraph: { title: "Hotel Benizia, Asaba", description: "Independent website proposal", type: "website", locale: "en_NG" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-NG"><body>{children}</body></html>;
}
