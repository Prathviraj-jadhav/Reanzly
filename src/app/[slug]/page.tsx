import { notFound } from "next/navigation";
import pages from "@/components/freight/pages.json";
import { FreightSite, type PageData } from "@/components/freight/site";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(pages).map((slug) => ({ slug }));
function getPage(slug: string): PageData {
  if (!Object.hasOwn(pages, slug)) notFound();
  return pages[slug as keyof typeof pages];
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { title, description } = getPage(slug);
  return {
    title,
    description,
    alternates: { canonical: "https://www.reanzly.com/" + slug },
    icons: { icon: "/freight/lotus.png" },
  };
}
export default async function MarketingPage({ params }: Props) {
  return <FreightSite page={getPage((await params).slug)} />;
}
