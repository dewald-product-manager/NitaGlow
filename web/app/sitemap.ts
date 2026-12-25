import type { MetadataRoute } from 'next';
import { basePath, siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const pages: { path: string; lastModified?: Date }[] = [
  { path: '/', lastModified: new Date('2026-12-25') },
  { path: '/investors', lastModified: new Date('2026-12-25') },
  { path: '/projects', lastModified: new Date('2026-12-25') },
  { path: '/flagship', lastModified: new Date('2026-12-25') },
  { path: '/market', lastModified: new Date('2026-12-25') },
  { path: '/about', lastModified: new Date('2026-12-25') },
  { path: '/produce', lastModified: new Date('2026-12-25') },
  { path: '/supply', lastModified: new Date('2026-12-25') },
  { path: '/resources', lastModified: new Date('2026-12-25') },
  { path: '/resources/aquaponics-explained', lastModified: new Date('2026-12-25') },
  { path: '/resources/distance-and-freshness', lastModified: new Date('2026-12-25') },
  { path: '/contact', lastModified: new Date('2026-12-25') },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified }) => ({
    url: new URL(`${basePath}${path}`, siteUrl).toString(),
    ...(lastModified ? { lastModified } : {}),
  }));
}
