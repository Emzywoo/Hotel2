import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { evergreen } from "../clinic";
import styles from "../site.module.css";

export const metadata: Metadata = { title: "Location and contact" };

export default function VisitPage() {
  return (
    <section className={styles.section}><div className={styles.wrap}>
      <p className={styles.eyebrow}>Location and contact</p>
      <h1>Find <em>Evergreen.</em></h1>
      <div className={styles.visitGrid}>
        <article className={styles.infoCard}>
          <MapPin size={25} aria-hidden="true" /><h2>Visit the clinic</h2>
          <address>{evergreen.address}<br />{evergreen.area}, Delta State</address>
          <a className={styles.primary} href={evergreen.map}>Get directions <ArrowUpRight size={16} aria-hidden="true" /></a>
        </article>
        <article className={styles.infoCard}>
          <Phone size={25} aria-hidden="true" /><h2>Speak to reception</h2>
          <p>Call for current opening hours, appointment availability and fees before visiting.</p>
          <a className={styles.primary} href={evergreen.telephone}>{evergreen.phone} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </article>
      </div>
      <div className={styles.faq}>
        <h2>Before your visit</h2>
        <details><summary>How do I confirm an appointment?</summary><p>Call reception on {evergreen.phone} to confirm a date and time.</p></details>
        <details><summary>Where can I confirm fees?</summary><p>Reception can give you current clinic fees. The checkout walkthrough shows a sample amount only.</p></details>
        <details><summary>What landmark should I look for?</summary><p>The public listing places the clinic opposite FMC, near Agric Road in Isieke.</p></details>
      </div>
    </div></section>
  );
}
