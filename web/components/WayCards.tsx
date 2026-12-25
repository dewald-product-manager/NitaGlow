import type { ReactNode } from 'react';
import { asset } from '@/lib/site';
import { MilestoneIcon } from './MilestoneIcon';
import type { NavIconName } from './NavIcon';

export type Way = {
  key: string;
  icon: NavIconName;
  name: string;
  img: string;
  alt: string;
  /** what each side brings: a short label and a sentence */
  rows: readonly (readonly [string, string])[];
  note?: string;
  cta: ReactNode;
};

/**
 * The ways to work with Oribi, set like "The proof" on the home page: a photograph beside the words. On wide screens the
 * heading (children), the cards and the counter are held together as one screen while the scroll slides the row;
 * initProofCarousel in lib/journey.ts runs every [data-pcar] on a page.
 */
export function WayCards({ ways, label, children }: { ways: readonly Way[]; label: string; children: ReactNode }) {
  return (
    <div className="pcar pk-car" data-pcar>
      <div className="pc-pin">
        {children}
        <div className="pc-track" data-deck="" data-deck-label={label}>
          {ways.map((w, i) => (
            <article key={w.key} className={`pc-card${i === 0 ? ' on' : ''}`} data-i={i} aria-label={`${i + 1} of ${ways.length}: ${w.name}`}>
              <figure className="pc-img">
                <img src={asset(`/assets/img/${w.img}-900.webp`)} srcSet={`${asset(`/assets/img/${w.img}-900.webp`)} 900w, ${asset(`/assets/img/${w.img}.webp`)} 1920w`} sizes="(min-width: 861px) 40vw, 100vw" alt={w.alt} loading="lazy" decoding="async" />
              </figure>
              <div className={`pc-body item${i === 0 ? ' on' : ''}`}>
                <div>
                  <span className="pk-k"><i>{String(i + 1).padStart(2, '0')}</i><span className="pk-ico" aria-hidden="true"><MilestoneIcon name={w.icon} size={36} /></span></span>
                  <h3 className="pk-name">{w.name}</h3>
                </div>
                <div className="pk-cols">
                  {w.rows.map(([k, text]) => <div key={k}><b>{k}</b><p>{text}</p></div>)}
                </div>
                <div className="pk-foot">
                  {w.note && <p className="pk-nda">{w.note}</p>}
                  {w.cta}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="pc-rail" aria-hidden="true"><span className="pc-n"><b>01</b> / {String(ways.length).padStart(2, '0')}</span><span className="pc-bar"><i /></span></div>
      </div>
    </div>
  );
}
