'use client';

import { useState } from 'react';
import { projects } from './ProjectTrack';

/** Projects 01: where each project stands, as a plain ruled timeline. Names as tabs; each milestone is a column
    with its date, title and note, marked done, current or ahead. */
export function Pipeline() {
  const [a, setA] = useState(0);
  const p = projects[a];
  return (
    <div className="pl">
      <div className="pl-tabs" role="tablist" aria-label="Projects">
        {projects.map((x, i) => (
          <button key={x.id} type="button" role="tab" id={`pl-t-${x.id}`} aria-selected={i === a} aria-controls="pl-panel" className={i === a ? 'on' : undefined} onClick={() => setA(i)}>
            {x.short ?? x.name}
          </button>
        ))}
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
