import Link from 'next/link';
import { Arrow, ArrowOut } from './Arrow';
import { CtaBand } from './CtaBand';
import { Masthead } from './Masthead';
import { NextUp } from './NextUp';
import { articles, type Article } from '@/lib/articles';

export function ArticlePage({ article }: { article: Article }) {
  const other = articles.find((a) => a.slug !== article.slug);
  return (
    <>
      <Masthead
        photo={{ src: article.image.replace(/^.*\/|\.webp$/g, ''), alt: article.imageAlt, w: 1920, h: 1280, small: article.imageSmall }}
        label={<><Link href="/resources">Resources</Link> · Oribi articles</>}
        title={<>{article.title} <em>{article.titleEm}</em></>}
        lede={article.summary}
        note={<><span>{article.kicker}</span><span>{article.date}</span><span>{article.read}</span></>}
      />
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
              <p className="note">Figures marked as Oribi’s are company estimates. Third-party figures are as published by the sources above.</p>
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
