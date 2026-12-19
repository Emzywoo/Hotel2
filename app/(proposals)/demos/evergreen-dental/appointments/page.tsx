import type { Metadata } from "next";
import { CalendarDays, Phone } from "lucide-react";
import { evergreen, preferences, todayInAsaba, validDate, visits } from "../clinic";
import styles from "../site.module.css";

export const metadata: Metadata = { title: "Plan an appointment" };

export default async function AppointmentsPage({ searchParams }: { searchParams: Promise<{ visit?: string | string[]; date?: string | string[]; time?: string | string[] }> }) {
  const values = await searchParams;
  const visit = visits.find((option) => option.id === values.visit);
  const time = preferences.find((option) => option === values.time);
  return (
    <section className={styles.flow}><div className={styles.wrap}>
      <div className={styles.flowIntro}>
        <p className={styles.eyebrow}>Appointment walkthrough</p>
        <h1>Plan a <em>visit.</em></h1>
        <p>Pick a visit type and a preferred date. For a real appointment, call reception to confirm availability.</p>
        <a className={styles.textLink} href={evergreen.telephone}><Phone size={17} aria-hidden="true" /> {evergreen.phone}</a>
      </div>
      <form className={styles.panel} action={evergreen.path + "/checkout"} method="get">
        <h2><CalendarDays size={23} aria-hidden="true" /> Visit preferences</h2>
        <label>Visit type<select name="visit" defaultValue={visit?.id || visits[0].id}>{visits.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}</select></label>
        <div className={styles.fields}>
          <label>Preferred date<input type="date" name="date" required min={todayInAsaba()} defaultValue={typeof values.date === "string" && validDate(values.date) ? values.date : undefined} /></label>
          <label>Preferred time<select name="time" defaultValue={time || preferences[0]}>{preferences.map((option) => <option key={option}>{option}</option>)}</select></label>
        </div>
        <p className={styles.note}>Sample appointment only. The walkthrough uses visit preferences and asks for no patient details.</p>
        <button className={styles.primary} type="submit">Review demo checkout</button>
      </form>
    </div></section>
  );
}
