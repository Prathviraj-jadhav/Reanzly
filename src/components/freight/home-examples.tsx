"use client";

import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ClipboardCheck,
  Handshake,
  ReceiptText,
  Route,
  Truck,
  UserRound,
  Wrench,
} from "lucide-react";
import { useRef, useState } from "react";
import type { Block } from "./content-types";
import { FreightLink } from "./link";
import { usePanelMotion } from "./motion";
import { ProductArtwork } from "./product-frame";
import { productScreens, type ProductScreen } from "./product-screens";
import p from "./home-lower.module.css";

type Cards = Block["cards"];

const weekIcons = [Route, Wrench, ReceiptText, Truck];
const weekLabels = ["Dispatch", "Fleet", "Billing", "Dispatch"];

export function PlanningBoard({ cards }: { cards: Cards }) {
  const [day, setDay] = useState(0);
  const detail = useRef<HTMLElement>(null);
  usePanelMotion(detail, day);

  const entry = cards[day];
  const Icon = weekIcons[day];
  return (
    <div className={p.planner}>
      <div className={p.boardBar}>
        <strong><CalendarDays size={16} aria-hidden="true" /> Reanzly Planner</strong>
        <span>Sample week · Mumbai hub</span>
      </div>
      <div className={p.week} role="group" aria-label="Planning days">
        {cards.map((card, index) => (
          <button key={card.tag} data-motion-item type="button" aria-pressed={day === index} aria-controls="planning-detail" onClick={() => setDay(index)}>
            <span>{card.tag}</span>
            <strong>{card.title}</strong>
          </button>
        ))}
      </div>
      <article className={p.planDetail} id="planning-detail" ref={detail} aria-live="polite">
        <span className={p.icon} aria-hidden="true"><Icon size={21} strokeWidth={1.8} /></span>
        <div>
          <small>{weekLabels[day]}</small>
          <h3>{entry.title}</h3>
          <p>{entry.text}</p>
        </div>
      </article>
      <figure className={p.planArtwork} data-motion-item>
        <ProductArtwork screen="trips" sizes="(max-width: 920px) 89vw, 710px" />
        <figcaption>Trip register preview</figcaption>
      </figure>
    </div>
  );
}

const roleScreens: Record<string, ProductScreen> = {
  Owner: "dashboard",
  "Operations manager": "trips",
  "Fleet manager": "fleet",
  "Finance manager": "billing",
  Vendor: "documents",
  Customer: "customer",
  Driver: "trips",
};

const roleIcons = [BriefcaseBusiness, ClipboardCheck, Truck, ReceiptText, Handshake, Building2, UserRound];

export function RoleWorkspace({ cards }: { cards: Cards }) {
  const [selected, select] = useState(0);
  const detail = useRef<HTMLDivElement>(null);
  usePanelMotion(detail, selected);

  const role = cards[selected];
  const screen = roleScreens[role.title];
  const link = role.links[0];

  return (
    <div className={p.roleWorkspace}>
      <div className={p.roleTabs} role="group" aria-label="Choose a role">
        {cards.map((card, index) => {
          const Icon = roleIcons[index];
          return (
            <button key={card.title} data-motion-item type="button" aria-pressed={selected === index} aria-controls="role-preview" onClick={() => select(index)}>
              <Icon size={17} strokeWidth={1.8} aria-hidden="true" /> {card.title}
            </button>
          );
        })}
      </div>
      <div id="role-preview" className={p.rolePanel} ref={detail} aria-live="polite">
        <div className={p.roleCopy} data-panel-part>
          <h3>{role.title}</h3>
          <p>{role.text}</p>
          <FreightLink className={p.textLink} href={link.href}>
            {link.label} <ArrowRight size={16} aria-hidden="true" />
          </FreightLink>
        </div>
        <figure className={p.roleArtwork} data-panel-part>
          <div className={p.frameBar}><span /> <span /> <span /> <small>{productScreens[screen].label} preview</small></div>
          <ProductArtwork screen={screen} sizes="(max-width: 720px) 88vw, 690px" />
          <figcaption>Related Reanzly screen · sample data</figcaption>
        </figure>
      </div>
    </div>
  );
}
