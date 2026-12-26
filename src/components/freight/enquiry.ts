import type { LinkItem } from "./content-types";

export const enquiryTypes = {
  walkthrough: {
    label: "Explore the software", field: "Which workflow would you like to see?",
    placeholder: "Trips, warehouse, billing, people…", prompt: "Where does the work get stuck today?",
  },
  staffing: {
    label: "Discuss staffing", field: "Which roles and locations do you need to cover?",
    placeholder: "For example, warehouse pickers in Pune", prompt: "Share the headcount, shifts and target start date.",
  },
  project: {
    label: "Scope a software project", field: "What should the software help your team do?",
    placeholder: "For example, a portal for proof of delivery", prompt: "Tell us who will use it, what they use today and what needs to connect.",
  },
  growth: {
    label: "Discuss a growth or process project", field: "What would you like to improve?",
    placeholder: "For example, finding regional distributors", prompt: "Tell us about your market or process and the result you want.",
  },
  marketplace: {
    label: "Tell us what you want to find or offer", field: "What do you supply, or what are you looking for?",
    placeholder: "For example, warehouse space near Bhiwandi", prompt: "Tell us the service area, timing and any important requirements.",
  },
  partner: {
    label: "Discuss a partnership", field: "Who do you typically work with?",
    placeholder: "For example, regional transport operators", prompt: "Tell us how you would like to introduce or support businesses.",
  },
} as const;

export type EnquiryType = keyof typeof enquiryTypes;

export function getEnquiryType(value: string | null) {
  return value && Object.hasOwn(enquiryTypes, value) ? enquiryTypes[value as EnquiryType] : undefined;
}

export function enquiry(kind: EnquiryType, topic: string, label: string = enquiryTypes[kind].label): LinkItem {
  return { label, href: `/contact?${new URLSearchParams({ intent: kind, topic })}` };
}
