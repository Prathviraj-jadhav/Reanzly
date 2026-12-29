"use client";

import { useState } from "react";
import { ArrowRight, Minus, Plus, RotateCcw, Truck } from "lucide-react";
import x from "./examples.module.css";

const rate = 24000;
const initial = [9600, 1800, 6200];
const colors = ["var(--fuel-color)", "var(--toll-color)", "var(--other-color)"];
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const rupees = (value: number) => money.format(value);

export function Contribution() {
  const [costs, setCosts] = useState(initial);
  const total = costs.reduce((sum, cost) => sum + cost, 0);
  const remaining = rate - total;
  const margin = (100 * remaining / rate).toFixed(1);
  const segments = [...costs, Math.max(0, remaining)];
  const scale = 100 / Math.max(rate, total);
  return (
    <>
      <div className={x.visual}>
        <div className={x.stamp}><span>Freight · {rupees(rate)}</span> Mumbai to Pune</div>
        <div className={x.chart}>
          <svg viewBox="0 0 240 240" fill="none" aria-hidden="true">
            <circle cx="120" cy="120" r="117" stroke="#9dd6ff" opacity=".5" strokeDasharray="1 6" />
            {segments.map((value, i) => (
              <circle key={i} cx="120" cy="120" r="102" pathLength="100" stroke={colors[i] ?? "#267bd6"}
                strokeWidth="18" transform="rotate(-90 120 120)"
                strokeDasharray={Math.max(0, value * scale - .42) + " 100"}
                strokeDashoffset={-segments.slice(0, i).reduce((a,b) => a + b, 0) * scale} />
            ))}
          </svg>
          <div role="status">
            <span>Contribution</span>
            <strong>{rupees(remaining)}</strong>
            <span>{margin}% margin</span>
          </div>
        </div>
        <div className={x.foot}>Direct costs <span>{rupees(total)}</span></div>
      </div>
      <div className={x.desk}>
        <div className={x.bar}>
          <span className={x.label}>Trip costs</span>
          <button type="button" onClick={() => setCosts(initial)}><RotateCcw size={14} /> Reset</button>
        </div>
        {["Fuel", "Tolls", "Other direct costs"].map((label, i) => (
          <label key={label} className={x.slider}>
            <i aria-hidden="true" style={{ background: colors[i] }} />{label}<b>{rupees(costs[i])}</b>
            <input type="range" min="0" max={[18000, 5000, 12000][i]} step="100" value={costs[i]}
              aria-label={label} aria-valuetext={rupees(costs[i])}
              onChange={event => setCosts(costs.map((n, j) => i === j ? event.target.valueAsNumber : n))} />
          </label>
        ))}
        <div className={x.note}>{remaining < 0 ? "Direct costs exceed the freight rate." : remaining === 0 ? "The freight rate just covers these costs." : "Contribution is the freight rate less these three costs."}</div>
      </div>
    </>
  );
}

const booked = 12;

function Pallets({ count, side }: { count: number; side: "dock" | "truck" }) {
  return (
    <svg viewBox="-2 -5 214 173" fill="none" className={x.pallets} aria-hidden="true">
      {Array.from({length: booked}, (_, i) => {
        const column = i % 3;
        const row = Math.floor(i / 3);
        const filled = i < count;
        return (
          <g key={i} transform={`translate(${114 + (column - row) * 29} ${33 + (column + row) * 16})`}>
            <path d="M0 0 26 14 0 28 -26 14Z" stroke="#9dd6ff" strokeDasharray="3 3" opacity=".5" fill="#082447" />
            {filled && <g className={x.parcel}>
              <path d="M-26 -15 0 -29 26 -15 0 -1Z" fill={side === "dock" ? "#edfaff" : "#9ed3ff"} />
              <path d="M-26 -15 0 -1V28L-26 14Z" fill={side === "dock" ? "#9dd6ff" : "#418eee"} />
              <path d="M26 -15 0 -1V28L26 14Z" fill={side === "dock" ? "#267bd6" : "#164687"} />
              <path d="M-16 -20 10 -6V3L16 0V-10L-10 -24Z" fill="#f7fcff" opacity=".7" />
              <path d="M-21 1 -11 6V13L-21 8Z" fill="#f7fcff" />
            </g>}
          </g>
        );
      })}
    </svg>
  );
}

export function LoadingBay() {
  const [loaded, setLoaded] = useState(8);
  const left = booked - loaded;
  return (
    <>
      <div className={x.visual}>
        <div className={x.stamp}><span>Dock 04</span> MH 04 AB 2841</div>
        <div className={x.bay}>
          <div><Pallets count={left} side="dock" />On dock · {left} t</div>
          <ArrowRight size={20} aria-hidden="true" />
          <div><Pallets count={loaded} side="truck" />On truck · {loaded} t</div>
        </div>
        <div className={x.foot}><Truck size={16} /> Booked weight <span>12 tonnes</span></div>
      </div>
      <div className={x.desk}>
        <div className={x.bar}>
          <span className={x.label}>Truck load</span>
          <button type="button" onClick={() => setLoaded(8)}><RotateCcw size={14} /> Reset</button>
        </div>
        <div className={x.weight}>{loaded} <span>of 12 tonnes</span></div>
        <meter className={x.meter} aria-label="Tonnes on truck" min="0" max={booked} value={loaded} />
        <div className={x.changes}>
          <button type="button" disabled={!loaded} onClick={() => setLoaded(loaded - 1)}><Minus size={16} /> Unload 1 t</button>
          <button type="button" disabled={!left} onClick={() => setLoaded(loaded + 1)}><Plus size={16} /> Load 1 t</button>
        </div>
        <div className={x.note} role="status">{left ? `${left} ${left === 1 ? "pallet remains" : "pallets remain"} on the dock. Hold dispatch until the full load is on board.` : "The weight matches the booking. Hand the load record to dispatch for the final checks."}</div>
      </div>
    </>
  );
}
