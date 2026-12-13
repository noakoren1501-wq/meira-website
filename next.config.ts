import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images straight from /public (already resized WebP masters made by scripts/generate-catalog.mjs)
    // instead of through Vercel's image optimizer, whose quota ran out and returned 402 for every image.
    unoptimized: true,
  },
};

export default nextConfig;
