import type React from 'react';
import { asset } from '@/lib/site';

const partners = [
  { src: '/assets/img/logo-freshmark.svg', alt: 'Freshmark', name: 'Freshmark Namibia', w: 170, h: 46 },
  { src: '/assets/img/logo-spar.svg', alt: 'SPAR', name: 'The SPAR Group Limited', w: 160, h: 40 },
  { src: '/assets/img/logo-foodlovers.png', alt: "Food Lover's Market", name: "Food Lover's Market", w: 120, h: 74 },
  { src: '/assets/img/logo-metro.png', alt: 'Metro', name: 'Metro Namibia', w: 150, h: 62 },
  { src: '/assets/img/logo-nfpm.png', alt: 'Namibian Fresh Produce Market', name: 'Namibian Fresh Produce Market', w: 118, h: 74 },
];

/** Logos sit at their natural proportions inside a ruled wall, so none are cropped or squashed. */
export function PartnerWall({ narrow = false }: { narrow?: boolean }) {
  const scale = narrow ? 0.8 : 1;
  return (
    <div className={`pwall reveal${narrow ? ' narrow' : ''}`}>
      {partners.map((p) => (
        <span className="p" key={p.name}>
          <img
            src={asset(p.src)}
            alt={p.alt}
            loading="lazy"
            style={{ '--w': `${Math.round(p.w * scale)}px`, '--h': `${Math.round(p.h * scale)}px` }}
          />
          <span className="nm">{p.name}</span>
        </span>
      ))}
    </div>
  );
}

/**
 * The same partners as an endless, slow carousel. The list is repeated so the band is always full
 * and the loop has no visible seam; it pauses under the pointer and stands still for visitors who
 * ask for reduced motion. Only the first set is read out by screen readers.
 */
export function PartnerMarquee() {
  const set = (hidden: boolean, k: number) =>
    partners.map((p) => (
      <li className="pm-item" key={`${k}-${p.name}`} aria-hidden={hidden || undefined}>
        <img src={asset(p.src)} alt={hidden ? '' : p.alt} loading="lazy" decoding="async" style={{ '--w': `${p.w}px`, '--h': `${p.h}px` } as React.CSSProperties} />
        <span className="nm">{p.name}</span>
      </li>
    ));
  return (
    <div className="pmarquee reveal">
      <ul className="pm-track">
        {set(false, 0)}
        {set(true, 1)}
        {set(true, 2)}
        {set(true, 3)}
      </ul>
    </div>
  );
}
