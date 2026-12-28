"use client";

import { useId, useRef, useState, type CSSProperties } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  FileCheck2,
  FileText,
  Flag,
  Handshake,
  ListChecks,
  Network,
  Package,
  PackageCheck,
  ReceiptText,
  Route,
  SlidersHorizontal,
  TriangleAlert,
  Truck,
  UserRound,
  UsersRound,
} from "lucide-react";
import { discoveryGroups, shipmentStages } from "./discovery-data";
import { FreightPhoto, type FreightScene } from "./freight-photo";
import { FreightLink } from "./link";
import { usePanelMotion } from "./motion";
import d from "./details.module.css";

const groupIcons = [Building2, UsersRound, SlidersHorizontal, Network];
const stageIcons = [ClipboardList, FileText, ClipboardCheck, Truck, Package, Route, PackageCheck, FileCheck2, ReceiptText, CreditCard, Handshake];
const stageScenes: Record<(typeof shipmentStages)[number]["title"], FreightScene> = {
  Requirement: "receiving",
  Quotation: "dispatch",
  Booking: "dispatch",
  Assignment: "driver",
  Pickup: "receiving",
  Transit: "highway",
  Delivery: "delivery",
  "Proof of delivery": "delivery",
  Invoice: "dispatch",
  Payment: "delivery",
  Settlement: "driver",
};

export function BusinessDiscovery() {
  const [selection, setSelection] = useState({ group: 0, option: 0 });
  const selectId = useId();
  const result = useRef<HTMLElement>(null);
  const group = discoveryGroups[selection.group];
  const option = group.options[selection.option];
  const ResultIcon = groupIcons[selection.group];
  usePanelMotion(result, `${selection.group}:${selection.option}`);

  return (
    <div className={d.explorer}>
      <div className={d.explorerModes} role="group" aria-label="Find Reanzly by">
        {discoveryGroups.map(({ label }, index) => {
          const Icon = groupIcons[index];
          return (
            <button key={label} type="button" aria-pressed={index === selection.group} onClick={() => setSelection({ group: index, option: 0 })}>
              <Icon size={18} aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>
      <div className={d.explorerLayout}>
        <div className={d.explorerInput}>
          <label htmlFor={selectId}>Choose a {group.label.toLowerCase()}</label>
          <select id={selectId} value={selection.option} onChange={(event) => setSelection({ group: selection.group, option: Number(event.target.value) })}>
            {group.options.map((item, index) => <option key={item.label} value={index}>{item.label}</option>)}
          </select>
        </div>
        <article ref={result} className={d.explorerResult} aria-live="polite">
          <span className={d.cardIcon} aria-hidden="true"><ResultIcon size={22} strokeWidth={1.7} /></span>
          <h3>{option.label}</h3>
          <p>{option.detail}</p>
          <FreightLink href={option.href} className={d.cardLink}>
            {option.action ?? "View this workflow"}
            <ArrowRight size={17} aria-hidden="true" />
          </FreightLink>
        </article>
      </div>
    </div>
  );
}

export function ShipmentJourney() {
  const [active, setActive] = useState(0);
  const detail = useRef<HTMLElement>(null);
  const stage = shipmentStages[active];
  const StageIcon = stageIcons[active];
  usePanelMotion(detail, active);

  return (
    <div className={d.journey}>
      <div className={d.journeyRail} role="group" aria-label="Choose a shipment stage">
        <span className={d.railProgress} style={{ "--rail-progress": active / (shipmentStages.length - 1) } as CSSProperties} aria-hidden="true" />
        {shipmentStages.map(({ title }, index) => {
          const Icon = stageIcons[index];
          return (
            <button key={title} type="button" aria-pressed={index === active} data-passed={index < active || undefined} onClick={() => setActive(index)}>
              <span aria-hidden="true"><Icon size={17} strokeWidth={1.75} /></span>
              {title}
            </button>
          );
        })}
      </div>
      <article ref={detail} className={d.journeyDetail} aria-live="polite">
        <div className={d.journeyHeading}>
          <FreightPhoto scene={stageScenes[stage.title]} sizes="(max-width: 720px) 90vw, (max-width: 1200px) 35vw, 440px" />
          <div className={d.photoCaption}>
            <span className={d.cardIcon} aria-hidden="true"><StageIcon size={23} strokeWidth={1.7} /></span>
            <h3>{stage.title}</h3>
          </div>
        </div>
        <dl className={d.journeyFacts}>
          <div><dt><UserRound size={16} aria-hidden="true" />Who handles it</dt><dd>{stage.lead}</dd></div>
          <div><dt><ListChecks size={16} aria-hidden="true" />What’s shared</dt><dd>{stage.shared}</dd></div>
          <div><dt><Flag size={16} aria-hidden="true" />Next action</dt><dd>{stage.task}</dd></div>
          <div><dt><TriangleAlert size={16} aria-hidden="true" />If something goes wrong</dt><dd>{stage.exception}</dd></div>
        </dl>
      </article>
      <div className={d.journeyControls}>
        <button type="button" disabled={active === 0} onClick={() => setActive(active - 1)}>
          <ArrowLeft size={16} aria-hidden="true" /> Previous stage
        </button>
        <span>Stage {active + 1} of {shipmentStages.length}</span>
        <button type="button" disabled={active === shipmentStages.length - 1} onClick={() => setActive(active + 1)}>
          Next stage <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
