import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { lobbyPhoto } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "About Benizia",
  description: "Explore the independent website concept for Hotel Benizia in the Central Area of Asaba.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro label="About Benizia" title="A welcome" emphasis="to Asaba." description="Explore the independent website concept for Hotel Benizia on Kingsley Emu Street in Asaba’s Central Area." photo={lobbyPhoto} />
      <section className="shell section interior-section room-detail-grid">
        <div>
          <p className="kicker">The proposal</p>
          <h2>Asaba, <em>at ease.</em></h2>
        </div>
        <div className="about-copy">
          <p>The Benizia design pairs limestone tones, walnut and deep burgundy. Architectural arches and a large editorial typeface connect the room concepts, gallery and booking experience.</p>
          <p>The imagery shows the proposed visual direction. The contact page has the hotel’s Google Maps pin and public business telephone for actual stay enquiries.</p>
          <Link className="text-link" href="/contact">Find and contact Benizia <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
