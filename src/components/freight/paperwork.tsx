"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ClipboardList, FileCheck2, Pause, Play, ReceiptText, ScanLine } from "lucide-react";
import type { Block } from "./content-types";
import { FreightLink } from "./link";
import { usePreviewPlayback } from "./use-preview-playback";
import p from "./paperwork.module.css";

const documents = [
  {
    label: "Booking", name: "Booking slip", stage: 0, icon: ClipboardList,
    note: "Ravi Patil taking 12 t to Pune. Truck MH 04 AB 2841 assigned for pickup.", team: "Dispatch", status: "Assigned",
    fields: [["Load", "12 tonnes"], ["Vehicle", "MH 04 AB 2841"], ["Driver", "Ravi Patil"]],
    check: "Confirm the vehicle and driver before pickup.",
  },
  {
    label: "Delivery", name: "Delivery receipt", stage: 2, icon: FileCheck2,
    note: "Reached Pune at 1:40 pm. All 12 tonnes received. Signed copy attached.", team: "Receiving", status: "Signed",
    fields: [["Received", "12 tonnes"], ["Arrival", "1:40 pm"], ["Signature", "Present"]],
    check: "Match the signed quantity to the booked load.",
  },
  {
    label: "Invoice", name: "Freight invoice", stage: 4, icon: ReceiptText,
    note: "Bill ₹24,000 for the Pune run. Ref INV-1042. Payment within 30 days.", team: "Accounts", status: "Prepared",
    fields: [["Invoice", "INV-1042"], ["Amount", "₹24,000"], ["Terms", "30 days"]],
    check: "Check the agreed rate and payment terms.",
  },
] as const;

type Sample = typeof documents[number];

function Paper({ sample }: { sample: Sample }) {
  return (
    <div className={p.paper}>
      <div className={p.meta}>Freight copy <span>RZ-1042</span></div>
      <strong>{sample.name}</strong>
      <div className={p.lane}>Mumbai <ArrowRight size={15} /> Pune</div>
      <div className={p.scrawl}>{sample.note}</div>
      <div className={p.foot}><div className={p.barcode} /><span>{sample.status}</span></div>
    </div>
  );
}

function RecordView({ sample }: { sample: Sample }) {
  return (
    <div className={p.record}>
      <div className={p.meta}>{sample.team} <span>RZ-1042</span></div>
      <div className={p.route}>Mumbai <ArrowRight aria-label="to" /> Pune</div>
      <div className={p.status}><Check size={15} /> {sample.status}</div>
      <dl>
        {sample.fields.map(([name, value]: readonly [string, string]) => (
          <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <div className={p.check}>{sample.check}</div>
    </div>
  );
}

function Scan({ sample, playing }: { sample: Sample; playing: boolean }) {
  const windowRef = useRef<HTMLDivElement>(null);
  const scan = useRef<gsap.core.Timeline | null>(null);
  useGSAP(() => {
    const pane = windowRef.current;
    if (!pane) return;
    const media = gsap.matchMedia();
    media.add({ vertical: "(max-width: 740px)", all: "all" }, ({ conditions }) => {
      const vertical = conditions?.vertical;
      const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 2.5 });
      timeline.to(pane.querySelectorAll(`.${p.track}`), {
        ...(vertical ? { yPercent: 100 } : { xPercent: 100 }),
        duration: 3.5, ease: "power2.inOut",
      }, 0.8)
        .to(pane.querySelector(`.${p.beam} svg`), {
          scale: 1.24, repeat: 1, yoyo: true, duration: 0.9, ease: "sine.inOut",
        }, 1.65)
        .from(pane.querySelectorAll(`.${p.outgoing} > :first-child dd`), {
          opacity: 0.18, x: -10, stagger: 0.12, duration: 0.55, ease: "power2.out",
        }, 3.71);
      scan.current = timeline;
      if (pane.dataset.playing === "true") timeline.play();
      return () => { scan.current = null; };
    });
    return () => media.revert();
  }, { scope: windowRef });

  useEffect(() => {
    scan.current?.paused(!playing);
  }, [playing]);

  // Two identical tracks move together behind fixed masks. Only the visual
  // representation changes at the midpoint. Expose each document once.
  return (
    <div ref={windowRef} className={p.window} data-playing={playing}>
      <div className={p.incoming}>
        <div className={p.track}><Paper sample={sample} /></div>
        <div className={p.track} aria-hidden="true"><Paper sample={sample} /></div>
      </div>
      <div className={p.outgoing}>
        <div className={p.track}><RecordView sample={sample} /></div>
        <div className={p.track} aria-hidden="true"><RecordView sample={sample} /></div>
      </div>
      <div className={p.beam} aria-hidden="true"><ScanLine size={21} /></div>
    </div>
  );
}

export function Paperwork({ block }: { block: Block }) {
  const [sample, select] = useState<Sample>(documents[1]);
  const stage = useRef<HTMLDivElement>(null);
  const { enabled, playing, setEnabled } = usePreviewPlayback(stage);
  return (
    <section className={p.section} id={block.id} aria-labelledby="paperwork-title" data-reveal>
      <div className={p.heading}>
        <div>
          <small>Sample trip · RZ-1042</small>
          <h2 id="paperwork-title">{block.title}</h2>
        </div>
        <div>
          <p>{block.intro}</p>
          <FreightLink className={p.tour} href={`/tour#stage-${sample.stage}`}>
            View {sample.label.toLowerCase()} in the tour <ArrowUpRight size={17} aria-hidden="true" />
          </FreightLink>
        </div>
      </div>
      <div className={p.stage} ref={stage}>
        <div className={p.tabs} role="group" aria-label="Sample document">
          {documents.map((doc) => (
            <button type="button" key={doc.label} onClick={() => select(doc)} aria-pressed={doc === sample}>
              <doc.icon size={17} aria-hidden="true" /> {doc.label}
            </button>
          ))}
          <button className={p.pause} type="button" aria-label={enabled ? "Pause document scan" : "Play document scan"} onClick={() => setEnabled(!enabled)}>
            {enabled ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
        <Scan key={sample.label} sample={sample} playing={playing} />
      </div>
    </section>
  );
}
