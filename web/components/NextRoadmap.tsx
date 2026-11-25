import { asset } from '@/lib/site';
import { NavIcon } from './NavIcon';
import { Feature, projects } from './ProjectTrack';

/* "What is next" as a journey: each project is a road drawn across a desert scene. Scrolling drives a marker
   along it, milestone by milestone, and the current stop opens its card. Without JavaScript, or on narrow
   screens, the same stops read as a plain vertical list. */
const W = 1000;
const H = 430;

function geometry(n: number) {
  const pts = Array.from({ length: n }, (_, i) => ({ x: 70 + (n === 1 ? 430 : (860 / (n - 1)) * i), y: 215 + Math.sin(i * 1.25 + 0.6) * 125 }));
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    d += ` C${(p1.x + (p2.x - p0.x) / 6).toFixed(1)},${(p1.y + (p2.y - p0.y) / 6).toFixed(1)} ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)},${(p2.y - (p3.y - p1.y) / 6).toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return { pts, d };
}

const live = (status: string) => (status === 'Operating' ? 'live' : 'dev');
const FIRST = 'potato';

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
          <div className="rm-scene" aria-hidden="true">
            <svg className="rm-sun" viewBox="0 0 200 200"><defs><radialGradient id="rmSun"><stop offset="0" stopColor="#ffe3a8" stopOpacity="0.9" /><stop offset="0.45" stopColor="#ffc46b" stopOpacity="0.35" /><stop offset="1" stopColor="#ffc46b" stopOpacity="0" /></radialGradient></defs><circle cx="100" cy="100" r="100" /></svg>
            <svg className="rm-far" viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 300V190C120 150 210 120 330 150S520 210 650 160 880 80 1010 130 1130 170 1200 150V300z" /></svg>
            <svg className="rm-mid" viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 300V230C150 190 260 170 400 210S640 250 780 200 1010 140 1200 190V300z" /></svg>
            <svg className="rm-near" viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 300V262C170 238 300 232 460 256S740 282 900 252 1100 226 1200 244V300z" /></svg>
          </div>
          {projects.map((p) => {
            const g = geometry(p.steps.length);
            return (
              <div key={p.id} className={`rm-project${p.id === FIRST ? ' on' : ''}`} id={`rm-${p.id}`} role="tabpanel" aria-labelledby={`rm-tab-${p.id}`} data-n={p.steps.length} data-now={p.now}>
                <div className="rm-hud">
                  <span className="rm-pill" data-s={live(p.status)}>{p.status}</span>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <span className="rm-meter" aria-hidden="true">Milestone <b>{p.now + 1}</b> / {p.steps.length}</span>
                </div>
                <div className="rm-map" style={{ '--ar': `${W} / ${H}` } as React.CSSProperties}>
                  <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
                    <path className="rm-road" d={g.d} />
                    <path className="rm-route" d={g.d} />
                    <g className="rm-marker"><circle r="16" className="rm-halo" /><circle r="6" /></g>
                  </svg>
                  <ol className="rm-stops">
                    {p.steps.map((s, j) => (
                      <li
                        key={j}
                        className={`${j < p.now ? 'done' : j === p.now ? 'now' : 'next'} ${g.pts[j].y < H / 2 ? 'dn' : 'up'}${j === 0 ? ' lft' : ''}${j === p.steps.length - 1 ? ' rgt' : ''}`}
                        style={{ '--x': `${(g.pts[j].x / W) * 100}%`, '--y': `${(g.pts[j].y / H) * 100}%` } as React.CSSProperties}
                        aria-current={j === p.now ? 'step' : undefined}
                      >
                        <span className="rm-node"><NavIcon name={s.ico} size={22} /></span>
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
