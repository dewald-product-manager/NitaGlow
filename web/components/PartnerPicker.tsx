'use client';

import { Icon } from './Icon';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';

/* Four ways to partner, set like "The proof" on the home page: the section holds while the cards run past, a photograph
   beside what you bring and what Oribi brings, and each card starts the enquiry below with that way already chosen.
   The scroll is driven by initProofCarousel (lib/journey.ts), which runs every [data-pcar] on the page. */
const WAYS = [
  { as: 'investor', icon: 'chart', name: 'Investors', cta: 'Start as an investor', img: 'greenhouse-rows', alt: 'Rows of red and green lettuce under cover at the Okahandja farm', bring: 'Strategic or financial capital for the projects in development.', we: 'An operating farm you can inspect and a pipeline built on import gaps that have been sized.' },
  { as: 'development-finance', icon: 'globe', name: 'Development finance', cta: 'Start as a development finance partner', img: 'team-fish', alt: 'Members of the farm team holding a tilapia from the tanks', bring: 'Development finance for projects in development.', we: 'Projects that replace imports, create local jobs and buy from local growers.' },
  { as: 'grower', icon: 'sprout', name: 'Operators and growers', cta: 'Start as a grower or operator', img: 'hands-red', alt: 'Hands setting red lettuce seedlings into the growing rafts', bring: 'Supply for the next projects, or the skills to run them.', we: 'A structured project and a route to market around your crop or your skills.' },
  { as: 'off-taker', icon: 'store', name: 'Off-takers', cta: 'Start as an off-taker', img: 'spinach-shelf', alt: 'A retail shelf stocked with packs of spinach', bring: 'Demand: retail, wholesale or processing that will buy what the projects make.', we: 'Local supply on a shorter road, with fresher product and steadier availability.' },
] as const;

export function PartnerPicker() {
  /* the enquiry form below opens with this way already chosen */
  const start = (as: string) => {
    const sel = document.getElementById('f-type') as HTMLSelectElement | null;
    if (!sel) return;
    const want = as.replace(/-/g, ' ').toLowerCase();
    const opt = [...sel.options].find((o) => o.value.toLowerCase().replace(/-/g, ' ').startsWith(want));
    if (opt) { sel.value = opt.value; sel.dispatchEvent(new Event('change', { bubbles: true })); }
  };
  return (
    <div className="pcar pk-car" data-pcar>
      <div className="pc-pin">
        <div className="pc-track" data-deck="" data-deck-label="Ways to partner with Oribi">
          {WAYS.map((w, i) => (
            <article key={w.as} className={`pc-card${i === 0 ? ' on' : ''}`} data-i={i} aria-label={`${i + 1} of ${WAYS.length}: ${w.name}`}>
              <figure className="pc-img">
                <img src={asset(`/assets/img/${w.img}-900.webp`)} srcSet={`${asset(`/assets/img/${w.img}-900.webp`)} 900w, ${asset(`/assets/img/${w.img}.webp`)} 1920w`} sizes="(min-width: 861px) 40vw, 100vw" alt={w.alt} loading="lazy" decoding="async" />
              </figure>
              <div className={`pc-body item${i === 0 ? ' on' : ''}`}>
                <div>
                  <span className="pk-k"><i>{String(i + 1).padStart(2, '0')}</i><span className="pk-ico" aria-hidden="true"><Icon name={w.icon} /></span></span>
                  <h3 className="pk-name">{w.name}</h3>
                </div>
                <div className="pk-cols">
                  <div><b>You bring</b><p>{w.bring}</p></div>
                  <div><b>Oribi brings</b><p>{w.we}</p></div>
                </div>
                <div className="pk-foot">
                  <p className="pk-nda">Detail on projects in development is shared under a non-disclosure agreement.</p>
                  <a className="btn btn-primary" href="#enquiry" onClick={() => start(w.as)}>{w.cta} <Arrow /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="pc-rail" aria-hidden="true"><span className="pc-n"><b>01</b> / {String(WAYS.length).padStart(2, '0')}</span><span className="pc-bar"><i /></span></div>
      </div>
    </div>
  );
}
