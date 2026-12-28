import { useState } from "react";
import { ArrowRight, Compass, ImageIcon, Map, Package, Truck, UserRound } from "lucide-react";
import { FreightPhoto } from "./freight-photo";
import { assignment, type Lane, type Plan } from "./tour-dispatch";
import t from "./tour-workspace.module.css";

function LaneMap({ lane }: { lane: Lane }) {
  return (
    <svg className={t.map} viewBox="0 0 520 266" fill="none" aria-hidden="true">
      <g stroke="#92d6b5" opacity=".19">
        {Array.from({ length: 21 }, (_, i) => (
          <path key={i} transform={`translate(${i * 11} ${-i * 4})`}
            d="M143 -50 C91 110 291 57 197 131 S135 177 148 210 C163 263 17 180 38 380" />
        ))}
        <path d="M0 117 37 105 78 70 142 2 M38 105 74 124 130 106 168 108 199 72 343 26 426 45 509 -12 M-7 214 50 223 128 179 214 200 251 170 314 179 379 112 430 105 467 28 M366 -11 343 26 304 89 254 121 251 170 267 234 367 287 M379 112 438 200 515 175 550 183 M438 200 398 229 300 241 250 278 M128 179 130 106 116 50 68 -4 M241 111 222 69 196 0" strokeWidth="1.8" />
        <path d="M19 275 72 113 185 172 238 160 271 125 364 130 423 62 510 50 M293 36 287 107 359 190 410 187 452 260" strokeDasharray="4 6" />
      </g>
      <path d={lane.path} stroke="#062821" strokeWidth="14" strokeLinejoin="round" />
      <path d={lane.path} stroke="#b4d4c9" strokeWidth="3.5" strokeDasharray="6 6" />
      <path d={lane.path} className={t.trail} stroke="#85f8b6" strokeWidth="5" strokeLinecap="round"
        pathLength="100" strokeDasharray="100" strokeDashoffset={100 - lane.progress} />
      <circle cx="78" cy="70" r="8" fill="#0d5a44" stroke="#c1ffd9" strokeWidth="4" />
      <circle cx="438" cy="200" r="8" fill="#ffcf80" stroke="#fff6dc" strokeWidth="4" />
      <g transform={`translate(${lane.marker[0]} ${lane.marker[1]})`}>
        <circle r="32" fill="#aff7b6" opacity=".22" />
        <circle r="22" fill="#efffdd" />
        <Truck x="-13" y="-13" width="26" height="26" color="#06533e" />
      </g>
      <g fill="#fff" textAnchor="middle" fontWeight="550" fontSize="21" stroke="#0b382f" strokeWidth="6" paintOrder="stroke">
        <text x="78" y="30">{lane.from}</text>
        <text x="438" y="250">{lane.to}</text>
      </g>
    </svg>
  );
}

export function TripSummary({ lane, plan }: { lane: Lane; plan: Plan }) {
  const { plate, driver } = assignment(lane, plan);
  const [showRoute, setShowRoute] = useState(false);
  const scene = lane.status === "In transit" ? "highway" : lane.status === "Loading" ? "receiving" : "delivery";
  return (
    <aside className={t.summary} aria-label="Selected trip" aria-live="polite" aria-atomic="true">
      <div className={t.mapHeader}>
        <span>
          <Compass size={16} />{lane.id}
          <span className={showRoute ? undefined : "sr-only"}>· {lane.distance} km</span>
        </span>
        <button type="button" onClick={() => setShowRoute(!showRoute)}>
          {showRoute ? <><ImageIcon size={15} /> Trip photo</> : <><Map size={15} /> Route sketch</>}
        </button>
      </div>
      {showRoute ? (
        <LaneMap key={lane.id} lane={lane} />
      ) : (
        <div className={t.cover}>
          <FreightPhoto scene={scene} treatment="cover" label={`${lane.distance} km`} sizes="(max-width: 900px) 100vw, 490px" />
        </div>
      )}
      <div className={t.manifest}>
        <div>{lane.from} <ArrowRight size={20} aria-label="to" /> {lane.to}</div>
        <dl>
          <div><dt><Truck size={15} /> Vehicle</dt><dd>{plate}</dd></div>
          <div><dt><UserRound size={15} /> Driver</dt><dd>{driver}</dd></div>
          <div><dt><Package size={15} /> Load</dt><dd>{plan.load} · {lane.tonnes} t</dd></div>
        </dl>
      </div>
    </aside>
  );
}
