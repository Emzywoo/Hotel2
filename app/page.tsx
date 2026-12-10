import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Enquiry } from "@/components/enquiry";
import { Gallery } from "@/components/gallery";
import { Location } from "@/components/location";
import { RoomCard } from "@/components/room-card";
import { ScrollEffects } from "@/components/scroll-effects";
import { arrivalPhoto, findRoom, gallery, hotel, lobbyPhoto, rooms } from "@/lib/hotel";

const featuredRooms = rooms.filter((room) => room.id === "city" || room.id === "suite");
const galleryPreview = [arrivalPhoto, gallery[1], gallery[4], lobbyPhoto];

export default async function Home({ searchParams }: PageProps<"/">) {
  const selection = findRoom((await searchParams).room)?.id ?? "";

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="kicker hero-kicker"><span aria-hidden="true" /> Central Area · Asaba</p>
            <h1 id="hero-heading">Asaba,<br /><em>at ease.</em></h1>
            <p className="hero-lead">A website concept for Hotel Benizia, a stay in the heart of Asaba.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/rooms">Explore rooms <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <a className="text-link" href="#location">Find us <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="hero-figure">
            <div className="hero-photo">
              <Image src={arrivalPhoto.src} alt={arrivalPhoto.alt} fill preload quality={85} sizes="(max-width: 760px) 94vw, 52vw" />
            </div>
            <figcaption>Architectural concept · Illustrative image</figcaption>
          </figure>
        </div>
      </section>
      <div className="shell welcome-band">
        <a href={hotel.directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden="true" /><span>{hotel.address}</span><ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href={hotel.telephone}><Phone size={17} aria-hidden="true" /><span>{hotel.phone}</span></a>
        <p>Independent website proposal</p>
      </div>

      <ScrollEffects>
        <section className="rooms section" id="rooms" aria-labelledby="rooms-heading">
          <div className="shell">
            <div className="section-top" data-reveal>
              <div>
                <p className="kicker" data-stagger>Featured room concepts</p>
                <h2 id="rooms-heading" data-stagger>Room to <em>settle in.</em></h2>
              </div>
              <Link href="/rooms" className="text-link" data-stagger>See all four room concepts <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className="room-grid">
              {featuredRooms.map((room) => <RoomCard key={room.id} room={room} />)}
            </div>
          </div>
        </section>

        <section className="home-about section" aria-labelledby="about-heading">
          <div className="shell feature-grid">
            <figure className="feature-figure">
              <div className="feature-photo"><div data-parallax><Image src={lobbyPhoto.src} alt={lobbyPhoto.alt} fill sizes="(max-width: 760px) 90vw, 50vw" /></div></div>
              <figcaption>Illustrative arrival salon</figcaption>
            </figure>
            <div className="feature-copy" data-reveal>
              <p className="kicker" data-stagger>Hotel Benizia</p>
              <h2 id="about-heading" data-stagger>A sense<br /> <em>of arrival.</em></h2>
              <p data-stagger>Limestone, dark walnut and a touch of burgundy give this independent proposal its character.</p>
              <Link href="/about" className="text-link" data-stagger>About the Benizia concept <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <Gallery items={galleryPreview} />
        <Location />
        <Enquiry key={selection} initialRoom={selection} />
      </ScrollEffects>
    </>
  );
}
