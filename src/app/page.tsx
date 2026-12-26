import { AppShell } from "@/components/layout/app-shell";
import { FreightSite } from "@/components/freight/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transport software for Indian fleets | Reanzly",
  description:
    "Manage dispatch, fleet, documents, billing, people and Rean AI from one trip record.",
  alternates: { canonical: "https://www.reanzly.com/" },
  icons: { icon: "/freight/lotus.png" },
};

export default function RootPage() {
  return (
    <AppShell>
      <FreightSite />
    </AppShell>
  );
}
