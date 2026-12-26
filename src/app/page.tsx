import { AppShell } from "@/components/layout/app-shell";
import { FreightSite } from "@/components/freight/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "One-stop logistics business solutions | Reanzly",
  description:
    "Run your logistics business in one place. Manage trips, fleet, people and billing, give customers shipment visibility and get help as you grow.",
  alternates: { canonical: "https://www.reanzly.com/" },
  icons: { icon: { url: "/freight/home/lotus-blue.svg", type: "image/svg+xml" } },
};

export default function RootPage() {
  return (
    <AppShell>
      <FreightSite />
    </AppShell>
  );
}
