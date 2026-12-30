"use client";

import { useId, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Boxes, Building2, ChartNoAxesCombined, ClipboardCheck, Cloud,
  CodeXml, Factory, FileCheck2, Gauge, Headset, Laptop, ListChecks, Megaphone, MonitorCog,
  type LucideIcon, Network, PanelsTopLeft, Plus, Route, Search, Server, Truck, Users, Warehouse, Wrench, X,
} from "lucide-react";
import { CardArt } from "./card-art";
import { enquiry } from "./enquiry";
import { categories, offers, type Category, type Offer } from "./it-offers";
import { FreightLink } from "./link";
import { usePanelMotion } from "./motion";
import journal from "./journal.module.css";
import s from "./site.module.css";
import c from "./it-catalogue.module.css";

const icons: Record<string, LucideIcon> = {
  WMS: Warehouse, TMS: Truck, LMS: Route, FMS: Gauge, MES: Factory, QMS: ClipboardCheck,
  Automation: MonitorCog, ERP: Boxes, CMMS: Wrench, HRMS: Users, VMS: Building2, CRM: PanelsTopLeft,
  Virtual: Laptop, PMS: ListChecks, Development: CodeXml, Infrastructure: Server, Cloud,
  ITMS: Headset, BI: ChartNoAxesCombined, Consulting: Network, SOP: FileCheck2, Marketing: Megaphone,
};

function OfferCard({ offer }: { offer: Offer }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const details = useRef<HTMLDivElement>(null);
  usePanelMotion(details, open, open);
  const Icon = icons[offer.code];
  const topic = offer.name.toLowerCase().includes(offer.code.toLowerCase()) ? offer.name : `${offer.code} · ${offer.name}`;
  const contact = enquiry(offer.category === "Advisory & growth" ? "growth" : "project", topic);

  return (
    <article className={c.offer} aria-labelledby={id + "-title"}>
      <CardArt index={offers.indexOf(offer)} banner />
      <div className={c.code}><Icon size={19} aria-hidden="true" />{offer.code}</div>
      <h3 id={id + "-title"}>{offer.name}</h3>
      <p>{offer.summary}</p>
      <button type="button" className={c.toggle} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? "Hide details" : "Scope and example"}<span className="sr-only"> for {offer.name}</span>
        <Plus size={18} aria-hidden="true" />
      </button>
      <div ref={details} className={c.details} id={id} hidden={!open}>
        <p data-panel-part><strong>What we can scope</strong>{offer.scope}</p>
        <p data-panel-part><strong>In practice</strong>{offer.example}</p>
        {offer.related && <FreightLink href={offer.related.href} data-panel-part>{offer.related.label}<ArrowUpRight size={15} aria-hidden="true" /></FreightLink>}
        <FreightLink className={c.enquire} href={contact.href} data-panel-part>
          Discuss this project<span className="sr-only"> for {offer.name}</span><ArrowRight size={16} aria-hidden="true" />
        </FreightLink>
      </div>
    </article>
  );
}

export function ItCatalogue({ title, intro }: { title: string; intro: string }) {
  const [category, setCategory] = useState<Category | "All">("All");
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const term = query.trim().toLowerCase();
  const exact = offers.find(offer => offer.code.toLowerCase() === term);
  const visible = offers.filter(offer => {
    if (category !== "All" && category !== offer.category) return false;
    if (exact && /^[A-Z]+$/.test(exact.code)) return offer === exact;
    const text = [offer.code, offer.name, offer.category, offer.summary, offer.scope, offer.example].join(" ").toLowerCase();
    return term.split(/\s+/).every(word => text.includes(word));
  });
  usePanelMotion(results, category, visible.length > 0);

  function reset() {
    setQuery("");
    setCategory("All");
    search.current?.focus();
  }

  return (
    <section id="it-catalogue" aria-labelledby="catalogue-title" className={`${s.block} ${journal.section} ${c.catalogue}`} data-reveal>
      <small>IT catalogue</small>
      <h2 id="catalogue-title">{title}</h2>
      <p>{intro}</p>
      <div className={c.controls} role="search" aria-label="IT catalogue">
        <div className={c.search}>
          <Search size={17} aria-hidden="true" />
          <input ref={search} type="search" value={query} onChange={event => setQuery(event.target.value)}
            aria-label="Search products and services" placeholder="Search WMS, payroll, cloud…" />
          {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); search.current?.focus(); }}><X size={16} /></button>}
        </div>
        <div className={c.filters} role="group" aria-label="Filter by area">
          {(["All", ...categories] as const).map(area => (
            <button key={area} type="button" aria-pressed={category === area} onClick={() => setCategory(area)}>{area}</button>
          ))}
        </div>
      </div>
      <div className={c.count}>
        <span role="status">{visible.length} of {offers.length} products and services</span>
        {(query || category !== "All") && <button type="button" onClick={reset}>Reset filters</button>}
      </div>
      <div className={c.grid} ref={results}>
        {visible.map(offer => <OfferCard key={offer.code} offer={offer} />)}
      </div>
      {!visible.length && <p>No matches. Try a different term or reset the filters to see every service.</p>}
    </section>
  );
}
