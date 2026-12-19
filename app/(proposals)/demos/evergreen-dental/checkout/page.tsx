import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { displayDate, evergreen, preferences, sampleFee, validDate, visits } from "../clinic";
import { PaymentDemo } from "./payment-demo";
import styles from "../site.module.css";

export const metadata: Metadata = { title: "Sample checkout" };

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ visit?: string | string[]; date?: string | string[]; time?: string | string[] }> }) {
  const values = await searchParams;
  const visit = visits.find((option) => option.id === values.visit);
  const time = preferences.find((option) => option === values.time);
  const date = typeof values.date === "string" && validDate(values.date) ? values.date : null;
  if (!visit || !date || !time) {
    return <section className={styles.section}><div className={styles.wrap}>
      <p className={styles.eyebrow}>Sample checkout</p><h1>Choose a <em>visit first.</em></h1>
      <p className={styles.lead}>Select a visit type, a current or future date, and a preferred time to continue.</p>
      <Link className={styles.primary} href={evergreen.path + "/appointments"}><ArrowLeft size={17} aria-hidden="true" /> Appointment walkthrough</Link>
    </div></section>;
  }
  const formattedDate = displayDate(date);
  const edit = new URLSearchParams({ visit: visit.id, date, time });
  return (
    <section className={styles.flow}><div className={styles.wrap}>
      <div className={styles.flowIntro}>
        <p className={styles.eyebrow}>Sample checkout</p>
        <h1>Review your <em>visit.</em></h1>
        <div className={styles.summary}>
          <h2>{visit.name}</h2>
          <p><CalendarDays size={17} aria-hidden="true" /> {formattedDate}</p>
          <p><Clock size={17} aria-hidden="true" /> {time} preference</p>
          <div className={styles.total}><span>Sample amount</span><strong>{sampleFee}</strong></div>
          <p className={styles.note}>Illustrative amount in Nigerian naira. Reception confirms actual clinic fees.</p>
        </div>
        <Link className={styles.textLink} href={evergreen.path + "/appointments?" + edit}><ArrowLeft size={17} aria-hidden="true" /> Change visit preferences</Link>
      </div>
      <PaymentDemo visit={visit.name} date={formattedDate} time={time} fee={sampleFee} />
    </div></section>
  );
}
