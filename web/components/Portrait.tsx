import { asset } from '@/lib/site';

/* What stands behind each person when they are chosen is drawn from what they do: the chairman a boardroom, the CEO
   the greenhouse, the business developer the farm from the air, the energy partner a solar field, the agronomist the
   roots in the water. The pictures speak for themselves, so they carry no captions. */

/** A portrait in layers: the studio colour, the person's own backdrop, and the person cut out in front, so each can move
    at its own depth. The people themselves are only ever moved as a whole, never altered. */
export function Portrait({ slug, name, role, index }: { slug: string; name: string; role: string; index?: string }) {
  return (
    <div className="portrait lp">
      <span className="lp-frame" aria-hidden="true">
        <i className="lp-land" style={{ backgroundImage: `url(${asset(`/assets/img/bg-${slug}.webp`)})` }} />
        <i className="lp-sun" />
      </span>
      <span className="lp-person"><img src={asset(`/assets/img/cut-${slug}.webp`)} alt={`Portrait of ${name}, ${role}`} width={820} height={983} loading="lazy" decoding="async" /></span>
      {index && <span className="idx" aria-hidden="true">{index}</span>}
    </div>
  );
}
