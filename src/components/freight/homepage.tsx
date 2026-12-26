import Image from "next/image";
import { ArrowRight, ArrowUpRight, Bot, Check, Handshake, LayoutGrid, Store, Wrench } from "lucide-react";
import { FreightLink } from "./link";
import { HomeEnquiry } from "./home-enquiry";
import { HomeShowcase } from "./home-showcase";
import styles from "./homepage.module.css";

const pillars = [
  { name: "Software", title: "Run the day", copy: "Trips, fleet, people and billing.", href: "/platform", icon: LayoutGrid },
  { name: "Services", title: "Get a hand", copy: "Talk to us about people, processes or custom tools.", href: "#homepage-enquiry", icon: Wrench },
  { name: "Marketplace", title: "Find your next connection", copy: "Explore loads and freight opportunities.", href: "/brokers", icon: Store },
  { name: "Rean AI", title: "Ask about the work", copy: "Bring your questions about trips and paperwork.", href: "/rean-ai", icon: Bot },
  { name: "Partnerships", title: "Grow alongside us", copy: "Explore the Reanzly channel partner programme.", href: "/channel-partners", icon: Handshake },
] as const;

const retiredPhrases = [
  "final_v7_REAL_final.xlsx",
  "Which file is the latest?",
  "I already sent it.",
  "Let me check the register.",
  "Location bhejo.",
  "Driver’s phone is off.",
  "Stock dekh ke batata hoon.",
  "It was on my other phone.",
];

const oldWorkflow = [
  ["final_v7_REAL.xlsx", "Edited by everyone. Trusted by no one."],
  ["The diary", "Readable by exactly one person."],
  ["Group: URGENT!!", "99+ unread. 98 are good mornings."],
  ["Sticky note: URGENT", "Which one? Yes."],
  ["6 missed calls", "All asking where the truck is."],
  ["Invoice_scan(3).jpg", "Sideways, blurry, and somehow important."],
];

const connectedWorkflow = [
  "One record for each shipment",
  "Trucks tracked on a map",
  "Invoices marked Draft, Sent or Paid",
  "Dedicated portals for customers and suppliers",
];

function HomeComparison() {
  return (
    <>
      <section className={styles.retired} aria-labelledby="retired-title">
        <h2 id="retired-title">Phrases we are retiring</h2>
        <ul>{retiredPhrases.map((phrase) => <li key={phrase}><s>{phrase}</s></li>)}</ul>
      </section>
      <section id="before-and-after" className={styles.comparison} aria-labelledby="comparison-title">
        <div className={styles.comparisonHeading}>
          <h2 id="comparison-title">Running a business shouldn’t be a treasure hunt.</h2>
          <p>Right now the truth lives in five places and one person’s head. Here’s what a working day could look like with Reanzly.</p>
        </div>
        <div className={styles.comparisonGrid}>
          <article className={styles.before}>
            <h3>Your current “system”</h3>
            <ul>{oldWorkflow.map(([title, description]) => <li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ul>
          </article>
          <article className={styles.after}>
            <h3>With Reanzly</h3>
            <ul>{connectedWorkflow.map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
            <Image src="/freight/home/dark-trips.webp" alt="Reanzly Trips workspace with sample consignment data" width={1200} height={750} sizes="(max-width: 760px) 95vw, 630px" />
          </article>
        </div>
      </section>
    </>
  );
}

export function HomepageIntro() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="homepage-title">
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker} data-enter><span className={styles.blueDot} /> Software and services for logistics businesses</p>
            <h1 id="homepage-title" data-enter>One stop for business owners.<br /><em>Chaos not included.</em></h1>
            <p className={styles.lede} data-enter>Sales, stock, trucks, invoices and people in one place. Know what’s stuck, who has it and what happens next. Yes, even that invoice.</p>
            <div className={styles.actions} data-enter>
              <a className={styles.action} href="#homepage-enquiry">Book a demo <ArrowRight size={17} aria-hidden="true" /></a>
              <a className={styles.secondaryAction} href="#homepage-enquiry">Roast my Excel</a>
            </div>
            <p className={styles.heroNote} data-enter>Bring a real problem. Leave the 40-slide deck at home.</p>
          </div>
          <HomeShowcase />
        </div>
      </section>
      <HomeComparison />
      <section className={styles.pillars} aria-labelledby="pillars-title">
        <h2 id="pillars-title">One place for the whole business.</h2>
        <div className={styles.pillarGrid}>
          {pillars.map(({ name, title, copy, href, icon: Icon }) => (
            <FreightLink key={name} href={href} className={styles.pillar}>
              <div className={styles.pillarHeading}><Icon size={18} aria-hidden="true" /><span>{name}</span><ArrowUpRight className={styles.pillarArrow} size={14} aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </FreightLink>
          ))}
        </div>
      </section>
      <HomeEnquiry />
    </>
  );
}
