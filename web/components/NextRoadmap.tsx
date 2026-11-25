import { asset } from '@/lib/site';
import { MilestoneIcon } from './MilestoneIcon';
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


/* The land changes as the reader travels: dry bushveld at the start, a green working farm at the end.
   Layers are separate so they can drift at different speeds; colours and visibility follow --pp. */
const acacia = (x: number, y: number, k: number) => {
  const w = 52 * k, h = 28 * k;
  const t = `M${x - 3 * k},${y} L${x - 2 * k},${y - h} L${x + 2 * k},${y - h} L${x + 4 * k},${y} Z`;
  const c = `M${x - w},${y - h} C${x - w * 0.7},${y - h - 16 * k} ${x - w * 0.2},${y - h - 24 * k} ${x},${y - h - 16 * k} C${x + w * 0.3},${y - h - 26 * k} ${x + w * 0.8},${y - h - 18 * k} ${x + w},${y - h} C${x + w * 0.6},${y - h + 8 * k} ${x - w * 0.6},${y - h + 8 * k} ${x - w},${y - h} Z`;
  return `${t} ${c}`;
};
const cracks = 'M80 770l40-14 22 10M300 750l30-12 18 16 34-8M520 780l26-18 30 6M720 760l34-10 14 18M900 785l30-16 24 8 20-14M1080 755l28-12 16 14M180 735l24-8 10 14M610 740l22-10 20 8';

function Scene() {
  return (
    <div className="rm-scene" aria-hidden="true">
      <div className="sc-sky sc-dry" />
      <div className="sc-sky sc-wet" />
      <div className="sc-sun" />
      <svg className="sc-far" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice"><path d="M0 520L90 470 180 500 290 432 400 490 520 440 640 500 735 420H805L830 470 1000 440 1110 490 1200 460V800H0Z" /></svg>
      <svg className="sc-mid" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
        <path className="hill" d="M0 610C150 565 260 548 400 580S640 625 780 590 1040 545 1200 585V800H0Z" />
        <path className="tree" d={[acacia(130, 598, 1.1), acacia(520, 612, 0.8), acacia(900, 598, 0.9), acacia(1110, 606, 0.7)].join(' ')} />
        <g className="wind">
          <path d="M312 606L330 524 348 606M320 580h20M324 556h12" />
          <g className="rotor"><path d="M330 514v-30M330 514l26 15M330 514l-26 15" /><circle cx="330" cy="514" r="3" /></g>
        </g>
        <g className="solar">
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${470 + i * 50} 626l42-8 6 24-42 8zM${488 + i * 50} 650v14`} />)}
        </g>
      </svg>
      <svg className="sc-near" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
        <defs><clipPath id="rmGround"><path d="M0 800V700C200 682 400 708 600 696S1000 684 1200 700V800Z" /></clipPath></defs>
        <path className="g-dry" d="M0 800V700C200 682 400 708 600 696S1000 684 1200 700V800Z" />
        <path className="g-crack" d={cracks} />
        <g clipPath="url(#rmGround)" className="g-rows">
          <path className="g-wet" d="M0 660h1200v140H0z" />
          <path className="rows" d={Array.from({ length: 23 }, (_, i) => `M600 690L${-300 + i * 90} 800`).join(' ')} />
        </g>
        <g className="houses">
          {[500, 660].map((x) => (
            <g key={x}>
              <path className="gh" d={`M${x} 712V690a70 36 0 0 1 140 0v22z`} />
              <path className="rib" d={`M${x + 24} 712V682M${x + 47} 712V671M${x + 70} 712V668M${x + 93} 712V671M${x + 116} 712V682`} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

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
          <div className="rm-era" aria-hidden="true">
            <span className="era-k">The land, then and now</span>
            <span className="era-l"><b data-e="0">Bare land</b><b data-e="1">Groundwork</b><b data-e="2">A working farm</b></span>
            <span className="era-bar"><i /></span>
          </div>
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
