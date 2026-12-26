import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Handshake, LayoutGrid, Store, Wrench } from "lucide-react";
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

export function HomepageIntro() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="homepage-title">
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker} data-enter><span className={styles.blueDot} /> For logistics business owners</p>
            <h1 id="homepage-title" data-enter>Run the business.<br /><em>Retire the <span>group chat.</span></em></h1>
            <p className={styles.lede} data-enter>Reanzly is the one-stop solution for logistics business owners. Manage trips, people and billing, get hands-on help and find new business from one place.</p>
            <div className={styles.actions} data-enter>
              <a className={styles.action} href="#homepage-enquiry">Request a demo <ArrowRight size={17} aria-hidden="true" /></a>
              <a className={styles.secondaryAction} href="#workspace-preview">See the workspaces <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <HomeShowcase />
        </div>
      </section>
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
