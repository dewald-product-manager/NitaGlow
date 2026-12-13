import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { ArticlePage } from '@/components/ArticlePage';
import { articleBySlug } from '@/lib/articles';

const article = articleBySlug('distance-and-freshness');

export const metadata: Metadata = pageMeta({
  path: '/resources/distance-and-freshness',
  title: `${article.title} ${article.titleEm.replace(/\.$/, '')} | Oribi`,
  description: article.summary,
});

export default function Page() {
  return <ArticlePage article={article} />;
}
