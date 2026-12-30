import { audienceBlock, businessPages, finderBlock, journeyBlock, offerBlock, productBlock } from "./business-content";
import { block, card, type Block, type PageData } from "./content-types";
import { exampleByPage, examples } from "./example-data";
import { enquiry } from "./enquiry";
import previousHome from "./home.json";
import previousPages from "./pages.json";
import { freightPaths } from "./routes";
import { productScreens, type ProductScreen } from "./product-screens";
import type { FreightScene } from "./freight-photo";

const [workflows, ...homeSections] = previousHome;
const paperwork = block("From paperwork to trip record", "Choose a sample document. Watch the scan turn notes and paperwork into fields your team can check.", { id: "trip-paperwork" });
export const homeBlocks: Block[] = [
  workflows, paperwork, journeyBlock, finderBlock, offerBlock,
  ...homeSections.filter((section) => section.tag !== "Trip lifecycle"),
];

const additions: Partial<Record<keyof typeof previousPages, Block[]>> = {
  platform: [productBlock],
  solutions: [audienceBlock, finderBlock],
  roles: [finderBlock],
  company: [offerBlock],
  connect: [block("Work with customers and suppliers", "Each organization keeps its own responsibilities. Discuss which records should be visible to the other business.", { cards: [
    card("Customer portal", "Share shipment, delivery and invoice information with authorized accounts.", { label: "Explore the customer portal", href: "/customer-portal" }),
    card("Supplier and service provider access", "Agree which orders, job updates and documents each partner needs to see.", { label: "Explore supplier workflows", href: "/supplier-portal" }),
    card("Connected supply chain", "See what each team shares at each step of a shipment.", { label: "See the shipment journey", href: "/ecosystem#shipment-journey" }),
  ] })],
  "channel-partners": [block("Explore other ways to partner", "If your role is mainly introducing a business, ask about the affiliate programme.", { actions: [
    { label: "Explore affiliate partnerships", href: "/affiliates" },
    enquiry("partner", "Channel partner enquiry", "Discuss a channel partnership"),
  ] })],
  "site-map": [block("Services, marketplace, partners and new software guides", "Browse services, partnerships and software guides.", { id: "extra-pages", cards: Object.entries(businessPages).map(([slug, page]) => card(page.title.replace(/ \| Reanzly$/, ""), page.intro, { label: "View the page", href: freightPaths[slug] })) })],
};

const screensByPage: Partial<Record<string, ProductScreen>> = {
  platform: "dashboard",
  dispatch: "trips",
  fleet: "fleet",
  proof: "documents",
  finance: "billing",
  "customer-portal": "customer",
};

// Photography belongs to a workflow, never to the page header.
const workflowScenes: Partial<Record<string, FreightScene>> = {
  branches: "office", brokers: "dispatch", manufacturers: "scanner",
  suppliers: "parcel", "fleet-owners": "truck", warehouses: "scanner",
  retailers: "parcel", "service-providers": "driver", transporters: "yard",
  "third-party-logistics": "crane", "channel-partners": "office",
  company: "yard", investors: "crane", ecosystem: "yard",
  dispatch: "dispatch", finance: "delivery", proof: "scanner", stores: "receiving",
  people: "office", insights: "blueprint", crm: "dispatch", "team-chat": "office",
  "customer-portal": "parcel", "supplier-portal": "crane", "driver-app": "driver",
  "delivery-guide": "delivery", "margin-guide": "blueprint", pilot: "driver",
  staffing: "driver", "custom-software": "blueprint", marketing: "yard",
  sales: "dispatch", consulting: "office", processes: "receiving", automation: "scanner",
};

const directoryScenes: Partial<Record<string, FreightScene[]>> = {
  services: ["dispatch", "driver", "blueprint", "yard"],
  marketplace: ["truck", "crane", "parcel"],
  partners: ["office", "yard"],
  platform: ["dispatch", "truck"],
  roles: ["truck", "dispatch", "driver"],
  solutions: ["yard", "scanner"],
  move: ["highway", "delivery"],
  money: ["delivery", "office"],
  fleet: ["truck", "driver", "blueprint"],
  connect: ["parcel", "dispatch"],
  implementation: ["office", "scanner", "delivery"],
  integrations: ["blueprint", "dispatch"],
};

export function publicPage(slug: string): PageData | undefined {
  const key = slug as keyof typeof previousPages;
  const page = Object.hasOwn(businessPages, slug) ? businessPages[slug] : Object.hasOwn(previousPages, key) ? previousPages[key] : undefined;
  if (!page) return;
  const related = additions[key];
  const screen = screensByPage[slug];
  const blocks = [...page.blocks, ...(related ?? [])];
  const scene = workflowScenes[slug];
  if (scene) blocks[0] = { ...blocks[0], scene };
  const photos = directoryScenes[slug];
  if (photos) {
    const first = blocks[0];
    blocks[0] = { ...first, cards: first.cards.map((card, i) => ({ ...card, photo: photos[i] })) };
  }
  if (screen) {
    blocks.splice(1, 0, block(`${productScreens[screen].label} preview`, "", { id: "workspace-screen", productScreen: screen }));
  }
  if (slug === "proof" || slug === "delivery-guide") blocks.splice(1, 0, paperwork);
  const example = exampleByPage[slug];
  if (example) {
    const { title, intro } = examples[example];
    const after = blocks[1]?.tag === "Sample record" ? 2 : 1;
    blocks.splice(after, 0, block(title, intro, { id: "working-example", example }));
  }
  if (["custom-software", "feature-directory", "automation", "consulting"].includes(slug)) {
    blocks.push(block("Explore IT services and products", "Compare warehouse, transport, manufacturing and business systems. See what each project can cover and how it could work in your team.", {
      actions: [{ label: "Browse the IT catalogue", href: "/it-services" }],
    }));
  }
  return { ...page, blocks };
}
