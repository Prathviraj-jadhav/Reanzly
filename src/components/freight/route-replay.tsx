"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useMotion, usePanelMotion } from "./motion";
import Image from "next/image";
import x from "./examples.module.css";

const reports = [
  { place: "Mumbai", time: "Pickup", name: "Assigned", note: "Ravi Patil has the 12-tonne load. Confirm the pickup before promising a departure time.", photo: "driver-at-pickup", alt: "Driver checking a phone beside a truck at the loading yard." },
  { place: "Lonavala", time: "11:10 am", name: "In transit", note: "The last report came from Lonavala. Check for a newer update before confirming the 2 pm slot.", photo: "ghats-freight", alt: "A loaded truck crossing the winding highway in the Western Ghats." },
  { place: "Pune", time: "1:40 pm", name: "Delivered", note: "All 12 tonnes arrived before the 2 pm slot. Accounts can now check the signed receipt.", photo: "signed-delivery", alt: "A delivery receipt being signed at the unloading dock." },
];

function TripPhoto({ index }: { index: number }) {
  const report = reports[index];
  const frame = useRef<HTMLElement>(null);
  useMotion(frame, (photo) => {
    const image = photo.querySelector('img[data-active="true"]');
    if (!image) return;
    const shot = gsap.timeline({
      scrollTrigger: { trigger: photo, start: "top 95%", once: true },
      defaults: { ease: "power3.out", clearProps: "transform,opacity" },
    });
    shot.from(image, { scale: 1.12, opacity: 0.45, duration: 1.15 })
      .from(photo.querySelectorAll("figcaption div:nth-child(2) > *"), {
        y: 18, opacity: 0, stagger: 0.08, duration: 0.48,
      }, 0.08);
  }, [index]);
  return (
    <figure className={x.checkpoint} ref={frame}>
      {reports.map((point, i) => (
        <Image key={point.photo} fill src={`/freight/${point.photo}.webp`} sizes="(max-width: 780px) 96vw, 660px"
          alt={point.alt} aria-hidden={i !== index} data-active={i === index} />
      ))}
      <figcaption>
        <div><span>MH 04 AB 2841</span><span>Sample trip</span></div>
        <div>
          <strong>{report.place}</strong>
          <span>{report.time}</span>
        </div>
        <ol aria-label="Mumbai to Pune">
          {reports.map((point, i) => (
            <li key={point.place} data-passed={i <= index} aria-current={i === index ? "step" : undefined}>{point.place}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

export function RouteReplay() {
  const [index, setIndex] = useState(1);
  const note = useRef<HTMLDivElement>(null);
  usePanelMotion(note, index);
  return (
    <>
      <TripPhoto index={index} />
      <div className={x.desk}>
        <span className={x.label}>Trip updates</span>
        <div className={x.timeline} role="group" aria-label="Reported checkpoints">
          {reports.map((r, i) => (
            <button key={r.place} type="button" onClick={() => setIndex(i)} aria-pressed={i === index}>
              <i aria-hidden="true" /><strong>{r.place}</strong><span>{r.time}</span>
            </button>
          ))}
        </div>
        <div ref={note} className={x.note} role="status"><strong>{reports[index].name}</strong> {reports[index].note}</div>
      </div>
    </>
  );
}
