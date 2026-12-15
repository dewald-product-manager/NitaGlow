import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';
import type { NavIconName } from './NavIcon';
import { MilestoneIcon } from './MilestoneIcon';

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
    short: 'Potato processing',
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
    short: 'Fish feed production',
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

type Panel = {
  img: string;
  imgSm: string;
  wSm?: number;
  w: number;
  h: number;
  alt: string;
  caption: string;
  kicker: string;
  title: string;
  figure: string;
  unit?: string;
  figureLabel: string;
  text: string;
  facts?: [string, string][];
  bar?: { label: string; parts: { name: string; value: string; share: number; cls: string }[] };
  src?: string;
  primary: [string, string];
  second: [string, string];
};

const panels: Record<string, Panel> = {
  farm: {
    img: '/assets/img/greenhouse-rows.webp', imgSm: '/assets/img/greenhouse-rows-900.webp', w: 1920, h: 1080,
    alt: 'Rows of lettuce in the greenhouse at the Okahandja farm', caption: 'Inside the greenhouse, Okahandja',
    kicker: 'First project · Operating since 2023', title: 'The Okahandja farm',
    figure: '9,800', unit: 'm²', figureLabel: 'under cover',
    text: 'An aquaponic greenhouse and a soil-based herb net house outside Okahandja, supplying lettuce and herbs to Namibian retailers all year.',
    facts: [['Grows', 'Lettuce and herbs, all year'], ['Power', 'Off-grid solar'], ['Visits', 'By appointment']],
    bar: { label: 'What is under cover', parts: [{ name: 'Aquaponic greenhouse', value: '5,000 m²', share: 51, cls: 'a' }, { name: 'Herb net house', value: '4,800 m²', share: 49, cls: 'b' }] },
    primary: ['See the farm', '/flagship'], second: ['What it grows', '/produce'],
  },
  potato: {
    img: '/assets/img/potato-hydroponic.webp', imgSm: '/assets/img/potato-hydroponic-900.webp', wSm: 900, w: 1448, h: 1086,
    alt: 'Potato tubers forming on the hanging roots of plants grown hydroponically', caption: 'Potatoes grown hydroponically, tubers forming on the roots',
    kicker: 'Next project · In development', title: 'Potato processing, Namibia',
    figure: '4,800', unit: 't', figureLabel: 'of frozen fries imported a year',
    text: 'Namibia imports all of its frozen French fries. Oribi is developing a processing plant to make them locally, supplied increasingly by Namibian growers.',
    facts: [['Financial model', 'Complete'], ['Funding target', 'Q3 2027'], ['Speaking to', 'Strategic and financial investors']],
    bar: { label: 'Where the fries come from today', parts: [{ name: 'Imported', value: '100%', share: 100, cls: 'c' }, { name: 'Made locally', value: '0%', share: 0, cls: 'b' }] },
    src: 'Oribi estimate based on Namibian Agronomic Board data, 2023/24. Project detail is shared under a non-disclosure agreement.',
    primary: ['Talk to us about this project', '/contact?as=investor#enquiry'], second: ['See the project', '/projects#potato'],
  },
  fish: {
    img: '/assets/img/fish-feed-pellets.webp', imgSm: '/assets/img/fish-feed-pellets-900.webp', wSm: 900, w: 1800, h: 1200,
    alt: 'Brown cylindrical pellets filling an open woven sack', caption: 'Illustrative photo: pelleted feed, the product the plant would make',
    kicker: 'Project · In development', title: 'Fish feed production',
    figure: '2028/2029', figureLabel: 'funding target',
    text: 'Feasibility is complete. The project is in development, and we are looking for technical industry partners to take it forward.',
    primary: ['Talk to us about this project', '/contact?as=investor#enquiry'], second: ['See the project', '/projects#fish'],
  },
};

/** The project's panel: photograph, headline figure, description and links. */
export const panelFor = (id: string) => panels[id] ?? null;

/** The project's photograph, for the faded picture behind the journey's left column. */
export const projectPhoto = (id: string) => (panels[id] ? { img: panels[id].img, imgSm: panels[id].imgSm } : null);

/** The project's brief, set in the journey's left column: what it is, the headline figure, the facts, where the
    supply comes from today, the next step for a visitor, and the source. */
export function Brief({ id }: { id: string }) {
  const c = panels[id];
  if (!c) return null;
  return (
    <div className="rb">
      <p className="rb-text">{c.text}</p>
      <div className="rb-fig"><b>{c.figure}{c.unit && <small>{c.unit}</small>}</b><span>{c.figureLabel}</span></div>
      {c.facts && (
        <dl className="rb-facts">
          {c.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      )}
      {c.bar && (
        <div className="rb-bar">
          <span className="rb-bark">{c.bar.label}</span>
          <span className="rb-track" aria-hidden="true">{c.bar.parts.filter((b) => b.share > 0).map((b) => <i key={b.name} className={b.cls} style={{ '--w': `${b.share}%` } as React.CSSProperties} />)}</span>
          <span className="rb-legend">{c.bar.parts.map((b) => <span key={b.name} className={b.cls}><i aria-hidden="true" />{b.name} <b>{b.value}</b></span>)}</span>
        </div>
      )}
      <div className="rb-actions">
        <Link className="rb-btn" href={c.primary[1]}>{c.primary[0]} <Arrow /></Link>
        <Link className="rb-link" href={c.second[1]}><span>{c.second[0]}</span><Arrow /></Link>
      </div>
      {c.src && <p className="rb-src">{c.src}</p>}
    </div>
  );
}

/** The panel under the journey map: a picture with the headline figure, then where the chosen project stands. */
export function Feature({ id }: { id: string }) {
  const c = panels[id];
  const p = projects.find((x) => x.id === id);
  if (!c || !p) return null;
  /* the farm shows its two phases; a project in development shows the step behind, the step it is on and the one ahead */
  const stands = (p.status === 'Operating'
    ? [{ c: 'done', k: 'Phase 1A', s: p.steps[3] }, { c: 'now', k: 'Phase 1B', s: p.steps[p.now] }]
    : [{ c: 'done', k: 'Done', s: p.steps[p.now - 1] }, { c: 'now', k: 'Now', s: p.steps[p.now] }, { c: 'next', k: 'Next', s: p.steps[p.now + 1] }]
  ).filter((x) => x.s);
  const when = (k: string, w: string) => (w === k || w === 'Complete' ? k : `${k} · ${w.replace(/^Target /, '')}`);
  return (
    <article className="pf" data-n={stands.length}>
      <figure className="pf-media">
        <img src={asset(c.img)} srcSet={`${asset(c.imgSm)} ${c.wSm ?? 1200}w, ${asset(c.img)} ${c.w}w`} sizes="(max-width: 860px) 100vw, 480px" alt={c.alt} width={c.w} height={c.h} loading="lazy" decoding="async" />
        <figcaption>
          <span className="pf-fig"><b>{c.figure}</b>{c.unit && <small>{c.unit}</small>}</span>
          <span className="pf-figl">{c.figureLabel}</span>
          <span className="pf-cap">{c.caption}</span>
        </figcaption>
      </figure>
      <div className="pf-body">
        <span className="pf-kicker"><i data-s={p.status === 'Operating' ? 'live' : 'dev'} aria-hidden="true" />{c.kicker}</span>
        <h3>{c.title}</h3>
        <p className="pf-text">{c.text}</p>
        <ol className="pf-stands" aria-label="Where the project stands">
          {stands.map(({ c: cls, k, s }) => (
            <li key={k} className={cls}>
              <span className="pf-ico"><MilestoneIcon name={s.ico} size={24} /></span>
              <span><small>{when(k, s.when)}</small><b>{s.title}</b></span>
            </li>
          ))}
        </ol>
        {c.facts && (
          <dl className="pf-facts">
            {c.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        )}
        {c.bar && (
          <div className="pf-bar">
            <span className="pf-bark">{c.bar.label}</span>
            <span className="pf-track" aria-hidden="true">{c.bar.parts.filter((b) => b.share > 0).map((b) => <i key={b.name} className={b.cls} style={{ '--w': `${b.share}%` } as React.CSSProperties} />)}</span>
            <span className="pf-legend">{c.bar.parts.map((b) => <span key={b.name} className={b.cls}><i aria-hidden="true" />{b.name} <b>{b.value}</b></span>)}</span>
          </div>
        )}
        <div className="pf-actions">
          <Link className="btn btn-primary" href={c.primary[1]}>{c.primary[0]} <Arrow /></Link>
          <Link className="clink" href={c.second[1]}><span>{c.second[0]}</span><Arrow /></Link>
        </div>
        {c.src && <p className="pf-src">{c.src}</p>}
      </div>
    </article>
  );
}
