import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next 16 defaults images.qualities to [75] and coerces every quality prop
  // to the nearest allowed value; 90 keeps photos free of compression artifacts.
  images: {
    qualities: [75, 90],
  },
  // Self-contained server bundle for the VPS: .next/standalone/server.js
  output: "standalone",
  // HTML must never be cached: every deploy/restart should show up on reload.
  // Hashed assets under /_next/static stay cacheable (Next handles those).
  async headers() {
    return [
      {
        source: "/((?!_next/).*)",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, max-age=0, must-revalidate" },
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
