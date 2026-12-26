import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Header, Brand } from "./navigation";
import { FreightLink } from "./link";
import { HomepageIntro } from "./homepage";
import homepageStyles from "./homepage.module.css";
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
const signup = "https://app.reanzly.com/signup";
function Actions({ links }: { links: LinkItem[] }) {
  return links.length ? (
    <div className={s.actions}>
      {links.map(({ href, label }, i) => (
        <FreightLink
          key={href + label}
          className={i === 0 ? s.primary : s.secondary}
          href={href}
        >
          {label}
        </FreightLink>
      ))}
    </div>
  ) : null;
}
function Content({ block: b }: { block: Block }) {
  const board = b.tag === "Planning" || b.tag === "Operations";
  const cards = b.cards.map((c, i) =>
    c.href && c.image ? (
      <FreightLink key={c.title} href={c.href} className={s.widget}>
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
      </FreightLink>
    ) : (
      <article key={c.id || c.title + i} id={c.id} className={s.card}>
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
          <FreightLink key={a.href + a.label} href={a.href}>
            {a.label}
          </FreightLink>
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
            <FreightLink key={a.href} href={a.href}>
              {a.label} →{" "}
            </FreightLink>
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
        text: "Bring the booking you chased, the POD that went missing or the invoice still waiting to go out.",
        links: [
          { href: signup, label: "Start your free trial" },
          { href: "#homepage-enquiry", label: "Book a demo" },
        ],
      };
  return (
    <div className={page ? s.site : `${s.site} ${s.homeTheme} ${homepageStyles.theme}`}>
      <a className={s.skip} href="#content">
        Skip to content
      </a>
      <Header homepage={!page} />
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
            <HomepageIntro />
          )}
          {(page?.blocks ?? home).map((b, i) => (
            <Content key={i} block={b} />
          ))}
          <aside className={s.cta}>
            <Image
              src={page ? "/freight/figma-lotus.png" : "/freight/home/lotus-blue.svg"}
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
            <Brand homepage={!page} />
            <p>{page ? "The operating system for Indian freight." : "One stop for logistics business owners."}</p>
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
                    <FreightLink href={href}>{label}</FreightLink>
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
