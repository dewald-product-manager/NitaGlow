import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Self-contained server for the container image (Dockerfile, Cloud Run).
  output: "standalone",
  // No floating dev badge; errors still surface in the overlay.
  devIndicators: false,
  poweredByHeader: false,
  compress: true,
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
    // Every size is pre-generated as static WebP (scripts/optimize-images.mjs,
    // run on prebuild), so no image waits for on-demand encoding.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    qualities: [70, 75, 90],
    // Must match WIDTHS in the loader and the generator.
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [128, 256, 384],
  },
  async headers() {
    return [
      {
        source: "/_img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" }],
      },
      {
        source: "/studio/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" }],
      },
    ];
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
