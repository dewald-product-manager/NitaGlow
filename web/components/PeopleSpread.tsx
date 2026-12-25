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
 * "The people": the five portraits in one even row, each with its role and name, and the selected person's profile in
 * a ruled band beneath. Flat and square, on the section's own ground, set in the site's usual section head. The names,
 * roles and biographies are the same as everywhere else on the site.
 */
export function PeopleSpread({ id, foot, more = true, head = true }: { id?: string; foot?: ReactNode; more?: boolean; head?: boolean } = {}) {
  const [sel, setSel] = useState(0);
  const p = row[sel];
  return (
    <section className="section pp2" id={id} aria-labelledby="ppl-h">
      <div className="wrap">
        <div className="sec-label reveal">The people</div>
        <div className="p-head">
          <h2 className={head ? 'reveal' : 'vh'} id="ppl-h">A collective of <em>investors and operators.</em></h2>
          <p className="reveal" style={{ '--d': '.08s' } as CSSProperties}>Finance, structuring, energy and growing, brought together in Agtech Management Trust, the management collective behind Oribi.</p>
        </div>
        <ul className="pp2-team" aria-label="Choose a person to read about">
          {row.map((m, i) => (
            <li className="reveal" key={m.slug} style={{ '--d': `${i * 0.08}s` } as CSSProperties}>
              <button type="button" className={`pp2-pick${i === sel ? ' on' : ''}`} aria-pressed={i === sel} aria-controls="ppl-feat" onClick={(e) => { setSel(i); /* the row scrolls on a phone: bring the chosen portrait fully into view */ if (window.matchMedia('(max-width: 860px)').matches) { const li = e.currentTarget.parentElement!, ul = li.parentElement!; ul.scrollTo({ left: ul.scrollLeft + li.getBoundingClientRect().left - ul.getBoundingClientRect().left - (ul.clientWidth - li.offsetWidth) / 2, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } }}>
                <span className="pp2-pic"><img src={asset(`/assets/img/cut-${m.slug}.webp`)} alt="" width={820} height={983} loading="lazy" decoding="async" /></span>
                <span className="pp2-name">{m.name}</span>
                <span className="pp2-role">{m.role}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="pp2-feat reveal" id="ppl-feat" aria-live="polite">
          <div className="pp2-who" key={`w-${p.slug}`}>
            <p className="pp2-role">{p.role}</p>
            <h3>{p.name}</h3>
          </div>
          <div className="pp2-bio" key={`b-${p.slug}`}>
            <p>{tidy(p.bio)}</p>
            {more && <Link className="clink" href="/about"><span>Who we are and how we work</span><Arrow /></Link>}
          </div>
        </div>
        {foot && <div className="pp2-foot reveal">{foot}</div>}
      </div>
    </section>
  );
}
