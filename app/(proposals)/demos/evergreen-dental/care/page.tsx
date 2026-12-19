import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { evergreen, visits } from "../clinic";
import styles from "../site.module.css";

export const metadata: Metadata = { title: "Dental care" };

export default function CarePage() {
  return (
    <>
      <section className={styles.innerHero}><div className={styles.wrap}>
        <div><p className={styles.eyebrow}>Evergreen Dental Services</p><h1>Explore <em>your care.</em></h1><p>Choose a visit to explore the appointment walkthrough. Reception can confirm availability and fees.</p></div>
        <figure className={styles.innerPhoto}><Image src="/demos/evergreen-dental/care.webp" alt="Illustrative dental care photograph" fill sizes="(max-width: 760px) 100vw, 45vw" /><figcaption>Illustrative dental photograph</figcaption></figure>
      </div></section>
      <section className={styles.section}><div className={styles.wrap}>
        <div className={styles.careGrid}>
          {visits.map((visit) => <Link className={styles.careCard} key={visit.id} href={evergreen.path + "/appointments?visit=" + visit.id}><ArrowUpRight size={22} aria-hidden="true" /><h2>{visit.name}</h2><p>{visit.description}</p></Link>)}
        </div>
      </div></section>
    </>
  );
}
