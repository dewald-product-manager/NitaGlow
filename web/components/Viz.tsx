import type { CSSProperties, ReactNode } from 'react';

/**
 * Small, dependency-free charts for the market story. Every chart is plain markup and SVG,
 * rendered on the server, and animates once when it scrolls into view (the `.viz` element
 * receives `.in` from the reveal observer). Labels are HTML, so they stay sharp and readable at
 * any width; only the shapes are drawn in SVG.
 */

type Style = CSSProperties & Record<`--${string}`, string | number>;

/* Waffle: one square per unit, filled in sequence. `on` squares are the subject, `accent`
   squares (counted from the end) are the part worth pointing at. */
export function Waffle({
  on,
  total = 100,
  accent = 0,
  cols = 10,
  big,
  unit,
  onLabel,
  offLabel,
  accentLabel,
  size = 'lg',
}: {
  on: number;
  total?: number;
  accent?: number;
  cols?: number;
  big?: ReactNode;
  unit?: ReactNode;
  onLabel: string;
  offLabel?: string;
  accentLabel?: string;
  size?: 'lg' | 'sm';
}) {
  const cells = [];
  for (let i = 0; i < total; i++) {
    const cls = i < on ? 'on' : i >= total - accent ? 'ac' : '';
    cells.push(<i key={i} className={cls || undefined} style={{ '--i': i } as Style} />);
  }
  return (
    <div className={`viz waffle ${size}`}>
      <div className="w-grid" style={{ '--cols': cols } as Style} aria-hidden="true">
        {cells}
      </div>
      {size === 'lg' && (
        <div className="w-side">
          {big && (
            <div className="w-big">
              {big}
              {unit && <span className="w-unit">{unit}</span>}
            </div>
          )}
          <ul className="w-key">
            <li className="on"><i />{onLabel}<b>{on}</b></li>
            {accentLabel && <li className="ac"><i />{accentLabel}<b>{accent}</b></li>}
            {offLabel && <li><i />{offLabel}<b>{total - on - accent}</b></li>}
          </ul>
        </div>
      )}
    </div>
  );
}

/* Ring: a share of a whole, drawn as an arc that sweeps in. */
export function Ring({ value, label, size = 'md', tone = 'blue' }: { value: number; label?: ReactNode; size?: 'sm' | 'md'; tone?: 'blue' | 'green' }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className={`viz ring ${size} ${tone}`} style={{ '--c': c.toFixed(1), '--p': value / 100 } as Style}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="track" cx="60" cy="60" r={r} />
        <circle className="arc" cx="60" cy="60" r={r} />
      </svg>
      {size === 'md' && (
        <div className="r-mid">
          <span className="r-v">{value}<small>%</small></span>
          {label && <span className="r-l">{label}</span>}
        </div>
      )}
    </div>
  );
}

/* Columns: two to four values side by side, growing up from a shared baseline. */
export function Columns({
  data,
  unit,
  pre,
  note,
  size = 'lg',
}: {
  data: { label: string; v: number; sub?: string }[];
  unit?: string;
  pre?: string;
  note?: ReactNode;
  size?: 'lg' | 'sm';
}) {
  const max = Math.max(...data.map((d) => d.v));
  return (
    <div className={`viz columns ${size}`}>
      <div className="c-plot">
        {data.map((d, i) => (
          <div className="c-col" key={d.label} style={{ '--h': `${(d.v / max) * 100}%`, '--i': i } as Style}>
            {size === 'lg' && (
              <span className="c-v">
                {pre && <small>{pre}</small>}
                {d.v}
                {unit && <small>{unit}</small>}
              </span>
            )}
            <span className="c-bar" />
          </div>
        ))}
      </div>
      {size === 'lg' && (
        <div className="c-axis">
          {data.map((d) => (
            <span key={d.label}>
              {d.label}
              {d.sub && <small>{d.sub}</small>}
            </span>
          ))}
        </div>
      )}
      {note && <p className="c-note">{note}</p>}
    </div>
  );
}

/* Step line: a share rising over time. The line and area stretch with the box; the points and
   labels are HTML placed by percentage so they never distort. */
export function StepLine({ points, max = 50, unit = '%', ticks = [0, 25, 50] }: { points: { x: string; v: number; at: number }[]; max?: number; unit?: string; ticks?: number[] }) {
  const y = (v: number) => 100 - (v / max) * 100;
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${p.at},${y(p.v)}`).join(' ');
  const area = `${line} L${points[points.length - 1].at},100 L${points[0].at},100 Z`;
  return (
    <div className="viz stepline">
      <div className="s-plot">
        {ticks.map((t) => (
          <span className="s-tick" key={t} style={{ top: `${y(t)}%` }}>
            <em>{t}{unit}</em>
          </span>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="s-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.28" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="s-area" d={area} fill="url(#s-fill)" />
          <path className="s-line" d={line} vectorEffect="non-scaling-stroke" />
        </svg>
        {points.map((p, i) => (
          <span
            className={`s-pt${i === 0 ? ' first' : ''}${i === points.length - 1 ? ' last' : ''}`}
            key={p.x}
            style={{ left: `${p.at}%`, top: `${y(p.v)}%`, '--i': i } as Style}
          >
            <b>{p.v}{unit}</b>
          </span>
        ))}
      </div>
      <div className="s-axis">
        {points.map((p) => (
          <span key={p.x} style={{ left: `${p.at}%` }}>{p.x}</span>
        ))}
      </div>
    </div>
  );
}

/* Stack: a total split into parts, as one segmented bar with a legend underneath. */
export function Stack({ parts, pre = '', unit = '', total, mini = false }: { parts: { label: string; v: number }[]; pre?: string; unit?: string; total?: ReactNode; mini?: boolean }) {
  const sum = parts.reduce((a, p) => a + p.v, 0);
  if (mini)
    return (
      <div className="viz stack mini">
        <div className="st-bar" aria-hidden="true">
          {parts.map((p, i) => (
            <span key={p.label} className={`t${i}`} style={{ '--w': `${(p.v / sum) * 100}%`, '--i': i } as Style} />
          ))}
        </div>
      </div>
    );
  return (
    <div className="viz stack">
      {total && <div className="st-total">{total}</div>}
      <div className="st-bar" aria-hidden="true">
        {parts.map((p, i) => (
          <span key={p.label} className={`t${i}`} style={{ '--w': `${(p.v / sum) * 100}%`, '--i': i } as Style} />
        ))}
      </div>
      <ul className="st-key">
        {parts.map((p, i) => (
          <li key={p.label} className={`t${i}`} style={{ '--i': i } as Style}>
            <i />
            <span className="st-v">
              {pre && <small>{pre}</small>}
              {p.v}
              {unit && <small>{unit}</small>}
            </span>
            <span className="st-l">{p.label}</span>
            <span className="st-p">{Math.round((p.v / sum) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Range: a band on a 0 to 100 scale, for a figure given as a range. */
export function Range({ from, to }: { from: number; to: number }) {
  return (
    <div className="viz range" style={{ '--a': `${from}%`, '--b': `${to}%` } as Style} aria-hidden="true">
      <span className="rg-track" />
      <span className="rg-band" />
      <span className="rg-ticks"><em style={{ left: '0%' }}>0</em><em style={{ left: `${from}%` }}>{from}</em><em style={{ left: `${to}%` }}>{to}</em><em style={{ left: '100%' }}>100</em></span>
    </div>
  );
}

/* Dots: a count drawn as units, `n` squares in rows of `cols`, filling in reading order; `unit` says what one is. */
export function Dots({ n, cols = 16, unit }: { n: number; cols?: number; unit?: string }) {
  return (
    <div className="viz cdots" aria-hidden="true">
      <div className="cd-grid" style={{ '--cols': cols } as Style}>
        {Array.from({ length: n }, (_, i) => <i key={i} style={{ '--i': i } as Style} />)}
      </div>
      {unit && <span className="cd-unit">{unit}</span>}
    </div>
  );
}

/* Bars: two to four values on one scale, each labelled, its value at the bar's end; `us` marks Oribi's. */
export function Bars({ rows, max }: { rows: { label: string; v: number; shown?: string; us?: boolean }[]; max?: number }) {
  const m = max ?? Math.max(...rows.map((r) => r.v));
  return (
    <div className="viz cbars" aria-hidden="true">
      {rows.map((r, i) => (
        <span key={r.label} className={r.us ? 'us' : undefined} style={{ '--w': `${Math.max(1.5, (r.v / m) * 100)}%`, '--i': i } as Style}>
          <em>{r.label}</em>
          <i />
          <b>{r.shown ?? r.v}</b>
        </span>
      ))}
    </div>
  );
}
