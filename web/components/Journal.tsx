'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Arrow } from './Arrow';

type Entry = { slug: string; kicker: string; title: string; titleEm: string; summary: string; read: string; date: string };

/* The greenhouse journal: the supplement bound into the newspaper, as a working field notebook. Each plate is a live
   diagram of something its article explains; every number on it comes from that article and the source it cites. */

const STAGES = [
  { id: 'fish', name: 'Fish', note: 'Fish produce ammonia, which is toxic to them in quantity.' },
  { id: 'bacteria', name: 'Bacteria', note: 'Bacteria on every wet surface turn that ammonia into nitrate.' },
  { id: 'plants', name: 'Plants', note: 'Plants feed on the nitrate and return cleaner water to the fish.' },
];

function Loop() {
  const [on, setOn] = useState(0);
  return (
    <div className="jr-fig" data-on={on}>
      <svg viewBox="0 0 520 330" role="img" aria-label="Diagram: water moves from fish to bacteria to plants and back to the fish">
        <path id="jrLoop" className="jr-pipe" d="M112 165C112 62 190 46 260 46S408 62 408 165S330 284 260 284S112 268 112 165Z" />
        <path className="jr-flow" d="M112 165C112 62 190 46 260 46S408 62 408 165S330 284 260 284S112 268 112 165Z" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <circle key={k} className={`jr-dot d${k % 3}`} r="5"><animateMotion dur="9s" repeatCount="indefinite" begin={`${-k * 1.5}s`}><mpath href="#jrLoop" /></animateMotion></circle>
        ))}
        <g className={`jr-node${on === 0 ? ' on' : ''}`} transform="translate(112 165)"><circle r="46" /><path d="M-24 2C-14-13 8-14 18-1L28-10C26-3 26 6 29 14L18 5C8 17-14 16-24 2Z" /><circle className="eye" cx="-14" cy="-1" r="2.500" /></g>
        <g className={`jr-node${on === 1 ? ' on' : ''}`} transform="translate(260 46)"><circle r="38" /><path d="M-16-6A6 6 0 1 1-4-6A6 6 0 1 1-16-6M2-12A7 7 0 1 1 16-12A7 7 0 1 1 2-12M-8 12A8 8 0 1 1 8 12A8 8 0 1 1-8 12" /></g>
        <g className={`jr-node${on === 2 ? ' on' : ''}`} transform="translate(408 165)"><circle r="46" /><path d="M0 26V-2M0 6C0-10-10-18-24-18C-24-4-14 6 0 6ZM0 0C0-14 10-22 24-22C24-8 14 0 0 0Z" /></g>
        <text x="112" y="72" className="jr-lab" textAnchor="middle">ammonia</text><text x="408" y="72" className="jr-lab" textAnchor="middle">nitrate</text><text x="260" y="312" className="jr-lab" textAnchor="middle">cleaner water</text>
        <text x="260" y="166" className="jr-big" textAnchor="middle">up to 90%</text><text x="260" y="194" className="jr-lab" textAnchor="middle">less water than the</text><text x="260" y="213" className="jr-lab" textAnchor="middle">same crop in a field*</text>
      </svg>
      <div className="jr-ctl" role="group" aria-label="Show a part of the loop">
        {STAGES.map((s, i) => <button key={s.id} type="button" aria-pressed={on === i} onClick={() => setOn(i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOn(i); }}>{s.name}</button>)}
      </div>
      <p className="jr-read" aria-live="polite">{STAGES[on].note}</p>
      <p className="jr-src">*Oribi estimate. Process after FAO Technical Paper 589.</p>
    </div>
  );
}

const TEMPS = [
  { t: '0°C', keep: '3 to 4 weeks', co2: '3 to 8 ml', lo: 3, hi: 8, s: 6 },
  { t: '5°C', keep: 'about 2 weeks', co2: null, lo: 0, hi: 0, s: 3.6 },
  { t: '20°C', keep: null, co2: '25 to 30 ml', lo: 25, hi: 30, s: 1.3 },
];

function Breath() {
  const [i, setI] = useState(0);
  const c = TEMPS[i];
  return (
    <div className="jr-fig" style={{ '--s': `${c.s}s` } as CSSProperties}>
      <svg viewBox="0 0 520 330" role="img" aria-label={`Crisphead lettuce at ${c.t}`}>
        <g className="jr-lettuce" transform="translate(170 168)">
          <path d="M0 96C-58 96-96 58-96 6C-96-12-84-26-70-34C-66-58-44-78-18-76C-8-90 22-92 34-76C62-78 82-56 82-32C96-20 100-2 96 14C92 62 52 96 0 96Z" />
          <path d="M0 92C-34 78-50 40-44 2C-42-18-28-38-8-46C20-52 46-34 50-6C56 36 34 76 0 92Z" />
          <path d="M0 86C-14 58-16 22-4-18M0 86C16 60 24 34 24 4M-2 66C-18 54-28 36-30 16M4 60C18 48 34 40 42 22" />
        </g>
        <g className="jr-gas">{[0, 1, 2, 3, 4, 5, 6].map((k) => <circle key={k} cx={104 + k * 22} cy="84" r={3 + (k % 3)} style={{ '--k': k } as CSSProperties} />)}</g>
        <g className="jr-scale" transform="translate(392 58)">
          <path d="M0 0V212" />
          {[0, 10, 20, 30].map((v) => <g key={v} transform={`translate(0 ${212 - v * 7})`}><path d="M-6 0H6" /><text x="16" dy=".35em">{v}</text></g>)}
          {c.hi > 0 && <rect className="jr-band" x="-9" width="18" y={212 - c.hi * 7} height={(c.hi - c.lo) * 7} rx="5" />}
          <text x="-10" y="240" className="jr-lab">ml CO₂ per kg per hour</text>
        </g>
      </svg>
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
    <div className="jr" data-journal>
      {entries.map((a, i) => (
        <article className="jr-sheet" key={a.slug} style={{ '--j': i } as CSSProperties}>
          <div className="jr-tabs" aria-hidden="true"><span>Plate {String(i + 1).padStart(2, '0')}</span><span>{a.date}</span></div>
          <div className="jr-plate">{i === 0 ? <Loop /> : <Breath />}</div>
          <div className="jr-text">
            <span className="jr-k">{a.kicker} · {a.read}</span>
            <h3><Link href={`/resources/${a.slug}`}>{a.title} <em>{a.titleEm}</em></Link></h3>
            <p>{a.summary}</p>
            <Link className="clink" href={`/resources/${a.slug}`}><span>Read the article</span><Arrow /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}
