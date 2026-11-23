import type { MetadataRoute } from 'next';
import { basePath, siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const pages: { path: string; lastModified?: Date }[] = [
  { path: '/', lastModified: new Date('2026-11-23') },
  { path: '/investors', lastModified: new Date('2026-11-23') },
  { path: '/projects' },
  { path: '/flagship' },
  { path: '/market' },
  { path: '/about' },
  { path: '/produce' },
  { path: '/supply' },
  { path: '/resources' },
  { path: '/resources/aquaponics-explained' },
  { path: '/resources/distance-and-freshness' },
  { path: '/contact' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified }) => ({
    url: new URL(`${basePath}${path}`, siteUrl).toString(),
    ...(lastModified ? { lastModified } : {}),
  }));
}
