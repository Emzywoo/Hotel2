import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, CalendarDays, MapPin, Phone, Sparkles } from "lucide-react";
import { evergreen, visits } from "./clinic";
import styles from "./site.module.css";

export default function EvergreenHome() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="evergreen-title">
        <div className={styles.wrap}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Evergreen Dental Services · Asaba</p>
            <h1 id="evergreen-title">Make time for <em>your smile.</em></h1>
            <p>Find dental care in Isieke, opposite FMC Asaba. Explore your visit options and call reception to arrange an appointment.</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={evergreen.path + "/appointments"}>Plan a visit <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <a className={styles.textLink} href={evergreen.telephone}><Phone size={16} aria-hidden="true" /> Call reception</a>
            </div>
          </div>
          <figure className={styles.heroPhoto}>
            <Image src="/demos/evergreen-dental/studio.webp" alt="Illustrative dental treatment room with a dental chair and daylight" fill preload sizes="(max-width: 760px) 100vw, 55vw" />
            <figcaption>Illustrative clinic photograph</figcaption>
          </figure>
        </div>
      </section>
      <section className={styles.quick} aria-label="Clinic quick links">
        <div className={styles.wrap}>
          <Link href={evergreen.path + "/care"}><Sparkles size={21} aria-hidden="true" /><span><strong>Explore dental care</strong><small>Check-ups, cleaning and fillings</small></span><ArrowUpRight size={17} aria-hidden="true" /></Link>
          <Link href={evergreen.path + "/visit"}><MapPin size={21} aria-hidden="true" /><span><strong>Find the clinic</strong><small>Opposite FMC, Asaba</small></span><ArrowUpRight size={17} aria-hidden="true" /></Link>
          <Link href={evergreen.path + "/appointments"}><CalendarDays size={21} aria-hidden="true" /><span><strong>Plan an appointment</strong><small>Try the online walkthrough</small></span><ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="evergreen-care">
        <div className={styles.wrap}>
          <div className={styles.headingRow}>
            <div><p className={styles.eyebrow}>Dental care</p><h2 id="evergreen-care">Start with the <em>right visit.</em></h2></div>
            <Link className={styles.textLink} href={evergreen.path + "/care"}>Explore care <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className={styles.careGrid}>
            {visits.map((visit) => <Link className={styles.careCard} key={visit.id} href={evergreen.path + "/appointments?visit=" + visit.id}><ArrowDownRight size={22} aria-hidden="true" /><h3>{visit.name}</h3><p>{visit.description}</p></Link>)}
          </div>
        </div>
      </section>
      <section className={styles.locationBand}>
        <div className={styles.wrap}>
          <div><p className={styles.eyebrow}>Visit the clinic</p><h2>Just off <em>Agric Road.</em></h2></div>
          <div><p>{evergreen.address}<br />{evergreen.area}, Delta State</p><a className={styles.primary} href={evergreen.map}>Open Google Maps <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        </div>
      </section>
    </>
  );
}
