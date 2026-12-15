import type { ReactNode } from 'react';
import { asset } from '@/lib/site';

export type Panel = { img: string; pos?: string; alt: string; k: string; fig: ReactNode; text: string; note?: string };

/**
 * Phones only. Full-screen photographs that slide over one another, each with one figure set very large. It is the
 * phone's own scrolling throughout: every panel is position: sticky, so the next one covers the last under the thumb.
 */
export function StoryPanels({ items, label }: { items: Panel[]; label: string }) {
  return (
    <ol className="mx mx-panels" aria-label={label}>
      {items.map((p, i) => (
        <li key={p.img}>
          <div className="mxp-ph"><img src={asset(p.img)} alt={p.alt} style={p.pos ? { objectPosition: p.pos } : undefined} loading="lazy" decoding="async" /></div>
          <div className="mxp-t">
            <span className="mxp-n" aria-hidden="true">{items.map((_, j) => <i key={j} className={j <= i ? 'on' : undefined} />)}</span>
            <span className="mxp-k">{p.k}</span>
            <p className="mxp-fig">{p.fig}</p>
            <p className="mxp-d">{p.text}</p>
            {p.note && <p className="mxp-note">{p.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
