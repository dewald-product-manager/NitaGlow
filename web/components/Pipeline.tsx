'use client';

import { useState } from 'react';
import { panelFor, projects } from './ProjectTrack';
import { asset } from '@/lib/site';

/** Projects 01: where each project stands, as a plain ruled timeline. The projects as tabs, each with its photograph,
    status and name; each milestone is a column with its date, title and note, marked done, current or ahead. */
export function Pipeline() {
  const [a, setA] = useState(0);
  const p = projects[a];
  return (
    <div className="pl">
      <div className="pl-tabs pl-tabs-pic" role="tablist" aria-label="Projects">
        {projects.map((x, i) => {
          const ph = panelFor(x.id);
          const w = ph?.wSm ?? 1200;
          return (
            <button key={x.id} type="button" role="tab" id={`pl-t-${x.id}`} aria-selected={i === a} aria-controls="pl-panel" className={i === a ? 'on' : undefined} onClick={() => setA(i)}>
              {ph && <span className="pl-pic"><img src={asset(ph.imgSm)} alt="" width={w} height={Math.round((w * ph.h) / ph.w)} loading="lazy" decoding="async" /></span>}
              <span className="pl-tstat">{x.status}</span>
              <span className="pl-tname">{x.short ?? x.name}</span>
            </button>
          );
        })}
      </div>
      <div className="pl-panel" id="pl-panel" role="tabpanel" aria-labelledby={`pl-t-${p.id}`}>
        <div className="pl-head">
          <span className="pl-status">{p.status}</span>
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
        </div>
        <ol className="pl-steps" style={{ '--n': p.steps.length } as React.CSSProperties}>
          {p.steps.map((s, i) => {
            const state = i < p.now ? 'done' : i === p.now ? 'now' : 'next';
            return (
              <li key={i} className={state} aria-current={state === 'now' ? 'step' : undefined}>
                <span className="pl-n">{String(i + 1).padStart(2, '0')}</span>
                <small>{s.when}{s.phase ? ` · ${s.phase}` : ''}</small>
                <b>{s.title}</b>
                <span className="pl-note">{s.note}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
