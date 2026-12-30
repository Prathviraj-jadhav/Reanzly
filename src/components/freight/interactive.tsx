"use client";
import { useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { DeferredSection } from "../ui/deferred-section";
import { Questions } from "./preview";
import { BusinessDiscovery, ShipmentJourney } from "./discovery";
import s from "./site.module.css";
const loading = () => (
  <div
    role="status"
    className="min-h-80 animate-pulse motion-reduce:animate-none"
  >
    Loading…
  </div>
);
export const ItCatalogue = dynamic(() => import("./it-catalogue").then(mod => mod.ItCatalogue), { loading });
const TourWorkspace = dynamic(() => import("./tour-workspace"), { loading });
const Calculator = dynamic(() => import("./tools").then((m) => m.Calculator), {
  loading,
});
const Contact = dynamic(() => import("./tools").then((m) => m.Contact), {
  ssr: false,
  loading,
});
const Memory = dynamic(() => import("./tools").then((m) => m.Memory), {
  loading,
});
export function Tool({ name }: { name: string }) {
  if (name === "screens") return <TourWorkspace />;
  if (name === "ai") return <Questions illustrated />;
  if (name === "contact") return <Contact />;
  if (name === "memory") return <Memory />;
  if (name === "discovery") return <BusinessDiscovery />;
  if (name === "shipment-journey") return <ShipmentJourney />;
  return (
    <DeferredSection label="Cost estimator" minHeight="320px">
      <Calculator roi={name === "roi"} />
    </DeferredSection>
  );
}
export function Filter({
  tags,
  children,
}: {
  tags: string[];
  children: ReactNode[];
}) {
  const [filter, setFilter] = useState("All");
  return (
    <>
      <div className={s.tabs}>
        {["All", ...new Set(tags)].map((t) => (
          <button
            key={t}
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className={s.grid}>
        {children.filter((_, i) => filter === "All" || tags[i] === filter)}
      </div>
    </>
  );
}
