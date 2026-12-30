"use client";

import Image from "next/image";
import { CalendarCheck2, ClipboardCheck, Timer, Truck } from "lucide-react";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useMotion } from "./motion";
import { routeTraces } from "./route-traces";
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

function RouteTrace({ file }: { file: keyof typeof routeTraces }) {
  const ref = useRef<SVGSVGElement>(null);
  useMotion(ref, (overlay) => {
    const line = overlay.querySelector("path")!;
    const dot = overlay.querySelector("circle")!;
    const length = line.getTotalLength();
    const progress = { distance: 0 };
    const start = line.getPointAtLength(0);
    dot.setAttribute("cx", String(start.x));
    dot.setAttribute("cy", String(start.y));
    const trace = gsap.timeline({
      scrollTrigger: {
        trigger: overlay, start: "top 90%", end: "bottom 10%",
        toggleActions: "restart reset restart reset",
      },
    });
    trace.set(overlay, { opacity: 1 })
      .fromTo(line, { strokeDasharray: length, strokeDashoffset: length }, {
        strokeDashoffset: 0, duration: 1.8, ease: "power1.inOut",
      })
      .to(progress, {
        distance: length, duration: 1.8, ease: "power1.inOut",
        onUpdate() {
          const { x, y } = line.getPointAtLength(progress.distance);
          dot.setAttribute("cx", String(x));
          dot.setAttribute("cy", String(y));
        },
      }, 0)
      .to(dot, { attr: { r: 34 }, fillOpacity: 0, duration: 0.55 }, 1.8)
      .to(overlay, { opacity: 0, duration: 0.55 }, 1.8);
  }, [file]);

  return (
    <svg className={p.trace} ref={ref} viewBox="0 0 800 450" aria-hidden="true">
      <path d={routeTraces[file]} fill="none" stroke="#102c63" strokeWidth="5" strokeLinecap="round" />
      <circle r="10" fill="#102c63" stroke="white" strokeWidth="4" />
    </svg>
  );
}

export function OperationsMap({ cards }: { cards: Block["cards"] }) {
  const [selected, select] = useState(0);
  const [loaded, setLoaded] = useState<string>();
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
              <li key={card.title} data-motion-item>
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
              key={route.file} onLoad={() => setLoaded(route.file)} width={1600} height={900} sizes="(max-width: 920px) 94vw, 560px" />
            {loaded === route.file && <RouteTrace file={route.file} />}
          </a>
        )}
        <figcaption>Sample route · <a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></figcaption>
      </figure>
    </div>
  );
}
