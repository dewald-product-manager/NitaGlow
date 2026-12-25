import { asset } from '@/lib/site';

/** Two rows of photographs that slide past each other as the page moves, in place of the still set after them (styles/mobile/show.css, styles/motion.css).
    A wide window whose browser cannot tie movement to the scroll, or whose reader wants less motion, keeps the still set. */
export function Strip({ rows }: { rows: [string, string][][] }) {
  return (
    <div className="mx mx-strip">
      {rows.map((r, i) => (
        <div key={i} className="mxs-row">
          {r.map(([img, alt]) => <img key={img} src={asset(`/assets/img/${img}.webp`)} alt={alt} loading="lazy" decoding="async" />)}
        </div>
      ))}
    </div>
  );
}
