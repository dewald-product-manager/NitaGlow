'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';

type Entry = { slug: string; kicker: string; title: string; titleEm: string; summary: string; read: string; date: string };

/* The greenhouse journal: the supplement bound into the newspaper, laid out as printed plates. Each plate uses the farm's
   own photographs, joined by working diagrams; every number on a plate comes from its article and the source it cites. */

const STAGES = [
  { id: 'fish', name: 'Fish', img: 'tilapia-school-900.webp', note: 'Fish produce ammonia, which is toxic to them in quantity.' },
  { id: 'bacteria', name: 'Bacteria', img: 'cos-roots-900.webp', note: 'Bacteria on every wet surface, the roots included, turn that ammonia into nitrate.' },
  { id: 'plants', name: 'Plants', img: 'variety-butter-top.webp', note: 'Plants feed on the nitrate and return cleaner water to the fish.' },
];

function Loop() {
  const flows = ['Ammonia', 'Nitrate'];
  return (
    <div className="jr-fig jr-flowfig">
      <ol className="jf-stages" aria-label="Water runs from the fish to the bacteria, to the plants, and back to the fish">
        {STAGES.map((s, i) => (
          <li key={s.id}>
            <span className="jf-n">{String(i + 1).padStart(2, '0')}</span>
            <b>{s.name}</b>
            <p>{s.note}</p>
            {i < flows.length && <span className="jf-arrow" aria-hidden="true"><i>{flows[i]}</i></span>}
          </li>
        ))}
      </ol>
      <div className="jf-return" aria-hidden="true"><span>Cleaner water returns to the fish</span></div>
      <p className="jr-src"><b>Figure 1.</b> The water cycle in an aquaponic system. Up to 90% less water than the same crop in a field (Oribi estimate). <i>Source:</i> process after FAO Technical Paper 589.</p>
    </div>
  );
}

const TEMPS = [
  { t: '0°C', keep: '3 to 4 weeks', co2: '3 to 8 ml', lo: 3, hi: 8, s: 6, cls: 'cold', lvl: 0 },
  { t: '5°C', keep: 'about 2 weeks', co2: null, lo: 0, hi: 0, s: 3.4, cls: 'cool', lvl: 5 },
  { t: '20°C', keep: null, co2: '25 to 30 ml', lo: 25, hi: 30, s: 1.2, cls: 'warm', lvl: 20 },
];

function Breath() {
  return (
    <figure className="jr-fig jr-fresh">
      <div className="jr-photo">
        <img src={asset('/assets/img/variety-cos-top.webp')} alt="A head of cos lettuce, seen from above" loading="lazy" decoding="async" />
      </div>
      <div className="jf2" role="table" aria-label="Crisphead lettuce by storage temperature">
        <div className="jf2-row jf2-head" role="row">
          <span role="columnheader">Stored at</span>
          <span role="columnheader">Carbon dioxide given off, ml per kg per hour</span>
          <span role="columnheader">Keeps for</span>
        </div>
        {TEMPS.map((x) => (
          <div className={`jf2-row ${x.cls}`} role="row" key={x.t}>
            <b role="cell">{x.t}</b>
            <span className="jf2-bar" role="cell">
              {x.hi > 0 ? <i style={{ '--lo': `${(x.lo / 30) * 100}%`, '--hi': `${(x.hi / 30) * 100}%` } as CSSProperties} /> : null}
              <em>{x.co2 ? x.co2.replace(' ml', '') : ''}</em>
            </span>
            <span role="cell">{x.keep ?? ''}</span>
          </div>
        ))}
        <div className="jf2-axis" aria-hidden="true">{[0, 10, 20, 30].map((v) => <u key={v} style={{ left: `${(v / 30) * 100}%` }}>{v}</u>)}</div>
      </div>
      <figcaption className="jr-src"><b>Table 1.</b> Crisphead lettuce by storage temperature: carbon dioxide given off and how long it keeps. <i>Source:</i> UC Davis Postharvest Research and Extension Center.</figcaption>
    </figure>
  );
}

export function Journal({ entries }: { entries: Entry[] }) {
  return (
    <div className="jr-ed" data-journal data-deck="" data-deck-label="Greenhouse journal articles">
      {entries.map((a, i) => (
        <article key={a.slug} className="jr-row" data-deck-flat="">
          <div className="jr-text">
            <span className="jr-no"><b>{String(i + 1).padStart(2, '0')}</b>{a.kicker}</span>
            <h3><Link href={`/resources/${a.slug}`}>{a.title} <em>{a.titleEm}</em></Link></h3>
            <p>{a.summary}</p>
            <span className="jr-meta">{a.date} · {a.read}</span>
            <Link className="clink" href={`/resources/${a.slug}`}><span>Read the article</span><Arrow /></Link>
          </div>
          <div className="jr-plate">{i === 0 ? <Loop /> : <Breath />}</div>
        </article>
      ))}
    </div>
  );
}
