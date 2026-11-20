import type { MetadataRoute } from 'next';
import { basePath, siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const pages = [
  '/',
  '/about',
  '/projects',
  '/market',
  '/resources',
  '/resources/aquaponics-explained',
  '/resources/distance-and-freshness',
  '/flagship',
  '/investors',
  '/contact',
  '/supply',
  '/produce',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: new URL(`${basePath}${path}`, siteUrl).toString(),
  }));
}
