import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck2,
  Check,
  ClipboardCheck,
  Database,
  FileCheck2,
  Layers,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Sparkles,
  Timer,
  Truck,
} from "lucide-react";
import type { Block, LinkItem } from "./content-types";
import { detailIcon } from "./detail-icons";
import { FreightPhoto } from "./freight-photo";
import { PlanningBoard, RoleWorkspace } from "./home-examples";
import { Tool } from "./interactive";
import { FreightLink } from "./link";
import { Questions } from "./preview";
import { ProductArtwork } from "./product-frame";
import p from "./home-lower.module.css";

type SectionProps = { block: Block };

function Intro({ block, id }: SectionProps & { id: string }) {
  return (
    <div className={p.intro}>
      <small>{block.tag}</small>
      <h2 id={id}>{block.title}</h2>
      {block.intro && <p>{block.intro}</p>}
    </div>
  );
}

function TextLinks({ links }: { links: LinkItem[] }) {
  return links.map(({ href, label }) => (
    <FreightLink key={href} href={href} className={p.textLink}>
      {label} <ArrowRight size={16} aria-hidden="true" />
    </FreightLink>
  ));
}

function Planning({ block }: SectionProps) {
  return (
    <section className={p.planning} id="planning" aria-labelledby="planning-title" data-reveal>
      <div className={p.planningCopy}>
        <Intro block={block} id="planning-title" />
        <TextLinks links={block.actions} />
      </div>
      <PlanningBoard cards={block.cards} />
    </section>
  );
}

const operationIcons = [Truck, Timer, ClipboardCheck, CalendarCheck2];
const operationTones = ["green", "amber", "sand", "mint"] as const;

function Operations({ block }: SectionProps) {
  return (
    <section className={p.operations} id="operations" aria-labelledby="operations-title" data-reveal>
      <div className={p.shell}>
        <div className={p.sectionHead}>
          <Intro block={block} id="operations-title" />
          <TextLinks links={block.actions} />
        </div>
        <div className={p.operationsGrid}>
          <div className={p.opsQueue}>
            <div className={p.boardBar}>
              <strong>Control tower</strong>
              <span>Sample trips</span>
            </div>
            <ul>
              {block.cards.map((card, index) => {
                const Icon = operationIcons[index] ?? Truck;
                return (
                  <li className={p.opsRow} key={card.title}>
                    <span className={p.opsIcon} data-tone={operationTones[index]}><Icon size={18} aria-hidden="true" /></span>
                    <div>
                      <strong>{card.title}</strong>
                      <p>{card.text}</p>
                    </div>
                    <span className={p.opsStatus} data-tone={operationTones[index]}>{card.tag === "Waiting for POD" ? "Proof missing" : card.tag}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <figure className={p.opsFigure}>
            <div className={p.frameBar}><span /> <span /> <span /> <small>Fleet map</small></div>
            <ProductArtwork screen="fleet" sizes="(max-width: 920px) 89vw, 580px" />
            <figcaption>Fleet map preview · sample data</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Estimator({ block }: SectionProps) {
  return (
    <section className={p.estimator} id="trip-estimator" aria-labelledby="estimator-title" data-reveal>
      <div className={p.estimatorCopy}>
        <Intro block={block} id="estimator-title" />
        <TextLinks links={block.actions} />
        <div className={p.lanePhoto}>
          <FreightPhoto scene="highway" sizes="(max-width: 880px) 94vw, 395px" />
        </div>
      </div>
      <div className={p.estimatorTool}><Tool name={block.tool} /></div>
    </section>
  );
}

function Roles({ block }: SectionProps) {
  return (
    <section className={p.roles} id="roles-in-action" aria-labelledby="roles-title" data-reveal>
      <div className={p.sectionHead}>
        <Intro block={block} id="roles-title" />
        <TextLinks links={block.actions} />
      </div>
      <RoleWorkspace cards={block.cards} />
    </section>
  );
}

const driverIcons = [Truck, MapPin, FileCheck2];
function Driver({ block }: SectionProps) {
  return (
    <section className={p.driver} id="driver-workflow" aria-labelledby="driver-title" data-reveal>
      <div className={p.driverPhoto}>
        <Image
          src="/freight/driver-at-pickup.webp"
          alt="A freight driver checking his phone beside his truck before pickup."
          fill
          sizes="(max-width: 880px) 95vw, 690px"
        />
      </div>
      <div className={p.driverCopy}>
        <Intro block={block} id="driver-title" />
        <ol>
          {block.cards.map((card, index) => {
            const Icon = driverIcons[index] ?? Truck;
            return (
              <li key={card.title}>
                <span className={p.icon}><Icon size={19} aria-hidden="true" /></span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  <TextLinks links={card.links} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Assistant({ block }: SectionProps) {
  return (
    <section className={p.assistant} id="rean-workspace" aria-labelledby="rean-workspace-title" data-reveal>
      <div className={p.shell + " " + p.assistantShell}>
        <div>
          <Intro block={block} id="rean-workspace-title" />
          <ul className={p.assistantBenefits}>
            {block.cards.map((card) => (
              <li key={card.title}><Sparkles size={16} aria-hidden="true" /> {card.text}</li>
            ))}
          </ul>
          <TextLinks links={block.actions} />
        </div>
        <div className={p.assistantDemo}>
          <Questions />
        </div>
      </div>
    </section>
  );
}

function Platform({ block }: SectionProps) {
  return (
    <section className={p.platform} id="software-modules" aria-labelledby="software-title" data-reveal>
      <Intro block={block} id="software-title" />
      <div className={p.moduleGrid}>
        {block.cards.map((card) => {
          const link = card.links[0];
          const Icon = detailIcon(link.href, card.title);
          const screen = link.href === "/move" ? "trips" : link.href === "/fleet" ? "fleet" : undefined;
          return (
            <FreightLink key={card.title} href={link.href} className={p.moduleCard} data-featured={!!screen || undefined}>
              <div className={p.moduleCopy}>
                <span className={p.icon}><Icon size={20} aria-hidden="true" /></span>
                <div><h3>{card.title}</h3><p>{card.text}</p></div>
                <ArrowUpRight size={18} aria-hidden="true" />
              </div>
              {screen && <div className={p.moduleArt}><ProductArtwork screen={screen} sizes="(max-width: 720px) 88vw, 560px" /></div>}
            </FreightLink>
          );
        })}
      </div>
    </section>
  );
}

function Solutions({ block }: SectionProps) {
  return (
    <section className={p.solutions} id="business-solutions" aria-labelledby="solutions-title" data-reveal>
      <div className={p.solutionsCover}>
        <Image src="/freight/freight-arch.webp" alt="" fill sizes="(max-width: 880px) 92vw, 560px" />
        <Intro block={block} id="solutions-title" />
      </div>
      <ul className={p.solutionLinks}>
        {block.cards.map((card) => {
          const link = card.links[0];
          const Icon = detailIcon(link.href, card.title);
          return (
            <li key={card.title}>
              <FreightLink href={link.href}>
                <span className={p.icon}><Icon size={19} aria-hidden="true" /></span>
                <div><h3>{card.title}</h3><p>{card.text}</p></div>
                <ArrowUpRight size={17} aria-hidden="true" />
              </FreightLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function PlanGrid({ block }: SectionProps) {
  return (
    <div className={p.planGrid}>
      {block.cards.map((card) => (
        <article key={card.title} className={p.planCard} data-featured={card.title === "Growth" || undefined}>
          <h3>{card.title}</h3>
          <p>{card.text}</p>
          <ul>
            {card.items.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}
          </ul>
          <TextLinks links={card.links} />
        </article>
      ))}
    </div>
  );
}

function Plans({ block }: SectionProps) {
  return (
    <section className={p.plans} id="pricing-plans" aria-labelledby="pricing-title" data-reveal>
      <div className={p.shell}>
        <div className={p.sectionHead}>
          <Intro block={block} id="pricing-title" />
          <TextLinks links={block.actions} />
        </div>
        <PlanGrid block={block} />
      </div>
    </section>
  );
}

function QuestionsAndAnswers({ block }: SectionProps) {
  return (
    <section className={p.faq} id="home-faq" aria-labelledby="home-faq-title" data-reveal>
      <Intro block={block} id="home-faq-title" />
      <div className={p.answers}>
        {block.questions.map(({ question, answer, links }) => (
          <details key={question}>
            <summary>{question}</summary>
            <div><p>{answer}</p><TextLinks links={links} /></div>
          </details>
        ))}
      </div>
    </section>
  );
}

export const homeDetailSections: Partial<Record<string, (props: SectionProps) => React.JSX.Element>> = {
  Planning,
  Operations,
  "Freight calculator": Estimator,
  Roles,
  "Driver app": Driver,
  "Rean AI": Assistant,
  Platform,
  Solutions,
  Plans,
  FAQs: QuestionsAndAnswers,
};

const trustLinks = [
  [ShieldCheck, "Privacy requirements", "Ask about privacy and data handling", "/contact?topic=Privacy%20and%20compliance"],
  [Database, "Indian data residency", "Confirm hosting and backup locations", "/contact?topic=Indian%20data%20residency"],
  [LockKeyhole, "Company and branch access", "Review who can see which records", "/security"],
  [Layers, "Audit trail", "See how changes are recorded", "/security"],
] as const;

export function HomeTrust() {
  return (
    <section className={p.trust} id="data-and-access" aria-labelledby="data-access-title" data-reveal>
      <div className={p.shell}>
        <div className={p.trustIntro}>
          <small>Bring your trip updates into one place</small>
          <h2 id="data-access-title">Share the right information with each team</h2>
          <ul aria-label="Where trip information can get scattered">
            {["Phone calls", "WhatsApp groups", "Tally exports", "Spreadsheets", "Unchecked freight bills"].map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className={p.trustGrid}>
          {trustLinks.map(([Icon, title, text, href]) => (
            <FreightLink key={title} href={href} className={p.trustCard}>
              <Icon size={21} aria-hidden="true" />
              <div><h3>{title}</h3><p>{text}</p></div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </FreightLink>
          ))}
        </div>
      </div>
    </section>
  );
}
