import { ArrowOut } from './Arrow';
import { asset } from '@/lib/site';

export const coverage = [
  {
    pub: 'HortiDaily',
    when: 'November 2025',
    title: 'Namibian aquaponics group geared for regional expansion',
    url: 'https://www.hortidaily.com/article/9786653/namibian-aquaponics-group-geared-for-regional-expansion',
    img: '/assets/img/press-hortidaily.webp',
    alt: 'The Oribi team in the greenhouse with a freshly harvested butter lettuce',
  },
  {
    pub: 'The Namibian Farmer',
    when: 'October to December 2025 issue',
    title: 'Oribi Aquaponics scales up for regional market dominance',
    url: 'https://namibianfarming.com/oribi-aquaponics-scales-up-for-regional-market-dominance/',
    img: '/assets/img/press-namibian-farmer.webp',
    alt: 'Aerial view of the Oribi greenhouse bays outside Okahandja',
  },
  {
    pub: 'ProAgri',
    when: 'Feature',
    title: 'Growing beyond borders: Namibia’s Oribi Aquaponics takes its next leap',
    url: 'https://www.proagrimedia.com/innovation/growing-beyond-borders-namibias-oribi-aquaponics-takes-its-next-leap/',
    img: '/assets/img/press-proagri.webp',
    alt: 'Rows of butter lettuce growing in the Oribi greenhouse',
  },
  {
    pub: 'HortiDaily and FreshPlaza',
    when: 'Report',
    title: 'Aquaponics lettuce grower supplies major retailer in Namibia',
    url: 'https://www.hortidaily.com/article/9576879/aquaponics-lettuce-grower-supplies-major-retailer-in-namibia/',
    img: '/assets/img/press-freshplaza.webp',
    alt: 'Two Oribi team members bunching spring onions beside a seedling raft',
  },
];

export function PressList({ limit, cols }: { limit?: number; cols?: 2 | 3 | 4 }) {
  const items = limit ? coverage.slice(0, limit) : coverage;
  const n = cols ?? (items.length % 3 === 0 ? 3 : 2);
  return (
    <ul className={`press press-${n} rail`}>
      {items.map((c, i) => (
        <li key={c.url} className="reveal" style={{ '--d': `${i * 0.08}s` }}>
          <a className="press-card has-thumb" href={c.url} target="_blank" rel="noopener">
            <span className="pc-thumb">
              <img src={asset(c.img)} alt={c.alt} loading="lazy" decoding="async" width={1200} height={750} />
            </span>
            <span className="pc-top">
              <span className="pub">{c.pub}</span>
              <span className="go" aria-hidden="true">
                <ArrowOut />
              </span>
            </span>
            <span className="ttl">{c.title}</span>
            <span className="pc-foot">
              <span className="pc-chip">{c.when}</span>
              <span className="pc-read">Read the article</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
