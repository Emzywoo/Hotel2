import type { Metadata } from "next";
import { ArrowUpRight, Leaf, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { evergreen } from "./clinic";
import styles from "./site.module.css";

const description = "Independent website proposal for Evergreen Dental Services in Asaba. Explore care, get directions and try the appointment walkthrough.";
const shareImage = evergreen.url + "/share.jpg";

export const metadata: Metadata = {
  title: { default: "Evergreen Dental Services · Asaba", template: "%s · Evergreen Dental Services" },
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title: "Evergreen Dental Services · Asaba",
    description,
    url: evergreen.url,
    type: "website",
    locale: "en_NG",
    images: [{ url: shareImage, width: 1200, height: 630, alt: "Evergreen Dental Services, Asaba. Independent website proposal." }],
  },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export default function EvergreenLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.site}>
      <a className={styles.skip} href="#evergreen-main">Skip to content</a>
      <div className={styles.top}>
        <div className={styles.wrap}><span>Independent website proposal</span><a href={evergreen.telephone}><Phone size={13} aria-hidden="true" /> {evergreen.phone}</a></div>
      </div>
      <header className={styles.header}>
        <div className={styles.wrap}>
          <Link className={styles.brand} href={evergreen.path}><span className={styles.mark}><Leaf size={21} aria-hidden="true" /></span><span>Evergreen<small>Dental Services</small></span></Link>
          <nav aria-label="Main navigation">
            <Link href={evergreen.path + "/care"}>Care</Link>
            <Link href={evergreen.path + "/visit"}>Find us</Link>
            <Link className={styles.primary} href={evergreen.path + "/appointments"}><span>Appointments</span><ArrowUpRight size={16} aria-hidden="true" /></Link>
          </nav>
        </div>
      </header>
      <main id="evergreen-main" tabIndex={-1}>{children}</main>
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div><Link className={styles.brand} href={evergreen.path}><span className={styles.mark}><Leaf size={20} aria-hidden="true" /></span><span>Evergreen<small>Dental Services</small></span></Link><p>Independent website proposal by GLN Enterprise.</p></div>
          <div><a href={evergreen.telephone}><Phone size={16} aria-hidden="true" /> {evergreen.phone}</a><a href={evergreen.map}><MapPin size={16} aria-hidden="true" /> Get directions</a><a href={evergreen.listing}>Public clinic listing <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </div>
      </footer>
    </div>
  );
}
