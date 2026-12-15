import type { ReactNode } from 'react';

/** Phones only. A short list whose rows open in place, one at a time: every choice is on show before any of the detail. */
export function Rows({ name, items }: { name: string; items: { t: string; s?: string; icon?: ReactNode; body: ReactNode }[] }) {
  return (
    <div className="mx mx-rows">
      {items.map((r) => (
        <details name={name} key={r.t}>
          <summary>{r.icon && <span className="mxr-i">{r.icon}</span>}<span className="mxr-t">{r.t}{r.s && <small>{r.s}</small>}</span><i aria-hidden="true" /></summary>
          <div className="mxr-b">{r.body}</div>
        </details>
      ))}
    </div>
  );
}
