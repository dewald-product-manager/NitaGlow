import { asset } from '@/lib/site';

/** Two journeys to the same shelf, drawn to scale: about 1,600 km by road against 70 km. */
export function Distance() {
  const routes = [
    { cls: 'far', place: 'Imported', from: 'Johannesburg, by road', km: 1600, kmLabel: 'about 1,600 km', start: '0%', t: '3.4s' },
    { cls: 'near', place: 'Oribi', from: 'Okahandja', km: 70, kmLabel: '70 km', start: '95.6%', t: '0.7s' },
  ];
  const ticks = Array.from({ length: 8 }, (_, i) => `${(i + 1) * 12.5}%`);
  return (
    <div className="distance reveal">
      <div className="dist-top">
        <span className="k">To a Windhoek shelf</span>
        <span className="dist-chip">Drawn to scale</span>
      </div>
      <div className="dist-proof">
        <img src={asset('/assets/img/oribi-pillow-packs.webp')} alt="Oribi lettuce and spinach packs" width={1000} height={750} loading="lazy" decoding="async" />
        <span><small>Grown and packed locally</small><b>Okahandja, Namibia</b></span>
      </div>
      <div className="dist-ratio">
        <div className="num">
          <span data-count="23">23</span>
          <small>×</small>
        </div>
        <p>closer to the shelf than produce trucked in from Johannesburg</p>
      </div>
      {routes.map((r) => (
        <div className={`dist-route ${r.cls}`} key={r.cls}>
          <div className="dist-head">
            <span><b>{r.place}</b> · {r.from}</span>
            <strong>{r.kmLabel}</strong>
          </div>
          <div className="dist-line" style={{ '--from': r.start, '--t': r.t }} aria-hidden="true">
            <i className="track" />
            {r.cls === 'far' && ticks.map((l) => <i className="tick" key={l} style={{ left: l }} />)}
            <i className="start" />
            <i className="trail" />
            <span className="truck" aria-hidden="true"><svg viewBox="0 0 32 20"><path d="M2 3h17v12H2zM19 7h6l5 5v3H19z" /><circle cx="8" cy="16" r="2.5" /><circle cx="25" cy="16" r="2.5" /></svg></span>
            <i className="end" />
          </div>
        </div>
      ))}
      <div className="dist-legend"><span className="pin" aria-hidden="true" />Windhoek shelf</div>
      <p className="note">Distances as given by Oribi in trade press, November 2025.</p>
    </div>
  );
}
