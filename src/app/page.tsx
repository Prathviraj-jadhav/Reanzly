import { AppShell } from "@/components/layout/app-shell";
import { FreightSite } from "@/components/freight/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freight management software for Indian logistics businesses | Reanzly",
  description:
    "Plan trips, manage your fleet, and connect delivery documents and billing in Reanzly. Explore the software or request a demo.",
  alternates: { canonical: "https://www.reanzly.com/" },
  icons: { icon: "/freight/lotus-blue.svg" },
};

export default function RootPage() {
  return (
    <AppShell>
      <FreightSite />
    </AppShell>
  );
}
