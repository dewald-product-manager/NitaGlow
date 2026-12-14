import type { CSSProperties } from 'react';

/**
 * The portfolio on one time axis, 2022 to 2030: a row per project, built and operating periods as solid bars, plans as
 * outlines and dashes, milestones as dots and targets as rings, and a line for today. Every date restates the project
 * tracks and the ledger; nothing new is claimed. As the chart comes up, time runs left to right with the scroll and each
 * milestone lights as the line reaches it (motion.ts, [data-tl]); without motion it is shown whole.
 */
const START = 2022;
const END = 2030;
/** position on the axis, in % of its width, for a month (1 to 12) of a year */
const x = (year: number, month = 1) => +(((year + (month - 1) / 12 - START) / (END - START)) * 100).toFixed(2);
const TODAY = x(2026, 12);

type Span = { a: number; b: number; kind: 'built' | 'run' | 'study' | 'plan' | 'build-plan' | 'run-plan' };
type Mark = { at: number; label: string; when: string; kind?: 'done' | 'next' | 'target'; to?: number; pos?: 'up' | 'down' };
type Row = { name: string; status: string; live: boolean; spans: Span[]; marks: Mark[] };

const ROWS: Row[] = [
  {
    name: 'The Okahandja farm',
    status: 'Operating',
    live: true,
    spans: [
      { a: x(2023, 3), b: x(2023, 9), kind: 'built' },
      { a: x(2023, 9), b: 100, kind: 'run' },
      { a: x(2025, 10), b: x(2026, 4), kind: 'built' },
    ],
    marks: [
      { at: x(2022, 11), label: 'Phase 1A funded', when: 'Nov 2022', kind: 'done', pos: 'up' },
      { at: x(2023, 9), label: 'Operating', when: 'Sep 2023', kind: 'done', pos: 'down' },
      { at: x(2025, 10), label: 'Phase 1B funded', when: 'Oct 2025', kind: 'done', pos: 'up' },
      { at: x(2026, 4), label: 'Phase 1B built', when: 'Apr 2026', kind: 'done', pos: 'down' },
    ],
  },
  {
    name: 'Potato processing',
    status: 'In development',
    live: false,
    spans: [
      { a: x(2026, 1), b: TODAY, kind: 'study' },
      { a: TODAY, b: x(2027, 8), kind: 'plan' },
      { a: x(2027, 11), b: x(2028, 11), kind: 'build-plan' },
      { a: x(2028, 11), b: 100, kind: 'run-plan' },
    ],
    marks: [
      { at: x(2026, 1), label: 'Feasibility and model', when: '2026', kind: 'done', pos: 'down' },
      { at: x(2027, 8), label: 'Funding target', when: 'Q3 2027', kind: 'target', pos: 'up' },
      { at: x(2027, 11), label: 'Construction', when: 'Q4 2027', kind: 'next', pos: 'down' },
      { at: x(2028, 11), label: 'Ramp-up', when: 'Q4 2028', kind: 'next', pos: 'up' },
    ],
  },
  {
    name: 'Fish feed production',
    status: 'In development',
    live: false,
    spans: [{ a: TODAY, b: x(2028, 1), kind: 'plan' }],
    marks: [
      { at: TODAY, label: 'Technical partners', when: 'Now', kind: 'done', pos: 'down' },
      { at: x(2028, 1), to: 100, label: 'Funding target', when: '2028/2029', kind: 'target', pos: 'up' },
    ],
  },
];

const years = Array.from({ length: END - START }, (_, i) => START + i);
type Style = CSSProperties & Record<`--${string}`, string | number>;

export function PortfolioTimeline({ tone = 'light', caption = 'The portfolio over time' }: { tone?: 'light' | 'dark'; caption?: string }) {
  return (
    <figure className={`tl tl-${tone} reveal`} data-tl>
      <figcaption className="tl-cap">{caption}</figcaption>
      <div className="tl-scroll">
        <div className="tl-grid">
          <div className="tl-head" aria-hidden="true">
            <i className="tl-corner" />
            <div className="tl-axis">
              {years.map((y) => (
                <span key={y} style={{ left: `${x(y)}%` }}>{y}</span>
              ))}
            </div>
          </div>
          <div className="tl-rows">
            <div className="tl-lines" aria-hidden="true">
              <i className="tl-past" style={{ width: `${TODAY}%` }} />
              <s className="tl-sweep" style={{ width: `${TODAY}%` }} />
              {years.map((y) => <i key={y} style={{ left: `${x(y)}%` }} />)}
              <b className="tl-today tl-mark" data-at={TODAY} style={{ left: `${TODAY}%` }}><em>Today</em></b>
            </div>
            {ROWS.map((r, ri) => (
              <div className="tl-row" key={r.name} style={{ '--r': ri } as Style}>
                <div className="tl-name">
                  <b>{r.name}</b>
                  <small className={r.live ? 'on' : undefined}>{r.status}</small>
                </div>
                <div className="tl-plot">
                  {r.spans.map((s, i) => (
                    <i key={i} className={`tl-span ${s.kind}`} data-at={s.a} style={{ '--a': `${s.a}%`, '--b': `${s.b}%` } as Style} aria-hidden="true" />
                  ))}
                  {r.marks.map((m) => (
                    <span
                      key={m.label}
                      className={`tl-mark ${m.kind ?? 'done'} ${m.pos ?? 'up'}${m.to ? ' tl-range' : ''}`}
                      data-at={m.at}
                      style={{ left: `${m.at}%`, ...(m.to ? { '--w': `${m.to - m.at}%` } : {}) } as Style}
                    >
                      <i aria-hidden="true" />
                      <span className="tl-lab"><small>{m.when}</small>{m.label}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ul className="tl-key" aria-label="Key">
        <li><i className="k-run" />Operating</li>
        <li><i className="k-built" />Built</li>
        <li><i className="k-plan" />Planned</li>
        <li><i className="k-bplan" />Planned build</li>
        <li><i className="k-target" />Funding target</li>
      </ul>
    </figure>
  );
}
