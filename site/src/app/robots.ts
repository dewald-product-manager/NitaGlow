import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments: keep every page out of search engines.
  if (process.env.NEXT_PUBLIC_SITE_PREVIEW === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/cart", "/checkout", "/my-account", "/api/"] },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
