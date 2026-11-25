import { asset } from '@/lib/site';

/** A portrait in layers: the studio colour, a soft Namib landscape behind it, and the person cut out in front, so each
    can move at its own depth. The people themselves are only ever moved as a whole, never altered. */
export function Portrait({ slug, name, role, index }: { slug: string; name: string; role: string; index?: string }) {
  return (
    <div className="portrait lp">
      <span className="lp-frame" aria-hidden="true"><i className="lp-land" style={{ backgroundImage: `url(${asset('/assets/img/scene/pan-15-900.webp')})` }} /><i className="lp-sun" /></span>
      <span className="lp-person"><img src={asset(`/assets/img/cut-${slug}.webp`)} alt={`Portrait of ${name}, ${role}`} width={820} height={983} loading="lazy" decoding="async" /></span>
      {index && <span className="idx" aria-hidden="true">{index}</span>}
    </div>
  );
}
