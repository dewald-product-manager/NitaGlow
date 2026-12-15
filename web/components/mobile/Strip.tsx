import { asset } from '@/lib/site';

/** Phones only. Two rows of photographs that slide past each other as the page moves. */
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
