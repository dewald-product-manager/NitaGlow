import Link from 'next/link';
import { MilestoneIcon } from './MilestoneIcon';
import { Scene } from './SceneLand';
import { Brief, projectPhoto, projects } from './ProjectTrack';
import { asset } from '@/lib/site';

/* "What is next" as a journey: each project is a trail that winds down a desert scene. Scrolling drives a
   marker along it, milestone by milestone, and the current stop opens in the panel on the left. Without
   JavaScript, or on narrow screens, the same stops read as a plain vertical list. */
const H = 760;

/* the home page: the steps stand in one column, evenly spaced and centred, joined by a thin vertical line */
function column(n: number, W: number, H: number) {
  const x = W * 0.122, pitch = Math.min(92, (H - 160) / Math.max(1, n - 1));
  const y0 = H / 2 - ((n - 1) * pitch) / 2;
  const pts = Array.from({ length: n }, (_, i) => ({ x, y: y0 + i * pitch }));
  return { pts, d: `M${x.toFixed(1)},${pts[0].y.toFixed(1)}L${x.toFixed(1)},${pts[n - 1].y.toFixed(1)}` };
}

/* the projects page: the river runs left to right, rising and falling between the stops */
function river(n: number) {
  const pts = Array.from({ length: n }, (_, i) => ({ x: 96 + ((1120 - 192) / Math.max(1, n - 1)) * i, y: i % 2 ? 214 : 116 }));
  let d = `M0,170C40,170 ${pts[0].x - 60},${pts[0].y} ${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < n - 1; i++) {
    const a = pts[i], b = pts[i + 1], m = (a.x + b.x) / 2;
    d += ` C${m},${a.y} ${m},${b.y} ${b.x},${b.y}`;
  }
  return { pts, d };
}

const live = (status: string) => (status === 'Operating' ? 'live' : 'dev');
const pad = (n: number) => String(n).padStart(2, '0');


/** `plain` is the projects page's version: the same journey, drawn as one open river on paper, without the landscape. */
export function NextRoadmap({ plain = false }: { plain?: boolean }) {
  const FIRST = 'farm';
  const W = plain ? 1120 : 800;
  const H = plain ? 330 : 760;
  return (
    <div className={`rm${plain ? ' rm-plain' : ' rm-v2'}`} data-roadmap data-first={FIRST}>
      <div className="rm-tabbar">
      <button type="button" className="rm-arr" data-step="-1" aria-label="Previous project"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      <div className="rm-tabs" role="tablist" aria-label="Choose a project">
        {projects.map((p) => (
          <button key={p.id} type="button" role="tab" id={`rm-tab-${p.id}`} aria-controls={`rm-${p.id}`} aria-selected={p.id === FIRST} tabIndex={p.id === FIRST ? 0 : -1} data-rm={p.id}>
            {plain && projectPhoto(p.id) && <span className="mk mk-ph"><img src={asset(projectPhoto(p.id)!.imgSm)} alt="" loading="lazy" decoding="async" /></span>}
            {plain ? <span><b>{p.short ?? p.name}</b><i data-s={live(p.status)}>{p.status}</i></span> : <span><b>{p.short ?? p.name}</b></span>}
          </button>
        ))}
      </div>
      <button type="button" className="rm-arr" data-step="1" aria-label="Next project"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      {!plain && (
        <div className="rm-where" aria-hidden="true">
          <span className="rm-dots">{projects.map((p) => <i key={p.id} data-rm={p.id} />)}</span>
          <span className="rm-swipe"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 9 4 12l3 3M17 9l3 3-3 3M4 12h16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg><b className="t-touch">Swipe between projects</b><b className="t-ptr">Use the arrows to change project</b></span>
        </div>
      )}
      </div>
      <div className="rm-scroll">
        <div className="rm-pin">
          {!plain && <Scene />}
          {!plain && (
            <div className="rm-cue" aria-hidden="true"><span>Scroll</span><i><b /></i></div>
          )}
          {!plain && (
            <div className="rm-play" data-play hidden>
              <button type="button" className="rp-btn" aria-label="Play the journey" data-state="idle">
                <svg className="rp-ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="1" /></svg>
                <svg className="rp-i play" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
                <svg className="rp-i pause" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13M16 5.5v13" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
              </button>
              <span className="rp-label" aria-live="polite">Play the journey</span>
              <button type="button" className="rp-sound" aria-pressed="false" aria-label="Turn the score on">
                <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M9 17.5V6l10-2v11.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6.5" cy="17.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="16.5" cy="15.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                <span>Score off</span>
              </button>
              <a className="rp-down" href="#shelves" aria-label="Skip to the next section">
                <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 5v13.5M6.5 13 12 18.5 17.5 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </div>
          )}
          {projects.map((p) => {
            const g = plain ? river(p.steps.length) : column(p.steps.length, W, H);
            const cur = p.steps[p.now];
            const ph = plain ? null : projectPhoto(p.id);
            return (
              <div key={p.id} className={`rm-project${p.id === FIRST ? ' on' : ''}`} id={`rm-${p.id}`} role="tabpanel" aria-labelledby={`rm-tab-${p.id}`} data-n={p.steps.length} data-now={p.now}>
                {ph && (
                  <div className="rm-subj" aria-hidden="true">
                    <img src={asset(ph.imgSm)} srcSet={`${asset(ph.imgSm)} 900w, ${asset(ph.img)} 1600w`} sizes="50vw" alt="" loading="lazy" decoding="async" />
                  </div>
                )}
                <div className="rm-side">
                  <div className="rm-hud">
                    {plain && projectPhoto(p.id) && <span className="rm-mark rm-mark-ph"><img src={asset(projectPhoto(p.id)!.imgSm)} alt="" loading="lazy" decoding="async" /></span>}
                    {ph && <figure className="rm-ph"><img src={asset(ph.imgSm)} srcSet={`${asset(ph.imgSm)} 900w, ${asset(ph.img)} 1600w`} sizes="360px" alt="" loading="lazy" decoding="async" /></figure>}
                    <span className="rm-pill" data-s={live(p.status)}>{p.status}</span>
                    <h3>{p.name}</h3>
                    {plain ? <p>{p.summary}</p> : <Brief id={p.id} />}
                    {plain && (
                      <Link className="rm-go" href={p.id === 'farm' ? '/flagship' : `#${p.id}`}>
                        <span>Take me to project</span>
                        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </Link>
                    )}
                  </div>
                  {plain && (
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
                  )}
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
                          className={`${j < p.now ? 'done' : j === p.now ? 'now' : 'next'} ${plain ? (j % 2 ? 'dn' : 'up') : g.pts[j].x < W / 2 ? 'sl' : 'sr'}`}
                          style={{ '--x': `${(g.pts[j].x / W) * 100}%`, '--y': `${(g.pts[j].y / H) * 100}%` } as React.CSSProperties}
                          data-when={`${s.when}${s.phase ? ` · ${s.phase}` : ''}`}
                          data-title={s.title}
                          data-note={s.note}
                          data-ico={s.ico}
                          aria-current={j === p.now ? 'step' : undefined}
                          tabIndex={0}
                        >
                          <span className="rm-node"><MilestoneIcon name={s.ico} size={30} /><i className="rm-n">{pad(j + 1)}</i></span>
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
      {/* a way past the long pinned roadmap, straight to the section after it */}
      {!plain && <a className="rm-skip" href="#shelves"><span>Skip</span><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></a>}
    </div>
  );
}
