export const examples = {
  route: {
    title: "Where was the truck last seen?",
    intro: "Replay the trip from Mumbai to Pune. Choose a checkpoint to see what dispatch knew at that moment.",
    link: "View the trip timeline", href: "/tour#stage-1",
  },
  costs: {
    title: "What’s left of the freight rate?",
    intro: "Adjust the costs of one ₹24,000 booking. The amount left still has to cover overheads and financing.",
    link: "Review the trip costs", href: "/tour#stage-3",
  },
  load: {
    title: "Is the load ready for dispatch?",
    intro: "Move one-tonne pallets from the dock to the truck. Match the booked weight before releasing the load.",
    link: "See the booking", href: "/tour#stage-0",
  },
  roles: {
    title: "One trip, four different views",
    intro: "Switch roles to see which details each person needs. Your team decides what to share when setting up access.",
    link: "See the full trip", href: "/tour",
  },
  review: {
    title: "Would you send that update?",
    intro: "Read the latest trip entry, then choose what you’d tell the customer. These examples stay on this page.",
    link: "Check the source records", href: "/tour",
  },
} as const;

export type Example = keyof typeof examples;

// Keep the workflow specific to the work on this page.
export const exampleByPage: Partial<Record<string, Example>> = {
  dispatch: "route", move: "route", fleet: "route", integrations: "route",
  "driver-app": "route", transporters: "route", branches: "route", "third-party-logistics": "route",
  finance: "costs", insights: "costs", money: "costs", brokers: "costs",
  "fleet-owners": "costs", "margin-guide": "costs",
  stores: "load", warehouses: "load", manufacturers: "load", retailers: "load", suppliers: "load",
  roles: "roles", people: "roles", "customer-portal": "roles", "supplier-portal": "roles",
  connect: "roles", security: "roles", "service-providers": "roles",
  "team-chat": "review", "rean-ai": "review", crm: "review", pilot: "review",
};
