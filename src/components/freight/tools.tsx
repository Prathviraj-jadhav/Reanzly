"use client";
import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Calculator as CalculatorIcon, ClipboardCheck, Mail } from "lucide-react";
import { getEnquiryType } from "./enquiry";
import d from "./details.module.css";
import { useFormMotion, usePanelMotion } from "./motion";
import f from "./forms.module.css";
import s from "./site.module.css";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
function TripCosts({ fuel, tolls, other }: { fuel: number; tolls: number; other: number }) {
  const costs = [
    { name: "Fuel", value: fuel, color: "var(--fuel-color, #207758)" },
    { name: "Tolls", value: tolls, color: "var(--toll-color, #af7616)" },
    { name: "Other costs", value: other, color: "var(--other-color, #4a7196)" },
  ];
  return (
    <div className={f.costs}>
      <div className={f.costBar} aria-hidden="true">
        {costs.map(({ name, value, color }) => (
          <span key={name} style={{ flexGrow: value, backgroundColor: color }} />
        ))}
      </div>
      <p>
        {costs.map(({ name, value, color }, i) => (
          <span className={f.costLine} key={name}>
            {i > 0 && <span className="sr-only"> · </span>}
            <span className={f.swatch} style={{ backgroundColor: color }} aria-hidden="true" />
            {name} <b>{money.format(value)}</b>
          </span>
        ))}
      </p>
    </div>
  );
}

export function Calculator({ roi = false }: { roi?: boolean }) {
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLOutputElement>(null);
  const labels = roi
    ? [
        "Trips per month",
        "Minutes saved per trip",
        "Staff cost per hour (₹)",
        "Monthly software quote (₹)",
      ]
    : [
        "Distance (km)",
        "Fuel economy (km/L)",
        "Fuel price (₹/L)",
        "Tolls (₹)",
        "Driver, loading and other costs (₹)",
      ];
  const [values, setValues] = useState(
    roi ? [450, 12, 250, 0] : [850, 4, 92, 3700, 5850],
  );
  useFormMotion(form);
  usePanelMotion(result, values.join(","));
  const [a, b, c, d, e] = values;
  const hours = (a * b) / 60;
  const base = roi ? hours * c : (a / b) * c;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setValues(labels.map((label) => Number(data.get(label))));
  }
  return (
    <form ref={form} className={`${s.tool} ${f.sheet}`} onSubmit={submit}>
      <div>
        {labels.map((label, i) => (
          <label key={label} data-form-field>
            {label}
            <input
              required
              type="number"
              min={!roi && i === 1 ? 0.01 : 0}
              max={100000000}
              step="any"
              name={label}
              defaultValue={values[i]}
            />
          </label>
        ))}
        <button className={s.primary} data-form-field>Calculate estimate</button>
      </div>
      <output ref={result} className={f.response} aria-live="polite">
        <span className={f.formIcon} aria-hidden="true"><CalculatorIcon size={21} strokeWidth={1.8} /></span>
        <small>
          {roi ? "Estimated monthly time value" : "Estimated trip cost"}
        </small>
        <strong>{money.format(roi ? base : base + d + e)}</strong>
        {roi ? (
          <p>
            {hours.toFixed(1)} hours released{" "}
            {d > 0 && " · ROI " + (((base - d) / d) * 100).toFixed(1) + "%"}
          </p>
        ) : (
          <TripCosts fuel={base} tolls={d} other={e} />
        )}
        <p>
          Illustrative estimate based on your inputs.{" "}
          {roi ? "" : "It is not a carrier quote."}
        </p>
      </output>
    </form>
  );
}

export function Contact() {
  const params = useSearchParams();
  return <ContactDraft key={params.toString()} initialTopic={params.get("topic") ?? ""} intent={params.get("intent")} />;
}

function ContactDraft({ initialTopic, intent }: { initialTopic: string; intent: string | null }) {
  const form = useRef<HTMLFormElement>(null);
  const draftCopy = useRef<HTMLParagraphElement>(null);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [topic, setTopic] = useState(initialTopic);
  const review = useRef<HTMLHeadingElement>(null);
  const context = getEnquiryType(intent);
  useFormMotion(form);
  usePanelMotion(draftCopy, draft, Boolean(draft));
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDraft(
      Array.from(
        new FormData(event.currentTarget),
        ([key, value]) => key + ": " + value,
      ).join("\n"),
    );
    setStatus("");
    requestAnimationFrame(() => review.current?.focus());
  }
  return (
    <form ref={form} className={`${s.tool} ${d.contact} ${f.sheet}`} onSubmit={submit} onChange={() => { setDraft(""); setStatus(""); }}>
      <div className={d.contactFields}>
        <label data-form-field>Your name<input name="Your name" autoComplete="name" required maxLength={100} /></label>
        <label data-form-field>Work email<input name="Work email" type="email" autoComplete="email" required maxLength={150} /></label>
        <label data-form-field>Company<input name="Company" autoComplete="organization" required maxLength={100} /></label>
        {!context && <label data-form-field>Branches<input name="Branches" type="number" required min={1} /></label>}
        <label data-form-field>
          Enquiry topic
          <input
            required
            name="Topic"
            maxLength={180}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </label>
        {context && <label data-form-field>
          {context.field}
          <input name={context.field} required maxLength={220} placeholder={context.placeholder} />
        </label>}
        <label data-form-field>
          {context?.prompt ?? "Tell us what you need help with"}
          <textarea name="Message" rows={4} required maxLength={1200} />
        </label>
        <button type="submit" className={s.primary} data-form-field>Preview email draft</button>
      </div>
      <div className={`${d.contactPreview} ${f.response}`}>
        <span className={d.cardIcon} aria-hidden="true"><Mail size={22} strokeWidth={1.7} /></span>
        <h3 ref={review} tabIndex={-1}>{draft ? "Your email draft" : context?.label ?? "Contact Reanzly"}</h3>
        <p>
          Preview your email draft here. Then open your email app to send it to hello@reanzly.com.
        </p>
        {draft && (
          <>
            <p ref={draftCopy} className={d.draftCopy}>{draft}</p>
            <a
              className={s.primary}
              href={
                "mailto:hello@reanzly.com?subject=" +
                encodeURIComponent(topic) +
                "&body=" +
                encodeURIComponent(draft)
              }
            >
              Open in email app
            </a>
            <button
              type="button"
              className={s.secondary}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(draft);
                  setStatus("Copied");
                } catch {
                  setStatus("Select and copy the draft above.");
                }
              }}
            >
              Copy draft
            </button>
            <span role="status">{status}</span>
          </>
        )}
      </div>
    </form>
  );
}
export function Memory() {
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLOutputElement>(null);
  const [count, setCount] = useState(0);
  useFormMotion(form);
  usePanelMotion(result, count);
  return (
    <form
      ref={form}
      className={`${s.tool} ${f.sheet} ${f.memory}`}
      onChange={(e) =>
        setCount(e.currentTarget.querySelectorAll(":checked").length)
      }
    >
      <div className={f.checklist}>
        {[
          "Dispatch · Can the next shift find the assigned driver and agreed rate?",
          "Transit · Can someone find the last update on a late truck?",
          "Delivery · Can accounts find the accepted proof?",
          "Billing · Can finance find the invoice and payment status?",
        ].map((q) => (
          <label key={q} data-form-field>
            <input type="checkbox" /> {q}
          </label>
        ))}
      </div>
      <output ref={result} className={f.response} aria-live="polite">
        <span className={f.formIcon} aria-hidden="true"><ClipboardCheck size={21} strokeWidth={1.8} /></span>
        <strong>{count} / 4</strong> handoffs on record
        <progress className={f.progress} max={4} value={count} aria-hidden="true" />
      </output>
    </form>
  );
}
