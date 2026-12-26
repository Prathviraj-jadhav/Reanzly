import { audienceBlock, businessPages, finderBlock, journeyBlock, offerBlock, productBlock } from "./business-content";
import { block, card, type Block, type PageData } from "./content-types";
import { enquiry } from "./enquiry";
import previousHome from "./home.json";
import previousPages from "./pages.json";
import { freightPaths } from "./routes";

export const homeBlocks: Block[] = previousHome.flatMap((entry, index) => {
  if (index === 0) return [entry, offerBlock, finderBlock];
  if (entry.title === "From booking to paid invoice.") return [journeyBlock];
  return [entry];
});

const additions: Partial<Record<keyof typeof previousPages, Block[]>> = {
  platform: [productBlock],
  solutions: [audienceBlock, finderBlock],
  roles: [finderBlock],
  company: [offerBlock],
  connect: [block("Work with customers and suppliers", "Each organization keeps its own responsibilities. Discuss which records should be visible to the other business.", { cards: [
    card("Customer portal", "Share shipment, delivery and invoice information with authorized accounts.", { label: "Explore the customer portal", href: "/customer-portal" }),
    card("Supplier and service-provider workflows", "Scope how orders, job updates and documents reach the businesses doing the work.", { label: "Explore supplier workflows", href: "/supplier-portal" }),
    card("Connected supply chain", "Follow the journey from requirement to settlement.", { label: "See the shipment journey", href: "/ecosystem#shipment-journey" }),
  ] })],
  "channel-partners": [block("Explore other ways to partner", "If your role is mainly introducing a business, ask about the affiliate programme.", { actions: [
    { label: "Explore affiliate partnerships", href: "/affiliates" },
    enquiry("partner", "Channel partner enquiry", "Discuss a channel partnership"),
  ] })],
  "site-map": [block("Services, marketplace, partners and new software guides", "Browse the additional public pages.", { cards: Object.entries(businessPages).map(([slug, page]) => card(page.title.replace(/ \| Reanzly$/, ""), page.intro, { label: "View the page", href: freightPaths[slug] })) })],
};

export function publicPage(slug: string): PageData | undefined {
  if (Object.hasOwn(businessPages, slug)) return businessPages[slug];
  if (!Object.hasOwn(previousPages, slug)) return;

  const key = slug as keyof typeof previousPages;
  const page = previousPages[key];
  const related = additions[key];
  return related ? { ...page, blocks: [...page.blocks, ...related] } : page;
}
