"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ClipboardList, LayoutDashboard, Package, ReceiptText } from "lucide-react";
import { FreightLink } from "./link";
import styles from "./homepage.module.css";

const screens = [
  { id: "dispatch", label: "Operations", screen: "Trips workspace", image: "dispatch", icon: ClipboardList, href: "/dispatch", copy: "See what’s booked, what’s moving and what needs a decision." },
  { id: "portal", label: "Customer portal", screen: "Customer portal", image: "customer", icon: Package, href: "/connect", copy: "Let customers check shipments, invoices and proof of delivery before they pick up the phone." },
  { id: "billing", label: "Billing", screen: "Invoice workspace", image: "billing", icon: ReceiptText, href: "/finance", copy: "The truck made it. Get the invoice out the door and see what’s still due." },
  { id: "dashboard", label: "Dashboard", screen: "Owner dashboard", image: "dashboard", icon: LayoutDashboard, href: "/platform", copy: "Start the day with on-time delivery, revenue and the issues that need your attention." },
] as const;

export function HomeShowcase() {
  const [selected, setSelected] = useState<(typeof screens)[number]["id"]>("dispatch");
  const current = screens.find((screen) => screen.id === selected) ?? screens[0];

  return (
    <figure id="workspace-preview" className={styles.showcase} data-enter>
      <div className={styles.screenControls} role="group" aria-label="Choose a Reanzly workspace">
        {screens.map(({ id, label, icon: Icon }) => (
          <button type="button" key={id} aria-pressed={current.id === id} onClick={() => setSelected(id)}>
            <Icon size={15} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
      <div className={styles.screenStage}>
        <div className={styles.screenFrame}>
          <div className={styles.screenBar}>
            <span aria-hidden="true" className={styles.windowDots}><i /><i /><i /></span>
            <span>{current.screen}</span>
            <span className={styles.sample}>Sample data</span>
          </div>
          <Image key={current.id} src={`/freight/home/${current.image}.webp`} alt={`${current.screen} in Reanzly with sample data`} width={1440} height={900} preload={current.id === "dispatch"} sizes="(max-width: 760px) 100vw, 790px" />
        </div>
      </div>
      <figcaption className={styles.screenCaption} aria-live="polite">
        <p>{current.copy}</p>
        <FreightLink href={current.href}>Explore {current.label.toLowerCase()} <ArrowUpRight size={15} aria-hidden="true" /></FreightLink>
      </figcaption>
    </figure>
  );
}
