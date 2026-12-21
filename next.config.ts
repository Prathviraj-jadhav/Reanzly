import type { NextConfig } from "next";
import { freightRedirects } from "./src/components/freight/routes";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  async redirects() {
    return freightRedirects();
  },
};

export default nextConfig;
