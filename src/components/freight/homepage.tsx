import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Handshake, LayoutGrid, Store, Wrench } from "lucide-react";
import { FreightLink } from "./link";
import { HomeEnquiry } from "./home-enquiry";
import { HomeShowcase } from "./home-showcase";
import styles from "./homepage.module.css";

const pillars = [
  { name: "Software", title: "Run the day", copy: "Plan trips, dispatch vehicles and keep billing in step.", href: "/platform", icon: LayoutGrid },
  { name: "Services", title: "Get hands-on help", copy: "Talk to us about staffing, processes or custom tools.", href: "#homepage-enquiry", icon: Wrench },
  { name: "Marketplace", title: "Find your next load", copy: "Explore freight opportunities and connect with brokers.", href: "/brokers", icon: Store },
  { name: "Rean AI", title: "Ask Rean", copy: "Ask about a trip, find a detail or start drafting an invoice.", href: "/rean-ai", icon: Bot },
  { name: "Partnerships", title: "Become a partner", copy: "Help more logistics teams discover Reanzly.", href: "/channel-partners", icon: Handshake },
] as const;

export function HomepageIntro() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="homepage-title">
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker} data-enter><span className={styles.blueDot} /> For logistics business owners</p>
            <h1 id="homepage-title" data-enter>Move freight.<br /><em>Lose the busywork.</em></h1>
            <p className={styles.lede} data-enter>One place to run your logistics business. Manage trips, fleet, people and billing, give customers a place to check deliveries, and get help as you grow.</p>
            <div className={styles.actions} data-enter>
              <a className={styles.action} href="#homepage-enquiry">Book a demo <ArrowRight size={17} aria-hidden="true" /></a>
              <a className={styles.secondaryAction} href="#workspace-preview">Explore the product <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <HomeShowcase />
        </div>
      </section>
      <section className={styles.pillars} aria-labelledby="pillars-title">
        <h2 id="pillars-title">Run today. Make room for what’s next.</h2>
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
