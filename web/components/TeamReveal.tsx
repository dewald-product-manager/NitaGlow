'use client';

import { useEffect, useRef, useState } from 'react';
import type { FocusEvent as ReactFocusEvent, PointerEvent as ReactPointerEvent } from 'react';
import { asset } from '@/lib/site';
import { people, tidy } from '@/components/Team';

/**
 * The home page people row. Hover (or focus, or tap) a portrait and that person's description appears in one full-width panel
 * between the portraits and the link below. The panel reserves the height of the longest description, so nothing moves.
 * On phones the description opens inside the person's own card instead, because the panel would sit far below it.
 */
export function TeamReveal() {
  const [active, setActive] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const lastType = useRef<string>('mouse');

  /* a tap anywhere else closes it */
  useEffect(() => {
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, []);

  return (
    <div className="team-wrap" ref={root} data-active={active ?? ''} style={{ '--ai': active ?? 0 }}>
      <div
        className="team"
        onPointerLeave={(e: ReactPointerEvent) => { if (e.pointerType === 'mouse') setActive(null); }}
        onBlur={(e: ReactFocusEvent) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(null); }}
      >
        {people.map((p, i) => (
          <figure
            className="member reveal"
            key={p.slug}
            tabIndex={0}
            data-open={active === i ? '' : undefined}
            style={{ '--d': `${i * 0.08}s` }}
            onPointerEnter={(e: ReactPointerEvent) => { if (e.pointerType === 'mouse') setActive(i); }}
            onPointerDown={(e: ReactPointerEvent) => { lastType.current = e.pointerType; }}
            onFocus={(e: ReactFocusEvent) => { if (e.currentTarget.matches(':focus-visible')) setActive(i); }}
            onClick={() => setActive((a: number | null) => (lastType.current !== 'mouse' && a === i ? null : i))}
          >
            <div className="portrait">
              <img src={asset(`/assets/img/team-${p.slug}.webp`)} alt={`Portrait of ${p.name}, ${p.role}`} width={820} height={983} loading="lazy" decoding="async" />
            </div>
            <figcaption className="body">
              <span className="role">{p.role}</span>
              <h3>{p.name}</h3>
              <p className="mb">{tidy(p.bio)}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="team-panel" aria-live="polite">
        <p className="tp-hint">
          <span className="h-hover">Hover over a portrait to read about each person.</span>
          <span className="h-tap">Tap a portrait to read about each person.</span>
        </p>
        {people.map((p, i) => (
          <div className="tp-bio" key={p.slug} data-on={active === i ? '' : undefined} aria-hidden={active !== i}>
            <div className="tp-id">
              <span className="role">{p.role}</span>
              <h3>{p.name}</h3>
            </div>
            <p>{tidy(p.bio)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
