'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import { Arrow } from './Arrow';
import { Icon } from './Icon';
import { asset } from '@/lib/site';

const cards = [
  { key: 'investor', short: 'Investors', title: 'Investors', icon: 'chart', tone: '#1a8fe0', href: '/contact?as=investor#enquiry', bring: 'an operating farm you can inspect and a pipeline built on import gaps that have been sized.', look: 'strategic and financial investors for the projects in development.' },
  { key: 'dfi', short: 'Development finance', title: 'Development finance institutions', icon: 'globe', tone: '#0d4f9a', href: '/contact?as=development-finance#enquiry', bring: 'projects that replace imports, create local jobs and buy from local growers.', look: 'development finance partners for projects in development.' },
  { key: 'grower', short: 'Operators and growers', title: 'Operators and growers', icon: 'sprout', tone: '#5aa52a', href: '/contact?as=grower#enquiry', bring: 'a structured project and a route to market around your crop or your skills.', look: 'growers who can supply the next projects, and operators who can run them.' },
  { key: 'offtaker', short: 'Off-takers', title: 'Off-takers', icon: 'store', tone: '#e08a2c', href: '/contact?as=off-taker#enquiry', bring: 'local supply on a shorter road, with fresher product and steadier availability.', look: 'retailers, wholesalers and processors who will buy what our projects make.' },
] as const;

/**
 * "Four ways to work with us" as a stepper: one card is selected, larger and lifted, the other three stand slightly
 * behind it. The arrows, the numbered steps, the arrow keys, a tap on a card and a swipe all move the selection.
 * Only the selected card's link is live, so a tap on a side card brings it forward instead of leaving the page.
 */
export function WorkWithUs() {
  const [a, setA] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const n = cards.length;
  const go = (i: number) => setA(((i % n) + n) % n);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(a + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(a - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(n - 1); }
  };
  const down = (e: PointerEvent) => { start.current = { x: e.clientX, y: e.clientY }; };
  const up = (e: PointerEvent) => {
    const s = start.current; start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) go(a + (dx < 0 ? 1 : -1));
  };

  return (
    <section className="ww" id="partners-wanted" aria-labelledby="ww-h">
      <img className="ww-leaves" src={asset('/assets/img/ww-leaves.webp')} alt="" aria-hidden="true" width={988} height={430} loading="lazy" decoding="async" />
      <img
        className="ww-stone"
        src={asset('/assets/img/ww-ridge.webp')}
        srcSet={`${asset('/assets/img/ww-ridge-1200.webp')} 1200w, ${asset('/assets/img/ww-ridge.webp')} 2400w`}
        sizes="110vw"
        alt=""
        aria-hidden="true"
        width={2000}
        height={692}
        loading="lazy"
        decoding="async"
      />
      <div className="wrap ww-wrap">
        <div className="ww-label reveal"><b>03</b><i aria-hidden="true" /><span>Who we want to hear from</span></div>
        <div className="ww-head">
          <h2 className="reveal" id="ww-h">Four ways <em>to work with us.</em></h2>
          <p className="reveal" style={{ '--d': '.08s' } as CSSProperties}>Every project needs capital, people who can run it, growers who can supply it and buyers who will take what it makes.</p>
        </div>

        <div className="ww-stage reveal" role="group" aria-roledescription="carousel" aria-label="Four ways to work with us" onKeyDown={onKey} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { start.current = null; }}>
          <ul className="ww-cards">
            {cards.map((c, i) => {
              const on = i === a;
              return (
                <li
                  key={c.key}
                  className={`ww-card${on ? ' on' : ''}`}
                  style={{ '--tone': c.tone, '--off': i - a } as CSSProperties}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${n}: ${c.title}`}
                  onClick={() => { if (!on) go(i); }}
                >
                  <span className="ww-ico" aria-hidden="true"><Icon name={c.icon} size={40} /></span>
                  <h3>{c.title}</h3>
                  <p><b>We bring</b>{c.bring}</p>
                  <p><b>We look for</b>{c.look}</p>
                  <Link className="ww-cta" href={c.href} tabIndex={on ? 0 : -1} aria-hidden={on ? undefined : true}><span>Start a conversation</span><Arrow /></Link>
                </li>
              );
            })}
          </ul>

          <div className="ww-ctl">
            <button type="button" className="ww-arrow" onClick={() => go(a - 1)} aria-label="Previous: show the previous way to work with us"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H2.5M7 3.5 2.5 8 7 12.5" /></svg></button>
            <ol className="ww-steps">
              {cards.map((c, i) => (
                <li key={c.key}>
                  <button type="button" className={i === a ? 'on' : ''} aria-current={i === a ? 'step' : undefined} onClick={() => go(i)}>
                    <b>{String(i + 1).padStart(2, '0')}</b><span>{c.short}</span>
                  </button>
                </li>
              ))}
            </ol>
            <button type="button" className="ww-arrow" onClick={() => go(a + 1)} aria-label="Next: show the next way to work with us"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10.5M9 3.5 13.5 8 9 12.5" /></svg></button>
          </div>
          <p className="ww-sr" aria-live="polite">{cards[a].title}, {a + 1} of {n}</p>
        </div>
      </div>
      {/* the arch of the people section below, carried on to the left edge as one curve */}
      <i className="ww-join" aria-hidden="true" style={{ '--join': `url(${asset('/assets/img/join-rock.svg')})` } as CSSProperties} />
    </section>
  );
}
