"use client";
import { useState, type FormEvent } from "react";
import s from "./site.module.css";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
export function Calculator({ roi = false }: { roi?: boolean }) {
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
  const [a, b, c, d, e] = values;
  const hours = (a * b) / 60;
  const base = roi ? hours * c : (a / b) * c;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setValues(labels.map((label) => Number(data.get(label))));
  }
  return (
    <form className={s.tool} onSubmit={submit}>
      <div>
        {labels.map((label, i) => (
          <label key={label}>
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
        <button className={s.primary}>Calculate estimate</button>
      </div>
      <output aria-live="polite">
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
          <p>
            Fuel {money.format(base)} · Tolls {money.format(d)} · Other costs{" "}
            {money.format(e)}
          </p>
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
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [topic, setTopic] = useState(
    () => new URLSearchParams(window.location.search).get("topic") ?? "",
  );
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDraft(
      Array.from(
        new FormData(event.currentTarget),
        ([key, value]) => key + ": " + value,
      ).join("\n"),
    );
    setStatus("");
  }
  return (
    <form className={s.tool} onSubmit={submit} onChange={() => setDraft("")}>
      <div>
        {["Your name", "Work email", "Company", "Branches"].map((name, i) => (
          <label key={name}>
            {name}
            <input
              name={name}
              required
              min={1}
              type={["text", "email", "text", "number"][i]}
            />
          </label>
        ))}
        <label>
          What would you like to discuss?
          <input
            required
            name="Topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </label>
        <label>
          Tell us about your operation
          <textarea name="Message" rows={4} required />
        </label>
        <button className={s.primary}>Draft my sales email</button>
      </div>
      <div>
        <h3>{draft ? "Your email draft" : "Request a demo"}</h3>
        <p>
          Review the draft and send it using your email app to
          hello@reanzly.com.
        </p>
        {draft && (
          <>
            <p style={{ whiteSpace: "pre-wrap" }}>{draft}</p>
            <a
              className={s.primary}
              href={
                "mailto:hello@reanzly.com?subject=" +
                encodeURIComponent(topic) +
                "&body=" +
                encodeURIComponent(draft)
              }
            >
              Review in my email app
            </a>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(draft);
                  setStatus("Copied");
                } catch {
                  setStatus("Select the draft above to copy it.");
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
  const [count, setCount] = useState(0);
  return (
    <form
      className={s.tool}
      onChange={(e) =>
        setCount(e.currentTarget.querySelectorAll(":checked").length)
      }
    >
      <div>
        {[
          "Dispatch · Can the next shift find the assigned driver and agreed rate?",
          "Transit · Can someone find the last update on a late truck?",
          "Delivery · Can accounts find the accepted proof?",
          "Billing · Can finance find the invoice and payment status?",
        ].map((q) => (
          <label key={q}>
            <input type="checkbox" /> {q}
          </label>
        ))}
      </div>
      <output>
        <strong>{count} / 4</strong> handoffs on record
      </output>
    </form>
  );
}
