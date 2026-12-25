import { Portrait } from './Portrait';

/* The four principals behind Agtech Management Trust, the management collective, with the titles and draft biographies of
   the website guidance (November 2026). Titles and texts are pending each person's approval; the guidance adds the general
   manager and the on-site team below once photographs and consent are in. */
export const people = [
  {
    slug: 'ryno-postma',
    name: 'Ryno Postma',
    role: 'Co-founder and Group CEO',
    bio: 'Chartered accountant and valuation expert. Co-author of Aquanomics: Building a thriving aquaponic business. Leads strategy, finance and the development of new projects.',
  },
  {
    slug: 'willem-bodenstein',
    name: 'Willem Bodenstein',
    role: 'Chairman',
    bio: 'Head of Bravura Namibia, the Windhoek office of the Bravura advisory group. Leads structuring, governance and investor relationships.',
  },
  {
    slug: 'jan-conradie',
    name: 'Jan Conradie',
    role: 'Agronomy and operations',
    bio: 'Founder of Agricon Mushrooms in Okahandja and a Namibian Agronomic Board horticulture award winner in 2017. Trained in agriculture and aquaculture. Leads growing and technical decisions.',
  },
  {
    slug: 'stuart-batchelor',
    name: 'Stuart Batchelor',
    role: 'Energy adviser and trustee',
    bio: 'Director of SolarSaver, which finances and operates commercial solar systems in Namibia, South Africa and Botswana, including Oribi’s off-grid system.',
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
    <div className={bios ? 'team living has-bios' : 'team living'}>
      {people.map((p, i) => (
        <figure className="member reveal" key={p.slug} style={{ '--d': `${i * 0.08}s`, '--n': i }}>
          <Portrait slug={p.slug} name={p.name} role={p.role} index={String(i + 1).padStart(2, '0')} />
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
