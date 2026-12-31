import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,

  output: "export",
  images: {
    unoptimized: true,
  },

  experimental: {
    agentUpgrade: false,
  }
};

export default nextConfig;
