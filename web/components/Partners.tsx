import type React from 'react';
import { asset } from '@/lib/site';

const partners = [
  { src: '/assets/img/logo-freshmark.svg', alt: 'Freshmark', name: 'Freshmark Namibia', w: 170, h: 46 },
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
 * The partners as a chilled retail shelf: a rendered cabinet stocked with photographs of the real Oribi packs, with each
 * retailer's logo on the sign above its bay. Every bay's lights come on as the reader reaches it, and brighten on hover.
 * The same range is shown in every bay; it is an illustration of the route to market, not of any one store.
 */
export function PartnerMarquee() {
  return (
    <div className="coldshelf reveal" style={{ '--off': `url(${asset('/assets/img/shelf-off.webp')})`, '--on': `url(${asset('/assets/img/shelf-on.webp')})` } as React.CSSProperties}>
      <div className="sh-scroll" role="group" aria-label="Retail partners" tabIndex={0}>
        <div className="sh-cab">
          <img className="sh-off" src={asset('/assets/img/shelf-off.webp')} alt="Illustration of a chilled retail shelf stocked with Oribi lettuce, spinach and herb packs" width={2364} height={868} loading="lazy" decoding="async" />
          <ul className="sh-bays">
            {partners.map((p, i) => (
              <li className="sh-bay" key={p.name} style={{ '--i': i } as React.CSSProperties}>
                <i className="sh-lit" aria-hidden="true" />
                <span className="sh-sign"><img src={asset(p.src)} alt={p.name} loading="lazy" decoding="async" /></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="sh-note">Pack photographs are real; the shelf is an illustration.</p>
    </div>
  );
}
