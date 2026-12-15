'use client';

import { offFrame, onFrame, write } from '@/lib/frame';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';
import { MilestoneIcon } from './MilestoneIcon';
import { Rows } from './mobile/Rows';

const cards = [
  { key: 'investor', img: 'greenhouse-rows', alt: 'Rows of red and green lettuce under cover at the Okahandja farm', short: 'Investors', title: 'Investors', icon: 'funds', tone: '#7c7c7c', href: '/contact?as=investor#enquiry', bring: 'an operating farm you can inspect and a pipeline built on import gaps that have been sized.', look: 'strategic and financial investors for the projects in development.' },
  { key: 'dfi', img: 'team-fish', alt: 'Members of the farm team holding a tilapia from the tanks', short: 'Development finance', title: 'Development finance institutions', icon: 'partners', tone: '#2c2c2c', href: '/contact?as=development-finance#enquiry', bring: 'projects that replace imports, create local jobs and buy from local growers.', look: 'development finance partners for projects in development.' },
  { key: 'grower', img: 'hands-red', alt: 'Hands setting red lettuce seedlings into the growing rafts', short: 'Operators and growers', title: 'Operators and growers', icon: 'grow', tone: '#2f5d2a', href: '/contact?as=grower#enquiry', bring: 'a structured project and a route to market around your crop or your skills.', look: 'growers who can supply the next projects, and operators who can run them.' },
  { key: 'offtaker', img: 'spinach-shelf', alt: 'A retail shelf stocked with packs of spinach', short: 'Off-takers', title: 'Off-takers', icon: 'truck', tone: '#a9c79f', href: '/contact?as=off-taker#enquiry', bring: 'local supply on a shorter road, with fresher product and steadier availability.', look: 'retailers, wholesalers and processors who will buy what our projects make.' },
] as const;

/**
 * "Four ways to work with us" as a carousel: one card is selected and the track slides to bring it to the front; on
 * wide screens the scroll moves it. The arrows, the numbered steps, the arrow keys, a tap on a card and a swipe all move the selection.
 * Only the selected card's link is live, so a tap on a side card brings it forward instead of leaving the page.
 */
export function WorkWithUs() {
  const [a, setA] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const n = cards.length;
  const go = (i: number) => setA(((i % n) + n) % n);
  const stage = useRef<HTMLDivElement>(null);
  /* on phones the cards are a swipe row (a deck) with every card on show, so every link is live */
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)');
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  /* On wide screens the section holds while the track glides with the scroll: it follows the scroll continuously and
     eases toward it every frame, and lets go after the last card. The controls still move it by hand. */
  const glideTo = useRef<(x: number, hand?: boolean) => void>(() => {});
  const shownRef = useRef(0);
  useEffect(() => {
    const el = stage.current;
    const pin = el?.closest<HTMLElement>('.ww-pin');
    const sticky = el?.closest<HTMLElement>('.ww-sticky');
    const track = el?.querySelector<HTMLElement>('.ww-cards');
    if (!el || !pin || !sticky || !track) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wide = window.matchMedia('(min-width: 861px) and (min-height: 560px)');
    /* cur and target are how far along the row is, 0 to 1: the row slides the whole way with the scroll, easing
       after it, and the highlight passes from card to card as it goes */
    const steps = el.querySelector<HTMLElement>('.ww-steps');
    let gliding = 0, target = 0, cur = 0, last = 0, step = 0, byHand = false;
    /* the card pitch is measured once and on resize, never inside the frame */
    const measure = () => {
      const first = track.firstElementChild as HTMLElement | null;
      step = (first?.offsetWidth ?? 0) + (parseFloat(getComputedStyle(track).columnGap) || 0);
    };
    /* time-based easing: the row follows the scroll closely and evenly at any refresh rate */
    const glide = (now: number) => {
      gliding = 0;
      if (!step) measure();
      const dt = last ? Math.min(now - last, 50) : 16.7;
      last = now;
      cur = byHand ? cur + (target - cur) * (1 - Math.exp(-dt / 110)) : target;
      if (Math.abs(target - cur) < 0.0002) cur = target;
      track.style.setProperty('translate', 'none', 'important');
      track.style.transform = `translate3d(${(-cur * (n - 1) * step).toFixed(2)}px, 0, 0)`;
      /* the line under the steps travels with the row, so the two always agree */
      steps?.style.setProperty('--wp', cur.toFixed(4));
      el.style.setProperty('--wp', cur.toFixed(4));
      /* like the proof: each card brightens as it nears the front, its photograph drifting a little */
      Array.from(track.children).forEach((li, i) => {
        const d = i - cur * (n - 1);
        /* at either end of the row the neighbour fades almost away, so the section lets go clean */
        const at = cur * (n - 1), edge = Math.min(1, Math.min(at, n - 1 - at) + 0.15);
        (li as HTMLElement).style.setProperty('opacity', (1 - Math.min(1, Math.abs(d)) * (0.5 + 0.45 * (1 - edge))).toFixed(3), 'important');
        const img = li.querySelector<HTMLElement>('.ww-img img');
        if (img) img.style.transform = `translate3d(${(Math.max(-1, Math.min(1, d)) * -4).toFixed(2)}%, 0, 0) scale(1.1)`;
      });
      if (cur !== target) gliding = requestAnimationFrame(glide);
      else last = 0;
    };
    glideTo.current = (x: number, hand = false) => {
      byHand = hand;
      if (reduce || !wide.matches) { track.style.transform = ''; track.style.translate = ''; return; }
      const p = Math.min(1, Math.max(0, x / Math.max(1, n - 1)));
      const i = Math.round(p * (n - 1));
      if (i !== shownRef.current) { shownRef.current = i; setA(i); }
      if (target === p && cur === p && step) return;
      target = p;
      if (gliding) return;
      /* with the scroll the row moves in the same frame, so it never trails the page; a press glides */
      if (hand) gliding = requestAnimationFrame(glide); else glide(performance.now());
    };
    const paint = () => {
      if (reduce || !wide.matches) { track.style.transform = ''; track.style.translate = ''; return; }
      const r = pin.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      /* the row starts moving while the section is still arriving, a third of a screen before it holds, and reaches the
         last card just before it lets go: no dead stop on the way in */
      const lead = window.innerHeight * 0.34;
      const span = Math.max(1, r.height - sticky.offsetHeight + lead);
      const t = Math.min(1, Math.max(0, (top + lead - r.top) / span));
      const on = r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5;
      write(() => {
        document.documentElement.classList.toggle('pc-on', on);
        glideTo.current(Math.min(1, t / 0.9) * (n - 1));
      });
    };
    const ask = () => onFrame(paint);
    window.addEventListener('scroll', ask, { passive: true });
    const onResize = () => { step = 0; ask(); };
    window.addEventListener('resize', onResize);
    ask();
    return () => { document.documentElement.classList.remove('pc-on'); window.removeEventListener('scroll', ask); window.removeEventListener('resize', onResize); offFrame(paint); cancelAnimationFrame(gliding); };
  }, [n]);
  /* a step chosen by hand glides there too */
  useEffect(() => { if (a !== shownRef.current) { shownRef.current = a; glideTo.current(a, true); } }, [a]);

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
      <div className="wrap ww-wrap">
        <div className="ww-label reveal"><b>03</b><i aria-hidden="true" /><span>Who we want to hear from</span></div>
        <div className="ww-head">
          <h2 className="reveal" id="ww-h">Four ways <em>to work with us.</em></h2>
          <p className="reveal" style={{ '--d': '.08s' } as CSSProperties}>Every project needs capital, people who can run it, growers who can supply it and buyers who will take what it makes.</p>
        </div>

        <Rows name="ways" items={cards.map((c) => ({
          t: c.short, icon: <MilestoneIcon name={c.icon} size={34} />,
          body: <><p><b>We bring</b> {c.bring}</p><p><b>We look for</b> {c.look}</p><Link className="btn btn-primary" href={c.href}>Start a conversation <Arrow /></Link></>,
        }))} />
        <div className="ww-pin"><div className="ww-sticky">
        <div ref={stage} className="ww-stage reveal" role="group" aria-roledescription="carousel" aria-label="Four ways to work with us" onKeyDown={onKey} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { start.current = null; }}>
          <ul className="ww-cards" data-deck="" data-deck-label="Ways to work with us" style={{ '--a': a } as CSSProperties}>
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
                  <figure className="ww-img"><img src={asset(`/assets/img/${c.img}-900.webp`)} srcSet={`${asset(`/assets/img/${c.img}-900.webp`)} 900w, ${asset(`/assets/img/${c.img}.webp`)} 1920w`} sizes="(min-width: 861px) 40vw, 100vw" alt={c.alt} loading="lazy" decoding="async" /></figure>
                  <div className="ww-body">
                    <span className="ww-k"><i>{String(i + 1).padStart(2, '0')}</i><span className="ww-ico" aria-hidden="true"><MilestoneIcon name={c.icon} size={40} /></span></span>
                    <h3>{c.title}</h3>
                    <p><b>We bring</b>{c.bring}</p>
                    <p><b>We look for</b>{c.look}</p>
                    <Link className="ww-cta" href={c.href} tabIndex={on || phone ? 0 : -1} aria-hidden={on || phone ? undefined : true}><span>Start a conversation</span><Arrow /></Link>
                  </div>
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
          <div className="ww-rail" aria-hidden="true"><span className="ww-n"><b>{String(a + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}</span><span className="ww-bar"><i /></span></div>
          <p className="ww-sr" aria-live="polite">{cards[a].title}, {a + 1} of {n}</p>
        </div>
        </div></div>
      </div>
    </section>
  );
}
