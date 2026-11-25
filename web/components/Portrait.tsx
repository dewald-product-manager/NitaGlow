import { asset } from '@/lib/site';

/* What stands behind each person when they are chosen, drawn from what they do:
   the chairman a boardroom, the CEO the greenhouse he runs the numbers for, the business developer the farm he helped
   bring together, seen from the air, the energy partner a solar field, the agronomist the roots in the water. */
export const backdrop: Record<string, string> = {
  'willem-bodenstein': 'Boardroom',
  'ryno-postma': 'The greenhouse at Okahandja',
  'ian-matthews': 'The farm from the air',
  'stuart-batchelor': 'A solar field',
  'jan-conradie': 'Roots in the water',
};

/** A portrait in layers: the studio colour, the person's own backdrop, and the person cut out in front, so each can move
    at its own depth. The people themselves are only ever moved as a whole, never altered. */
export function Portrait({ slug, name, role, index }: { slug: string; name: string; role: string; index?: string }) {
  return (
    <div className="portrait lp">
      <span className="lp-frame" aria-hidden="true">
        <i className="lp-land" style={{ backgroundImage: `url(${asset(`/assets/img/bg-${slug}.webp`)})` }} />
        <i className="lp-sun" />
        <em className="lp-tag">{backdrop[slug]}</em>
      </span>
      <span className="lp-person"><img src={asset(`/assets/img/cut-${slug}.webp`)} alt={`Portrait of ${name}, ${role}`} width={820} height={983} loading="lazy" decoding="async" /></span>
      {index && <span className="idx" aria-hidden="true">{index}</span>}
    </div>
  );
}
