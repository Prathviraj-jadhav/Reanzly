"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ClipboardList, LayoutDashboard, ListTodo, Package, ReceiptText, Truck } from "lucide-react";
import { FreightLink } from "./link";
import styles from "./homepage.module.css";

const screens = [
  { id: "dashboard", label: "Dashboard", screen: "Owner dashboard", image: "dark-dashboard", icon: LayoutDashboard, href: "/platform", copy: "See what needs your attention before the first call of the day." },
  { id: "dispatch", label: "Operations", screen: "Trips workspace", image: "dark-trips", icon: ClipboardList, href: "/dispatch", copy: "See what’s booked, what’s moving and what needs a nudge." },
  { id: "portal", label: "Customer portal", screen: "Customer portal", image: "dark-customer", icon: Package, href: "/connect", copy: "Give customers somewhere to look before they give you a call." },
  { id: "billing", label: "Billing", screen: "Invoice workspace", image: "dark-billing", icon: ReceiptText, href: "/finance", copy: "The truck made it. Now get the invoice out the door." },
] as const;

const updates = [
  { icon: Truck, className: styles.truckCard, title: "A truck is on the way", text: "Pune to Nagpur. No phone call was harmed." },
  { icon: ReceiptText, className: styles.invoiceCard, title: "Invoice sent. Actually sent.", text: "Draft, sent or paid. Everyone can see." },
  { icon: ListTodo, className: styles.priorityCard, title: "Three things need you today", text: "Overdue invoice, fitness certificate, pending POD." },
];

export function HomeShowcase() {
  const [selected, setSelected] = useState<(typeof screens)[number]["id"]>("dashboard");
  const current = screens.find((screen) => screen.id === selected) ?? screens[0];

  return (
    <figure id="workspace-preview" className={styles.showcase} data-enter>
      <div className={styles.screenStage}>
        <div className={styles.screenFrame}>
          <div className={styles.screenBar}>
            <span aria-hidden="true" className={styles.windowDots}><i /><i /><i /></span>
            <span>app.reanzly.com</span>
            <span className={styles.sample}>Sample data</span>
          </div>
          <Image key={current.id} src={`/freight/home/${current.image}.webp`} alt={`${current.screen} in Reanzly with sample data`} width={1200} height={750} preload={current.id === "dashboard"} sizes="(max-width: 850px) 95vw, (max-width: 1300px) 90vw, 1200px" />
        </div>
        {current.id === "dashboard" && updates.map(({ icon: Icon, className, title, text }) => (
          <div key={title} className={`${styles.floatingCard} ${className}`}>
            <span className={styles.floatingIcon}><Icon size={16} aria-hidden="true" /></span>
            <div><strong>{title}</strong><small>{text}</small></div>
          </div>
        ))}
      </div>
      <div className={styles.screenControls} role="group" aria-label="Choose a Reanzly workspace">
        {screens.map(({ id, label, icon: Icon }) => (
          <button type="button" key={id} aria-pressed={current.id === id} onClick={() => setSelected(id)}>
            <Icon size={15} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
      <figcaption className={styles.screenCaption} aria-live="polite">
        <p>{current.copy}</p>
        <FreightLink href={current.href}>Explore {current.label.toLowerCase()} <ArrowUpRight size={15} aria-hidden="true" /></FreightLink>
      </figcaption>
    </figure>
  );
}
