"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Truck } from "lucide-react";
import x from "./examples.module.css";

const reports = [
  { place: "Mumbai", time: "Pickup", name: "Assigned", note: "Ravi Patil has the 12-tonne load. Confirm the pickup before promising a departure time.", x: 89, y: 96, offset: 100 },
  { place: "Lonavala", time: "11:10 am", name: "In transit", note: "The last report came from Lonavala. Check for a newer update before confirming the 2 pm slot.", x: 310, y: 197, offset: 50 },
  { place: "Pune", time: "1:40 pm", name: "Delivered", note: "All 12 tonnes arrived before the 2 pm slot. Accounts can now check the signed receipt.", x: 530, y: 284, offset: 0 },
];
const road = "M89 96 L133 104 Q155 107 163 129 L177 163 Q184 180 207 172 L242 159 Q260 153 272 168 L286 185 Q296 197 310 197 L356 197 Q379 197 385 219 L391 239 Q396 256 413 251 L438 244 Q455 239 471 252 L497 275 Q507 284 530 284";

function RouteMap({ index }: { index: number }) {
  const report = reports[index];
  return (
    <div className={x.visual} aria-hidden="true">
      <div className={x.stamp}><span>MH 04 AB 2841</span> Route sketch</div>
      <svg viewBox="0 0 620 370" className={x.map} fill="none">
        <g stroke="#8cceb2" strokeOpacity=".19" strokeWidth="1">
          {Array.from({ length: 20 }, (_, i) => (
            <path key={i} transform={`translate(${i * 13 - 140} ${i * -2})`} d="M254 -30 C244 91 437 83 321 140 S138 245 205 284 S278 341 202 423" />
          ))}
        </g>
        <g stroke="#98c4ab" opacity=".26" strokeWidth="2">
          <path d="M-10 256 75 207 89 96 143 30 152 -20 M89 96 30 82 -7 35 M163 129 201 70 300 40 410 53 441 0 M242 159 237 112 201 70 M356 197 400 144 469 151 535 71 635 48 M310 197 294 274 223 349 221 400 M385 219 434 190 498 200 548 274 638 224 M530 284 520 352 600 394 M530 284 575 300 645 298 M438 244 450 322 400 390 M-10 352 83 313 177 163" />
          <path strokeDasharray="5 7" d="M-4 120 89 96 201 70 245 88 257 108 354 109 393 163 385 219 437 212 483 235 530 284 556 327 626 357" />
        </g>
        <path d={road} stroke="#0a2923" strokeWidth="14" />
        <path d={road} stroke="#adc9b7" strokeWidth="3" strokeDasharray="6 7" />
        <path d={road} stroke="#95f5ba" pathLength="100" strokeWidth="5" strokeLinecap="round" strokeDasharray="100" strokeDashoffset={report.offset} className={x.track} />
        {reports.map((r, i) => (
          <g key={r.place} transform={`translate(${r.x} ${r.y})`}>
            <circle r="9" stroke="#ecfaec" strokeWidth="3" fill={i <= index ? "#6fd8a0" : "#103e33"} />
            <text textAnchor="middle" y={i === 1 ? 52 : -40} fill="#fafff3" fontSize="24" fontWeight="550" stroke="#103d32" strokeWidth="6" paintOrder="stroke">{r.place}</text>
          </g>
        ))}
        <g style={{ transform: `translate(${report.x}px, ${report.y}px)` }} className={x.marker}>
          <circle r="33" fill="#8efbc3" opacity=".21" />
          <circle r="23" fill="#e7ffe9" />
          <Truck x="-13" y="-13" width="26" height="26" color="#004834" />
        </g>
      </svg>
      <div className={x.foot}><MapPin size={16} /> Mumbai <ArrowRight size={15} /> Pune</div>
    </div>
  );
}

export function RouteReplay() {
  const [index, setIndex] = useState(1);
  return (
    <>
      <RouteMap index={index} />
      <div className={x.desk}>
        <span className={x.label}>Trip updates</span>
        <div className={x.timeline} role="group" aria-label="Reported checkpoints">
          {reports.map((r, i) => (
            <button key={r.place} type="button" onClick={() => setIndex(i)} aria-pressed={i === index}>
              <i aria-hidden="true" /><strong>{r.place}</strong><span>{r.time}</span>
            </button>
          ))}
        </div>
        <div className={x.note} role="status"><strong>{reports[index].name}</strong> {reports[index].note}</div>
      </div>
    </>
  );
}
