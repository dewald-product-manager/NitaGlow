'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Arrow } from './Arrow';
import { people, tidy } from './Team';
import { asset } from '@/lib/site';

const order = ['willem-bodenstein', 'ryno-postma', 'ian-matthews', 'jan-conradie', 'stuart-batchelor'];
const row = order.map((s) => people.find((p) => p.slug === s)!);

/**
 * "The people", set as an editorial spread: the five portraits on a slate studio colour, and a profile beside them that
 * shows whichever portrait is selected, under a curved banner where the rock of 03 runs on. The names, roles and biographies
 * are the same as everywhere else on the site.
 */
export function PeopleSpread({ num = '04', id, foot, land = 'rock' }: { num?: string; id?: string; foot?: ReactNode; land?: 'rock' | 'flow' } = {}) {
  const [sel, setSel] = useState(0);
  const p = row[sel];
  const [first, ...rest] = p.name.split(' ');
  return (
    <section className="ppl" id={id} aria-labelledby="ppl-h">
      {/* the curved banner at the top right carries on the rock from the foot of 03: the same rock face, matched at the
          section edge so it runs on as one stone */}
      <div className={`ppl-land ppl-land-rock${land === 'flow' ? ' ppl-land-flow' : ''}`} aria-hidden="true" style={{ '--mask': `url(${asset('/assets/img/people-land.webp')})`, '--rock': `url(${asset('/assets/img/ppl-rock.webp')})` } as CSSProperties}>
        <i />
      </div>
      <div className="ppl-inner">
        <div className="ppl-main">
          <div className="ppl-label reveal"><b>{num}</b><i aria-hidden="true" /><span>The people</span></div>
          <div className="ppl-head">
            <h2 className="reveal" id="ppl-h"><span>A collective of</span> <em><span>investors and</span> <span>operators.</span></em></h2>
            <p className="reveal" style={{ '--d': '.08s' } as CSSProperties}>Finance, structuring, energy and growing, brought together in Agtech Management Trust, the management collective behind Oribi.</p>
          </div>
          <ul className="ppl-team" aria-label="Choose a person to read about">
            {row.map((m, i) => (
              <li className="ppl-card reveal" key={m.slug} style={{ '--d': `${i * 0.06}s` } as CSSProperties}>
                <button type="button" className={`ppl-pick${i === sel ? ' on' : ''}`} aria-pressed={i === sel} aria-controls="ppl-feat" onClick={() => setSel(i)}>
                  <span className="ppl-pic"><img src={asset(`/assets/img/cut-${m.slug}.webp`)} alt="" width={820} height={983} loading="lazy" decoding="async" /></span>
                  <span className="ppl-role">{m.role}</span>
                  <span className="ppl-name">{m.name}</span>
                </button>
              </li>
            ))}
          </ul>
          {foot && <div className="ppl-foot">{foot}</div>}
        </div>

        <aside className="ppl-feat reveal" id="ppl-feat" aria-live="polite" aria-label={`${p.role}: ${p.name}`}>
          <div className="ppl-ftext" key={`t-${p.slug}`}>
            <p className="ppl-role">{p.role}</p>
            <h3>{first} <em>{rest.join(' ')}</em></h3>
            <i className="ppl-bar" aria-hidden="true" />
            <p className="ppl-bio">{tidy(p.bio)}</p>
            <Link className="ppl-link" href="/about"><span>Who we are and how we work</span><Arrow /></Link>
          </div>
          <figure className="ppl-fpic" key={`f-${p.slug}`}>
            <i style={{ backgroundImage: `url(${asset(`/assets/img/scene-${p.slug}.webp`)})` }} aria-hidden="true" />
            <img src={asset(`/assets/img/cut-${p.slug}.webp`)} alt={`Portrait of ${p.name}, ${p.role}`} width={820} height={983} decoding="async" />
          </figure>
        </aside>
      </div>
    </section>
  );
}
