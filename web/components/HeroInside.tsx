import type { ReactNode } from 'react';

export type InsideItem = { href: string; title: string; note: string };

/**
 * The panel on the right of a hero that lists the page's sections: a title, numbered links to each section with a
 * one-line note. The same markup on every page, so it looks and behaves alike.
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

