import { notFound } from "next/navigation";
import { publicPage } from "@/components/freight/public-content";
import { freightPaths, freightSlug } from "@/components/freight/routes";
import { FreightSite } from "@/components/freight/site";

type Props = { params: Promise<{ segments: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(freightPaths).map((path) => ({
    segments: path.slice(1).split("/"),
  }));
}

async function getPage(params: Props["params"]) {
  const slug = freightSlug((await params).segments);
  if (!slug) notFound();
  const page = publicPage(slug);
  if (!page) notFound();
  return { page, path: freightPaths[slug] };
}

export async function generateMetadata({ params }: Props) {
  const { page, path } = await getPage(params);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: "https://www.reanzly.com" + path },
    icons: { icon: "/freight/lotus-blue.svg" },
  };
}

export default async function MarketingPage({ params }: Props) {
  return <FreightSite page={(await getPage(params)).page} />;
}
