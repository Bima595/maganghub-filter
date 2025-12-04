import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wlkp-assets.kemnaker.go.id",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "maganghub.kemnaker.go.id",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
