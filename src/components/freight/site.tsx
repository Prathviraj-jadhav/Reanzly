import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BlueTones } from "./blue-tones";
import { Header, Brand } from "./navigation";
import { FreightLink } from "./link";
import { Preview } from "./preview";
import { FieldExample } from "./field-example";
import { Directory, ServiceScope, PlanFocus } from "./inner-controls";
import inner from "./inner-controls.module.css";
import { CardArt } from "./card-art";
import { WorkflowLibrary } from "./workflow-library";
import { Paperwork } from "./paperwork";
import { HomeTrust, PlanGrid, homeDetailSections } from "./home-details";
import { FreightPhoto, type FreightScene } from "./freight-photo";
import { TripTour } from "./trip-tour";
import { Motion } from "./motion";
import { Tool, Filter, ItCatalogue } from "./interactive";
import groups from "./navigation.json";
import { homeBlocks } from "./public-content";
import type { Block, LinkItem, PageData } from "./content-types";
import { enquiry } from "./enquiry";
import { detailIcon } from "./detail-icons";
import { ProductFrame } from "./product-frame";
import { ScreenLens } from "./screen-lens";
import productStyles from "./product.module.css";
import d from "./details.module.css";
import h from "./home.module.css";
import e from "./editorial.module.css";
import s from "./site.module.css";
import journal from "./journal.module.css";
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
    <section className={`${s.hero} ${h.hero}`} data-reveal>
      <span data-enter className={s.pill + " " + h.pill}>
        For logistics businesses in India
      </span>
      <h1 data-enter>
        Run your freight operations
        <br />
        from one place.
      </h1>
      <p data-enter>
        Plan trips, manage vehicles, and handle delivery paperwork and billing.
        Give dispatch, drivers and accounts the same trip record.
      </p>
      <Actions
        animate
        links={[
          { href: signup, label: "Start free trial" },
          demo,
        ]}
      />
      <FreightLink data-enter className={s.trial + " " + h.trial} href="/plans">
        Compare plans
      </FreightLink>
      <Preview />
    </section>
  );
}

const directoryBlocks = new Set(["business-types", "product-areas", "services-directory", "marketplace-categories", "partner-paths"]);

const guidePhotos: Partial<Record<string, FreightScene>> = {
  "/delivery-guide": "scanner",
  "/pilot": "driver",
  "/implementation": "receiving",
  "/freight-calculator": "blueprint",
  "/calculator": "dispatch",
};
const guideArt: Partial<Record<string, string>> = {
  "/margin-guide": "/freight/freight-margin.webp",
  "/memory-check": "/freight/memory-proof.jpeg",
};

const searchTerms = new Map(groups.flatMap(group => group.links).map(link => [
  link.href, "keywords" in link && typeof link.keywords === "string" ? link.keywords : "",
]));

function Content({ block: b, innerPage }: { block: Block; innerPage: boolean }) {
  if (b.example) return <FieldExample kind={b.example} />;
  if (b.id === "it-catalogue") return <ItCatalogue title={b.title} intro={b.intro} />;
  if (b.id === "handoffs") return <WorkflowLibrary block={b} />;
  if (b.id === "trip-paperwork") return <Paperwork block={b} />;
  if (b.cards[0]?.id === "stage-0") return <TripTour cards={b.cards} />;

  const board = b.tag === "Planning" || b.tag === "Operations";
  const featured = b.id === "business-ecosystem";
  const detailed = featured || directoryBlocks.has(b.id);
  const overview = b.id === "modules" || b.tag === "Who uses Reanzly" || b.tag === "Business workflows";
  const searchable = innerPage && b.cards.length >= 6 && (directoryBlocks.has(b.id) || b.id === "modules" || b.tag === "Who uses Reanzly" || b.tag === "Public pages" || b.id === "extra-pages");
  const sequence = innerPage && !b.scene && !detailed && !overview && !b.filterable && b.cards.length > 1 && !b.cards[0].photo;
  const sectionStyle = [s.block, journal.section, innerPage && inner.section, detailed && d.detailSection, b.scene && journal.story,
    featured && journal.offer, b.productScreen && journal.showcase, b.filterable && journal.notes,
    b.tool === "ai" && journal.ai,
  ].filter(Boolean).join(" ");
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
    const Icon = detailed || overview ? detailIcon(c.links[0]?.href, c.title) : null;
    const photo = b.filterable ? guidePhotos[c.links[0]?.href] : c.photo;
    const illustration = b.filterable && guideArt[c.links[0]?.href];
    return (
      <article key={c.id || c.title + i} id={c.id} className={`${s.card} ${journal.entry} ${detailed ? d.detailCard : ""}`} data-motion-item>
        {photo && <div className={journal.thumbnail}><FreightPhoto scene={photo} sizes="(max-width: 980px) 94vw, (max-width: 1200px) 47vw, 590px" /></div>}
        {illustration && <div className={journal.thumbnail}><Image src={illustration} fill sizes="(max-width: 720px) 94vw, 390px" alt="" /></div>}
        {featured && i === 0 && (
          <div className={journal.offerVisual}>
            <Image src="/freight/product/trips.webp" alt="" width={1440} height={900} sizes="(max-width: 720px) 90vw, 350px" />
          </div>
        )}
        {featured && i === 1 && (
          <div className={journal.offerVisual}><FreightPhoto scene="dispatch" sizes="(max-width: 720px) 90vw, 300px" /></div>
        )}
        {b.scene && b.cards.length > 1 && <span className={journal.ordinal} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>}
        {sequence && !c.tag && <span className={inner.number} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>}
        {Icon && <span className={d.cardIcon} aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>}
        {c.tag && <small>{c.tag}</small>}
        {c.title && <h3>{c.title}</h3>}
        {c.text && <p>{c.text}</p>}
        {c.image && (
          <Image src={c.image} width={700} height={330} alt="Billing screen" />
        )}
        {b.scopeLink ? <ServiceScope items={c.items} href={b.scopeLink} /> : c.items.length > 0 && (
          <ul>
            {c.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {c.links.map((a) => (
          <FreightLink key={a.href + a.label} href={a.href} className={d.cardLink}>
            {a.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </FreightLink>
        ))}
        {innerPage && !b.scene && !featured && <CardArt index={i} />}
      </article>
    );
  });
  return (
    <section className={sectionStyle} id={b.id || undefined} data-reveal>
      {b.tag && <small>{b.tag}</small>}
      {b.title && <h2>{b.title}</h2>}
      {b.intro && <p>{b.intro}</p>}
      {b.tool && <Tool name={b.tool} />}
      {b.productScreen && (
        <div className={productStyles.detailPreview} data-motion-item>
          <ScreenLens key={b.productScreen} screen={b.productScreen}>
            <ProductFrame screen={b.productScreen} />
          </ScreenLens>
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
      {cards.length > 0 &&
        (b.tag === "Plans" ? (
          <div className={journal.comparison}><PlanGrid block={b} innerPage={innerPage} /></div>
        ) : b.filterable ? (
          <Filter tags={b.cards.map((c) => c.tag)}>{cards}</Filter>
        ) : searchable ? (
          <Directory
            name={b.id || b.tag}
            gridClass={[s.grid, journal.catalog, detailed && d.directoryGrid].filter(Boolean).join(" ")}
            searchText={b.cards.map(c => [c.title, c.text, ...c.items, ...c.links.flatMap(link => [link.label, searchTerms.get(link.href)])].join(" "))}
          >
            {cards}
          </Directory>
        ) : b.scene ? (
          <div className={journal.spread}>
            <div className={journal.photo}>
              <FreightPhoto scene={b.scene} eager treatment="poster" sizes="(max-width: 800px) 94vw, (max-width: 1250px) 44vw, 540px" />
            </div>
            <div className={journal.rows}>{cards}</div>
          </div>
        ) : (
          <div
            className={`${s.grid} ${featured ? d.featureGrid : journal.catalog} ${detailed && !featured ? d.directoryGrid : ""}`}
            data-pair={b.cards[1]?.photo && !b.cards[2]?.photo ? true : undefined}
            data-board={board}
          >
            {cards}
          </div>
        ))}
      {b.table.length > 0 && (
        <PlanFocus columns={b.id === "compare" ? b.table[0].slice(1) : undefined}>
        <div className={`${s.table} ${journal.table}`}>
          <table aria-label={b.title}>
            <thead>
              <tr>
                {b.table[0].map((v) => (
                  <th key={v} scope="col">{v}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.table.slice(1).map((row) => (
                <tr key={row[0]}>
                  {row.map((v, i) => (
                    <td key={i} data-label={b.table[0][i]}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </PlanFocus>
      )}
      {b.questions.map((q, index) => (
        <details key={q.question}>
          <summary>{q.question}{innerPage && <CardArt index={index} />}</summary>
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
        title: "See how Reanzly fits your operation",
        text: "Start a free trial to explore on your own, or request a walkthrough for your team.",
        links: [
          { href: signup, label: "Start free trial" },
          demo,
        ],
      };
  return (
    <div className={`${s.site} ${e.site}`}>
      <a className={s.skip} href="#content">
        Skip to content
      </a>
      <BlueTones />
      <Header />
      <Motion>
        <main id="content" data-home={page ? undefined : true}>
          {page ? (
            <section className={`${s.inner} ${d.innerHero} ${e.innerHero}`} data-reveal>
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
          {(page?.blocks ?? homeBlocks).map((b, i) => {
            const Section = page ? undefined : homeDetailSections[b.tag];
            return Section ? <Section key={b.id || i} block={b} /> : <Content key={b.id || i} block={b} innerPage={Boolean(page)} />;
          })}
          {!page && <HomeTrust />}
          <aside className={`${s.cta} ${d.closing} ${e.closing}`} data-reveal>
            <Image
              src="/freight/lotus-blue.svg"
              width={60}
              height={44}
              alt=""
            />
            {page && <CardArt index={1} />}
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
            <Actions links={cta.links} />
          </aside>
        </main>
      </Motion>
      <footer className={`${s.footer} ${e.footer}`}>
        <div className={s.footerGrid}>
          <div className={s.identity}>
            <Brand />
            <p>Freight management software for logistics businesses.</p>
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
