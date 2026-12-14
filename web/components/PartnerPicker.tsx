'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from './Icon';
import { Arrow } from './Arrow';

/* Four ways to partner, as one choice: pick who you are and see what you bring, what Oribi brings, and start the
   enquiry below with that already chosen. The wording is the same as the home page's "Four ways to work with us". */
const WAYS = [
  { as: 'investor', icon: 'chart', name: 'Investors', cta: 'Start as an investor', tone: '#7f7f7f', bring: 'Strategic or financial capital for the projects in development.', we: 'An operating farm you can inspect and a pipeline built on import gaps that have been sized.' },
  { as: 'development-finance', icon: 'globe', name: 'Development finance', cta: 'Start as a development finance partner', tone: '#3e3e3e', bring: 'Development finance for projects in development.', we: 'Projects that replace imports, create local jobs and buy from local growers.' },
  { as: 'grower', icon: 'sprout', name: 'Operators and growers', cta: 'Start as a grower or operator', tone: '#2f5d2a', bring: 'Supply for the next projects, or the skills to run them.', we: 'A structured project and a route to market around your crop or your skills.' },
  { as: 'off-taker', icon: 'store', name: 'Off-takers', cta: 'Start as an off-taker', tone: '#a9c79f', bring: 'Demand: retail, wholesale or processing that will buy what the projects make.', we: 'Local supply on a shorter road, with fresher product and steadier availability.' },
] as const;

export function PartnerPicker() {
  const [on, setOn] = useState(0);
  const w = WAYS[on];
  const wrap = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  /* one dark block slides from row to row, rather than each row switching on and off */
  useEffect(() => {
    const el = list.current; if (!el) return;
    const place = () => {
      const b = el.querySelectorAll<HTMLElement>('button')[on];
      if (!b) return;
      el.style.setProperty('--ind-y', `${b.offsetTop}px`);
      el.style.setProperty('--ind-h', `${b.offsetHeight}px`);
      el.style.setProperty('--ind-x', `${b.offsetLeft}px`);
      el.style.setProperty('--ind-w', `${b.offsetWidth}px`);
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [on]);
  /* on wide screens the section holds while the reader scrolls through the four ways, one after another */
  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const mq = window.matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)');
    const onScroll = () => { if (!mq.matches) return; const r = el.getBoundingClientRect(), vh = window.innerHeight; const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh))); const i = Math.min(WAYS.length - 1, Math.floor(p * WAYS.length * 0.999)); setOn((o) => (o === i ? o : i)); el.style.setProperty('--pkp', p.toFixed(4)); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const start = () => {
    const sel = document.getElementById('f-type') as HTMLSelectElement | null;
    if (sel) {
      const want = w.as.replace(/-/g, ' ').toLowerCase();
      const opt = [...sel.options].find((o) => o.value.toLowerCase().replace(/-/g, ' ').startsWith(want));
      if (opt) { sel.value = opt.value; sel.dispatchEvent(new Event('change', { bubbles: true })); }
    }
  };
  return (
    <div className="pk-scroll" ref={wrap}>
    <div className="pk reveal" style={{ '--tone': w.tone } as CSSProperties}>
      <div className="pk-list" role="tablist" aria-label="Who you are" ref={list}>
        <span className="pk-ind" aria-hidden="true" />
        {WAYS.map((x, i) => (
          <button key={x.as} type="button" role="tab" id={`pk-${x.as}`} aria-selected={on === i} aria-controls="pk-panel" tabIndex={on === i ? 0 : -1} style={{ '--t': x.tone } as CSSProperties}
            onClick={() => setOn(i)}
            onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); const n = (i + 1) % WAYS.length; setOn(n); document.getElementById(`pk-${WAYS[n].as}`)?.focus(); } if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (i + WAYS.length - 1) % WAYS.length; setOn(n); document.getElementById(`pk-${WAYS[n].as}`)?.focus(); } }}>
            <span className="pk-ico"><Icon name={x.icon} /></span>
            <span className="pk-name">{x.name}</span>
            <span className="pk-go" aria-hidden="true"><Arrow /></span>
          </button>
        ))}
      </div>
      <div className="pk-panel" id="pk-panel" role="tabpanel" aria-labelledby={`pk-${w.as}`} key={w.as}>
        <span className="pk-k">{w.name}</span>
        <div className="pk-cols">
          <div><b>You bring</b><p>{w.bring}</p></div>
          <div><b>Oribi brings</b><p>{w.we}</p></div>
        </div>
        <p className="pk-nda">Detail on projects in development is shared under a non-disclosure agreement.</p>
        <a className="btn btn-primary" href="#enquiry" onClick={start}>{w.cta} <Arrow /></a>
        <span className="pk-steps" aria-hidden="true">{WAYS.map((x, i) => <i key={x.as} data-on={i <= on ? '' : undefined} style={{ '--i': i } as CSSProperties} />)}</span>
      </div>
    </div>
    </div>
  );
}
