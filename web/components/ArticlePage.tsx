import Link from 'next/link';
import { Arrow, ArrowOut } from './Arrow';
import { CtaBand } from './CtaBand';
import { NextUp } from './NextUp';
import { articles, type Article } from '@/lib/articles';
import { asset } from '@/lib/site';

export function ArticlePage({ article }: { article: Article }) {
  const other = articles.find((a) => a.slug !== article.slug);
  return (
    <>
      <section className="page-hero has-img article-hero">
        <div className="bg" data-parallax="0.1"><img src={asset(article.image)} srcSet={`${asset(article.image.replace(/\.webp$/, "-900.webp"))} 1200w, ${asset(article.image)} 1920w`} sizes="100vw" alt={article.imageAlt} fetchPriority="high" decoding="async" /></div>
        <div className="wrap">
          <div className="eyebrow reveal"><Link href="/resources">Resources</Link> · Oribi articles</div>
          <h1 className="reveal" style={{ '--d': '.08s' }}>{article.title} <em>{article.titleEm}</em></h1>
          <p className="lede reveal" style={{ '--d': '.16s' }}>{article.summary}</p>
          <p className="article-meta reveal" style={{ '--d': '.22s' }}><span>{article.kicker}</span><span>{article.date}</span><span>{article.read}</span></p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <article className="prose reveal">
            {article.body}
            <footer className="article-sources">
              <h2>Sources</h2>
              <ol>
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener"><span>{s.label}</span><ArrowOut /></a>
                  </li>
                ))}
              </ol>
              <p className="note">Figures marked as Oribi's are company estimates. Third-party figures are as published by the sources above.</p>
            </footer>
            <p className="article-back"><Link className="clink" href="/resources"><span>All resources and press coverage</span><Arrow /></Link></p>
          </article>
        </div>
      </section>
      <CtaBand label="Next step" title={<>See the method <em>in the water.</em></>} primary={{ href: '/flagship', label: 'See the Okahandja farm' }} secondary={{ href: '/contact', label: 'Arrange a visit' }}>
        The Okahandja farm is open to partners and buyers by appointment.
      </CtaBand>
      {other && <NextUp href={`/resources/${other.slug}`} title={`${other.title} ${other.titleEm}`.replace(/\.$/, '')} />}
    </>
  );
}
