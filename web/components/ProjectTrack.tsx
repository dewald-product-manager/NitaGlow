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
    summary: 'Phase 1A has been operating since September 2023. The Phase 1B expansion was completed in April 2026.',
    mark: '/assets/img/oribi-icon.png',
    now: 6,
    steps: [
      { when: 'Nov 2022', title: 'Funding closed', note: 'Phase 1A funded.', ico: 'funds', phase: 'Phase 1A' },
      { when: 'Feb 2023', title: 'Agreements signed', note: 'First cash flow.', ico: 'sign' },
      { when: 'Mar 2023', title: 'Construction started', note: 'Phase 1A build begins.', ico: 'crane' },
      { when: 'Sep 2023', title: 'Operating', note: 'Phase 1A operational.', ico: 'leaf' },
      { when: 'Oct 2025', title: 'Expansion funded', note: 'Phase 1B funded.', ico: 'funds', phase: 'Phase 1B' },
      { when: 'Oct 2025', title: 'Expansion started', note: 'Phase 1B build begins.', ico: 'crane' },
      { when: 'Apr 2026', title: 'Expansion completed', note: 'Phase 1B build finished.', ico: 'check' },
    ],
  },
  {
    id: 'potato',
    name: 'Potato processing',
    status: 'In development',
    summary: 'Now at Regulatory, with Supply next. Funding is targeted to close in Q2 2027.',
    mark: '/assets/img/potato-icon.png',
    now: 1,
    steps: [
      { when: '2026', title: 'Feasibility', note: 'Feasibility work and financial model complete.', ico: 'study' },
      { when: 'Q1 2027', title: 'Regulatory', note: 'Agronomic Board positions confirmed in writing.', ico: 'permit' },
      { when: 'Q1 2027', title: 'Supply', note: 'Grower commitments and supply agreements in place.', ico: 'grow' },
      { when: 'Q2 2027', title: 'Offtake', note: 'Buyer letters of intent; pricing validated.', ico: 'truck' },
      { when: 'Q2 2027', title: 'Funding close', note: 'Target for debt and equity to be committed.', ico: 'funds' },
      { when: 'Q3 2027', title: 'Investment decision', note: 'Equipment and lease contracts signed.', ico: 'sign' },
      { when: 'Q3 2027 – Q3 2028', title: 'Construction', note: 'Twelve-month build and installation.', ico: 'crane' },
      { when: 'From Q4 2028', title: 'Ramp-up', note: 'Output rises with contracted demand.', ico: 'market' },
    ],
  },
];

function Feature({ id }: { id: string }) {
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
        <span className="pt-brand">Projects</span>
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
            <p>{p.summary}</p>
            <span className="pt-meter" role="img" aria-label={`Milestone ${p.now + 1} of ${p.steps.length}`}>
              <b>Milestone {p.now + 1} of {p.steps.length}</b>
              <i style={{ '--p': p.now / (p.steps.length - 1) } as React.CSSProperties} />
            </span>
          </div>
          <div className="pt-rail">
            <ol className="pt-line" style={{ '--n': p.steps.length, '--now': p.now } as React.CSSProperties}>
              <li className="pt-focus" aria-hidden="true" />
              {p.steps.map((s, j) => (
                <li key={j} className={j < p.now ? 'done' : j === p.now ? 'now' : undefined} style={{ '--i': j } as React.CSSProperties} aria-current={j === p.now ? 'step' : undefined}>
                  {s.phase && <span className="pt-phase">{s.phase}</span>}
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
