'use client';

import { Fragment, useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';
import { WhiteboardFrame, WhiteboardStrip } from './Whiteboard';

type Entry = { slug: string; kicker: string; title: string; titleEm: string; summary: string; read: string; date: string };

/* The greenhouse journal: the supplement bound into the newspaper, laid out as printed plates. Each plate uses the farm's
   own photographs, joined by working diagrams; every number on a plate comes from its article and the source it cites. */

const STAGES = [
  { id: 'fish', name: 'Fish', img: 'tilapia-school-900.webp', note: 'Fish produce ammonia, which is toxic to them in quantity.' },
  { id: 'bacteria', name: 'Bacteria', img: 'cos-roots-900.webp', note: 'Bacteria on every wet surface, the roots included, turn that ammonia into nitrate.' },
  { id: 'plants', name: 'Plants', img: 'variety-butter-top.webp', note: 'Plants feed on the nitrate and return cleaner water to the fish.' },
];

function Lens({ src, x, y, r, on, label }: { src: string; x: number; y: number; r: number; on: boolean; label: string }) {
  const id = `jl-${label}`;
  return (
    <g className={`jr-lens${on ? ' on' : ''}`} transform={`translate(${x} ${y})`}>
      <clipPath id={id}><circle r={r} /></clipPath>
      <circle className="jr-rim" r={r + 7} />
      <image href={asset(`/assets/img/${src}`)} x={-r * 1.25} y={-r * 1.25} width={r * 2.5} height={r * 2.5} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id})`} />
      <circle className="jr-glass" r={r} />
      <text y={r + 26} textAnchor="middle" className="jr-name" paintOrder="stroke" stroke="#f4eee0" strokeWidth="5">{label}</text>
    </g>
  );
}

function Loop() {
  const [on, setOn] = useState(0);
  const path = 'M150 120C150 40 370 40 370 120S420 250 260 258S100 250 150 120Z';
  return (
    <div className="jr-fig">
      <svg viewBox="0 0 520 330" role="img" aria-label="Water runs from the fish tank to the bacteria on the roots, to the plants, and back to the fish">
        <defs>
          <linearGradient id="jrTube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".85" /><stop offset=".35" stopColor="#cfe4f1" stopOpacity=".35" /><stop offset=".8" stopColor="#8bb4cc" stopOpacity=".45" /><stop offset="1" stopColor="#ffffff" stopOpacity=".7" /></linearGradient>
        </defs>
        <path id="jrLoop" className="jr-tube" d={path} />
        <path className="jr-water" d={path} />
        <path className="jr-shine" d={path} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
          <circle key={k} className="jr-bub" r={2 + (k % 3)}><animateMotion dur="7s" repeatCount="indefinite" begin={`${-k * 0.9}s`}><mpath href="#jrLoop" /></animateMotion></circle>
        ))}
        <Lens src={STAGES[0].img} x={150} y={120} r={54} on={on === 0} label="Fish" />
        <Lens src={STAGES[1].img} x={370} y={120} r={54} on={on === 1} label="Bacteria" />
        <Lens src={STAGES[2].img} x={260} y={250} r={46} on={on === 2} label="Plants" />
        <text x="260" y="40" className="jr-lab" textAnchor="middle">ammonia → nitrate</text>
      </svg>
      <div className="jr-ctl" role="group" aria-label="Show a part of the loop">
        {STAGES.map((s, i) => <button key={s.id} type="button" aria-pressed={on === i} onClick={() => setOn(i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOn(i); }}>{s.name}</button>)}
      </div>
      <p className="jr-read" aria-live="polite">{STAGES[on].note}</p>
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
    <div className="jr" data-journal>
      <WhiteboardFrame />
      <WhiteboardStrip n={0} />
      {entries.map((a, i) => (
        <Fragment key={a.slug}>
        {i > 0 && <WhiteboardStrip n={1} />}
        <article className={`jr-sheet${i % 2 ? ' mag' : ' taped'}`} style={{ '--j': i } as CSSProperties}>
          {i % 2 ? (
            <><span className="jr-mag l" aria-hidden="true" /><span className="jr-mag r" aria-hidden="true" /></>
          ) : (
            <span className="jr-tape" aria-hidden="true"><i /></span>
          )}
          <div className="jr-plate">{i === 0 ? <Loop /> : <Breath />}</div>
          <div className="jr-text">
            <span className="jr-no">Plate {String(i + 1).padStart(2, '0')} · {a.date}</span>
            <span className="jr-k">{a.kicker} · {a.read}</span>
            <h3><Link href={`/resources/${a.slug}`}>{a.title} <em>{a.titleEm}</em></Link></h3>
            <p>{a.summary}</p>
            <Link className="clink" href={`/resources/${a.slug}`}><span>Read the article</span><Arrow /></Link>
          </div>
        </article>
        </Fragment>
      ))}
      <WhiteboardStrip n={2} />
    </div>
  );
}
