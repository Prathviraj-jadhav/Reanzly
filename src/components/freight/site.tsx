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
import { FreightLink } from "./link";
import { Preview } from "./preview";
import { Motion } from "./motion";
import { Tool, Filter } from "./interactive";
import groups from "./navigation.json";
import { homeBlocks } from "./public-content";
import type { Block, LinkItem, PageData } from "./content-types";
import { enquiry } from "./enquiry";
import { detailIcon } from "./detail-icons";
import { ProductFrame } from "./product-frame";
import productStyles from "./product.module.css";
import d from "./details.module.css";
import h from "./home.module.css";
import s from "./site.module.css";
const demo = enquiry("walkthrough", "Product walkthrough", "Request a demo");
const signup = "https://app.reanzly.com/signup";
function Actions({ links, animate = false }: { links: LinkItem[]; animate?: boolean }) {
  return links.length ? (
    <div className={s.actions} data-enter={animate || undefined}>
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
function Hero() {
  return (
    <>
      <section className={`${s.hero} ${h.hero}`} data-reveal>
        <div data-haze="ambient" aria-hidden="true" className={`${s.haze} ${h.haze}`} />
        <span data-enter className={s.pill + " " + h.pill}>
          Trip management for fleet operators, brokers and 3PL teams
        </span>
        <h1 data-enter>
          The operating system
          <br />
          for Indian freight.
        </h1>
        <p data-enter>
          Dispatch, fleet, documents, billing, people and Rean AI work from one
          trip record, so nobody re-types a load or chases a signed receipt.
        </p>
        <Actions
          animate
          links={[
            { href: signup, label: "Start 14-day free trial" },
            demo,
          ]}
        />
        <FreightLink className={s.trial + " " + h.trial} href="/plans">
          14-day free trial · Explore plans when you’re ready
        </FreightLink>
        <Preview />
      </section>
      <section className={`${s.trust} ${h.trust}`} data-reveal>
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
          <ArrowRight aria-hidden="true" /> one trip record, booking to paid invoice
        </h2>
        <div className={s.grid + " " + h.grid}>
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
            <FreightLink key={title} className={s.card + " " + h.card} href={url} data-motion-item>
              <Icon />
              <strong>{title}</strong>
              <p>{copy}</p>
              <ArrowUpRight size={16} aria-hidden="true" />
            </FreightLink>
          ))}
        </div>
      </section>
    </>
  );
}
const directoryBlocks = new Set(["business-types", "product-areas", "services-directory", "marketplace-categories", "partner-paths"]);

function Content({ block: b }: { block: Block }) {
  const board = b.tag === "Planning" || b.tag === "Operations";
  const featured = b.id === "business-ecosystem";
  const detailed = featured || directoryBlocks.has(b.id);
  const cards = b.cards.map((c, i) => {
    const productImage = c.image?.startsWith("/freight/product/");
    if (c.href && c.image) return (
      <FreightLink key={c.title} href={c.href} className={productImage ? `${s.widget} ${productStyles.featureTile}` : s.widget} data-motion-item>
        <div className={productStyles.featureCopy}>
          <p><strong>{c.title}</strong> {c.text}</p>
          <ArrowUpRight size={19} aria-hidden="true" />
        </div>
        <div className={productStyles.featureArtwork}>
          <Image
            src={c.image}
            alt={c.title + " preview"}
            width={productImage ? 1440 : 1568}
            height={productImage ? (c.image.endsWith("/owner-dashboard.webp") ? 733 : 900) : 735}
            sizes="(max-width:720px) 90vw, 550px"
          />
        </div>
      </FreightLink>
    );
    const Icon = detailed ? detailIcon(c.links[0]?.href, c.title) : null;
    return (
      <article key={c.id || c.title + i} id={c.id} className={detailed ? `${s.card} ${d.detailCard}` : s.card} data-motion-item={detailed || undefined}>
        {Icon && <span className={d.cardIcon} aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>}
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
          <FreightLink key={a.href + a.label} href={a.href} className={detailed ? d.cardLink : undefined}>
            {a.label}
            {detailed && <ArrowUpRight size={16} aria-hidden="true" />}
          </FreightLink>
        ))}
      </article>
    );
  });
  return (
    <section className={detailed ? `${s.block} ${d.detailSection}` : s.block} id={b.id || undefined} data-reveal>
      {b.tag && <small>{b.tag}</small>}
      {b.title && <h2>{b.title}</h2>}
      {b.intro && <p>{b.intro}</p>}
      {b.tool && <Tool name={b.tool} />}
      {b.productScreen && (
        <div className={productStyles.detailPreview}>
          <ProductFrame screen={b.productScreen} />
        </div>
      )}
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
            className={b.id === "handoffs" ? s.widgets : detailed ? `${s.grid} ${featured ? d.featureGrid : d.directoryGrid}` : s.grid}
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
        text: "Bring one route, one trip record and the handoff you want to improve.",
        links: [
          { href: signup, label: "Start your free trial" },
          demo,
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
            <section className={`${s.inner} ${d.innerHero}`} data-reveal>
              <div data-haze aria-hidden="true" className={s.haze} />
              <small data-enter>{page.tag}</small>
              <h1 data-enter>{page.headline}</h1>
              <p data-enter>{page.intro}</p>
              <Actions animate links={page.links} />
              {page.image && (
                <Image width={860} height={440} src={page.image} alt="" />
              )}
            </section>
          ) : (
            <Hero />
          )}
          {(page?.blocks ?? homeBlocks).map((b, i) => (
            <Content key={i} block={b} />
          ))}
          <aside className={`${s.cta} ${d.closing}`} data-reveal>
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
