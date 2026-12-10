import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Enquiry } from "@/components/enquiry";
import { Gallery } from "@/components/gallery";
import { ScrollEffects } from "@/components/scroll-effects";
import { SiteHeader, Wordmark } from "@/components/site-header";
import { gallery, hotel, rooms } from "@/lib/hotel";

export default async function Home({ searchParams }: PageProps<"/">) {
  const { room } = await searchParams;
  const selection = rooms.find((item) => item.id === room)?.id ?? "";

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div id="top"><SiteHeader /></div>
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-heading">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="kicker hero-kicker"><span aria-hidden="true" /> Central Area · Asaba</p>
              <h1 id="hero-heading">Asaba,<br /><em>at ease.</em></h1>
              <p className="hero-lead">A website concept for Hotel Benizia, a stay in the heart of Asaba.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#rooms">Explore rooms <ArrowUpRight size={18} aria-hidden="true" /></a>
                <a className="text-link" href="#location">Find us <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <figure className="hero-figure">
              <div className="hero-photo">
                <Image src={gallery[0].src} alt={gallery[0].alt} fill preload quality={85} sizes="(max-width: 760px) 94vw, 52vw" />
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
                  <p className="kicker" data-stagger>Room concepts</p>
                  <h2 id="rooms-heading" data-stagger>Room to <em>settle in.</em></h2>
                </div>
                <p className="section-note" data-stagger>Two room concepts for the Benizia website proposal. Ask reception for current room options and rates.</p>
              </div>
              <div className="room-grid">
                {rooms.map((item) => (
                  <article className="room-card" key={item.id}>
                    <div className="room-photo" data-mask>
                      <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 92vw, 44vw" />
                      <span>Illustrative room concept</span>
                    </div>
                    <div className="room-body">
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                      </div>
                      <Link className="text-link" href={`/?room=${item.id}#enquire`} aria-label={`Enquire about ${item.name}`}>Enquire <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <Gallery />

          <section className="location section" id="location" aria-labelledby="location-heading">
            <div className="shell location-grid">
              <div className="location-copy" data-reveal>
                <p className="kicker" data-stagger><MapPin size={15} aria-hidden="true" /> Find us</p>
                <h2 id="location-heading" data-stagger>In the heart<br /> <em>of Asaba.</em></h2>
                <address data-stagger>
                  <strong>{hotel.name}</strong><br />
                  {hotel.address}<br />
                  {hotel.city}
                </address>
                <div className="location-actions" data-stagger>
                  <a href={hotel.directions} target="_blank" rel="noreferrer" className="button button-primary">Get directions <ArrowUpRight size={17} aria-hidden="true" /></a>
                  <a href={hotel.listing} target="_blank" rel="noreferrer" className="text-link">Google listing <ArrowUpRight size={16} aria-hidden="true" /></a>
                </div>
              </div>
              <div className="location-map">
                <iframe title="Google Maps showing Hotel Benizia in Asaba" src={hotel.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              </div>
            </div>
          </section>
          <Enquiry key={selection} initialRoom={selection} />
        </ScrollEffects>
      </main>
      <footer className="footer">
        <div className="shell footer-row">
          <Wordmark />
          <p>Asaba, Delta State<br /><a href={hotel.telephone}>{hotel.phone}</a></p>
          <nav aria-label="Footer navigation"><a href="#rooms">Rooms</a><a href="#location">Find us</a><a href="#enquire">Enquire</a></nav>
        </div>
        <div className="shell footer-bottom">
          <p>Unofficial website proposal by GLN Enterprise</p>
          <p>All imagery is illustrative</p>
        </div>
      </footer>
    </>
  );
}
