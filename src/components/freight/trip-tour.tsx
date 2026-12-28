import { Calculator, CircleCheckBig, ClipboardList, FileSignature, MapPin, ReceiptText } from "lucide-react";
import type { Block } from "./content-types";
import { FreightBands } from "./freight-bands";
import { FreightPhoto } from "./freight-photo";
import { TourIndex } from "./tour-index";
import t from "./trip-tour.module.css";

const patterns = ["slats", "arch", "steps"] as const;
const visuals = [
  { icon: ClipboardList, scene: "dispatch" },
  { icon: MapPin, scene: "yard" },
  { icon: FileSignature, scene: "delivery" },
  { icon: Calculator, scene: null },
  { icon: ReceiptText, scene: null },
  { icon: CircleCheckBig, scene: null },
] as const;

export function TripTour({ cards }: Pick<Block, "cards">) {
  return (
    <section className={t.tour} aria-label="Sample trip from Mumbai to Pune" data-reveal>
      <TourIndex stages={cards.map(({ id, title }) => ({ id: id!, title }))} />
      <div className={t.sequence}>
        {cards.map(({ id, title, tag, text, items }, index) => {
          const { icon: Icon, scene } = visuals[index] ?? visuals[0];
          const details = (
            <ul className={t.data}>
              {items.map((item) => {
                const [name, value] = item.split(" · ");
                return (
                  <li key={item}>
                    <span>{name}</span>{value && <><span className="sr-only"> · </span><strong>{value}</strong></>}
                  </li>
                );
              })}
            </ul>
          );
          return (
            <article id={id} key={id} tabIndex={-1} className={t.stage} aria-labelledby={id + "-title"} data-motion-item>
              <div className={t.copy}>
                <small><Icon size={17} aria-hidden="true" />{tag}</small>
                <h3 id={id + "-title"}>{title}</h3>
                <p>{text}</p>
                {scene && details}
              </div>
              {scene ? (
                <div className={t.photo}>
                  <FreightPhoto scene={scene} eager={index === 0} treatment="poster" label={index === 1 ? "Transit" : undefined} sizes="(max-width: 700px) 94vw, 385px" />
                </div>
              ) : (
                <div className={t.finance}>
                  <FreightBands pattern={patterns[index - 3] ?? "slats"} />
                  <div className={t.receipt}>
                    <div className={t.mark} aria-hidden="true">
                      <Icon size={23} strokeWidth={1.6} />
                      <span>{tag.split(" · ").at(-1)}</span>
                    </div>
                    {details}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
