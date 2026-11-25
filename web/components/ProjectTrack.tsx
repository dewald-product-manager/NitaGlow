import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';
import { NavIcon, type NavIconName } from './NavIcon';

type Step = { when: string; title: string; note: string; ico: NavIconName; phase?: string };
type Project = {
  id: string;
  name: string;
  short?: string;
  status: string;
  mark: string;
  summary: string;
  steps: Step[];
  now: number; // index of the current step; steps before it are done
};

export const projects: Project[] = [
  {
    id: 'farm',
    name: 'The Okahandja farm',
    short: 'Okahandja farm',
    status: 'Operating',
    summary: 'Phase 1A has been operating since September 2023. Phase 1B construction was completed in April 2026.',
    mark: '/assets/img/oribi-icon.png',
    now: 6,
    steps: [
      { when: 'Nov 2022', title: 'Funded', note: 'Phase 1A funded.', ico: 'funds', phase: 'Phase 1A' },
      { when: 'Feb 2023', title: 'Agreements signed', note: 'First cash flow.', ico: 'sign' },
      { when: 'Mar 2023', title: 'Construction started', note: 'Phase 1A build begins.', ico: 'crane' },
      { when: 'Sep 2023', title: 'Operating', note: 'Phase 1A operational.', ico: 'leaf' },
      { when: 'Oct 2025', title: 'Funded', note: 'Phase 1B funded.', ico: 'funds', phase: 'Phase 1B' },
      { when: 'Oct 2025', title: 'Construction started', note: 'Phase 1B build begins.', ico: 'crane' },
      { when: 'Apr 2026', title: 'Construction completed', note: 'Phase 1B build completed.', ico: 'check' },
    ],
  },
  {
    id: 'potato',
    name: 'Potato processing',
    short: 'Potato',
    status: 'In development',
    summary: 'Now at Regulatory, with Supply next. Funding is targeted for Q3 2027.',
    mark: '/assets/img/potato-icon.png',
    now: 1,
    steps: [
      { when: '2026', title: 'Feasibility', note: 'Feasibility work and financial model complete.', ico: 'study' },
      { when: 'Q1 2027', title: 'Regulatory', note: 'Agronomic Board positions confirmed in writing.', ico: 'permit' },
      { when: 'Q1 2027', title: 'Supply', note: 'Grower commitments and supply agreements in place.', ico: 'grow' },
      { when: 'By Q1 2027', title: 'Offtake', note: 'Offtake agreements in place.', ico: 'truck' },
      { when: 'By Q3 2027', title: 'Funded', note: 'Target for debt and equity to be committed.', ico: 'funds' },
      { when: 'Q4 2027', title: 'Construction', note: 'Construction begins.', ico: 'crane' },
      { when: 'Q4 2028', title: 'Ramp-up', note: 'Output rises with contracted demand.', ico: 'market' },
    ],
  },
  {
    id: 'fish',
    name: 'Fish feed production',
    short: 'Fish feed',
    status: 'In development',
    summary: 'Feasibility is complete. Now looking for technical industry partners. Funding is targeted for 2028/2029.',
    mark: '/assets/img/fish-icon.png',
    now: 1,
    steps: [
      { when: 'Complete', title: 'Feasibility', note: 'Feasibility work is done.', ico: 'study' },
      { when: 'Now', title: 'Technical partners', note: 'Looking for technical industry partners.', ico: 'partners' },
      { when: 'Target 2028/2029', title: 'Funded', note: 'Target for the funding to be committed.', ico: 'funds' },
    ],
  },
];

/** Phases group consecutive steps: each runs from the step that names it to the one before the next. */
export function bands(p: Project) {
  const starts = p.steps.map((s, j) => ({ label: s.phase, j })).filter((x): x is { label: string; j: number } => !!x.label);
  return starts.map((x, k) => ({ label: x.label, start: x.j, len: (k + 1 < starts.length ? starts[k + 1].j : p.steps.length) - x.j }));
}

export function Feature({ id }: { id: string }) {
  if (id === 'potato')
    return (
      <article className="next-feature">
        <div className="nf-body">
          <span className="nf-chip"><i aria-hidden="true" />Next project · In development</span>
          <h3>Potato processing, Namibia</h3>
          <p>Namibia imports all of its frozen French fries. Oribi is developing a processing plant to make them locally, supplied increasingly by Namibian growers. We are now speaking to strategic and financial investors; detail is shared under a non-disclosure agreement.</p>
          <div className="nf-actions">
            <Link className="btn btn-primary" href="/contact?as=investor#enquiry">Talk to us about this project <Arrow /></Link>
            <Link className="btn btn-ghost" href="/projects#potato">See the project</Link>
          </div>
        </div>
        <div className="nf-stat" aria-label="About 4,800 tonnes of frozen fries imported a year">
          <span className="nf-k">Imported today</span>
          <span className="nf-v"><span data-count="4800" data-format="group">4,800</span><small>t</small></span>
          <span className="nf-l">of frozen French fries a year, all of them from outside Namibia</span>
          <span className="nf-bar" aria-hidden="true"><i /></span>
          <span className="nf-scale" aria-hidden="true"><span>Made locally: 0%</span><span>Imported: 100%</span></span>
          <span className="src">Oribi estimate based on Namibian Agronomic Board data, 2023/24</span>
        </div>
      </article>
    );
  if (id === 'fish')
    return (
      <article className="next-feature">
        <div className="nf-body">
          <span className="nf-chip"><i aria-hidden="true" />Project · In development</span>
          <h3>Fish feed production</h3>
          <p>Feasibility is complete. The project is in development and we are looking for technical industry partners. Funding is targeted for 2028/2029.</p>
          <div className="nf-actions">
            <Link className="btn btn-primary" href="/contact?as=investor#enquiry">Talk to us about this project <Arrow /></Link>
            <Link className="btn btn-ghost" href="/projects#fish">See the project</Link>
          </div>
        </div>
        <div className="nf-stat" aria-label="Funding targeted for 2028 to 2029">
          <span className="nf-k">Funding target</span>
          <span className="nf-v nf-text">2028/2029</span>
          <span className="nf-l">Feasibility is done; technical industry partners are the next step</span>
        </div>
      </article>
    );
  if (id !== 'farm') return null;
  return (
    <article className="next-feature">
      <div className="nf-body">
        <span className="nf-chip"><i aria-hidden="true" />First project · Operating since 2023</span>
        <h3>The Okahandja farm</h3>
        <p>An aquaponic greenhouse and a soil-based herb net house outside Okahandja, 9,800 m² under cover. It supplies lettuce and herbs to Namibian retailers all year, on off-grid solar, and is open to visits by appointment.</p>
        <div className="nf-actions">
          <Link className="btn btn-primary" href="/flagship">See the farm <Arrow /></Link>
          <Link className="btn btn-ghost" href="/produce">What it grows</Link>
        </div>
      </div>
      <div className="nf-stat" aria-label="9,800 square metres under cover">
        <span className="nf-k">Under cover</span>
        <span className="nf-v"><span data-count="9800" data-format="group">9,800</span><small>m²</small></span>
        <span className="nf-l">a 5,000 m² aquaponic greenhouse and a 4,800 m² herb net house</span>
        <span className="nf-bar split" aria-hidden="true"><i style={{ '--w': '51%' } as React.CSSProperties} /></span>
        <span className="nf-scale" aria-hidden="true"><span>Greenhouse</span><span>Net house</span></span>
      </div>
    </article>
  );
}

/** Project selector with a milestone timeline for the selected project. The Okahandja farm is selected first. */
export function ProjectTrack({ feature = false }: { feature?: boolean }) {
  const live = (status: string) => (status === 'Operating' ? 'live' : 'dev');
  return (
    <div className="ptrack reveal" data-ptrack>
      <div className="pt-bar">
        <span className="pt-brand">Projects<em aria-hidden="true">{projects.length}</em></span>
        <div className="pt-tabs" role="tablist" aria-label="Choose a project">
          <span className="pt-glide" aria-hidden="true" />
          {projects.map((p, i) => (
            <button key={p.id} type="button" role="tab" id={`pt-tab-${p.id}`} aria-controls={`pt-${p.id}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} data-pt={p.id}>
              <img src={asset(p.mark)} alt="" width={28} height={28} />
              <span className="pt-txt">
                <span className="pt-name"><span className="pt-full">{p.name}</span>{p.short && <span className="pt-short">{p.short}</span>}</span>
                <span className="pt-sub" data-s={live(p.status)}>{p.status}</span>
              </span>
            </button>
          ))}
          <span className="pt-ink" aria-hidden="true" />
        </div>
      </div>
      {projects.map((p, i) => (
        <div key={p.id} className={`pt-panel${i === 0 ? ' on' : ''}`} id={`pt-${p.id}`} role="tabpanel" aria-labelledby={`pt-tab-${p.id}`} data-status={p.status}>
          <div className="pt-sum">
            <span className="pt-pill" data-s={live(p.status)}>{p.status}</span>
            <div className="pt-summary-copy">
              <span className="pt-eyebrow">Project overview</span>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
            </div>
            <div className="pt-meter" role="img" aria-label={`Milestone ${p.now + 1} of ${p.steps.length}`}>
              <span className="pm-n"><small>Milestone</small><span className="pm-v"><b>{p.now + 1}</b><small>/ {p.steps.length}</small></span></span>
              <span className="pm-segs" aria-hidden="true">
                {p.steps.map((_, j) => (
                  <i key={j} className={j < p.now ? 'd' : j === p.now ? 'n' : undefined} style={{ '--i': j } as React.CSSProperties} />
                ))}
              </span>
            </div>
          </div>
          <div className="pt-rail">
            <ol className="pt-line" style={{ '--n': p.steps.length, '--now': p.now } as React.CSSProperties}>
              <li className="pt-focus" aria-hidden="true" />
              {bands(p).map((b) => (
                <li key={b.label} className="pt-band" aria-hidden="true" style={{ gridColumn: `${b.start + 1} / span ${b.len}`, gridRow: 1, '--i': b.start, '--len': b.len } as React.CSSProperties}>
                  <span>{b.label}</span>
                </li>
              ))}
              {p.steps.map((s, j) => (
                <li key={j} className={j < p.now ? 'done' : j === p.now ? 'now' : undefined} style={{ gridColumn: j + 1, gridRow: 1, '--i': j } as React.CSSProperties} aria-current={j === p.now ? 'step' : undefined}>
                  {s.phase && <span className="pt-ph" aria-hidden="true">{s.phase}</span>}
                  <span className="pt-node" aria-hidden="true" />
                  <span className="pt-ico" aria-hidden="true">
                    <NavIcon name={s.ico} size={30} />
                  </span>
                  <span className="pt-when">{s.when}</span>
                  <h3>{s.title}</h3>
                  <p>{s.note}</p>
                </li>
              ))}
            </ol>
          </div>
          <span className="pt-scroll" aria-hidden="true"><i /></span>
          {feature && <Feature id={p.id} />}
        </div>
      ))}
    </div>
  );
}
