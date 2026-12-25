import { asset } from '@/lib/site';
import { Band } from './Band';

/* The fish, as part of the project: the tilapia provide the nutrient base the greens grow on, and once they reach maturity they
   become fresh food for the people around the farm. Wording kept to what the farm does; no figures are claimed here. */
const STEPS = [
  { img: 'tilapia-underwater', k: 'In the tanks', h: 'The engine of the system', p: 'Tilapia grow in recirculating water and provide the nutrient base. We measure the water, add precisely what each crop stage needs, and recirculate it. The plants clean the water for the fish.' },
  { img: 'team-fish', w: [540, 900], pos: '50% 42%', k: 'At maturity', h: 'Grown, then harvested by hand', p: 'When the fish reach maturity they are taken from the tanks by the people who raised them.' },
  { img: 'tilapia-kitchen', k: 'On local tables', h: 'Fresh fish, close to home', p: 'Mature tilapia become a food source for the local community: fresh protein from a farm a short drive away.' },
];

export function FishStory() {
  return (
    <section className="section fs-sec" id="fish">
      <Band as="div" image="tilapia-surface.webp" alt="Tilapia rising to the surface of a tank">
        <div className="sec-label reveal">The fish</div>
        <h2 className="reveal">The nutrient base of the farm, <em>then food for the community.</em></h2>
        <p className="lead reveal">Tilapia are at the heart of the Okahandja system. They provide the nutrient base the greens grow on, and when they reach maturity they become a source of fresh, local food for the people around the farm.</p>
      </Band>
      <div className="wrap">
        <div className="fs-deck" data-deck="" data-deck-label="The fish, from the tanks to local tables">
        <ol className="fs-steps" data-deck-flat="">
          {STEPS.map((s, i) => (
            <li className="fs-step reveal" key={s.img} style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}>
              <figure className="fs-ph"><img src={asset(`/assets/img/${s.img}-900.webp`)} srcSet={`${asset(`/assets/img/${s.img}-900.webp`)} ${s.w?.[0] ?? 1200}w, ${asset(`/assets/img/${s.img}.webp`)} ${s.w?.[1] ?? 2400}w`} sizes="(max-width: 860px) 100vw, 34vw" alt="" loading="lazy" decoding="async" style={s.pos ? { objectPosition: s.pos } : undefined} /></figure>
              <span className="fs-k"><b>{String(i + 1).padStart(2, '0')}</b>{s.k}</span>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </li>
          ))}
        </ol>
        <div className="fs-community reveal">
          <figure><img src={asset('/assets/img/tilapia-harvest-900.webp')} srcSet={`${asset('/assets/img/tilapia-harvest-900.webp')} 1200w, ${asset('/assets/img/tilapia-harvest.webp')} 2400w`} sizes="(max-width: 860px) 100vw, 46vw" alt="Freshly harvested tilapia" loading="lazy" decoding="async" /></figure>
          <div>
            <span className="fs-k">The added benefit</span>
            <h3>Building <em>community life.</em></h3>
            <p>A farm that feeds the people around it does more than supply a shelf. Fresh fish from the farm puts food on local tables, and with it come work, skills and a reason to gather, the everyday life of a community built around a farm.</p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
