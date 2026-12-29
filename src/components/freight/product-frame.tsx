import Image from "next/image";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import type { ReactNode } from "react";
import { FreightLink } from "./link";
import { productScreens, type ProductScreen } from "./product-screens";
import p from "./product.module.css";

function WindowBar({ label }: { label: string }) {
  return (
    <div className={p.windowBar}>
      <span className={p.windowControls} aria-hidden="true"><i /><i /><i /></span>
      <span className={p.windowLabel}>{label}</span>
      <span className={p.sample}>Sample data</span>
    </div>
  );
}

export function ProductArtwork({ screen, sizes, priority = false }: { screen: ProductScreen; sizes: string; priority?: boolean }) {
  const { src, label, height } = productScreens[screen];
  return <Image unoptimized src={src} width={1440} height={height} sizes={sizes} loading={priority ? "eager" : "lazy"} alt={`Reanzly ${label} screen`} />;
}

export function ProductFrame({ screen, priority = false, showLink = false }: { screen: ProductScreen; priority?: boolean; showLink?: boolean }) {
  const content = productScreens[screen];
  return (
    <figure className={[p.frame, showLink && p.showcase].filter(Boolean).join(" ")} data-screen={screen}>
      <WindowBar label={content.label} />
      <div className={p.artwork}>
        <ProductArtwork screen={screen} sizes={showLink ? "(max-width: 720px) 92vw, (max-width: 1110px) 94vw, 1040px" : "1440px"} priority={priority} />
      </div>
      <figcaption className={p.caption}>
        <p>{content.detail}{screen === "fleet" && <> · <a className={p.credit} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></>}</p>
        <div className={p.captionActions}>
          {showLink && <FreightLink href={content.href} className={p.productLink}>{content.action}<ArrowUpRight size={15} aria-hidden="true" /></FreightLink>}
          <a href={content.src} target="_blank" rel="noopener" className={p.openScreen} aria-label={`Open full-size ${content.label} preview in a new tab`} title="Open full-size preview">
            <Maximize2 size={16} aria-hidden="true" />
          </a>
        </div>
      </figcaption>
    </figure>
  );
}

export function ProductWindow({ children }: { children: ReactNode }) {
  return (
    <div className={p.frame + " " + p.assistantPreview}>
      <WindowBar label="Rean AI" />
      {children}
    </div>
  );
}
