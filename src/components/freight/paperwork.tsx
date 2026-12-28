"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ArrowRight, ArrowUpRight, Check, ChevronsLeftRight, ClipboardList, FileCheck2, ReceiptText, ScanLine, Truck } from "lucide-react";
import type { Block } from "./content-types";
import { FreightLink } from "./link";
import { productScreens } from "./product-screens";
import p from "./paperwork.module.css";

const documents = [
  {
    label: "Booking", name: "Booking slip", stage: 0, icon: ClipboardList,
    scene: "dispatch-coordinator", screen: "trips", team: "Dispatch", status: "Assigned",
    fields: [["Load", "12 tonnes"], ["Vehicle", "MH 04 AB 2841"], ["Driver", "Ravi Patil"]],
    check: "Confirm the vehicle and driver before pickup.",
  },
  {
    label: "Delivery", name: "Delivery receipt", stage: 2, icon: FileCheck2,
    scene: "signed-delivery", screen: "documents", team: "Receiving", status: "Signed",
    fields: [["Received", "12 tonnes"], ["Arrival", "1:40 pm"], ["Signature", "Present"]],
    check: "Match the signed quantity to the booked load.",
  },
  {
    label: "Invoice", name: "Freight invoice", stage: 4, icon: ReceiptText,
    scene: "warehouse-receiving", screen: "billing", team: "Accounts", status: "Prepared",
    fields: [["Invoice", "INV-1042"], ["Amount", "₹24,000"], ["Terms", "30 days"]],
    check: "Check the agreed rate and payment terms.",
  },
] as const;

type Sample = typeof documents[number];

function Paper({ sample }: { sample: Sample }) {
  return (
    <div className={p.paperSide} aria-hidden="true">
      <Image src={`/freight/${sample.scene}.webp`} alt="" fill sizes="(max-width: 1250px) 96vw, 1200px" />
      <div className={p.paper}>
        <div className={p.paperMeta}><Truck size={20} /> Freight copy <span>RZ-1042</span></div>
        <div className={p.paperHeading}>{sample.name}</div>
        <div className={p.lane}>Mumbai <ArrowRight size={15} /> Pune</div>
        <div className={p.lines}>
          {sample.fields.map(([name, value]: readonly [string, string]) => (
            <div key={name}><span>{name}</span><b>{value}</b></div>
          ))}
        </div>
        <div className={p.paperFoot}>
          <div className={p.barcode} />
          <span>{sample.status}</span>
        </div>
      </div>
    </div>
  );
}

function RecordView({ sample }: { sample: Sample }) {
  const screen = productScreens[sample.screen];
  return (
    <div className={p.recordSide}>
      <div className={p.preview} aria-hidden="true">
        <Image src={screen.src} alt="" width={1440} height={screen.height} sizes="(max-width: 740px) 1px, 570px" />
      </div>
      <div className={p.record} aria-live="polite" aria-atomic="true">
        <div className={p.recordMeta}><ScanLine size={18} aria-hidden="true" /> {sample.team} <span>Trip record</span></div>
        <div className={p.route}>Mumbai <ArrowRight size={22} aria-label="to" /> Pune</div>
        <div className={p.trip}>RZ-1042 <span>{sample.status}</span></div>
        <dl className={p.lines}>
          {sample.fields.map(([name, value]: readonly [string, string]) => (
            <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <div className={p.check}><Check size={17} aria-hidden="true" />{sample.check}</div>
      </div>
    </div>
  );
}

const views = [["Paperwork", 100], ["Compare", 50], ["Trip record", 0]] as const;

function Comparison({ sample }: { sample: Sample }) {
  const stage = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const panel = stage.current;
    if (!panel || !window.IntersectionObserver) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const sweep = gsap.timeline({ paused: true })
        .to(panel, { "--split": "77%", duration: .65, ease: "sine.inOut" })
        .to(panel, { "--split": "24%", duration: 1, ease: "power2.inOut" })
        .to(panel, { "--split": "50%", duration: .75, ease: "sine.inOut" });
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        sweep.play();
      }, { threshold: .45 });
      const stop = () => {
        observer.disconnect();
        sweep.kill();
        panel.style.removeProperty("--split");
      };
      observer.observe(panel);
      panel.addEventListener("focusin", stop);
      panel.addEventListener("pointerdown", stop);
      return () => {
        observer.disconnect();
        panel.removeEventListener("focusin", stop);
        panel.removeEventListener("pointerdown", stop);
      };
    });
    return () => media.revert();
  }, [sample]);

  return (
    <div ref={stage} className={p.stage} style={{ "--position": position + "%" } as CSSProperties}>
      <div className={p.window} data-moving={moving || undefined}>
        <RecordView sample={sample} />
        <Paper sample={sample} />
        <div className={p.beam} aria-hidden="true" />
        <div className={p.handle} aria-hidden="true"><ChevronsLeftRight size={21} /></div>
        <input
          aria-label="Compare paperwork and trip record"
          aria-valuetext={`${position}% paperwork, ${100 - position}% trip record`}
          type="range" min="0" max="100" value={position}
          onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
          onPointerDown={() => setMoving(true)}
          onLostPointerCapture={() => setMoving(false)}
          onPointerUp={() => setMoving(false)}
          onPointerCancel={() => setMoving(false)}
        />
      </div>
      <div className={p.controls} role="group" aria-label="Comparison view">
        {views.map(([label, value]) => (
          <button type="button" key={label} aria-pressed={position === value} onClick={() => setPosition(value)}>{label}</button>
        ))}
      </div>
    </div>
  );
}

export function Paperwork({ block }: { block: Block }) {
  const [sample, select] = useState<Sample>(documents[1]);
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
      <div className={p.tabs} role="group" aria-label="Sample document">
        {documents.map((doc) => (
          <button type="button" key={doc.label} onClick={() => select(doc)} aria-pressed={doc === sample}>
            <doc.icon size={17} aria-hidden="true" /> {doc.label}
          </button>
        ))}
      </div>
      <Comparison key={sample.label} sample={sample} />
    </section>
  );
}
