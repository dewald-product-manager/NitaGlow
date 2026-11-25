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

/* where each bay's light box falls in the rendered room, in % of the picture */
const SIGN_X = [18.684, 34.462, 50.24, 66.018];

/**
 * The partners as an installation in a gallery: a tall oak-framed cabinet against a travertine wall, five LED-lit
 * shelves of photographs of the real Oribi packs, with each retailer's logo in the light box above its bay. The room
 * tilts gently with the scroll, every bay's lights come on as the reader reaches it, and a bay brightens on hover.
 * The same range is shown in every bay; it is an illustration of the route to market, not of any one store.
 */
export function PartnerMarquee() {
  return (
    <div className="coldshelf gallery reveal">
      <div className="sh-scroll" role="group" aria-label="Retail partners" tabIndex={0}>
        <div className="sh-cab gl-room">
          <img
            className="sh-off"
            src={asset('/assets/img/gal-room.webp')}
            srcSet={`${asset('/assets/img/gal-room-900.webp')} 900w, ${asset('/assets/img/gal-room.webp')} 1400w`}
            sizes="(max-width: 860px) 100vw, 1200px"
            alt="Illustration of a gallery wall with an oak-framed, LED-lit shelf stocked with Oribi lettuce, spinach and herb packs"
            width={1400}
            height={979}
            loading="lazy"
            decoding="async"
          />
          <ul className="sh-bays">
            {partners.map((p, i) => (
              <li className="sh-bay" key={p.name} style={{ '--x': `${SIGN_X[i]}%` } as React.CSSProperties}>
                <i className="sh-lit" aria-hidden="true" />
                <span className="sh-sign"><img src={asset(p.src)} alt={p.name} loading="lazy" decoding="async" /></span>
              </li>
            ))}
          </ul>
          <i className="gl-sheen" aria-hidden="true" />
        </div>
      </div>
      <p className="sh-note">Pack photographs are real; the gallery is an illustration.</p>
    </div>
  );
}
