import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  images: {
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
  // Keep links to the old WordPress site working.
  async redirects() {
    return [
      { source: "/vivante-radience", destination: "/vivante-radiance", permanent: true },
      { source: "/product-category/:slug", destination: "/:slug", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
