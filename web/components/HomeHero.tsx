import type { ReactNode } from 'react';
import { asset } from '@/lib/site';

/**
 * The opening of the home page: the words in the middle of the window and, behind and under them, the farm at Okahandja
 * drawn across its whole width. The drawing's edges and its top run out to white, so it has no frame and no visible end. Phones get
 * the farm itself, cut from the same drawing. Styles: "Home" in styles/masthead.css; its movement: styles/motion.css.
 */
export function HomeHero({ label, title, lede, actions }: { label: ReactNode; title: ReactNode; lede: ReactNode; actions: ReactNode }) {
  const file = (n: string) => asset(`/assets/img/farm-drawing${n}`);
  const phone = { media: '(max-width: 860px)', width: 1380, height: 1412 };
  return (
    <section className="masthead masthead-home">
      <div className="hh-words">
        <p className="mh-label">{label}</p>
        <h1>{title}</h1>
        <p className="mh-lede">{lede}</p>
        <div className="mh-actions">{actions}</div>
      </div>
      <picture className="hh-farm">
        <source {...phone} type="image/avif" srcSet={file('-phone.avif')} />
        <source {...phone} srcSet={file('-phone.webp')} />
        <source type="image/avif" srcSet={`${file('-1672.avif')} 1672w, ${file('-2200.avif')} 2200w, ${file('-2800.avif')} 2800w`} sizes="min(112vw, 2400px)" />
        <img
          src={file('.webp')}
          width={1672}
          height={941}
          alt="Drawing of the Okahandja farm from the air: the greenhouse bays, the net house, the seedling house and the solar field, with bushveld around them"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
    </section>
  );
}
