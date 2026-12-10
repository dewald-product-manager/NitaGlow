import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { asset } from '@/lib/site';
import { coverage } from './Press';
import { articles } from '@/lib/articles';

/* The coverage as a newspaper lying on a table. On wide screens the paper lifts, opens and turns its pages with the scroll
   (lib/motion.ts); on phones and without JavaScript the same pages read one under the other. Only the headline, publisher
   and date of each report are printed; the grey lines are a drawing of text, and every headline opens the original. */

function Lines({ n, cols = 2 }: { n: number; cols?: number }) {
  return <span className="np-lines" aria-hidden="true" style={{ '--n': n, '--c': cols } as CSSProperties} />;
}

/* A headline set in two tones: the first half upright, the rest in italic blue, as in a magazine spread. */
function Split({ text }: { text: string }) {
  const w = text.split(' ');
  const k = Math.ceil(w.length / 2);
  return <>{w.slice(0, k).join(' ')} <em>{w.slice(k).join(' ')}</em></>;
}

function Story({ i, lead = false, compact = false }: { i: number; lead?: boolean; compact?: boolean }) {
  const c = coverage[i];
  return (
    <article className={`np-story${lead ? ' lead' : ''}${compact ? ' compact' : ''}`}>
      <a href={c.url} target="_blank" rel="noopener">
        <span className="np-src"><b>{c.pub}</b><span>{c.when}</span></span>
        <h3>{lead ? <Split text={c.title} /> : c.title}</h3>
        <span className="np-ph"><img src={asset(c.img)} alt={c.alt} width={1200} height={750} loading="lazy" decoding="async" /></span>
        <span className="np-go">Read at {c.pub}<i aria-hidden="true">→</i></span>
      </a>
    </article>
  );
}

function Page({ n, head, children, cls = '' }: { n: string; head: string; children: ReactNode; cls?: string }) {
  return (
    <div className={`np-page ${cls}`.trim()}>
      <div className="np-run"><span>{n}</span><span>{head}</span></div>
      {children}
    </div>
  );
}

function Cover() {
  return (
    <div className="np-page np-cover">
      <div className="np-ear"><span>Collected coverage</span><span>Okahandja, Namibia</span></div>
      <p className="np-mast">In the Press</p>
      <div className="np-rule"><span>Reports on Oribi from the farming and horticulture press</span><span>{coverage.length} reports</span></div>
      <p className="np-head"><Split text={coverage[0].title} /></p>
      <span className="np-ph big"><img src={asset(coverage[0].img)} alt="" width={1200} height={750} loading="lazy" decoding="async" /></span>
      <div className="np-teasers">
        {coverage.slice(1).map((c) => (
          <span key={c.url}><b>{c.pub}</b>{c.title}</span>
        ))}
      </div>
      <Lines n={5} cols={4} />
    </div>
  );
}

export function Newspaper({ supplement = false }: { supplement?: boolean }) {
  const left = <Page n="04" head="In the Press"><Story i={0} lead /><Story i={1} compact /></Page>;
  const right = <Page n="05" head="In the Press" cls="np-right"><Story i={2} /><Story i={3} lead /></Page>;
  const insert = (
    <div className="np-page np-tech">
      <div className="np-pad">
        <div className="np-scr">
          <img src={asset('/assets/img/tex-lettuce-frill.webp')} alt="" loading="lazy" decoding="async" />
          <span className="np-scan" aria-hidden="true" />
          <span className="np-hud" aria-hidden="true">
            <i style={{ left: '22%', top: '58%' }}><b>9,800 m²</b>under cover</i>
            <i style={{ left: '60%', top: '30%' }}><b>Up to 90%</b>less water*</i>
            <i style={{ left: '56%', top: '72%' }}><b>70 km</b>to Windhoek</i>
          </span>
          <div className="np-tcap"><span>Supplement</span><p className="np-tmast">Notes from <em>the greenhouse floor</em></p></div>
        </div>
      </div>
      <p className="np-tnote">The method, measured: short, sourced pieces on aquaponics and fresh supply, with working diagrams. *Oribi estimate.</p>
    </div>
  );
  const contents = (
    <div className="np-page np-tech np-toc-page">
      <div className="np-run"><span>Contents</span><span>{String(articles.length).padStart(2, '0')} pieces</span></div>
      <ol className="np-toc">
        {articles.map((a, i) => (
          <li key={a.slug}>
            <Link href={`/resources/${a.slug}`}><b>{String(i + 1).padStart(2, '0')}</b><span><small>{a.kicker} · {a.read}</small>{a.title} {a.titleEm}<em>{a.summary}</em></span></Link>
          </li>
        ))}
      </ol>
      <a className="np-tgo" href="#articles">Open the journal</a>
    </div>
  );
  const leaves: [ReactNode, ReactNode][] = supplement ? [[<Cover key="c" />, left], [right, insert]] : [[<Cover key="c" />, left]];
  return (
    <div className="np" data-news style={{ '--ln': leaves.length } as CSSProperties}>
      <div className="np-stage">
        {/* soft window light falling across the table, to the left of the paper */}
        <span className="np-sun" aria-hidden="true" />
        <div className="np-cam">
          <div className="np-paper">
            <span className="np-under" aria-hidden="true" />
            <div className="np-base">{supplement ? contents : right}</div>
            {leaves.map(([f, b], i) => (
              <div className="np-leaf" key={i} style={{ '--l': i } as CSSProperties}>
                <div className="np-face f">{f}</div>
                <div className="np-face b">{b}</div>
              </div>
            ))}
          </div>
        </div>
        <span className="np-hint" aria-hidden="true">Scroll to open the paper</span>
      </div>
    </div>
  );
}
