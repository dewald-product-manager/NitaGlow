import type { MetadataRoute } from 'next';
import { basePath, siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const trainingCrawlers = [
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'CCBot',
  'Bytespider',
  'Meta-ExternalAgent',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      ...trainingCrawlers.map((userAgent) => ({ userAgent, disallow: '/' })),
    ],
    sitemap: new URL(`${basePath}/sitemap.xml`, siteUrl).toString(),
  };
}
