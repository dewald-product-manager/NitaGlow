import { asset } from '@/lib/site';
import { MilestoneIcon } from './MilestoneIcon';
import { Scene } from './SceneLand';
import { Feature, projects } from './ProjectTrack';

/* "What is next" as a journey: each project is a trail that winds down a desert scene. Scrolling drives a
   marker along it, milestone by milestone, and the current stop opens in the panel on the left. Without
   JavaScript, or on narrow screens, the same stops read as a plain vertical list. */
const W = 600;
const H = 760;

function geometry(n: number) {
  const pts = Array.from({ length: n }, (_, i) => ({ x: 300 + Math.sin(i * 1.35 + 0.4) * 135, y: 44 + (n === 1 ? 336 : ((H - 88) / (n - 1)) * i) }));
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    d += ` C${(p1.x + (p2.x - p0.x) / 6).toFixed(1)},${(p1.y + (p2.y - p0.y) / 6).toFixed(1)} ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)},${(p2.y - (p3.y - p1.y) / 6).toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return { pts, d };
}

const live = (status: string) => (status === 'Operating' ? 'live' : 'dev');
const FIRST = 'potato';
const pad = (n: number) => String(n).padStart(2, '0');


export function NextRoadmap() {
  return (
    <div className="rm" data-roadmap data-first={FIRST}>
      <div className="rm-tabs" role="tablist" aria-label="Choose a project">
        {projects.map((p) => (
          <button key={p.id} type="button" role="tab" id={`rm-tab-${p.id}`} aria-controls={`rm-${p.id}`} aria-selected={p.id === FIRST} tabIndex={p.id === FIRST ? 0 : -1} data-rm={p.id}>
            <img src={asset(p.mark)} alt="" width={28} height={28} />
            <span><b>{p.short ?? p.name}</b><i data-s={live(p.status)}>{p.status}</i></span>
          </button>
        ))}
      </div>
      <div className="rm-scroll">
        <div className="rm-pin">
          <Scene />
          {projects.map((p) => {
            const g = geometry(p.steps.length);
            const cur = p.steps[p.now];
            return (
              <div key={p.id} className={`rm-project${p.id === FIRST ? ' on' : ''}`} id={`rm-${p.id}`} role="tabpanel" aria-labelledby={`rm-tab-${p.id}`} data-n={p.steps.length} data-now={p.now}>
                <div className="rm-side">
                  <div className="rm-hud">
                    <span className="rm-pill" data-s={live(p.status)}>{p.status}</span>
                    <h3>{p.name}</h3>
                    <p>{p.summary}</p>
                  </div>
                  <div className="rm-now" aria-hidden="true">
                    <div className="rn-top">
                      <span className="rn-ico"><MilestoneIcon name={cur.ico} size={34} /></span>
                      <span className="rn-count"><b>{pad(p.now + 1)}</b><small>/ {pad(p.steps.length)}</small></span>
                    </div>
                    <span className="rn-when">{cur.when}{cur.phase ? ` · ${cur.phase}` : ''}</span>
                    <strong className="rn-title">{cur.title}</strong>
                    <span className="rn-note">{cur.note}</span>
                    <span className="rn-bar">{p.steps.map((_, j) => <i key={j} className={j <= p.now ? 'd' : undefined} />)}</span>
                  </div>
                </div>
                <div className="rm-map" style={{ '--ar': `${W} / ${H}` } as React.CSSProperties}>
                  <div className="rm-plane">
                    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
                      <path className="rm-road" d={g.d} />
                      <path className="rm-route" d={g.d} />
                      <g className="rm-marker"><circle r="20" className="rm-halo" /><circle r="7" /></g>
                    </svg>
                    <ol className="rm-stops">
                      {p.steps.map((s, j) => (
                        <li
                          key={j}
                          className={`${j < p.now ? 'done' : j === p.now ? 'now' : 'next'} ${g.pts[j].x < W / 2 ? 'sl' : 'sr'}`}
                          style={{ '--x': `${(g.pts[j].x / W) * 100}%`, '--y': `${(g.pts[j].y / H) * 100}%` } as React.CSSProperties}
                          data-when={`${s.when}${s.phase ? ` · ${s.phase}` : ''}`}
                          data-title={s.title}
                          data-note={s.note}
                          data-ico={s.ico}
                          aria-current={j === p.now ? 'step' : undefined}
                        >
                          <span className="rm-node"><MilestoneIcon name={s.ico} size={30} /></span>
                          <span className="rm-lab"><small>{s.when}</small>{s.title}</span>
                          {j === p.now && <span className="rm-here">We are here</span>}
                          <div className="rm-tip">
                            <span className="rm-when">{s.when}{s.phase ? ` · ${s.phase}` : ''}</span>
                            <h4>{s.title}</h4>
                            <p>{s.note}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {projects.map((p) => (
        <div key={p.id} className="rm-feature" data-for={p.id} hidden={p.id !== FIRST}>
          <Feature id={p.id} />
        </div>
      ))}
    </div>
  );
}
