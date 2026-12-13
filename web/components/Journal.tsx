'use client';

import { useState } from 'react';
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
      <p className="jr-src">Up to 90% less water than the same crop in a field (Oribi estimate). Process after FAO Technical Paper 589.</p>
    </div>
  );
}

const TEMPS = [
  { t: '0°C', keep: '3 to 4 weeks', co2: '3 to 8 ml', lo: 3, hi: 8, s: 6, cls: 'cold', lvl: 0 },
  { t: '5°C', keep: 'about 2 weeks', co2: null, lo: 0, hi: 0, s: 3.4, cls: 'cool', lvl: 5 },
  { t: '20°C', keep: null, co2: '25 to 30 ml', lo: 25, hi: 30, s: 1.2, cls: 'warm', lvl: 20 },
];

function Breath() {
  const [i, setI] = useState(0);
  const c = TEMPS[i];
  return (
    <div className="jr-fig">
      <div className={`jr-photo ${c.cls}`} style={{ '--s': `${c.s}s` } as CSSProperties}>
        <img src={asset('/assets/img/variety-cos-top.webp')} alt="A head of cos lettuce, seen from above" loading="lazy" decoding="async" />
        <span className="jr-frost" aria-hidden="true" />
        <span className="jr-breath" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => <i key={k} style={{ '--k': k } as CSSProperties} />)}</span>
        <span className="jr-therm" aria-hidden="true"><i style={{ '--l': `${8 + c.lvl * 3.6}%` } as CSSProperties} /><b>{c.t}</b></span>
        <span className="jr-gauge" aria-hidden="true"><em>CO₂ ml/kg/h</em>{[0, 10, 20, 30].map((v) => <u key={v} style={{ bottom: `${v / 30 * 100}%` }}>{v}</u>)}{c.hi > 0 && <i style={{ bottom: `${c.lo / 30 * 100}%`, height: `${(c.hi - c.lo) / 30 * 100}%` }} />}</span>
      </div>
      <div className="jr-ctl" role="group" aria-label="Storage temperature">
        {TEMPS.map((x, k) => <button key={x.t} type="button" aria-pressed={i === k} onClick={() => setI(k)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setI(k); }}>{x.t}</button>)}
      </div>
      <p className="jr-read" aria-live="polite">At {c.t}{c.keep ? `, crisphead lettuce keeps for ${c.keep}` : ''}{c.co2 ? `${c.keep ? ' and' : ', it'} gives off ${c.co2} of carbon dioxide per kilogram per hour` : ''}.</p>
      <p className="jr-src">UC Davis Postharvest Research and Extension Center.</p>
    </div>
  );
}

export function Journal({ entries }: { entries: Entry[] }) {
  return (
    <div className="jr-ed" data-journal>
      {entries.map((a, i) => (
        <article key={a.slug} className="jr-row">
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
