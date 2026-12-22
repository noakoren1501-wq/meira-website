import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The site used to be reachable on the default Vercel domain with identical content. Send it
    // permanently to the primary domain so Google sees a single canonical copy of every page.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "meira-website.vercel.app" }],
        destination: "https://www.mkl-designer.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    // Serve images straight from /public (already resized WebP masters made by scripts/generate-catalog.mjs)
    // instead of through Vercel's image optimizer, whose quota ran out and returned 402 for every image.
    unoptimized: true,
  },
};

export default nextConfig;
