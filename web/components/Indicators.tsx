import type { CSSProperties, ReactNode } from 'react';

/**
 * Investors 03: the Namibia investment context as a grid of indicators, each with its headline figure, a small chart
 * where the figure is a share, the sentence that qualifies it and its sources. The figures and wording restate the
 * published sources already cited here; the charts only draw those figures (a hundred squares for a share, the
 * Agronomic Board's published steps for the local-share minimum).
 */
type Style = CSSProperties & Record<`--${string}`, string | number>;
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** A hundred squares: `on` filled, `part` outlined (the upper end of a range), the rest left pale. */
function Hundred({ on, part = 0, tone = 'green', label }: { on: number; part?: number; tone?: 'green' | 'ink'; label: string }) {
  return (
    <div className={`ind-hun ${tone}`} role="img" aria-label={label}>
      {Array.from({ length: 100 }, (_, i) => (
        <i key={i} className={i < on ? 'on' : i < on + part ? 'part' : undefined} style={{ '--i': i } as Style} />
      ))}
    </div>
  );
}

/** The local-share minimum, step by step: 5% in 2005 to 47% from 2019 (Namibian Agronomic Board). */
function MinimumLine() {
  const pts = [
    { x: '2005', v: 5, at: 0 },
    { x: '2012', v: 37.5, at: 50 },
    { x: '2014', v: 41.5, at: 64.3 },
    { x: '2016–18', v: 44, at: 78.6 },
    { x: '2019 on', v: 47, at: 100 },
  ];
  const W = 280, H = 96;
  const px = (at: number) => +((at / 100) * W).toFixed(1);
  const py = (v: number) => +(H - (v / 50) * H).toFixed(1);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${px(p.at)},${py(p.v)}`).join(' ');
  return (
    <div className="ind-line" role="img" aria-label="The minimum local share rose from 5% in 2005 to 47% from 2019">
      <div className="il-plot">
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            <linearGradient id="il-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c4ab82" stopOpacity="0.34" />
              <stop offset="1" stopColor="#c4ab82" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="il-area" d={`${d} L${W},${H} L0,${H} Z`} fill="url(#il-fill)" />
          <path className="il-base" d={`M0,${H} L${W},${H}`} />
          <path className="il-path" d={d} pathLength={1} />
        </svg>
        {pts.map((p, i) => (
          <span key={p.x} className={`il-pt${i === pts.length - 1 ? ' last' : ''}`} style={{ left: `${p.at}%`, top: `${(py(p.v) / H) * 100}%`, '--i': i } as Style} />
        ))}
      </div>
      <div className="il-axis" aria-hidden="true"><span>2005</span><span>2019 on</span></div>
    </div>
  );
}

function Card({ k, fig, note, viz, children, src, d = 0 }: { k: string; fig?: ReactNode; note?: ReactNode; viz?: ReactNode; children: ReactNode; src: ReactNode; d?: number }) {
  return (
    <article className="ind-card reveal" style={{ '--d': `${d}s` } as Style}>
      <p className="ind-k">{k}</p>
      {fig && <p className="ind-fig">{fig}{note && <small>{note}</small>}</p>}
      {viz && <div className="ind-viz">{viz}</div>}
      <p className="ind-t">{children}</p>
      <p className="ind-src">{src}</p>
    </article>
  );
}

export function Indicators() {
  return (
    <div className="ind" data-deck="" data-deck-label="Namibia investment indicators">
      <Card k="Greenfield FDI performance" fig={<b>2<sup>nd</sup></b>} note="globally in 2026, relative to economy size" src={<a href="https://thebrief.com.na/2026/07/namibia-ranks-second-globally-for-greenfield-foreign-investment/" {...ext}>The Brief, reporting the index</a>}>
        Namibia ranked second globally in the 2026 fDi Intelligence index for greenfield FDI relative to economy size; this is a country-wide ranking, not an agribusiness ranking.
      </Card>
      <Card d={0.08} k="Agriculture’s contribution to GDP" fig={<b>4–5<span>%</span></b>} note="of GDP, by published estimate" viz={<><Hundred on={4} part={1} label="Agriculture is about 4 to 5% of GDP" /><small className="ind-key">Each square is 1% of GDP</small></>} src={<><a href="https://www.nhcdelhi.com/agricultural-sector/" {...ext}>Namibia High Commission</a> · <a href="https://www.trade.gov/country-commercial-guides/namibia-agricultural-sector" {...ext}>U.S. International Trade Administration</a></>}>
        Published estimates vary: Namibia’s High Commission reports around 5.1%; the U.S. International Trade Administration reported just over 4% over the five years to February&nbsp;2024, excluding fishing.
      </Card>
      <Card d={0.16} k="Market Share Promotion" fig={<b>47<span>%</span></b>} note="minimum local share, by value, per quarter" viz={<MinimumLine />} src={<a href="https://www.nab.com.na/horticulture/market-share-price/" {...ext}>Namibian Agronomic Board</a>}>
        The NAB’s 47% minimum is calculated by monetary value per quarter and is a prerequisite for unrestricted horticulture imports. It supports demand for local produce but does not guarantee a project-specific off-take agreement.
      </Card>
      <Card k="Import gaps" fig={<b>97<span>%</span></b>} note="of fruit consumed is imported" viz={<><Hundred on={97} tone="ink" label="About 97% of fruit consumed is imported" /><small className="ind-key">Each square is 1% of fruit consumed</small></>} src={<><a href="/projects#potato">Potato project</a> · <a href="https://thebrief.com.na/2026/02/namibia-imports-97-of-its-fruit-spends-n224m-annually-on-apples-bananas-and-citrus/" {...ext}>The Brief, citing the NAB</a></>}>
        Oribi estimates frozen-fries imports at about 4,800 tonnes a year, based on NAB data for 2023/24. The NAB has reported that about 97% of fruit consumed is imported.
      </Card>
      <Card d={0.08} k="Policy direction" fig={<b>2024</b>} note="Strategy for the Transformation of the Agri-Food Sector" src={<a href="https://www.nafsan.org/wp-content/uploads/2024/11/Final_MAWLR-STAS-Document-2024-web-quality.pdf" {...ext}>Government of Namibia, STAS (2024)</a>}>
        Namibia’s 2024 Strategy for the Transformation of the Agri-Food Sector sets objectives around investment, productivity, competitive value chains and food security.
      </Card>
      <Card d={0.16} k="Agricultural land and foreign investment" src={<a href="https://www.npc.gov.na/wp-content/uploads/2022/06/1995-Commercial-Land-Reform-Act.pdf" {...ext}>Act 6 of 1995</a>}>
        Namibia’s Agricultural (Commercial) Land Reform Act regulates acquisition of agricultural land by foreign nationals and certain long-term occupation rights. Requirements depend on the land and transaction structure; obtain current Namibian legal advice before structuring a purchase or lease.
      </Card>
    </div>
  );
}
