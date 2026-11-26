import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Arrow } from './Arrow';
import { Mark, type MarkId } from './Mark';
import { projects } from './ProjectTrack';

/* The portfolio, for partners: each project as a dark glass card with its own mark, where it stands on its own path,
   and a link to its milestones. Dates are targets, not commitments, as the page says. */
const LINKS: Record<string, string> = { farm: '/flagship', potato: '/projects#potato', fish: '/projects#fish' };

export function Portfolio() {
  return (
    <div className="pf-grid">
      {projects.map((p, i) => {
        const done = p.id === 'farm' ? p.steps.length : p.now;
        return (
          <article className="pf-card reveal" key={p.id} style={{ '--d': `${i * 0.08}s`, '--k': p.steps.length } as CSSProperties}>
            <div className="pf-top">
              <span className="pf-mark"><Mark id={p.id as MarkId} size={56} /></span>
              <span className="pf-status" data-s={p.id === 'farm' ? 'live' : 'dev'}><i />{p.status}</span>
            </div>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <ol className="pf-rail" aria-label={`${p.name}: milestones`}>
              {p.steps.map((s, k) => (
                <li key={k} data-st={k < done ? 'done' : k === done ? 'now' : 'next'}><i /><span><b>{s.title}</b>{s.when}</span></li>
              ))}
            </ol>
            <Link className="pf-link" href={LINKS[p.id]}><span>{p.id === 'farm' ? 'Farm details and operating record' : 'Project milestones'}</span><Arrow /></Link>
          </article>
        );
      })}
    </div>
  );
}
