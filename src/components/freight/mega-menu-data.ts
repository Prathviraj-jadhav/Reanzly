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
    title: "One trip record across your business.",
    description: "Plan the load, follow the fleet, and go from the signed receipt to a paid invoice.",
    action: { label: "Explore the platform", href: "/platform" },
    columns: [
      { label: "Run operations", links: platform.slice(3) },
      { label: "See how it works", links: platform.slice(0, 3) },
    ],
    feature: { title: "Walk through the Reanzly workspace", href: "/tour", image: "/freight/product/owner-dashboard.webp", position: "top" },
  },
  roles: {
    label: "Roles",
    title: "Everyone has a part in the trip.",
    description: "Find the tools that fit your role, from dispatch at the desk to proof of delivery on the road.",
    action: { label: "Find your workflow", href: "/solutions" },
    columns: [
      { label: "Get started", links: roles.slice(0, 3) },
      { label: "By business", links: roles.slice(3) },
    ],
    feature: { title: "See the driver's workflow", href: "/driver-app", image: "/freight/dispatch-desk.webp", position: "center 52%" },
  },
  services: {
    label: "Services & growth",
    title: "Build the business around the freight.",
    description: "Get help with staffing, sales, marketing, and the processes your team runs every day.",
    action: { label: "Explore services", href: "/services" },
    columns: [
      { label: "For your business", links: services.slice(0, 2) },
      { label: "Work together", links: services.slice(2) },
    ],
    feature: { title: "Follow the connected supply chain", href: "/ecosystem", image: "/freight/freight-arch.webp" },
  },
  fieldNotes: {
    label: "Field notes",
    title: "Work it out before the truck moves.",
    description: "Use practical guides and calculators to put numbers behind freight decisions and handoffs.",
    action: { label: "Read the field notes", href: "/resources" },
    columns: [
      { label: "Guides & rollout", links: [fieldNotes[0], fieldNotes[3], fieldNotes[6]] },
      { label: "Tools & calculators", links: [fieldNotes[1], fieldNotes[2], fieldNotes[4]] },
    ],
    feature: { title: "Estimate the cost of a freight run", href: "/freight-calculator", image: "/freight/freight-margin.webp" },
  },
  company: {
    label: "Company",
    title: "Meet the team behind Reanzly.",
    description: "See what we’re building, how we handle your data, and how to reach us.",
    action: { label: "About Reanzly", href: "/company" },
    columns: [
      { label: "Get to know us", links: company.slice(0, 2) },
      { label: "Work with us", links: company.slice(2, 5) },
    ],
    feature: { title: "Talk through your workflow with us", href: "/contact", image: "/freight/product/trips.webp", position: "top" },
  },
} satisfies Record<string, MegaMenu>;

export type MenuKey = keyof typeof megaMenus;
