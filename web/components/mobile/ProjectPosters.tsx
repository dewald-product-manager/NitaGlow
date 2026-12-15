import Link from 'next/link';
import { Arrow } from '../Arrow';
import { panelFor, projects } from '../ProjectTrack';
import { asset } from '@/lib/site';

/** Phones only. The projects as three posters to swipe: the photograph, the one figure, and how far along each one is. */
export function ProjectPosters() {
  return (
    <div className="mx mx-posters" data-deck="" data-deck-label="The projects">
      {projects.map((p) => {
        const c = panelFor(p.id);
        if (!c) return null;
        const now = p.steps[p.now], to = p.id === 'farm' ? c.primary : c.second;
        return (
          <Link className="mxo" href={to[1]} key={p.id}>
            <img src={asset(c.imgSm)} srcSet={`${asset(c.imgSm)} ${c.wSm ?? 1200}w, ${asset(c.img)} ${c.w}w`} sizes="140vw" alt={c.alt} loading="lazy" decoding="async" />
            <span className={`mxo-s${p.status === 'Operating' ? ' on' : ''}`}>{p.status}</span>
            <span className="mxo-b">
              <strong>{p.name}</strong>
              <span className="mxo-f"><b>{c.figure}{c.unit && <small> {c.unit}</small>}</b> {c.figureLabel}</span>
              <span className="mxo-bar" aria-hidden="true">{p.steps.map((_, i) => <i key={i} className={i < p.now ? 'd' : i === p.now ? 'n' : undefined} />)}</span>
              <span className="mxo-now"><span>{now.title}<small>{now.when}</small></span><i className="mxo-go"><Arrow /></i></span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
