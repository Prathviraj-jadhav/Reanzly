import type { LinkItem } from "./content-types";

export type DiscoveryOption = LinkItem & { detail: string; action?: string };

export const businesses: DiscoveryOption[] = [
  { label: "Transport companies", href: "/transporters", detail: "Coordinate bookings, drivers, delivery paperwork and freight billing.", action: "Explore transport operations" },
  { label: "Manufacturers", href: "/manufacturers", detail: "Follow inbound materials and outbound shipments, and know what reached the receiving team." },
  { label: "Suppliers and distributors", href: "/suppliers", detail: "Follow dispatches from your shipping desk to customer receipt, with records for billing and exceptions." },
  { label: "Fleet owners", href: "/fleet-owners", detail: "See which vehicles are ready to run, due for service or costing more than expected." },
  { label: "Warehouses", href: "/warehouses", detail: "Keep receiving, picking, stock movements and outbound dispatch connected." },
  { label: "Freight brokers", href: "/brokers", detail: "Organize load requirements, quotes and settlements from the first enquiry." },
  { label: "Service providers", href: "/service-providers", detail: "Get a clear record of the job, what was delivered and what the customer still needs." },
  { label: "Retail and e-commerce", href: "/retailers", detail: "Keep warehouse handoffs, shipment status, delivery exceptions and proof of delivery in view." },
];

const roles: DiscoveryOption[] = [
  { label: "Owner", href: "/insights", detail: "Start with the numbers and exceptions that need a decision." },
  { label: "Manufacturer", href: "/manufacturers", detail: "Connect dispatch and receiving teams with proof of movement and delivery." },
  { label: "Operations manager", href: "/dispatch", detail: "Check upcoming pickups, unassigned loads and late trips before the next handoff." },
  { label: "Finance manager", href: "/finance", detail: "Match delivery proof to invoices and see which balances need follow-up." },
  { label: "Fleet manager", href: "/fleet", detail: "Balance vehicle availability, maintenance schedules and operating costs." },
  { label: "HR manager", href: "/people", detail: "Manage the rosters, attendance and documents that keep your operation staffed." },
  { label: "Driver", href: "/driver-app", detail: "Check your assigned trip, record delivery updates and capture proof at the stop." },
  { label: "Warehouse manager", href: "/stores", detail: "Track what has arrived, where it went and what is ready to leave." },
  { label: "Customer", href: "/customer-portal", detail: "Follow the shipments and paperwork shared with your business." },
  { label: "Supplier", href: "/supplier-portal", detail: "Work from the order, supporting documents and updates your customer shares." },
  { label: "Broker", href: "/brokers", detail: "Follow freight enquiries from the initial quote through settlement." },
  { label: "Service provider", href: "/service-providers", detail: "Keep each job’s request, service record and follow-up together." },
];

const challenges: DiscoveryOption[] = [
  { label: "I keep calling drivers for updates", href: "/fleet", detail: "Start with vehicle visibility and the dispatch record behind the trip." },
  { label: "My invoices go out late", href: "/finance", detail: "Connect proof of delivery and billing, then see which invoices need attention." },
  { label: "Customers keep asking for shipment status", href: "/customer-portal", detail: "Give each customer a place to see the shipment updates shared with them." },
  { label: "I don’t know which trips pay off", href: "/insights", detail: "Review trip costs and margins before quoting the same route again." },
  { label: "The stock count keeps changing", href: "/stores", detail: "Track receipts, picks and adjustments back to the stock movement that caused them." },
  { label: "We miss sales follow-ups", href: "/crm", detail: "Give each enquiry an owner and keep the next action with the customer record." },
  { label: "I need more customers", href: "/services/sales", detail: "Discuss which customers to pursue and how to keep the pipeline moving." },
  { label: "I need to staff a shift", href: "/services/staffing", detail: "Share the role, location, headcount and start date so there is a clear brief." },
  { label: "We keep doing the same work by hand", href: "/services/automation", detail: "Pick one repetitive workflow and map where automation and human review should happen." },
  { label: "Our process lives in someone’s head", href: "/services/processes", detail: "Document the handoffs, responsibility and approvals your next teammate will need." },
];

const relationships: DiscoveryOption[] = [
  { label: "Manufacturer to transporter", href: "/manufacturers", detail: "Agree on the load and pickup, then give each business the booking and updates it needs." },
  { label: "Warehouse to driver", href: "/warehouses", detail: "Hand over the checked shipment and dispatch documents to the assigned driver." },
  { label: "Transporter to customer", href: "/customer-portal", detail: "Share delivery status, proof and invoices with the customer for that shipment." },
  { label: "Fleet owner to workshop", href: "/service-providers", detail: "Scope the maintenance work, document completion and reconcile the service record." },
  { label: "Buyer to supplier", href: "/supplier-portal", detail: "Exchange the order, fulfilment details and supporting documents for the work you share." },
];

export const discoveryGroups = [
  { label: "Business type", options: businesses },
  { label: "Role", options: roles },
  { label: "Business challenge", options: challenges },
  { label: "Business relationship", options: relationships },
] as const;

export const shipmentStages = [
  { title: "Requirement", lead: "Shipper", shared: "Goods, lane, pickup window and constraints.", task: "Confirm the request before asking carriers to quote.", exception: "Ask the shipper to confirm any missing weight, pickup or destination details." },
  { title: "Quotation", lead: "Transporter or broker", shared: "Rate, service scope, and quote validity.", task: "Compare the offers and confirm the selected one.", exception: "Record any change in rate or scope before booking." },
  { title: "Booking", lead: "Dispatcher", shared: "Confirmed trip reference and agreed pickup window.", task: "Open the consignment and check the billing instructions.", exception: "Flag a change of pickup or delivery dates for the shipper." },
  { title: "Assignment", lead: "Fleet and dispatch", shared: "Assigned vehicle and driver details relevant to the shipment.", task: "Check vehicle availability and confirm the assignment.", exception: "Assign a replacement and update the trip if the vehicle is unavailable." },
  { title: "Pickup", lead: "Warehouse and driver", shared: "Collection confirmation and shipment documents.", task: "Check the goods and capture the pickup time.", exception: "Record shortages or damage at collection, with supporting details." },
  { title: "Transit", lead: "Driver and dispatch", shared: "Latest movement and estimated arrival, when available.", task: "Update the shipment when the route or ETA changes.", exception: "Notify the receiving team of a delay and log the revised ETA." },
  { title: "Delivery", lead: "Driver and receiver", shared: "Delivery time and delivery outcome.", task: "Confirm the delivery against the shipment.", exception: "Record partial or refused delivery before closing the trip." },
  { title: "Proof of delivery", lead: "Driver and document team", shared: "The signed delivery record shared with the customer.", task: "Attach the signed proof and check that it matches the trip.", exception: "Request a readable copy when proof is missing or unclear." },
  { title: "Invoice", lead: "Billing team", shared: "Invoice, charges and supporting documents.", task: "Match the rate, delivery proof and charges before sending the invoice.", exception: "Investigate disputed charges against the booking and delivery records." },
  { title: "Payment", lead: "Customer and finance", shared: "Payment acknowledgement or statement for the customer.", task: "Apply the payment to the correct invoice and review the balance.", exception: "Follow up on short payments or missing remittance details." },
  { title: "Settlement", lead: "Transporter and fleet owner", shared: "Settlement information for the parties to the agreement.", task: "Reconcile what is owed against the agreed rate and documented adjustments.", exception: "Resolve disputed deductions before closing the settlement." },
] as const;
