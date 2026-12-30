const sections = {
  platform: ["connect", "dispatch", "finance", "fleet", "insights", "integrations", "money", "move", "people", "proof", "stores", "tour", "feature-directory", "crm", "team-chat", "customer-portal", "supplier-portal"],
  roles: ["driver-app"],
  solutions: ["branches", "brokers", "manufacturers", "third-party-logistics", "transporters", "suppliers", "fleet-owners", "warehouses", "service-providers", "retailers"],
  services: ["it-services", "staffing", "custom-software", "marketing", "sales", "consulting", "processes", "automation"],
  partners: ["affiliates"],
  "field-notes": ["delivery-guide", "freight-calculator", "implementation", "margin-guide", "memory-check", "pilot"],
  company: ["channel-partners", "contact", "investors", "security"],
};

export const freightPaths: Readonly<Record<string, string>> = Object.freeze({
  platform: "/platform",
  roles: "/roles",
  solutions: "/solutions",
  resources: "/field-notes",
  calculator: "/field-notes/handoff-roi-calculator",
  company: "/company",
  plans: "/plans",
  "rean-ai": "/rean-ai",
  "site-map": "/site-map",
  services: "/services",
  marketplace: "/marketplace",
  partners: "/partners",
  ecosystem: "/ecosystem",
  ...Object.fromEntries(
    Object.entries(sections).flatMap(([section, pages]) =>
      pages.map((slug) => [slug, `/${section}/${slug}`]),
    ),
  ),
});

const slugsByPath = new Map(Object.entries(freightPaths).map(([slug, path]) => [path, slug]));

export function freightSlug(segments: string[]) {
  return slugsByPath.get("/" + segments.join("/"));
}

export function freightHref(href: string) {
  const match = /^\/([a-z0-9-]+)(?:\.html)?([?#].*)?$/.exec(href);
  if (!match || !Object.hasOwn(freightPaths, match[1])) return href;
  return freightPaths[match[1]] + (match[2] ?? "");
}

export function freightRedirects() {
  return [
    { source: "/index.html", destination: "/", permanent: true },
    ...Object.entries(freightPaths).flatMap(([slug, destination]) => {
      const flat = "/" + slug;
      return (flat === destination ? [flat + ".html"] : [flat, flat + ".html"])
        .map((source) => ({ source, destination, permanent: true }));
    }),
  ];
}
