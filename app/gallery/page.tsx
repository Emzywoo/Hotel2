import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { PageIntro } from "@/components/page-intro";
import { gallery } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Image gallery",
  description: "Browse the illustrative façade, room and interior concepts for Hotel Benizia.",
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro label="Image gallery" title="Benizia" emphasis="in pictures." description="Browse the illustrative arrival, guestroom and interior concepts. Select an image to open the full-size gallery." />
      <Gallery items={gallery} filterable />
    </>
  );
}
