"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, FileCheck2, Grid2X2, Truck, UsersRound } from "lucide-react";
import { useRef, useState } from "react";
import type { Block } from "./content-types";
import { FreightPhoto, type FreightScene } from "./freight-photo";
import { FreightLink } from "./link";
import { usePanelMotion } from "./motion";
import { ReanAiTeaser } from "./preview";
import { productScreens } from "./product-screens";
import styles from "./workflow-library.module.css";

const filters = [
  { id: "transport", title: "Dispatch and fleet", icon: Truck },
  { id: "documents", title: "Delivery and billing", icon: FileCheck2 },
  { id: "customers", title: "Customers and AI", icon: UsersRound },
  { id: "all", title: "All workflows", icon: Grid2X2 },
] as const;

type Filter = (typeof filters)[number]["id"];
const filterByRoute: Readonly<Record<string, Exclude<Filter, "all">>> = {
  "/dispatch": "transport",
  "/fleet": "transport",
  "/proof": "documents",
  "/finance": "documents",
  "/customer-portal": "customers",
  "/?preview=rean#product-preview": "customers",
};

const customerPortal = {
  title: productScreens.customer.label,
  text: "Give customers a place to check shared shipment updates, delivery proof and invoices.",
  href: productScreens.customer.href,
  image: productScreens.customer.src,
};

const workflowScenes: Partial<Record<string, FreightScene>> = {
  "/dispatch": "dispatch",
  "/fleet": "blueprint",
  "/proof": "scanner",
  "/finance": "delivery",
  "/customer-portal": "parcel",
};

function RollingLabel({ label }: { label: string }) {
  return (
    <span className={styles.roll}>
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </span>
  );
}

export function WorkflowLibrary({ block }: { block: Block }) {
  const [filter, select] = useState<Filter>("transport");
  const panel = useRef<HTMLDivElement>(null);
  usePanelMotion(panel, filter);
  const cards = [...block.cards, customerPortal]
    .filter(({ href }) => href && (filter === "all" || filterByRoute[href] === filter));

  return (
    <section id={block.id} aria-labelledby="workflow-library-title" className={styles.section} data-reveal>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <h2 id="workflow-library-title">{block.title}</h2>
            <p>{block.intro}</p>
          </div>
          <a href="#find-your-fit" className={styles.recommendation}>
            <RollingLabel label="Find the right workflow" /> <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className={styles.filters} role="group" aria-label="Filter workflows">
          {filters.map(({ id, title, icon: Icon }) => (
            <button type="button" key={id} aria-pressed={filter === id} aria-controls="workflow-results" onClick={() => select(id)}>
              <Icon size={17} aria-hidden="true" />
              {title}
            </button>
          ))}
        </div>
        <div className={styles.results} id="workflow-results" ref={panel} data-all={filter === "all" || undefined}>
          {cards.map(({ title, text, href, image }) => {
            if (!href || !image) return null;
            const rean = href === "/?preview=rean#product-preview";
            const scene = workflowScenes[href];
            return (
              <FreightLink key={href} href={href} className={styles.card} data-panel-part data-category={filterByRoute[href]}>
                <div className={styles.cardArt}>
                  {scene && (
                    <div className={styles.backdrop} aria-hidden="true">
                      <FreightPhoto scene={scene} sizes="(max-width: 599px) 94vw, (max-width: 1250px) 48vw, 590px" />
                    </div>
                  )}
                  {rean ? <ReanAiTeaser /> : (
                    <div className={styles.productShot}>
                      <Image
                        fill
                        src={image}
                        alt=""
                        sizes={filter === "all" ? "(max-width: 599px) 90vw, (max-width: 989px) 47vw, 387px" : "(max-width: 599px) 90vw, (max-width: 1199px) 48vw, 583px"}
                      />
                    </div>
                  )}
                </div>
                <div className={styles.cardCopy}>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <span className={styles.open} aria-hidden="true">
                    <span>Explore</span><ArrowUpRight size={18} />
                  </span>
                </div>
              </FreightLink>
            );
          })}
        </div>
        <FreightLink href="/feature-directory" className={styles.allModules}>
          <RollingLabel label="View all software modules" /> <ArrowRight size={17} aria-hidden="true" />
        </FreightLink>
      </div>
    </section>
  );
}
