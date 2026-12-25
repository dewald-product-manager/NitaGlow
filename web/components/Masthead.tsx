import type { ReactNode } from 'react';
import { asset } from '@/lib/site';

/**
 * The opening of every page: the words on the left, one photograph in a square frame on the right, both held to the
 * same column as the header. All of its styles are in styles/masthead.css and nowhere else.
 */
const PHOTOS = {
  aerial: { src: 'farm-aerial', w: 2000, h: 1125, small: 1200, pos: '58% 50%', alt: 'Aerial view of the Oribi greenhouse bays outside Okahandja' },
  bays: { src: 'hero-still', w: 1920, h: 1080, small: 960, suffix: '-960', pos: '54% 50%', alt: 'The Okahandja farm from the air: greenhouse bays, the herb net house and the bushveld around them' },
  team: { src: 'team-hairnets', w: 1920, h: 1280, small: 1200, pos: '64% 50%', alt: 'Two people at work among the lettuce beds in the greenhouse' },
  hands: { src: 'hands-red', w: 1920, h: 1280, small: 1200, pos: '52% 50%', alt: 'Hands setting red lettuce seedlings into the growing rafts' },
  fish: { src: 'tilapia-hands', w: 2000, h: 1600, small: 1200, pos: '46% 50%', alt: 'A tilapia held in two hands' },
  shelf: { src: 'herbs-shelf', w: 1620, h: 1215, small: 900, pos: '50% 50%', alt: 'Packed herbs kept chilled for the journey to store shelves' },
  potatoes: { src: 'potato-hydroponic', w: 1448, h: 1086, small: 900, pos: '30% 50%', alt: 'Potato tubers forming on the hanging roots of plants grown hydroponically' },
  harvest: { src: 'harvest-crates', w: 1920, h: 1440, small: 900, pos: '50% 50%', alt: 'Crates of freshly cut lettuce at the farm packhouse' },
  raft: { src: 'raft-red', w: 1920, h: 1280, small: 1200, pos: '60% 50%', alt: 'A raft of red oak lettuce seedlings in the greenhouse' },
  leeks: { src: 'leeks', w: 1920, h: 1080, small: 900, pos: '60% 50%', alt: 'Leeks growing in the aquaponic greenhouse' },
} as const;

export type MastheadPhoto = keyof typeof PHOTOS | { src: string; alt: string; w: number; h: number; small: number; pos?: string };

type Props = {
  /** the small line above the headline */
  label: ReactNode;
  title: ReactNode;
  /** the paragraph under the headline */
  lede?: ReactNode;
  /** buttons */
  actions?: ReactNode;
  /** a source, a date line or anything else small that belongs under the paragraph */
  note?: ReactNode;
  photo?: MastheadPhoto;
  /** the home page sets its headline a size larger */
  home?: boolean;
  /** a row of figures across the foot */
  children?: ReactNode;
};

function Photo({ photo }: { photo: MastheadPhoto }) {
  const p = typeof photo === 'string' ? PHOTOS[photo] : photo;
  const small = 'suffix' in p ? p.suffix : '-900';
  const file = (s = '') => asset(`/assets/img/${p.src}${s}.webp`);
  /* the frame is square, so a wide photograph is drawn wider than the frame: `sizes` allows for it */
  const across = Math.ceil(550 * Math.max(1, p.w / p.h));
  return (
    <div className="mh-photo">
      <img
        src={file()}
        srcSet={`${file(small)} ${p.small}w, ${file()} ${p.w}w`}
        sizes={`(max-width: 860px) 100vw, ${across}px`}
        width={p.w}
        height={p.h}
        alt={p.alt}
        style={{ objectPosition: p.pos }}
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}

export function Masthead({ label, title, lede, actions, note, photo, home = false, children }: Props) {
  return (
    <section className={`masthead${home ? ' masthead-home' : ''}${photo ? '' : ' masthead-plain'}`}>
      <div className="mh-grid">
        <div className="mh-copy">
          <div className="mh-head">
            <p className="mh-label">{label}</p>
            <h1>{title}</h1>
          </div>
          <div className="mh-foot">
            {lede && <p className="mh-lede">{lede}</p>}
            {note && <p className="mh-note">{note}</p>}
            {actions && <div className="mh-actions">{actions}</div>}
          </div>
        </div>
        {photo && <Photo photo={photo} />}
        {children}
      </div>
    </section>
  );
}

/** Figures across the foot of a masthead: a label over each figure, all on one baseline. */
export function MastheadStats({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="mh-stats">
      {items.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
