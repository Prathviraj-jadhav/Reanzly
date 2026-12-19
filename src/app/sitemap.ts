import type { MetadataRoute } from "next";
import pages from "@/components/freight/pages.json";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...Object.keys(pages)].map((slug) => ({
    url: `https://www.reanzly.com/${slug}`,
  }));
}
