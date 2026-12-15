/* The road drawn to scale: 1,600 km from top to bottom, so Okahandja's 70 km is the first 4.4% of it. */
const STOPS = [
  { at: 13, k: 'Cost', h: 'Distance is priced in', p: 'Every kilometre shows up in the price on the shelf.' },
  { at: 38, k: 'Quality', h: 'Days lost on the way', p: 'A lettuce pack used to travel about 1,600 km to a Windhoek shelf, giving up days of shelf life in transit.' },
  { at: 66, k: 'Dependence', h: 'A supply chain run from across the border', p: 'Only about a third of formally marketed horticulture is grown in Namibia (Namibian Agronomic Board, via The Brief, Dec 2025).' },
];

/** Phones only. Scroll the distance: the reader travels the road from the Windhoek shelf to Johannesburg, with the kilometres
    counting beside them (lib/mobile.ts). Without the script the road, the places and the words are all there. */
export function Haul() {
  return (
    <div className="mx mx-haul" data-haul="1600">
      <p className="mxh-from"><b>Windhoek shelf</b></p>
      <div className="mxh-road">
        <i className="mxh-line" aria-hidden="true" /><i className="mxh-done" aria-hidden="true" />
        <div className="mxh-here" aria-hidden="true"><b data-km>0</b><small>km</small><i /></div>
        <div className="mxh-oka"><b>70 km: Okahandja.</b> Our farm.</div>
        {STOPS.map((s) => (
          <div className="mxh-stop" key={s.k} style={{ top: `${s.at}%` }}>
            <span>{s.k}</span><h3>{s.h}</h3><p>{s.p}</p>
          </div>
        ))}
        <div className="mxh-end"><b>About 1,600 km: Johannesburg.</b></div>
      </div>
    </div>
  );
}
