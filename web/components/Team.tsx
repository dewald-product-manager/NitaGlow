import { asset } from '@/lib/site';

export const people = [
  {
    slug: 'willem-bodenstein',
    name: 'Willem Bodenstein',
    role: 'Chairman',
    bio: 'Heads Bravura Namibia, the Windhoek office of the Bravura advisory group. Leads structuring, governance and investor relationships.',
  },
  {
    slug: 'ryno-postma',
    name: 'Ryno Postma',
    role: 'Oribi CEO',
    bio: 'Chartered accountant and valuation expert, and co-author of Aquanomics: Building a thriving aquaponic business. Leads strategy, finance and new projects.',
  },
  {
    slug: 'ian-matthews',
    name: 'Ian Matthews',
    role: 'Business Developer',
    bio: 'Chartered accountant, co-founder of the Bravura Group and its head of business development. Has founded or co-founded several businesses, including SolarSaver. Brought together the investors and the structure behind Oribi.',
  },
  {
    slug: 'stuart-batchelor',
    name: 'Stuart Batchelor',
    role: 'Energy partner',
    bio: 'Director of SolarSaver, which finances and operates commercial solar systems in Namibia, South Africa and Botswana, including the system that powers the farm. Leads the energy partnership.',
  },
  {
    slug: 'jan-conradie',
    name: 'Jan Conradie',
    role: 'Agronomy and technical lead',
    bio: 'Founder of Agricon Mushrooms in Okahandja and a Namibian Agronomic Board horticulture award winner, trained in agriculture and aquaculture. Leads growing and technical decisions.',
  },
] as { slug: string; name: string; role: string; bio: string }[];

/* "co-founder" must never split across two lines: a non-breaking hyphen keeps it whole (the wording is unchanged) */
export const tidy = (text: string) => text.replace(/\bco-/g, 'co\u2011');

/* the first sentence is set as a standfirst; the text itself is not changed */
const lead = (text: string): [string, string] => {
  const m = text.match(/^(.+?\.)\s+(.*)$/);
  return m ? [m[1], m[2]] : [text, ''];
};

export function Team({ bios = true }: { bios?: boolean }) {
  return (
    <div className={bios ? 'team has-bios' : 'team'}>
      {people.map((p, i) => (
        <figure className="member reveal" key={p.slug} style={{ '--d': `${i * 0.08}s` }}>
          <div className="portrait">
            <span className="idx" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <img src={asset(`/assets/img/team-${p.slug}.webp`)} alt={`Portrait of ${p.name}, ${p.role}`} width={820} height={983} loading="lazy" decoding="async" />
          </div>
          <figcaption className="body">
            <span className="role">{p.role}</span>
            <h3>{p.name}</h3>
            {bios && <p><span className="sf">{tidy(lead(p.bio)[0])}</span>{lead(p.bio)[1] && ' '}{tidy(lead(p.bio)[1])}</p>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
