"use client";

import { Building2, CircleCheck, CreditCard, Download } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { evergreen } from "../clinic";
import styles from "../site.module.css";

const methods = [
  { id: "card", label: "Card", detail: "Preview a card payment without entering card details.", icon: CreditCard },
  { id: "transfer", label: "Bank transfer", detail: "Preview a transfer without entering bank details or moving funds.", icon: Building2 },
] as const;

export function PaymentDemo({ visit, date, time, fee }: { visit: string; date: string; time: string; fee: string }) {
  const [method, setMethod] = useState<(typeof methods)[number]["id"]>("card");
  const [reference, setReference] = useState("");
  const selection = methods.find((option) => option.id === method) ?? methods[0];

  function simulate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReference("EVG-DEMO-" + crypto.randomUUID().slice(0, 8).toUpperCase());
  }

  function downloadReceipt() {
    const content = [
      "EVERGREEN DENTAL SERVICES",
      "SAMPLE RECEIPT / UNOFFICIAL WEBSITE PROPOSAL",
      "",
      "Reference: " + reference,
      "Visit: " + visit,
      "Preferred date: " + date,
      "Preferred time: " + time,
      "Method: " + selection.label + " (simulation)",
      "Sample amount: " + fee,
      "",
      "No payment was taken and no appointment was placed.",
      "For an actual appointment call reception: " + evergreen.phone,
    ].join("\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = reference.toLowerCase() + ".txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  if (reference) {
    return <section className={styles.panel} aria-labelledby="sample-confirmation">
      <CircleCheck size={42} aria-hidden="true" />
      <h2 id="sample-confirmation">Simulation complete</h2>
      <p role="status">Your sample receipt is ready. This walkthrough recorded no booking or payment.</p>
      <p className={styles.reference}>{reference}</p>
      <button type="button" className={styles.primary} onClick={downloadReceipt}><Download size={17} aria-hidden="true" /> Download sample receipt</button>
      <Link className={styles.textLink} href={evergreen.path + "/appointments"}>Try another visit</Link>
    </section>;
  }

  return (
    <form className={styles.panel} onSubmit={simulate}>
      <h2>Payment method</h2>
      <p className={styles.note}>Demo mode. No charge or reservation will be made.</p>
      <fieldset className={styles.methods}>
        <legend className={styles.srOnly}>Choose a sample payment method</legend>
        {methods.map(({ id, label, detail, icon: Icon }) => (
          <label className={styles.method} key={id}>
            <input type="radio" name="demo-method" checked={method === id} onChange={() => setMethod(id)} />
            <Icon size={20} aria-hidden="true" />
            <span><strong>{label}</strong><small>{detail}</small></span>
          </label>
        ))}
      </fieldset>
      <button className={styles.primary} type="submit">Simulate {fee} payment</button>
    </form>
  );
}
