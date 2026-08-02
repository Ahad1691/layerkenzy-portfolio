import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pbs.twimg.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "mosaic.fxtwitter.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
