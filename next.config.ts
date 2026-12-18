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
  // Hashed assets under /_next/static stay cacheable (Next handles those), and
  // the photo/blueprint folders get a short cache so repeat visits are fast
  // while a replaced file still shows up within the hour.
  async headers() {
    return [
      {
        source: "/((?!_next/|assets/|plans/|maps/).*)",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/:folder(assets|plans|maps)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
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
