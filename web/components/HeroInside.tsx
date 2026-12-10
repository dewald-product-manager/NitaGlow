import type { ReactNode } from 'react';

export type InsideItem = { href: string; title: string; note: string };

/**
 * The panel on the right of a hero that lists the page's sections: a title, numbered links to each section with a
 * one-line note, and a figure caption for the engraving. The same markup on every page, so it looks and behaves alike.
 */
export function HeroInside({ title, items, fig, className = '' }: { title: string; items: InsideItem[]; fig?: ReactNode; className?: string }) {
  return (
    <aside className={`hero-inside ${className}`.trim()} aria-label={title}>
      <h2>{title}</h2>
      <ol>
        {items.map((it, i) => (
          <li key={it.href}>
            <a href={it.href}><span className="n">{String(i + 1).padStart(2, '0')}</span><div><b>{it.title}</b><em>{it.note}</em></div></a>
          </li>
        ))}
      </ol>
      {fig && <p className="hero-fig">{fig}</p>}
    </aside>
  );
}

/* the caption under the oribi engraving, shared by every page that shows it */
export const ORIBI_FIG = <>Fig. 1&nbsp;&nbsp;The oribi (<i>Ourebia ourebi</i>), a symbol of agility and resilience across southern Africa.</>;
