import type { MetadataRoute } from "next";
import { freightPaths } from "@/components/freight/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...Object.values(freightPaths)].map((path) => ({
    url: `https://www.reanzly.com${path}`,
  }));
}
