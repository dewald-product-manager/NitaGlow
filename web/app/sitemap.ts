import type { MetadataRoute } from 'next';
import { basePath, siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const pages: { path: string; lastModified?: Date }[] = [
  { path: '/', lastModified: new Date('2026-12-13') },
  { path: '/investors', lastModified: new Date('2026-12-13') },
  { path: '/projects', lastModified: new Date('2026-12-13') },
  { path: '/flagship' },
  { path: '/market', lastModified: new Date('2026-12-13') },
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
