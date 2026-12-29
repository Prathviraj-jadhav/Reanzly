export const productScreens = {
  dashboard: {
    label: "Dashboard",
    height: 733,
    src: "/freight/product/owner-dashboard.webp",
    detail: "Review active trips, revenue and the issues that need attention.",
    href: "/insights",
    action: "View reports and analytics",
  },
  fleet: {
    label: "Fleet map",
    height: 880,
    src: "/freight/product/dispatch-map.webp",
    detail: "Check vehicle status and location when a tracking feed is available.",
    href: "/fleet",
    action: "View fleet management",
  },
  documents: {
    label: "Delivery documents",
    height: 900,
    src: "/freight/product/lorry-receipts.webp",
    detail: "Find lorry receipts and proof of delivery by trip, consignee or receipt number.",
    href: "/proof",
    action: "View delivery documents",
  },
  billing: {
    label: "Billing",
    height: 900,
    src: "/freight/product/invoices.webp",
    detail: "See which invoices are drafted, sent or still waiting for payment.",
    href: "/finance",
    action: "View billing and collections",
  },
  trips: {
    label: "Trips",
    height: 900,
    src: "/freight/product/trips.webp",
    detail: "See the assigned vehicle, driver and status alongside the trip record.",
    href: "/dispatch",
    action: "View dispatch and trip management",
  },
  customer: {
    label: "Customer portal",
    height: 900,
    src: "/freight/product/customer-portal.webp",
    detail: "See the shipment, invoice and account information a customer can access.",
    href: "/customer-portal",
    action: "View the customer portal",
  },
} as const;

export type ProductScreen = keyof typeof productScreens;
