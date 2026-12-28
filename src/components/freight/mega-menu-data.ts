import groups from "./navigation.json";

type MenuLink = { label: string; href: string };

export type MegaMenu = {
  label: string;
  title: string;
  description: string;
  action: MenuLink;
  columns: { label: string; links: MenuLink[] }[];
  feature: { title: string; href: string; image: string; position?: string };
};

const [platform, roles, fieldNotes, company, services] = groups.map(({ links }) => links);

export const megaMenus = {
  platform: {
    label: "Platform",
    title: "Freight management software",
    description: "Find the tools for dispatch, fleet management, delivery documents and billing.",
    action: { label: "Explore the platform", href: "/platform" },
    columns: [
      { label: "Run operations", links: platform.slice(3) },
      { label: "See how it works", links: platform.slice(0, 3) },
    ],
    feature: { title: "Take the product tour", href: "/tour", image: "/freight/product/owner-dashboard.webp", position: "top" },
  },
  roles: {
    label: "Roles",
    title: "Find the tools for your role",
    description: "See what owners, dispatchers, drivers and finance teams can do in Reanzly.",
    action: { label: "Find your business type", href: "/solutions" },
    columns: [
      { label: "Get started", links: roles.slice(0, 3) },
      { label: "By business", links: roles.slice(3) },
    ],
    feature: { title: "View the driver app", href: "/driver-app", image: "/freight/dispatch-desk.webp", position: "center 52%" },
  },
  services: {
    label: "Services & growth",
    title: "Services and partnerships",
    description: "Discuss a project with Reanzly, enquire about marketplace listings, or explore the partner programme.",
    action: { label: "Explore services", href: "/services" },
    columns: [
      { label: "For your business", links: services.slice(0, 2) },
      { label: "Work together", links: services.slice(2) },
    ],
    feature: { title: "Follow the connected supply chain", href: "/ecosystem", image: "/freight/freight-arch.webp" },
  },
  fieldNotes: {
    label: "Field notes",
    title: "Freight guides and calculators",
    description: "Estimate trip costs, check delivery paperwork or plan your first rollout.",
    action: { label: "Read the field notes", href: "/resources" },
    columns: [
      { label: "Guides & rollout", links: [fieldNotes[0], fieldNotes[3], fieldNotes[6]] },
      { label: "Tools & calculators", links: [fieldNotes[1], fieldNotes[2], fieldNotes[4]] },
    ],
    feature: { title: "Open the freight calculator", href: "/freight-calculator", image: "/freight/freight-margin.webp" },
  },
  company: {
    label: "Company",
    title: "About Reanzly",
    description: "Learn about the company, review security information or contact our team.",
    action: { label: "About Reanzly", href: "/company" },
    columns: [
      { label: "Get to know us", links: company.slice(0, 2) },
      { label: "Work with us", links: company.slice(2, 5) },
    ],
    feature: { title: "Contact Reanzly", href: "/contact", image: "/freight/product/trips.webp", position: "top" },
  },
} satisfies Record<string, MegaMenu>;

export type MenuKey = keyof typeof megaMenus;
