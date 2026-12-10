import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Arrow } from './Arrow';
import { people, tidy } from './Team';
import { asset } from '@/lib/site';

const slugs = ['willem-bodenstein', 'ryno-postma', 'ian-matthews', 'jan-conradie'];
const row = slugs.map((s) => people.find((p) => p.slug === s)!);
const feat = people.find((p) => p.slug === 'stuart-batchelor')!;

/**
 * "The people", set as an editorial spread: four management portraits on a slate studio colour, and the energy partner
 * as a featured profile that runs off the right edge, under a landscape with a curved lower edge. The names, roles and
 * the energy partner's text are the same as everywhere else on the site.
 */
export function PeopleSpread() {
  const [first, ...rest] = feat.name.split(' ');
  return (
    <section className="ppl" aria-labelledby="ppl-h">
      <img className="ppl-land" src={asset('/assets/img/people-land.webp')} alt="" aria-hidden="true" width={1400} height={377} loading="lazy" decoding="async" />
      <div className="ppl-inner">
        <div className="ppl-main">
          <div className="ppl-label reveal"><b>04</b><i aria-hidden="true" /><span>The people</span></div>
          <div className="ppl-head">
            <h2 className="reveal" id="ppl-h"><span>A collective of</span> <em><span>investors and</span> <span>operators.</span></em></h2>
            <p className="reveal" style={{ '--d': '.08s' } as CSSProperties}>Finance, structuring, energy and growing, brought together in Agtech Management Trust, the management collective behind Oribi.</p>
          </div>
          <ul className="ppl-team">
            {row.map((p, i) => (
              <li className="ppl-card reveal" key={p.slug} style={{ '--d': `${i * 0.08}s` } as CSSProperties}>
                <span className="ppl-pic"><img src={asset(`/assets/img/cut-${p.slug}.webp`)} alt={`Portrait of ${p.name}, ${p.role}`} width={820} height={983} loading="lazy" decoding="async" /></span>
                <span className="ppl-role">{p.role}</span>
                <h3>{p.name}</h3>
              </li>
            ))}
          </ul>
        </div>

        <aside className="ppl-feat reveal" aria-label={`${feat.role}: ${feat.name}`}>
          <div className="ppl-ftext">
            <p className="ppl-role">{feat.role}</p>
            <h3>{first} <em>{rest.join(' ')}</em></h3>
            <i className="ppl-bar" aria-hidden="true" />
            <p className="ppl-bio">{tidy(feat.bio)}</p>
            <Link className="ppl-link" href="/about"><span>Who we are and how we work</span><Arrow /></Link>
          </div>
          <figure className="ppl-fpic">
            <i style={{ backgroundImage: `url(${asset('/assets/img/bg-stuart-batchelor.webp')})` }} aria-hidden="true" />
            <img src={asset('/assets/img/cut-stuart-batchelor.webp')} alt={`Portrait of ${feat.name}, ${feat.role}`} width={820} height={983} loading="lazy" decoding="async" />
          </figure>
        </aside>
      </div>
    </section>
  );
}
