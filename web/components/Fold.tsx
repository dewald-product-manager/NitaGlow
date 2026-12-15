'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * A supporting passage that is simply open on wide screens and folds away behind a summary on phones, where a card has
 * to fit between the bars. It starts open, so with no script (or before it runs) the passage is always there to read.
 */
export function Fold({ summary, className, children }: { summary: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 860px)');
    const sync = () => { if (ref.current) ref.current.open = !phone.matches; };
    sync();
    phone.addEventListener('change', sync);
    return () => phone.removeEventListener('change', sync);
  }, []);
  return (
    <details ref={ref} className={className} open>
      <summary>{summary}</summary>
      {children}
    </details>
  );
}
