import { asset } from '@/lib/site';

/* The land behind "What is next": one view of a Namib clay pan below red dunes, rendered stage by stage, from cracked
   and dry to an oasis. The four stills cross-fade with the scroll position (--pp, set by lib/journey.ts) and sit under
   a light cream wash, so the landscape stays a quiet backdrop to the steps. No live layer: nothing moves on its own. */
const STILLS = [0, 6, 13, 19];

export function Scene() {
  return (
    <div className="rm-scene" aria-hidden="true">
      <div className="rm-view">
        {STILLS.map((n, i) => (
          <img
            key={n}
            src={asset(`/assets/img/scene/pan-${n}-900.webp`)}
            srcSet={`${asset(`/assets/img/scene/pan-${n}-900.webp`)} 900w, ${asset(`/assets/img/scene/pan-${n}.webp`)} 1600w`}
            sizes="100vw"
            alt=""
            width={1600}
            height={1088}
            loading="lazy"
            decoding="async"
            style={{ '--i': i } as React.CSSProperties}
          />
        ))}
      </div>
      <div className="rm-wash" />
      <div className="rm-vig" />
      <div className="rm-era">
        <span className="era-k">A changing landscape</span>
        <span className="era-l"><b data-e="0">The dry pan</b><b data-e="1">The water returns</b><b data-e="2">An oasis takes root</b></span>
        <span className="era-bar"><i /></span>
      </div>
    </div>
  );
}
