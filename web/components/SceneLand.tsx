import { asset } from '@/lib/site';

/* The land behind "What is next": one view of a Namib clay pan below red dunes, rendered in twelve stages. It starts
   cracked and dry with bare camel-thorns, floods as the pans do in a rare wet year, and greens into an oasis. The
   stages share one camera and one sun, so each simply fades in over the last as --pp (0 to 1) advances. */
const STAGES = 12;

export function Scene() {
  return (
    <div className="rm-scene" aria-hidden="true">
      <div className="rm-view">
        {Array.from({ length: STAGES }, (_, i) => (
          <img
            key={i}
            src={asset(`/assets/img/oasis-${i}-900.webp`)}
            srcSet={`${asset(`/assets/img/oasis-${i}-900.webp`)} 900w, ${asset(`/assets/img/oasis-${i}.webp`)} 1800w`}
            sizes="(max-width: 860px) 100vw, 1200px"
            alt=""
            width={1800}
            height={1224}
            loading="lazy"
            decoding="async"
            style={{ '--i': i } as React.CSSProperties}
          />
        ))}
      </div>
      <div className="rm-era">
        <span className="era-k">A changing landscape</span>
        <span className="era-l"><b data-e="0">The dry pan</b><b data-e="1">The water returns</b><b data-e="2">An oasis takes root</b></span>
        <span className="era-bar"><i /></span>
      </div>
    </div>
  );
}
