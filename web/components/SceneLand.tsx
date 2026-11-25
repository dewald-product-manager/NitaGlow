import { asset } from '@/lib/site';

/* The land behind "What is next": one view of a Namib clay pan below red dunes, rendered stage by stage. It starts
   cracked and dry under a clear sky, clouds build until the rain comes and the pan floods, heavy weather returns with
   bright days between, and it greens into an oasis where an oribi and a herd of gemsbok come to drink. These four
   stills cross-fade on their own; lib/scene.ts lays the living version over them. */
const STILLS = [0, 6, 13, 19];

export function Scene() {
  return (
    <div className="rm-scene" aria-hidden="true">
      <div className="rm-view" data-scene>
        {STILLS.map((n, i) => (
          <img
            key={n}
            src={asset(`/assets/img/scene/pan-${n}-900.webp`)}
            srcSet={`${asset(`/assets/img/scene/pan-${n}-900.webp`)} 900w, ${asset(`/assets/img/scene/pan-${n}.webp`)} 1600w`}
            sizes="(max-width: 860px) 100vw, 1200px"
            alt=""
            width={1600}
            height={1088}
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
