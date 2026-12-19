import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Database,
  LockKeyhole,
  Layers,
} from "lucide-react";
import { Header, Brand } from "./navigation";
import { Preview } from "./preview";
import { Motion } from "./motion";
import { Tool, Filter } from "./interactive";
import groups from "./navigation.json";
import home from "./home.json";
import s from "./site.module.css";

type LinkItem = { href: string; label: string };
type Card = {
  title: string;
  text: string;
  tag: string;
  items: string[];
  links: LinkItem[];
  id?: string;
  image?: string;
  href?: string;
};
type Block = {
  title: string;
  intro: string;
  tag: string;
  id: string;
  tool: string;
  filterable?: boolean;
  cards: Card[];
  actions: LinkItem[];
  questions: { question: string; answer: string; links: LinkItem[] }[];
  table: string[][];
};
export type PageData = {
  title: string;
  description?: string;
  headline: string;
  tag: string;
  intro: string;
  image?: string;
  links: LinkItem[];
  blocks: Block[];
  cta: { title: string; text: string; links: LinkItem[] };
};
const demo = "/contact?topic=Product%20walkthrough";
const signup = "https://app.reanzly.com/signup";
function Actions({ links }: { links: LinkItem[] }) {
  return links.length ? (
    <div className={s.actions}>
      {links.map(({ href, label }, i) => (
        <a
          key={href + label}
          className={i === 0 ? s.primary : s.secondary}
          href={href}
        >
          {label}
        </a>
      ))}
    </div>
  ) : null;
}
// The line and the position of the shipment share a single SVG coordinate system.
function FreightRoute() {
  return (
    <div className={s.route} aria-hidden="true">
      <svg viewBox="0 0 1200 370" preserveAspectRatio="none" fill="none">
        <path
          data-route
          pathLength="1"
          d="M105 110 C105 310 270 195 380 295 S745 359 858 295 S1080 312 1095 64"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g data-shipment transform="translate(1095 64)">
          <circle r="16" fill="currentColor" opacity=".14" />
          <circle r="7" fill="currentColor" stroke="white" strokeWidth="3" />
        </g>
      </svg>
      <span data-stop>Mumbai</span>
      <span data-stop>Pune</span>
    </div>
  );
}

function Hero() {
  return (
    <>
      <section className={s.hero} data-hero>
        <span data-enter className={s.pill}>
          Trip management for fleet operators, brokers and 3PL teams
        </span>
        <h1>
          <span data-enter>The operating system</span>{" "}
          <span data-enter>for Indian freight.</span>
        </h1>
        <p data-enter>
          Dispatch, fleet, documents, billing, people and Rean AI work from one
          trip record, so nobody re-types a load or chases a signed receipt.
        </p>
        <Actions
          links={[
            { href: signup, label: "Start 14-day free trial" },
            { href: demo, label: "Request a demo" },
          ]}
        />
        <a className={s.trial} href="/plans">
          14-day free trial · Explore plans when you’re ready
        </a>
        <FreightRoute />
        <Preview />
      </section>
      <section data-reveal className={s.trust}>
        <small>Replaces the patchwork</small>
        <div>
          {[
            "Phone calls",
            "WhatsApp groups",
            "Tally exports",
            "Spreadsheets",
            "Unchecked freight bills",
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <h2>
          <ArrowRight /> one trip record, booking to paid invoice
        </h2>
        <div className={s.grid}>
          {(
            [
              [
                ShieldCheck,
                "DPDP + GDPR",
                "Discuss your privacy requirements",
                "/contact?topic=Privacy%20and%20compliance",
              ],
              [
                Database,
                "Indian data residency",
                "Discuss your hosting requirements",
                "/contact?topic=Indian%20data%20residency",
              ],
              [
                LockKeyhole,
                "Row-level tenant isolation",
                "Company records are kept separate",
                "/security",
              ],
              [
                Layers,
                "Audit trail",
                "Who changed what, and when",
                "/security",
              ],
            ] as const
          ).map(([Icon, title, copy, url]) => (
            <a key={title} data-card className={s.card} href={url}>
              <Icon />
              <strong>{title}</strong>
              <p>{copy}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
function Content({ block: b }: { block: Block }) {
  const board = b.tag === "Planning" || b.tag === "Operations";
  const cards = b.cards.map((c, i) =>
    c.href && c.image ? (
      <a key={c.title} href={c.href} data-card className={s.widget}>
        <p>
          <strong>{c.title}</strong> {c.text}
        </p>
        <Image
          src={c.image}
          alt={c.title + " preview"}
          width={1568}
          height={735}
          sizes="(max-width:720px) 90vw, 550px"
        />
      </a>
    ) : (
      <article key={c.id || c.title + i} id={c.id} data-card className={s.card}>
        {c.tag && <small>{c.tag}</small>}
        {c.title && <h3>{c.title}</h3>}
        {c.text && <p>{c.text}</p>}
        {c.image && (
          <Image src={c.image} width={700} height={330} alt="Billing screen" />
        )}
        {c.items.length > 0 && (
          <ul>
            {c.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {c.links.map((a) => (
          <a key={a.href + a.label} href={a.href}>
            {a.label}
          </a>
        ))}
      </article>
    ),
  );
  return (
    <section className={s.block} id={b.id || undefined} data-reveal>
      {b.tag && <small>{b.tag}</small>}
      {b.title && <h2>{b.title}</h2>}
      {b.intro && <p>{b.intro}</p>}
      {b.tool && <Tool name={b.tool} />}
      {board && (
        <div className={s.bar}>
          <strong>
            {b.tag === "Planning" ? "Reanzly Planner" : "Control tower"}
          </strong>
          Illustrative sample · Mumbai hub
        </div>
      )}
      {b.cards[0]?.id === "stage-0" && (
        <div className={s.tabs}>
          {b.cards.map((c) => (
            <a key={c.id} href={"#" + c.id}>
              {c.title}
            </a>
          ))}
        </div>
      )}
      {cards.length > 0 &&
        (b.filterable ? (
          <Filter tags={b.cards.map((c) => c.tag)}>{cards}</Filter>
        ) : (
          <div
            className={b.id === "handoffs" ? s.widgets : s.grid}
            data-board={board}
          >
            {cards}
          </div>
        ))}
      {b.table.length > 0 && (
        <div className={s.table}>
          <table>
            <thead>
              <tr>
                {b.table[0].map((v) => (
                  <th key={v}>{v}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.table.slice(1).map((row) => (
                <tr key={row[0]}>
                  {row.map((v, i) => (
                    <td key={i}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {b.questions.map((q) => (
        <details key={q.question}>
          <summary>{q.question}</summary>
          <p>{q.answer}</p>
          {q.links.map((a) => (
            <a key={a.href} href={a.href}>
              {a.label} →{" "}
            </a>
          ))}
        </details>
      ))}
      <Actions links={b.actions} />
    </section>
  );
}
export function FreightSite({ page }: { page?: PageData }) {
  const cta = page?.cta.title
    ? page.cta
    : {
        title: "Bring your messiest trip.",
        text: "Bring one route, one trip record and the handoff you want to improve.",
        links: [
          { href: signup, label: "Start your free trial" },
          { href: demo, label: "Request a demo" },
        ],
      };
  return (
    <div className={s.site}>
      <a className={s.skip} href="#content">
        Skip to content
      </a>
      <Header />
      <Motion>
        <main id="content">
          {page ? (
            <section className={s.inner}>
              <small>{page.tag}</small>
              <h1 data-enter>{page.headline}</h1>
              <p>{page.intro}</p>
              <Actions links={page.links} />
              {page.image && (
                <Image width={860} height={440} src={page.image} alt="" />
              )}
            </section>
          ) : (
            <Hero />
          )}
          {(page?.blocks ?? home).map((b, i) => (
            <Content key={i} block={b} />
          ))}
          <aside data-reveal className={s.cta}>
            <Image
              src="/freight/figma-lotus.png"
              width={60}
              height={44}
              alt=""
            />
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
            <Actions links={cta.links} />
          </aside>
        </main>
      </Motion>
      <footer className={s.footer}>
        <div className={s.footerGrid}>
          <div className={s.identity}>
            <Brand />
            <p>The operating system for Indian freight.</p>
            <a className={s.signIn} href="https://app.reanzly.com/login">
              Sign in to Reanzly <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          {groups.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className={s.footerBase}>
            <span>© {new Date().getFullYear()} Reanzly</span>
            <a href="mailto:hello@reanzly.com">hello@reanzly.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
