import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'oyster.ignimgs.com',
      },
    ],
  },
};

export default nextConfig;
