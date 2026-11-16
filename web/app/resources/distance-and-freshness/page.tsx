import type { Metadata } from 'next';
import { ArticlePage } from '@/components/ArticlePage';
import { articleBySlug } from '@/lib/articles';

const article = articleBySlug('distance-and-freshness');

export const metadata: Metadata = {
  title: `${article.title} ${article.titleEm.replace(/\.$/, '')} | Oribi`,
  description: article.summary,
};

export default function Page() {
  return <ArticlePage article={article} />;
}
