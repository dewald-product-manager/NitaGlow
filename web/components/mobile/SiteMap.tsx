import { asset } from '@/lib/site';

/* where each card in the row below takes the picture: [x %, y %, zoom]. The hatchery is not marked on the drawing, so its
   card shows the whole site. These are places on the whole drawing; the wide map crops it, so its pins differ. */
const VIEWS = [[58, 50, 1], [52.9, 71.5, 2.2], [72.9, 50, 1.6], [56.8, 29, 2], [55.6, 43, 2.5], [36.5, 53, 2]];

/** Phones only. The drawing of the farm, flown from building to building by swiping the cards under it (lib/mobile.ts). */
export function SiteMap() {
  return (
    <div className="mx mx-map" data-map={JSON.stringify(VIEWS)} data-by=".facilities">
      <div className="mxm-in">
        <img src={asset('/assets/img/farm-illustration.webp')} alt="Illustration of the Okahandja farm from the air" width={1912} height={823} loading="lazy" decoding="async" />
        {VIEWS.slice(1).map(([x, y], i) => <i key={i} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true" />)}
      </div>
    </div>
  );
}
