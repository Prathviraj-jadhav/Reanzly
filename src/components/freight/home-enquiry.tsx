"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowDownRight, ArrowRight, Boxes, CircleDollarSign, Handshake, Wrench } from "lucide-react";
import styles from "./homepage.module.css";

const intents = [
  { id: "trips", label: "Keep trips on track", subject: "Dispatch and fleet demo", hint: "Where does a trip usually get stuck?", icon: Boxes },
  { id: "billing", label: "Get invoices moving", subject: "Freight billing demo", hint: "What tends to hold up an invoice?", icon: CircleDollarSign },
  { id: "services", label: "Get hands-on help", subject: "Professional services enquiry", hint: "What work could you use a hand with?", icon: Wrench },
  { id: "growth", label: "Find new business", subject: "Marketplace and partnerships enquiry", hint: "Who would you like to do business with?", icon: Handshake },
] as const;

export function HomeEnquiry() {
  const [intent, setIntent] = useState<(typeof intents)[number]["id"]>("trips");
  const [brief, setBrief] = useState<{ subject: string; body: string } | null>(null);
  const [status, setStatus] = useState("");
  const preview = useRef<HTMLHeadingElement>(null);
  const topic = intents.find((item) => item.id === intent) ?? intents[0];

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const company = String(values.get("company") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    setBrief({
      subject: `Reanzly · ${topic.subject}`,
      body: [
        "Hi Reanzly,",
        `I’m getting in touch about this priority: ${topic.label.toLowerCase()}.`,
        message,
        `${name}\n${company}\n${email}`,
      ].filter(Boolean).join("\n\n"),
    });
    requestAnimationFrame(() => preview.current?.focus());
  }

  async function copyBrief() {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(`${brief.subject}\n\n${brief.body}`);
      setStatus("Draft copied.");
    } catch {
      setStatus("Select the text above to copy your draft.");
    }
  }

  return (
    <section className={styles.enquiry} id="homepage-enquiry" aria-labelledby="enquiry-title">
      <div className={styles.enquiryIntro}>
        <span className={styles.kicker}><ArrowDownRight size={16} aria-hidden="true" /> Start with one problem</span>
        <h2 id="enquiry-title">Bring us the bit that keeps breaking.</h2>
        <p>Pick what’s eating your time. We’ll know where to start the conversation.</p>
      </div>
      <div className={styles.enquiryPanel}>
        <form onSubmit={prepare} onChange={() => { setBrief(null); setStatus(""); }}>
          <fieldset>
            <legend>What would you fix first?</legend>
            <div className={styles.options}>
              {intents.map(({ id, label, icon: Icon }) => (
                <label key={id}>
                  <input type="radio" name="intent" value={id} checked={intent === id} onChange={() => setIntent(id)} />
                  <Icon size={16} aria-hidden="true" /> {label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className={styles.fields}>
            <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={150} /></label>
            <label className={styles.wideField}>Company<input name="company" autoComplete="organization" required maxLength={100} /></label>
            <label className={styles.wideField}>{topic.hint} <span>(optional)</span><textarea name="message" rows={3} maxLength={650} /></label>
          </div>
          <button type="submit" className={styles.action}>Review my request <ArrowRight size={16} aria-hidden="true" /></button>
          <p className={styles.formNote}>Review your request here, then send it from your email app.</p>
        </form>
        {brief && (
          <div className={styles.brief}>
            <h3 ref={preview} tabIndex={-1}>Your request is ready to review</h3>
            <p><strong>{brief.subject}</strong></p>
            <p className={styles.draftBody}>{brief.body}</p>
            <div className={styles.actions}>
              <a className={styles.action} href={`mailto:hello@reanzly.com?subject=${encodeURIComponent(brief.subject)}&body=${encodeURIComponent(brief.body)}`}>Open email to send <ArrowRight size={16} aria-hidden="true" /></a>
              <button type="button" className={styles.secondaryAction} onClick={copyBrief}>Copy draft</button>
            </div>
            <span className={styles.formNote} role="status">{status}</span>
          </div>
        )}
      </div>
    </section>
  );
}
