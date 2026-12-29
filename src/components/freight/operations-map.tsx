"use client";

import Image from "next/image";
import { CalendarCheck2, ClipboardCheck, Timer, Truck } from "lucide-react";
import { useState } from "react";
import type { Block } from "./content-types";
import p from "./home-lower.module.css";

// Local cartography from OpenFreeMap and OSRM. Sample reports only, no GPS requests.
const routes = {
  "RZ-1042": { file: "pune", report: "Last report at Lonavala", icon: Truck, tone: "sky" },
  "RZ-1045": { file: "surat", report: "Last report near Vapi", icon: Timer, tone: "steel" },
  "RZ-1038": { file: "nashik", report: "Arrived in Nashik", icon: ClipboardCheck, tone: "ice" },
  "RZ-1036": { file: "arrived", report: "Delivered in Pune", icon: CalendarCheck2, tone: "cobalt" },
} as const;

function tripRoute(id: string) {
  return Object.hasOwn(routes, id) ? routes[id as keyof typeof routes] : null;
}

export function OperationsMap({ cards }: { cards: Block["cards"] }) {
  const [selected, select] = useState(0);
  const trip = cards[selected];
  const route = tripRoute(trip.title);
  return (
    <div className={p.operationsGrid}>
      <div className={p.opsQueue}>
        <div className={p.boardBar}>
          <strong>Control tower</strong>
          <span>Sample trips</span>
        </div>
        <ul>
          {cards.map((card, index) => {
            const sample = tripRoute(card.title);
            const Icon = sample?.icon ?? Truck;
            return (
              <li key={card.title}>
                <button className={p.opsRow} type="button" aria-pressed={selected === index}
                  aria-controls="fleet-sample" disabled={!sample} onClick={() => select(index)}>
                  <span className={p.opsIcon} data-tone={sample?.tone}><Icon size={18} aria-hidden="true" /></span>
                  <span>
                    <strong>{card.title}</strong>
                    <span className={p.opsText}>{card.text}</span>
                  </span>
                  <span className={p.opsStatus} data-tone={sample?.tone}>{card.tag === "Waiting for POD" ? "Proof missing" : card.tag}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <figure id="fleet-sample" className={p.opsFigure}>
        <div className={p.frameBar}><small>Fleet map</small> <span aria-live="polite">{trip.title} · {route?.report}</span></div>
        {route && (
          <a className={p.routeImage} href={`/freight/product/route-${route.file}.webp`} target="_blank" rel="noopener"
            aria-label={`Open full map for ${trip.title} in a new tab`}>
            <Image src={`/freight/product/route-${route.file}.webp`} alt={trip.text + " " + route.report}
              width={1600} height={900} sizes="(max-width: 920px) 94vw, 560px" />
          </a>
        )}
        <figcaption>Sample route · <a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></figcaption>
      </figure>
    </div>
  );
}
