"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import s from "./site.module.css";
gsap.registerPlugin(useGSAP);
const screens = ["dashboard", "map", "documents", "billing", "rean"];
const labels = ["Dashboard", "Fleet map", "LR & POD", "Billing", "Rean AI"];
const examples = [
  [
    "Which trips need attention?",
    "RZ-1045 is running late between Pune and Surat. Confirm the revised ETA with dispatch.",
  ],
  [
    "Which deliveries are missing proof?",
    "RZ-1042 is marked delivered. Ask the driver for a signed receipt before invoicing.",
  ],
  [
    "What’s ready to invoice?",
    "RZ-1041 has signed proof and an agreed rate. Review the trip costs and prepare the invoice.",
  ],
];
export function Questions() {
  const [selected, select] = useState(0);
  return (
    <div className={s.chat}>
      <div>
        <strong>✦ Rean AI · Interactive demo</strong>
        <h3>Explore sample questions</h3>
        {examples.map(([q], i) => (
          <button
            key={q}
            aria-pressed={selected === i}
            onClick={() => select(i)}
          >
            {q}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <small>Illustrative conversation</small>
        <h3>{examples[selected][0]}</h3>
        <p>{examples[selected][1]}</p>
      </div>
    </div>
  );
}
export function Preview({ tour = false }: { tour?: boolean }) {
  const [index, setIndex] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const names = tour ? ["Register", "Route", "Estimate", "Costs"] : labels;
  useEffect(() => {
    if (
      !tour &&
      new URLSearchParams(location.search).get("preview") === "rean"
    ) {
      const frame = requestAnimationFrame(() => setIndex(4));
      return () => cancelAnimationFrame(frame);
    }
  }, [tour]);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-panel]", {
          opacity: 0,
          y: 12,
          duration: 0.38,
          clearProps: "opacity,transform",
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [index], revertOnUpdate: true },
  );
  return (
    <div
      ref={root}
      className={s.preview}
      id={tour ? undefined : "product-preview"}
    >
      <div className={s.tabs} role="group" aria-label="Product screens">
        {names.map((name, i) => (
          <button
            key={name}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div data-panel key={index} className={s.panel}>
        {index === 4 ? (
          <Questions />
        ) : (
          <Image
            width={1568}
            height={735}
            loading={index === 0 && !tour ? "eager" : "lazy"}
            src={
              tour
                ? "/freight/app-" +
                  ["register", "route", "estimate", "cost"][index] +
                  ".jpg"
                : "/freight/figma-" + screens[index] + ".jpg"
            }
            alt={"Reanzly " + names[index] + " screen"}
            sizes="(max-width: 1100px) 92vw, 1040px"
          />
        )}
      </div>
    </div>
  );
}
