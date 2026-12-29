"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Scan, ZoomIn } from "lucide-react";
import { productScreens, type ProductScreen } from "./product-screens";
import p from "./product.module.css";

// Focal points are expressed as percentages of the source screenshot.
type Focus = [label: string, x: number, y: number, description: string];
const hotspots: Record<ProductScreen, Focus[]> = {
  dashboard: [
    ["Open issues", 32, 59, "Check how many issues still need review."],
    ["Priorities", 61, 58, "See which deliveries need an updated arrival time."],
    ["Fleet use", 84, 78, "Compare vehicles in use with idle vehicles."],
  ],
  trips: [
    ["Active trips", 33, 22, "Check how many trips are active or planned."],
    ["References", 32, 58, "Match each trip ID to its lorry receipt number."],
    ["Assignment", 75, 58, "Check the vehicle, driver and current trip status."],
  ],
  fleet: [
    ["Route", 38, 56, "Follow the route from Mumbai to Pune and the last report at Lonavala."],
    ["Vehicle status", 85, 36, "See how many vehicles are active, idle or offline."],
    ["GPS feed", 85, 81, "Check for a GPS feed before treating a route as a current location."],
  ],
  documents: [
    ["Receipts", 33, 54, "Match a lorry receipt to the associated trip ID."],
    ["Lane", 60, 54, "Check the origin and destination against the booking."],
    ["Status", 80, 54, "Check whether the lorry receipt has been generated."],
  ],
  billing: [
    ["Outstanding", 48, 27, "Compare outstanding and overdue amounts."],
    ["Due dates", 40, 65, "Find the customer, invoice date and due date."],
    ["Receivables", 83, 65, "Check the amount receivable and its ageing bracket."],
  ],
  customer: [
    ["Shipments", 32, 62, "Check active shipments and tracking availability."],
    ["Proof", 87, 61, "Review the number of deliveries waiting for proof."],
    ["Invoices", 77, 81, "Review recent invoices and their payment status."],
  ],
};

function shift(center: number, zoom: number) {
  return Math.min(0, Math.max(100 - zoom * 100, 50 - center * zoom)) + "%";
}

export function ScreenLens({ screen, children }: { screen: ProductScreen; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const choices: Focus[] = [["Overview", 50, 50, "Choose a detail to zoom into this sample screen."], ...hotspots[screen]];
  const [, x, y, caption] = choices[index];
  const zoom = index ? 1.95 : 1;
  const mobile = index ? 3.3 : 1;
  const frame = {
    "--lens": `translate(${shift(x, zoom)}, ${shift(y, zoom)}) scale(${zoom})`,
    "--lens-mobile": `translate(${shift(x, mobile)}, ${shift(y, mobile)}) scale(${mobile})`,
  } as CSSProperties;
  return (
    <div className={p.lens} style={frame}>
      <div role="group" aria-label={`Explore the ${productScreens[screen].label} screen`}>
        {choices.map(([label], i) => {
          const Icon = i === 0 ? Scan : ZoomIn;
          return (
            <button type="button" key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>
              <Icon size={15} aria-hidden="true" />{label}
            </button>
          );
        })}
      </div>
      <span role="status">{caption}</span>
      {children}
    </div>
  );
}
