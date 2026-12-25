'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';
import { projects, panelFor } from './ProjectTrack';

/** Home 02: the projects as an editorial spread. Names as tabs; for the chosen project, a large photograph beside
    its status, description, headline figure and the steps either side of where it stands. */
export function NextEditorial() {
  const [a, setA] = useState(0);
  const p = projects[a];
  const c = panelFor(p.id);
  const steps = [p.steps[p.now - 1], p.steps[p.now], p.steps[p.now + 1]];
  const marks = ['Done', 'Now', 'Next'];
  return (
    <div className="ne">
      <div className="ne-tabs" role="tablist" aria-label="Projects">
        {projects.map((x, i) => (
          <button key={x.id} type="button" role="tab" id={`ne-t-${x.id}`} aria-selected={i === a} aria-controls="ne-panel" className={i === a ? 'on' : undefined} onClick={() => setA(i)}>
            <span>{String(i + 1).padStart(2, '0')}</span>{x.short ?? x.name}
          </button>
        ))}
      </div>
      {c && (
        <article className="ne-panel" id="ne-panel" role="tabpanel" aria-labelledby={`ne-t-${p.id}`} key={p.id}>
          <figure className="ne-photo">
            <span className="ph"><img src={asset(c.img)} srcSet={`${asset(c.imgSm)} ${c.wSm ?? 1200}w, ${asset(c.img)} ${c.w}w`} sizes="(max-width: 860px) 100vw, 58vw" alt={c.alt} width={c.w} height={c.h} loading="lazy" decoding="async" /></span>
            <figcaption>{c.caption}</figcaption>
          </figure>
          <div className="ne-body">
            <span className="ne-status">{p.status}</span>
            <h3>{p.name}</h3>
            <p className="ne-text">{c.text}</p>
            <div className="ne-fig"><b>{c.figure}{c.unit && <small>{c.unit}</small>}</b><span>{c.figureLabel}</span></div>
            <ol className="ne-steps" aria-label="Where the project stands">
              {steps.map((s, i) => s && (
                <li key={marks[i]} className={marks[i].toLowerCase()}>
                  <small>{marks[i]}</small>
                  <b>{s.title}</b>
                  <span>{s.when}</span>
                </li>
              ))}
            </ol>
            <div className="ne-actions">
              <Link className="btn btn-primary" href={c.primary[1]}>{c.primary[0]} <Arrow /></Link>
              <Link className="clink" href={c.second[1]}><span>{c.second[0]}</span><Arrow /></Link>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
