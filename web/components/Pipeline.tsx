'use client';

import { useEffect, useRef, useState } from 'react';
import { panelFor, projects } from './ProjectTrack';
import { asset } from '@/lib/site';

/** Projects 01: where each project stands, as a plain ruled timeline. The projects as tabs, each with its photograph,
    status and name; each milestone is a column with its date, title and note, marked done, current or ahead. */
export function Pipeline() {
  const [a, setA] = useState(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  /* on a phone the milestones are a swipe row (a deck): open it on the step the project is at, not on the first */
  useEffect(() => {
    if (!window.matchMedia('(max-width: 860px)').matches) return;
    const row = panels.current[a]?.querySelector<HTMLElement>('ol.pl-steps');
    const card = row?.children[projects[a].now] as HTMLElement | undefined;
    if (row && card) row.scrollTo({ left: Math.max(0, card.offsetLeft - (parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0)), behavior: 'auto' });
  }, [a]);
  return (
    <div className="pl">
      <div className="pl-tabs pl-tabs-pic" role="tablist" aria-label="Projects">
        {projects.map((x, i) => {
          const ph = panelFor(x.id);
          const w = ph?.wSm ?? 1200;
          return (
            <button key={x.id} type="button" role="tab" id={`pl-t-${x.id}`} aria-selected={i === a} aria-controls={`pl-panel-${x.id}`} className={i === a ? 'on' : undefined} onClick={() => setA(i)}>
              {ph && <span className="pl-pic"><img src={asset(ph.imgSm)} alt="" width={w} height={Math.round((w * ph.h) / ph.w)} loading="lazy" decoding="async" /></span>}
              <span className="pl-tstat">{x.status}</span>
              <span className="pl-tname">{x.short ?? x.name}</span>
            </button>
          );
        })}
      </div>
      {/* every project's panel stays in the page, the others hidden, so each milestone row can be its own swipe row on a phone */}
      {projects.map((p, pi) => (
        <div className="pl-panel" id={`pl-panel-${p.id}`} role="tabpanel" aria-labelledby={`pl-t-${p.id}`} hidden={pi !== a} key={p.id} ref={(el) => { panels.current[pi] = el; }}>
          <div className="pl-head">
            <span className="pl-status">{p.status}</span>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
          </div>
          <ol className="pl-steps" data-deck="" data-deck-label={`Milestones: ${p.name}`} style={{ '--n': p.steps.length } as React.CSSProperties}>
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
      ))}
    </div>
  );
}
