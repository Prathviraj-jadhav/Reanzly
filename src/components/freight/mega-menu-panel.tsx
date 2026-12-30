import { useRef } from "react";
import { usePanelMotion } from "./motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FreightLink } from "./link";
import type { MegaMenu } from "./mega-menu-data";
import styles from "./navigation.module.css";

export function MegaMenuPanel({ menu, onNavigate }: { menu: MegaMenu; onNavigate: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  usePanelMotion(panel, menu.title);
  return (
    <div ref={panel} className={styles.panelGrid}>
      <div className={styles.intro} data-panel-part>
        <p className={styles.introTitle}>{menu.title}</p>
        <p>{menu.description}</p>
        <FreightLink href={menu.action.href} onNavigate={onNavigate}>
          {menu.action.label} <ArrowUpRight size={16} aria-hidden="true" />
        </FreightLink>
      </div>
      {menu.columns.map(({ label, links }) => (
        <div className={styles.linkGroup} data-panel-part key={label}>
          <p>{label}</p>
          <ul aria-label={label}>
            {links.map((link) => (
              <li key={link.href}>
                <FreightLink href={link.href} onNavigate={onNavigate}>{link.label}</FreightLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <FreightLink className={styles.feature} data-panel-part href={menu.feature.href} onNavigate={onNavigate}>
        <div className={styles.featureImage} data-duotone={menu.feature.image.startsWith("/freight/product/") ? undefined : ""}>
          <Image
            alt=""
            fill
            src={menu.feature.image}
            sizes="(max-width: 1140px) 1px, 285px"
            style={{ objectPosition: menu.feature.position }}
          />
        </div>
        <span>{menu.feature.title}</span>
        <ArrowUpRight size={17} aria-hidden="true" />
      </FreightLink>
    </div>
  );
}
