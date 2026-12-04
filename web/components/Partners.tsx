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
                <span className="sh-sign"><img src={asset(p.src)} alt={p.name} decoding="async" /></span>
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

/* where each bay's light box falls in the warm room picture, in % of the picture */
const SHELF_X = [21.214, 35.413, 49.613, 63.812];

/* where each bay starts in the tall fridge picture, in % of its height */
const TALL_TOP = [2.502, 25.647, 48.792, 71.937];

const points = [
  { label: 'Supports local supply', icon: <path d="M12 21v-9M12 12C12 7 8 5 4 5c0 4 3 7 8 7zM12 14c0-4 3-6 8-6 0 4-3 7-8 6" /> },
  { label: 'Builds retail capacity', icon: <path d="M5 20v-6h3v6M10.5 20V9h3v11M16 20v-8h3v8M4 20h16" /> },
  { label: 'Drives import substitution', icon: <path d="M12 4a8 8 0 1 0 8 8M12 8v8M8 12h8M17 3v4M15 5h4" /> },
];

/**
 * "Namibian shelves": the whole section is the room. The headline, the line beside it and the three points are live
 * text laid over a picture with the writing taken out; the retailers' real logos sit in the light boxes. On narrow
 * screens the text stacks above the room, and the room scrolls sideways.
 */
export function ShelvesSpread() {
  return (
    <section className="shelves" id="shelves" aria-labelledby="partners-h">
      <div className="shl-copy">
        <p className="shl-eyebrow reveal">Local retail, lasting impact</p>
        <h2 className="reveal" id="partners-h"><em>Namibian shelves.</em></h2>
        <p className="shl-lede reveal" style={{ '--d': '.08s' } as React.CSSProperties}>A route to market for established Namibian retailers and wholesalers. This route to market is the operating proof behind Oribi&apos;s next import-substitution projects.</p>
        <ul className="shl-points reveal" style={{ '--d': '.14s' } as React.CSSProperties}>
          {points.map((pt) => (
            <li key={pt.label}>
              <span className="shl-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{pt.icon}</svg></span>
              <span>{pt.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* wide screens: the room, four bays side by side */}
      <div className="shl-stage coldshelf gallery">
        <div className="sh-scroll" role="group" aria-label="Retail partners" tabIndex={0}>
          <div className="sh-cab gl-room shl-cab">
            <img
              className="sh-off"
              src={asset('/assets/img/shelves-room.webp')}
              srcSet={`${asset('/assets/img/shelves-room-1100.webp')} 1100w, ${asset('/assets/img/shelves-room.webp')} 2400w`}
              sizes="100vw"
              alt="Illustration of a gallery wall with an oak-framed, LED-lit shelf stocked with Oribi lettuce, spinach and herb packs"
              width={2400}
              height={1646}
              loading="lazy"
              decoding="async"
            />
            <ul className="sh-bays">
              {partners.map((p, i) => (
                <li className="sh-bay" key={p.name} style={{ '--x': `${SHELF_X[i]}%` } as React.CSSProperties}>
                  <i className="sh-lit" aria-hidden="true" />
                  <span className="sh-sign"><img src={asset(p.src)} alt={p.name} decoding="async" /></span>
                </li>
              ))}
            </ul>
            <i className="gl-sheen" aria-hidden="true" />
          </div>
        </div>
        <p className="sh-note">Pack photographs are real; the gallery is an illustration.</p>
      </div>

      {/* phones: one tall, freestanding fridge, the four retailers stacked from top to bottom */}
      <div className="shl-m coldshelf gallery" role="group" aria-label="Retail partners">
        <div className="shl-tall">
          <img
            className="sh-off"
            src={asset('/assets/img/shelves-tall.webp')}
            srcSet={`${asset('/assets/img/shelves-tall-600.webp')} 600w, ${asset('/assets/img/shelves-tall.webp')} 1000w`}
            sizes="100vw"
            alt="Illustration of one tall, oak-framed, LED-lit fridge stocked with Oribi lettuce, spinach and herb packs"
            width={1000}
            height={4636}
            loading="lazy"
            decoding="async"
          />
          <ul className="sh-bays">
            {partners.map((p, i) => (
              <li className="sh-bay" key={p.name} style={{ '--t': `${TALL_TOP[i]}%` } as React.CSSProperties}>
                <i className="sh-lit" aria-hidden="true" />
                <span className="sh-sign"><img src={asset(p.src)} alt={p.name} decoding="async" /></span>
              </li>
            ))}
          </ul>
        </div>
        <p className="sh-note">Pack photographs are real; the gallery is an illustration.</p>
      </div>
    </section>
  );
}
