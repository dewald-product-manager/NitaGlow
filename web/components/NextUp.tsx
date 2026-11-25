import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';

/* Every page closes with a link to the next chapter, then an accordion of the farm in seven frames.
   Each page starts the sequence on a different photograph, so no two pages end the same way. */
const SEQ = [1, 11, 2, 13, 3, 14, 6, 12, 7, 15, 8, 4, 9, 16, 10, 5];
const COUNT = SEQ.length;
const pad = (n: number) => String(n).padStart(2, '0');

/* the chapters in reading order: the closing strip shows which one comes next */
const CHAPTERS = ['/', '/about', '/projects', '/flagship', '/market', '/investors', '/resources', '/contact'];

const FRAMES = [
  { img: 'beds-wide', title: 'Greens', note: 'Lettuce in raft beds under the greenhouse roof.', pos: '50% 50%', w: 1200, h: 675 },
  { img: 'cos-roots', title: 'Roots', note: 'Cos lettuce, roots straight into the water.', pos: '50% 40%', w: 540, h: 1200 },
  { img: 'tilapia-school', title: 'Fish', note: 'Tilapia feed the plants through the same water.', pos: '50% 50%', w: 1200, h: 800 },
  { img: 'herbs-shelf', title: 'Herbs', note: 'Fresh herbs, cut and packed to order.', pos: '50% 50%', w: 1200, h: 900 },
  { img: 'harvest-crates', title: 'Harvest', note: 'Crates leave the farm the day they are cut.', pos: '50% 50%', w: 1200, h: 900 },
  { img: 'batch-portrait', title: 'Growers', note: 'Every batch is signed for by the grower.', pos: '50% 12%', w: 800, h: 1200 },
  { img: 'farm-illustration', title: 'The farm', note: 'Okahandja from the air: bays, water, packhouse, solar.', pos: '50% 50%', w: 1200, h: 629 },
] as const;

export function NextUp({ href, title }: { href: string; title: string; land?: string }) {
  const chapter = CHAPTERS.indexOf(href);
  const start = [...href].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) % COUNT;
  const peek = SEQ[start % COUNT];
  const first = start % FRAMES.length;
  const order = [...FRAMES.slice(first), ...FRAMES.slice(0, first)];
  return (
    <>
      <section className="next-up" data-nextup>
        <Link className="wrap" href={href}>
          {chapter >= 0 ? (
            <span className="nu-num" aria-hidden="true">
              <b>{pad(chapter + 1)}</b>
              <i>/ {pad(CHAPTERS.length)}</i>
            </span>
          ) : null}
          <span className="eyebrow-n">Next chapter</span>
          <strong className="nu-title">{title}</strong>
          <span className="go" aria-hidden="true">
            <svg className="nu-ring" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" pathLength="1" />
            </svg>
            <span className="go-a"><Arrow /></span>
            <span className="go-b"><Arrow /></span>
          </span>
          <span className="nu-peek" aria-hidden="true">
            <img src={asset(`/assets/img/strip-${pad(peek)}.webp`)} alt="" width={320} height={400} loading="lazy" decoding="async" />
          </span>
        </Link>
      </section>
      <section className="fx" data-reel aria-label="The Okahandja farm in seven frames">
        <div className="wrap fx-head">
          <span className="fx-eyebrow">The farm, up close</span>
          <span className="fx-count" aria-hidden="true"><b data-fx-count>01</b> / {pad(order.length)}</span>
        </div>
        <ul className="fx-row">
          {order.map((f, i) => (
            <li key={f.img}>
              <button className="fx-p" type="button" aria-expanded={i === 0} aria-label={`${f.title}. ${f.note}`}>
                <img
                  src={asset(`/assets/img/${f.img}-900.webp`)}
                  alt=""
                  width={f.w}
                  height={f.h}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{ objectPosition: f.pos }}
                />
                <span className="fx-shade" />
                <span className="fx-vert"><b>{pad(i + 1)}</b><em>{f.title}</em></span>
                <span className="fx-full">
                  <b>{pad(i + 1)}</b>
                  <strong>{f.title}</strong>
                  <span>{f.note}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="wrap"><div className="fx-bar" aria-hidden="true"><i /></div></div>
      </section>
    </>
  );
}
