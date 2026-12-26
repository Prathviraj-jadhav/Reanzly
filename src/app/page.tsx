import { AppShell } from "@/components/layout/app-shell";
import { FreightSite } from "@/components/freight/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "One-stop logistics business solutions | Reanzly",
  description:
    "Run trips, fleet, people and billing in Reanzly. Explore software, services and business opportunities for logistics owners.",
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
