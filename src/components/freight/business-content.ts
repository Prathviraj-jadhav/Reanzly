import { block, card, type LinkItem, type PageData } from "./content-types";
import { businesses } from "./discovery-data";
import { enquiry, type EnquiryType } from "./enquiry";

type Guide = {
  name: string;
  headline: string;
  problem: string;
  scope: string[];
  outcome: string;
  audiences: string;
  intent: EnquiryType;
  action: string;
};

const services: Record<string, Guide> = {
  staffing: {
    name: "Manpower and HR support", headline: "Staffing and HR support",
    problem: "Discuss recruitment, shift coverage and onboarding for your logistics team.",
    scope: ["Recruitment and workforce requirements", "Onboarding and HR documentation", "Attendance and payroll process support"],
    outcome: "A staffing brief with roles, headcount, locations, shifts and responsibilities.",
    audiences: "Transport companies, warehouse operators and businesses building an operations team.",
    intent: "staffing", action: "Discuss a manpower requirement",
  },
  "custom-software": {
    name: "Custom software", headline: "Custom software for logistics teams",
    problem: "Scope an internal tool, business portal or integration around a process your team uses today.",
    scope: ["Business applications and internal tools", "Customer and supplier portals", "API and legacy system integrations"],
    outcome: "A project scope with user workflows, data sources, required integrations and delivery milestones.",
    audiences: "Logistics businesses, manufacturers and service providers with a specific workflow to solve.",
    intent: "project", action: "Discuss a software project",
  },
  marketing: {
    name: "Marketing and branding", headline: "Marketing and branding for logistics businesses",
    problem: "Clarify what you offer and help potential customers find it on your website and in your sales materials.",
    scope: ["Brand messaging and business identity", "Website and company materials", "Content, discoverability and campaigns"],
    outcome: "A marketing brief covering your positioning, service areas, priority audiences and channels.",
    audiences: "Carriers, distributors and service providers bringing a clearer offer to market.",
    intent: "growth", action: "Discuss marketing and branding",
  },
  sales: {
    name: "Sales and lead generation", headline: "Sales and lead generation",
    problem: "Identify target customers, capture enquiries and give your team a clear process for following up.",
    scope: ["Target accounts and prospect research", "Enquiry capture and follow-up", "CRM setup and pipeline reporting"],
    outcome: "An agreed target customer profile, follow-up process and set of pipeline stages.",
    audiences: "Transporters, brokers, warehouse operators and B2B suppliers.",
    intent: "growth", action: "Discuss a sales project",
  },
  consulting: {
    name: "Business planning and consulting", headline: "Business planning and consulting",
    problem: "Plan changes to staffing, operations and costs before opening a branch or adding a service.",
    scope: ["Current operating model and bottlenecks", "Branch, market or service expansion", "Measures for costs, capacity and performance"],
    outcome: "A prioritized plan with owners, milestones, assumptions and measures for progress.",
    audiences: "Owners and leadership teams preparing for a change in scale or direction.",
    intent: "growth", action: "Discuss your growth plan",
  },
  processes: {
    name: "SOPs and process development", headline: "Document your operating procedures",
    problem: "Document who does each step, what needs approval and how the next shift should handle exceptions.",
    scope: ["Process maps and responsibilities", "Standard operating procedures and approval steps", "Exception handling and team handover"],
    outcome: "Documented workflows and checklists the team can review and use on the job.",
    audiences: "Teams that need more consistent dispatch, warehouse, billing or administrative work.",
    intent: "growth", action: "Discuss a process project",
  },
  automation: {
    name: "AI automation and workflows", headline: "Automate repeatable workflows",
    problem: "Choose a task such as document intake, reminders or reporting. Agree where a person needs to review the result.",
    scope: ["Document intake and data extraction", "Reminders, reporting and approval workflows", "Integration and human review requirements"],
    outcome: "A defined workflow with input and output rules, review points and criteria for a pilot.",
    audiences: "Operations, finance and sales teams with recurring manual work.",
    intent: "project", action: "Discuss an automation pilot",
  },
};

function link(label: string, href: string): LinkItem {
  return { label, href };
}

const closingCopy: Record<string, [string, string]> = {
  "Professional services": ["Discuss your project", "Share what you want to improve, your timeline and who needs to be involved."],
  Solutions: ["Review your workflow with Reanzly", "Bring an example of how your team books, tracks or hands over work."],
  Marketplace: ["Send a marketplace enquiry", "Tell us the service, location and capacity you need or can offer."],
  Partnerships: ["Discuss partnering with Reanzly", "Tell us which businesses you work with and how you would like to support them."],
  "Connected supply chain": ["Review a shipment with your partners", "Pick a handoff and identify which details each business needs."],
  Software: ["See the software with your workflow", "Tell us what your team does today and choose one task to see in the demo."],
  "Business portals": ["Review portal access for your business", "Tell us who needs access and which orders, shipments or documents they should see."],
};

function landing(name: string, headline: string, intro: string, tag: string, action: LinkItem, secondary: LinkItem, blocks: PageData["blocks"]): PageData {
  const [closingTitle, closingText] = closingCopy[tag] ?? closingCopy.Software;
  return {
    title: `${name} | Reanzly`, description: intro, headline, tag, intro, links: [action, secondary], blocks,
    cta: { title: closingTitle, text: closingText, links: [action, secondary] },
  };
}

function servicePage(guide: Guide): PageData {
  return landing(guide.name, guide.headline, guide.problem, "Professional services",
    enquiry(guide.intent, guide.name, guide.action), link("All services", "/services"), [
      block("What the service covers", guide.audiences, { scopeLink: enquiry(guide.intent, guide.name).href, cards: [card("Services we can scope", "Bring one process you want to improve and show us how the team handles it today.", undefined, guide.scope)] }),
      block("How a project starts", "We agree on scope, delivery, responsibilities and costs with you before starting.", { cards: [
        card("Understand the work", "Review the current process, constraints and the people who will use the result."),
        card("Agree on a plan", "Define the scope, who owns each part and how you will review progress."),
        card("What we’ll define together", guide.outcome),
      ] }),
    ]);
}

const audienceDetails = {
  suppliers: ["Suppliers, distributors and traders", "Keep orders, dispatch and customer updates connected.", "Keep your selling and shipping teams working from the same delivery details.", "Link customer enquiries and delivery records", "/crm", "Use the CRM to track the customer and next action, then agree the shipment handoff with dispatch.", "Track the load through delivery", "/dispatch", "Keep shipment status and delivery proof available to the people who need them."],
  "fleet-owners": ["Fleet owners", "Know what each vehicle does for the business.", "See vehicle availability, changes to the service plan and trip costs together.", "Plan vehicle availability", "/fleet", "Review your vehicle register, maintenance schedule and trip assignments.", "Read trip costs and margins", "/insights", "Use operating records to understand what a trip brought in and where costs built up."],
  warehouses: ["Warehouse operators", "Know what came in and what needs to leave next.", "Give receiving, inventory and dispatch teams a clear record of the work between the dock doors.", "Coordinate receipts and stock", "/stores", "Follow warehouse records for receiving, stock movement, picking and outbound work.", "Prepare the dispatch handoff", "/dispatch", "Give dispatch the consignment details and mark what is ready for pickup."],
  "service-providers": ["Service providers and vendors", "Keep the job clear from request to follow-up.", "Give workshops and service providers a straightforward way to discuss the work they do with logistics businesses.", "Coordinate the vendor handoff", "/supplier-portal", "Scope the order, supporting documents and completion record you need to share with customers.", "Tell us where you work", "/marketplace", "Share your services, locations and availability through a marketplace enquiry."],
  retailers: ["Retail, wholesale and e-commerce", "See the journey between the warehouse and the customer.", "Coordinate fulfilment, transport and visibility for shipments that move through several teams.", "Track the warehouse handoff", "/stores", "Follow outbound work and the stock movements that support it.", "Share shipment and delivery records", "/customer-portal", "Give authorized teams a place to check the status and customer-facing paperwork."],
} as const;

function audiencePage(details: (typeof audienceDetails)[keyof typeof audienceDetails]): PageData {
  const [name, headline, intro, first, firstHref, firstCopy, second, secondHref, secondCopy] = details;
  return landing(name, headline, intro, "Solutions", enquiry("walkthrough", name, "Discuss your workflow"), link("All solutions", "/solutions"), [
    block("Workflows for your business", "Choose a workflow to see what your team can do in Reanzly.", { cards: [
      card(first, firstCopy, link("View this workflow", firstHref)),
      card(second, secondCopy, link("View this workflow", secondHref)),
    ] }),
  ]);
}

export const productAreas = [
  ["CRM and sales", "/crm", "Create leads, follow deals and log the next conversation."],
  ["Transport management", "/move", "Connect bookings, trips, lorry receipts and delivery proof."],
  ["Operations hub", "/dispatch", "Coordinate dispatch, assignments and trip exceptions."],
  ["GPS and fleet map", "/fleet", "Review vehicle locations when a supported tracking feed is configured."],
  ["Fleet management", "/fleet", "Work from vehicle, service, fuel and maintenance records."],
  ["Driver workflows", "/driver-app", "Manage assigned trips, delivery updates and proof capture."],
  ["Warehouse management", "/stores", "Follow inbound, storage, picking, stock movement and dispatch."],
  ["Finance and accounting", "/money", "Review invoices, expenses, payments and outstanding balances."],
  ["HR and people", "/people", "Find employee, attendance, leave and payroll workflows."],
  ["Team chat", "/team-chat", "Keep internal conversations out of scattered personal inboxes."],
  ["Reports and intelligence", "/insights", "Review operational performance and investigate trip and branch results."],
  ["Rean AI and automation", "/rean-ai", "Ask for context or a draft and review the output before using it."],
  ["Integrations", "/integrations", "Scope your connection requirements and how records will match across tools."],
  ["Customer portal", "/customer-portal", "Bring authorized shipment, invoice and delivery records together."],
  ["Supplier and service-provider portals", "/supplier-portal", "Agree what order, job and document information a partner should see."],
] as const;

const marketplaceCategories = [
  ["Transportation", "Available vehicles and carrier capacity"],
  ["Warehousing", "Storage, handling and fulfilment capacity"],
  ["Materials and products", "Suppliers, distributors and manufacturing capabilities"],
  ["Freight opportunities", "Loads, lanes and transport requirements"],
  ["Maintenance", "Workshops, spares, tyres and repairs"],
  ["Business support", "Manpower, technology and professional services"],
] as const;

const standardDemo = enquiry("walkthrough", "Software walkthrough", "Request a demo");

export const finderBlock = block("Find the right place to start", "Choose how to search, then select the option closest to your work.", { id: "find-your-fit", tool: "discovery" });

export const journeyBlock = block("Follow a shipment from quote to payment", "Choose a stage to see who owns it, what they share and how they handle exceptions.", { id: "shipment-journey", tool: "shipment-journey" });

export const offerBlock = block("Software, professional services and partnerships", "Use Reanzly for daily operations, discuss a project with our team, or enquire about the marketplace and partner programme.", { id: "business-ecosystem", cards: [
  card("Software", "Manage trips, vehicles, billing, warehouse activity and staff in Reanzly.", link("View software modules", "/feature-directory")),
  card("Professional services", "Discuss staffing, software, marketing, process development or automation with us.", link("Explore services", "/services")),
  card("Marketplace", "Send an enquiry about the capacity or services you need or can offer.", link("View marketplace categories", "/marketplace")),
  card("Business intelligence and AI", "Review what changed, find the exceptions and ask Rean for help with the next step.", link("Explore reports and intelligence", "/insights")),
  card("Partnerships", "Introduce Reanzly to other businesses or discuss supporting their rollout.", link("Explore partnerships", "/partners")),
] });

export const audienceBlock = block("Find the setup for your business", "Start with the work you do and the people you need to coordinate with.", { id: "business-types", cards: businesses.map((b) => card(b.label, b.detail, link("Explore this solution", b.href))) });

export const productBlock = block("Reanzly software modules", "Choose a module based on what your team needs to do.", { id: "product-areas", cards: productAreas.map(([name, href, copy]) => card(name, copy, link("View module", href))) });

export const businessPages: Readonly<Record<string, PageData>> = {
  ...Object.fromEntries(Object.entries(services).map(([slug, guide]) => [slug, servicePage(guide)])),
  ...Object.fromEntries(Object.entries(audienceDetails).map(([slug, details]) => [slug, audiencePage(details)])),
  "it-services": landing("IT services and products", "IT services for logistics and manufacturing", "Explore software, automation and cloud services for your business. Choose a workflow and tell us what needs to connect.", "Professional services", link("Browse products and services", "#it-catalogue"), enquiry("project", "IT services", "Discuss a project"), [
    block("Products and services", "Open a card to see a sample workflow and project scope. We’ll confirm availability, integrations, delivery dates and pricing with you.", { id: "it-catalogue" }),
    block("How a project takes shape", "Start with a single site or workflow. Agree on what success looks like before extending it to other teams.", {
      cards: [
        card("Map the work", "Bring a sample order, form or report. Identify who enters each detail, where it goes and what holds up the next step."),
        card("Test one handoff", "Choose a pilot, such as passing a quality release from QMS to WMS. Check permissions, missing data and exceptions with the people responsible."),
        card("Plan the rollout", "Review pilot results against your starting point. Agree on data migration, training, support and a rollout schedule for each location."),
      ],
    }),
  ]),
  services: landing("Professional services", "Professional services for logistics businesses", "Discuss projects in staffing, software, sales, marketing and operations. We’ll define the scope and availability with you.", "Professional services", enquiry("growth", "Professional services consultation", "Discuss a service"), link("Find your workflow", "/solutions"), [
    block("Find a service", "Choose the area that matches what you want to improve.", { id: "services-directory", cards: [
      card("IT services and products", "Find warehouse, fleet, manufacturing and business software alongside cloud, automation and consulting services.", link("Browse the IT catalogue", "/it-services")),
      ...Object.entries(services).map(([slug, guide]) => card(guide.name, guide.problem, link("Explore this service", `/services/${slug}`))),
    ] }),
  ]),
  marketplace: landing("Supply chain marketplace", "Supply chain marketplace enquiries", "Choose a category and tell us what you need or can offer. We’ll discuss availability and listing details before anything is published.", "Marketplace", enquiry("marketplace", "List my business", "Express interest in listing"), link("See marketplace categories", "#marketplace-categories"), [
    block("Marketplace categories", "Choose the category that matches your enquiry.", { id: "marketplace-categories", cards: marketplaceCategories.map(([name, description]) => card(name, description, enquiry("marketplace", name, "Enquire about this category"))) }),
    block("Information to include in a listing enquiry", "Prepare your business name, what you offer, where you operate and how you want to be contacted. We’ll discuss availability and visibility before anything is published."),
  ]),
  partners: landing("Partner programme", "Partner with Reanzly", "Channel partners help businesses assess and roll out Reanzly. Affiliates introduce prospective customers.", "Partnerships", enquiry("partner", "Partner programme", "Discuss a partnership"), link("Compare partner paths", "#partner-paths"), [
    block("Two ways to work with Reanzly", "Ask us about current eligibility, responsibilities and commercial terms when you enquire.", { id: "partner-paths", cards: [
      card("Channel partners", "For advisors, agencies and implementation teams who work with logistics businesses.", link("Explore channel partnerships", "/channel-partners")),
      card("Affiliate partners", "For people and organizations that want to introduce a business to Reanzly.", link("Explore affiliate partnerships", "/affiliates")),
    ] }),
  ]),
  affiliates: landing("Affiliate partners", "Become a Reanzly affiliate", "If you advise or work with logistics operators, tell us who you reach and the problems they bring to you.", "Partnerships", enquiry("partner", "Affiliate enquiry", "Register affiliate interest"), link("All partnerships", "/partners"), [
    block("How to start", "Share the kinds of businesses you work with. We’ll discuss eligibility, how introductions are handled and any agreed terms before you make a referral."),
    block("Proposed affiliate tools", "A partner workspace for referral links, lead status and partner resources is part of the proposed experience. Ask us about availability before planning around it."),
  ]),
  ecosystem: landing("Connected supply chain", "How businesses work together on a shipment", "A manufacturer can ship to a customer, buy from a supplier and work with multiple carriers. Each relationship needs its own records, contacts and visibility.", "Connected supply chain", standardDemo, link("Explore by business type", "/solutions"), [
    block("The businesses, people and relationships", "Start with what each participant owns and what they need to share to get the work done.", { cards: [
      card("Independent businesses", "Each business has its own people, locations, workflows and commercial relationships."),
      card("People doing the work", "Owners, dispatchers, drivers, warehouse teams and finance staff each need the details relevant to their responsibilities."),
      card("Business relationships", "A customer, transporter, warehouse or service provider works from the agreed shipment, job or document details.", link("Explore customer visibility", "/customer-portal")),
    ] }),
    journeyBlock,
    finderBlock,
  ]),
  "feature-directory": landing("Software and feature directory", "Reanzly software and feature directory", "Compare modules by task. Ask us about setup, permissions or integrations when you’re ready to review a workflow.", "Software", standardDemo, link("Explore the platform", "/platform"), [productBlock,
    block("Controls and operating records", "Review how responsibilities, reporting and exceptions fit together in your operation.", { cards: [
      card("Governance and compliance records", "Discuss inspections, documents and issue follow-up for your fleet and branches.", link("Review security and trust", "/security")),
      card("Administration and access", "Set up the appropriate responsibilities and access for authorized people in your organization.", link("Explore work by role", "/roles")),
      card("Financial operations", "Connect invoice and expense records to the work that created them.", link("Explore finance", "/money")),
    ] }),
  ]),
  crm: landing("CRM and sales", "Customer relationship management and sales", "Keep leads, deals, company contacts and activity records together so your next call starts with some context.", "Software", enquiry("walkthrough", "CRM and sales", "Request a demo"), link("Explore software", "/feature-directory"), [
    block("From first enquiry to follow-up", "Know who is working the lead and what has already been agreed.", { cards: [card("Capture the enquiry", "Log the lead and contact details."), card("Track the deal", "Record which stage the deal is in and what has been discussed."), card("Log the next action", "Keep notes and sales activities with the account and the team working it.")] }),
  ]),
  "team-chat": landing("Team chat", "Team chat for logistics operations", "Use messaging and conversations in supported Reanzly workspaces. Ask about access, setup and which communication tools are available to your team.", "Software", enquiry("walkthrough", "Team chat", "Request a demo"), link("Explore people workflows", "/people"), [
    block("Give the next shift some context", "Use the conversation to coordinate. Put the final trip, shipment or payment decision in its operating record.", { cards: [card("Internal conversations", "Discuss handoffs and share the context a teammate needs."), card("Actionable follow-up", "Keep decisions, approvals and responsibilities visible in the relevant workflow.")] }),
  ]),
  "customer-portal": landing("Customer portal", "Customer portal for shipment updates", "Authorized customers can see the shipment, delivery proof and financial records shared with their portal account.", "Business portals", enquiry("walkthrough", "Customer portal", "Request a demo"), link("Explore connected workflows", "/ecosystem"), [
    block("What a customer can review", "Portal access depends on the account and business relationship.", { cards: [card("Shipments and tracking", "Review shipment status and the movement information available for an authorized trip."), card("Delivery records", "Find the proof of delivery and documents shared with the account."), card("Invoices and ledger", "Review invoice and statement information available in the account.")] }),
  ]),
  "supplier-portal": landing("Supplier and service-provider workflows", "Supplier and service provider workflows", "Discuss how orders, work requests and supporting documents should pass between your team, suppliers and service providers.", "Business portals", enquiry("walkthrough", "Supplier and service-provider workflow", "Request a demo"), link("Explore service provider solutions", "/service-providers"), [
    block("Plan what needs to be shared", "Confirm which records and actions are available to each business relationship in your setup.", { cards: [card("Orders and requests", "Agree how the purchase order, service request or quotation should reach the partner doing the work."), card("Delivery and job evidence", "Scope which proof, supporting documents and completion details should be shared."), card("Invoice and settlement handoff", "Agree how the finance teams will reconcile the work and what information each side needs.")] }),
  ]),
};
