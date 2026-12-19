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
const steps = [
  {
    name: "Trips toolbar",
    image: "register",
    width: 775,
    height: 96,
    text: "Start at the dispatch desk. Choose Plan Trip to build a load or Cost Planner to review a lane.",
  },
  {
    name: "Plan Trip",
    image: "route",
    width: 329,
    height: 666,
    text: "Assign a vehicle, check refrigeration and the previous odometer reading, then confirm the pickup location.",
  },
  {
    name: "Choose a lane",
    image: "cost",
    width: 516,
    height: 273,
    text: "Set the origin and destination. This example follows a load from Mumbai to Pune.",
  },
  {
    name: "Review the estimate",
    image: "estimate",
    width: 516,
    height: 534,
    text: "Check distance, movement, tolls and driver allowance before saving. Commercial amounts are masked in this example.",
  },
];
export function Preview({ tour = false }: { tour?: boolean }) {
  const [index, setIndex] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const previous = useRef(0);
  const names = tour ? steps.map((step) => step.name) : labels;
  const step = steps[index];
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
      const buttons = root.current!.querySelectorAll("button[data-choice]");
      const old = buttons[previous.current];
      const active = buttons[index];
      previous.current = index;
      if (!old || old === active) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const from = old.getBoundingClientRect();
        const to = active.getBoundingClientRect();
        gsap.from("[data-highlight]", {
          x: from.left - to.left,
          y: from.top - to.top,
          scaleX: from.width / to.width,
          transformOrigin: "left center",
          duration: 0.36,
          ease: "power3.out",
          clearProps: "transform",
        });
        gsap.from("[data-panel]", {
          opacity: 0,
          // Stay inside the smallest mobile page gutter throughout the transition.
          x: from.left < to.left ? 12 : -12,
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
            data-choice
            key={name}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {index === i && <span data-highlight aria-hidden="true" />}
            {name}
          </button>
        ))}
      </div>
      <div data-screen>
        <div data-panel key={index} className={s.panel}>
          {tour ? (
            <div className={s.walkthrough}>
              <div aria-live="polite">
                <small>
                  Step {index + 1} of {steps.length}
                </small>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </div>
              <Image
                src={"/freight/app-" + step.image + ".jpg"}
                width={step.width}
                height={step.height}
                alt={step.name + " in the Reanzly application"}
                sizes="(max-width: 720px) 85vw, 540px"
              />
            </div>
          ) : index === 4 ? (
            <Questions />
          ) : (
            <Image
              width={1568}
              height={735}
              loading={index === 0 && !tour ? "eager" : "lazy"}
              src={"/freight/figma-" + screens[index] + ".jpg"}
              alt={"Reanzly " + names[index] + " screen"}
              sizes="(max-width: 1100px) 92vw, 1040px"
            />
          )}
        </div>
      </div>
      {tour && (
        <div className={s.actions}>
          <button
            className={s.secondary}
            onClick={() => setIndex(index - 1)}
            disabled={index === 0}
          >
            Previous
          </button>
          <button
            className={s.primary}
            onClick={() => setIndex((index + 1) % steps.length)}
          >
            {index === steps.length - 1 ? "Start again" : "Next step"}
          </button>
        </div>
      )}
    </div>
  );
}
