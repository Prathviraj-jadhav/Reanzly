export const categories = ["Logistics", "Manufacturing", "Business", "IT & cloud", "Advisory & growth"] as const;
export type Category = typeof categories[number];

export type Offer = {
  code: string;
  name: string;
  category: Category;
  summary: string;
  scope: string;
  example: string;
  related?: { label: string; href: string };
};

export const offers: Offer[] = [
  {
    code: "WMS", name: "Warehouse Management System", category: "Logistics",
    summary: "Track goods from the receiving dock to the exact bin, pick list and outbound load.",
    scope: "Barcode scanning, batch and expiry tracking, putaway rules, pick waves and cycle counts.",
    example: "A picker scans the wrong batch. The handheld flags the mismatch before the carton leaves the aisle.",
    related: { label: "Explore stores", href: "/stores" },
  },
  {
    code: "TMS", name: "Transport Management System", category: "Logistics",
    summary: "Plan loads, assign vehicles and reconcile freight charges against completed trips.",
    scope: "Carrier rates, route planning, dispatch, proof of delivery and freight settlement.",
    example: "Dispatch combines two part loads for Pune and checks the carrier rate before releasing the trip.",
    related: { label: "Explore dispatch", href: "/move" },
  },
  {
    code: "LMS", name: "Logistics Management Software", category: "Logistics",
    summary: "Follow one customer order across warehouses, carriers, delivery and billing.",
    scope: "Order intake, stock allocation, shipment milestones, document checks and billing handoffs.",
    example: "An order ships from two depots. Accounts sees which delivery still needs a signature before invoicing.",
    related: { label: "Explore delivery records", href: "/proof" },
  },
  {
    code: "FMS", name: "Fleet Management Software", category: "Logistics",
    summary: "See which vehicles are available, what they cost to run and when service is due.",
    scope: "Vehicle files, GPS integrations, fuel logs, tyre history, renewals and workshop schedules.",
    example: "A truck will cross its service interval on the next run. Dispatch can reserve a replacement.",
    related: { label: "Explore fleet management", href: "/fleet" },
  },
  {
    code: "MES", name: "Manufacturing Execution System", category: "Manufacturing",
    summary: "Follow a production order through each work centre, shift and quality check.",
    scope: "Job cards, material consumption, output counts, downtime reasons, scrap and batch traceability.",
    example: "At shift change, the next supervisor sees the remaining quantity and the reason line two stopped.",
  },
  {
    code: "QMS", name: "Digital Quality Management System", category: "Manufacturing",
    summary: "Digitise incoming, in-process and final inspections with a record of every decision.",
    scope: "Inspection plans, measurements, nonconformance reports, corrective actions and audit evidence.",
    example: "An incoming lot fails inspection. Quality puts it on hold and assigns the supplier a corrective action.",
  },
  {
    code: "Automation", name: "Industrial automation", category: "Manufacturing",
    summary: "Connect machines and instruments to production records to reduce manual entry.",
    scope: "Equipment surveys, PLC and sensor data collection, SCADA integration, dashboards and commissioning tests.",
    example: "A weighbridge passes the measured weight to the dispatch record for operator review.",
    related: { label: "Explore automation", href: "/automation" },
  },
  {
    code: "ERP", name: "Business and manufacturing systems", category: "Manufacturing",
    summary: "Connect purchasing, inventory, production planning and finance in one order cycle.",
    scope: "Bills of materials, material requirements planning, purchase approvals, costing and accounts integration.",
    example: "A revised production plan exposes a parts shortage. Purchasing sees the quantity and required delivery date.",
  },
  {
    code: "CMMS", name: "Maintenance management", category: "Manufacturing",
    summary: "Schedule preventive maintenance around production and record breakdowns against each asset.",
    scope: "Equipment registers, service intervals, work orders, technician assignments and spare parts usage.",
    example: "A compressor reaches its run-hour limit. The planner checks spare availability before booking downtime.",
  },
  {
    code: "HRMS", name: "Human Resource Management System", category: "Business",
    summary: "Coordinate onboarding, shifts, attendance and payroll inputs across branches.",
    scope: "Employee records, offer letters, joining documents, rosters, leave approvals and payroll exports.",
    example: "HR sends a driver a joining checklist. The branch can see which documents still need review.",
    related: { label: "Explore people operations", href: "/people" },
  },
  {
    code: "VMS", name: "Vendor Management System", category: "Business",
    summary: "Manage supplier approvals, orders, delivery commitments and performance reviews.",
    scope: "Vendor onboarding, document expiry, quotations, purchase order acknowledgements and scorecards.",
    example: "A supplier revises a delivery date. The buyer can see which production orders are affected.",
    related: { label: "Explore the supplier portal", href: "/supplier-portal" },
  },
  {
    code: "CRM", name: "Customer Relationship Management and portals", category: "Business",
    summary: "Keep enquiries, quotes, orders and service requests with the customer account.",
    scope: "Sales pipelines, follow-up reminders, account history and customer self-service for tracking and documents.",
    example: "A customer requests a signed delivery note. The account team retrieves it from the shipment history.",
    related: { label: "Explore the customer portal", href: "/customer-portal" },
  },
  {
    code: "Virtual", name: "Virtual Management System", category: "Business",
    summary: "Give distributed teams a shared workspace for remote reviews and approvals.",
    scope: "Branch workspaces, role-based access, meeting actions, shared records and approval history.",
    example: "A regional manager reviews an exception from another site and records a decision for the local team.",
  },
  {
    code: "PMS", name: "Project Management System", category: "Business",
    summary: "Track deadlines, costs and dependencies from project kickoff to handover.",
    scope: "Milestones, task owners, budget tracking, change requests, approvals and acceptance records.",
    example: "A machine installation slips by two days. The project lead sees which trials and training dates need to move.",
  },
  {
    code: "Development", name: "Custom software development", category: "IT & cloud",
    summary: "Build web and mobile applications around the work your team already does.",
    scope: "Process mapping, prototypes, APIs, data migration, acceptance testing, rollout and support.",
    example: "A driver captures proof offline. The app queues it for upload when connectivity returns.",
    related: { label: "Explore custom software", href: "/custom-software" },
  },
  {
    code: "Infrastructure", name: "Cloud infrastructure services", category: "IT & cloud",
    summary: "Plan and operate the compute, networking and storage behind your applications.",
    scope: "Environment sizing, identity and access, backups, monitoring, recovery drills and cost reviews.",
    example: "Before peak season, IT tests how long it takes to restore the order database in a separate environment.",
  },
  {
    code: "Cloud", name: "Cloud solutions and services", category: "IT & cloud",
    summary: "Move applications and shared workflows to the cloud in manageable stages.",
    scope: "Migration assessments, managed databases, application hosting, software integrations and user training.",
    example: "One depot pilots the cloud order system. The team checks stock balances before moving other locations.",
  },
  {
    code: "ITMS", name: "Issue Ticketing Management System", category: "IT & cloud",
    summary: "Give staff and customers a way to report issues, track the owner and confirm a fix.",
    scope: "Ticket intake, priority and queue rules, service level targets, escalation alerts, resolution notes and reopening.",
    example: "A warehouse reports a scanner fault. IT assigns a technician, escalates a missed deadline and asks the operator to confirm the fix before closure.",
  },
  {
    code: "BI", name: "Business intelligence and reporting", category: "Business",
    summary: "Bring order, production and freight data together so teams can investigate changes in cost or service.",
    scope: "Source connections, agreed metric definitions, refresh schedules, role-based dashboards and exception reports.",
    example: "A branch manager sees freight costs rising and traces the increase to repeat deliveries on one lane.",
    related: { label: "Explore reporting", href: "/insights" },
  },
  {
    code: "Consulting", name: "Business and IT consulting", category: "Advisory & growth",
    summary: "Decide which process to fix first and where software will make a measurable difference.",
    scope: "Stakeholder interviews, process maps, gap analysis, build or buy comparisons and a phased roadmap.",
    example: "Before buying a new system, the team traces invoice delays to one missing handoff at delivery.",
    related: { label: "Explore consulting", href: "/consulting" },
  },
  {
    code: "SOP", name: "Standard operating procedures", category: "Advisory & growth",
    summary: "Turn experienced staff’s know-how into clear, repeatable steps for each role.",
    scope: "Process walkthroughs, responsibilities, checklists, exception paths, version control and staff training.",
    example: "A new receiver gets a checklist for damaged goods, including who can reject a load and what to photograph.",
    related: { label: "Explore process development", href: "/processes" },
  },
  {
    code: "Marketing", name: "Digital marketing and branding", category: "Advisory & growth",
    summary: "Help buyers understand your capabilities and reach the right sales team.",
    scope: "Positioning, visual identity, websites, search campaigns, lead capture and CRM reporting.",
    example: "A manufacturer launches a product page that sends quote requests to the right territory manager.",
    related: { label: "Explore marketing", href: "/marketing" },
  },
];
