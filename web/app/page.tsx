import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { HomeHero } from '@/components/HomeHero';
import { NextUp } from '@/components/NextUp';
import { ProofStrip } from '@/components/ProofStrip';
import { ShelfNames } from '@/components/ShelfNames';
import { Routes } from '@/components/Routes';
import { asset } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/',
  title: 'Oribi | Food production and processing in Namibia that replaces imports',
  description:
    'Oribi builds and operates food production and processing in Namibia that replaces imports. Its first asset, outside Okahandja, supplies Namibia’s major retailers with lettuce and herbs every week of the year.',
});

/* The home page, top to bottom, as the website guidance sets it: hero, proof strip, what Oribi is, the flagship, how it
   works, produce, on shelf at, and the two contact routes. The "largest" claim appears once, in the hero, with its m². */

const areas: [string, string][] = [
  ['Hatchery', 'Our own red tilapia'],
  ['Seedling house', 'A weekly sowing programme'],
  ['Aquaponic greenhouse', '5,000 m²'],
  ['Net house', '4,500 m² of soil-grown herbs and leaves'],
  ['High-care packhouse', 'Washing, drying, packing, cold storage'],
  ['Solar', 'An off-grid system, with a backup generator'],
];

const loop: [string, string][] = [
  ['Fish', 'Tilapia provide the nutrient base.'],
  ['Nutrients', 'We measure the water and add precisely what each crop stage needs.'],
  ['Plants', 'Lettuce and herbs grow on floating rafts and clean the water for the fish.'],
  ['Pack', 'Washed, dried and packed in the high-care packhouse on the farm.'],
  ['Shelf', 'Kept cold all the way to the store.'],
];

const heads: [string, string, string][] = [
  ['variety-butter', 'Green Butter', 'A head of butter lettuce held up in the greenhouse, soft cupped leaves'],
  ['variety-batavia', 'Crisp', 'A crisp lettuce in the bed, upright leaves with ruffled edges'],
  ['variety-oak', 'Green Oak', 'A green oak leaf lettuce lifted from its raft, roots still on'],
  ['variety-lollo', 'Frilly', 'A frilly green lettuce held above the raft beds'],
  ['variety-red', 'Red lettuce', 'Red lettuce heads laid out on a white table at harvest'],
  ['variety-cos-top', 'Salad Cos', 'Salad cos lettuce from above, long upright leaves'],
  ['variety-butter-top', 'Green Butter, from above', 'Green butter lettuce heads from above, soft rosettes in the raft bed'],
  ['variety-frilly-top', 'Frilly, from above', 'Frilly lettuce from above, bright ruffled leaves'],
];

export default function Page() {
  return (
    <>
      <HomeHero
        label="Okahandja · Namibia"
        title={<>Proven in Namibia. <em>Built to repeat.</em></>}
        lede={<>Oribi builds and operates food production and processing in Namibia that replaces imports. Our first asset, outside Okahandja, is one of the largest commercial aquaponics facilities in Africa, with 9,500&nbsp;m² under&nbsp;cover.</>}
        actions={<><Link className="btn btn-primary" href="/flagship">See the flagship <Arrow /></Link> <Link className="btn btn-ghost" href="/supply#order">Supply enquiry</Link></>}
      />

      <ProofStrip />

      <section className="section hm-what" id="what">
        <div className="wrap split top">
          <div>
            <div className="sec-label reveal">What Oribi is</div>
            <h2 className="reveal">Grown in Namibia, <em>not trucked in.</em></h2>
          </div>
          <div className="hm-what-text">
            <p className="lead reveal">Oribi is a collective of investors and operators building Namibia’s capacity to grow and process its own food.</p>
            <p className="reveal" style={{ '--d': '.06s' } as React.CSSProperties}>Producing and processing locally shortens the chain, cuts transport and lowers the cost that reaches the shelf.</p>
            <p className="reveal" style={{ '--d': '.12s' } as React.CSSProperties}>Our first asset, outside Okahandja, supplies Namibia’s major retailers every week of the year.</p>
            <p className="hm-pipe reveal" style={{ '--d': '.18s' } as React.CSSProperties}>Further projects are in development. <Link className="clink" href="/contact#partnerships"><span>Talk to us</span><Arrow /></Link></p>
          </div>
        </div>
      </section>

      <section className="section hm-flag" id="flagship">
        <div className="wrap">
          <div className="sec-label reveal">The flagship</div>
          <div className="p-head">
            <h2 className="reveal">Oribi Aquaponics, <em>Okahandja.</em></h2>
            <p className="reveal" style={{ '--d': '.08s' } as React.CSSProperties}>One site, 70&nbsp;km north of Windhoek. Hatchery, seedlings, greenhouse, herb fields and packhouse, powered by its own off-grid solar system and run on data from seed to shelf.</p>
          </div>
          <div className="hm-flag-grid">
            <figure className="hm-aerial reveal-img">
              <img src={asset('/assets/img/farm-aerial.webp')} srcSet={`${asset('/assets/img/farm-aerial-900.webp')} 900w, ${asset('/assets/img/farm-aerial.webp')} 2000w`} sizes="(max-width: 860px) 100vw, 62vw" width={2000} height={1125} alt="The Okahandja farm from the air: the white tunnels of the aquaponic greenhouse, the green net house behind them and the bushveld around the site" loading="lazy" decoding="async" />
              <figcaption>The farm from the air, outside Okahandja</figcaption>
            </figure>
            <ol className="hm-areas" aria-label="The site, by area">
              {areas.map(([name, line], i) => (
                <li key={name} className="reveal" style={{ '--d': `${i * 0.05}s` } as React.CSSProperties}>
                  <span className="hm-n">{String(i + 1).padStart(2, '0')}</span>
                  <b>{name}</b>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="reveal hm-more"><Link className="btn btn-primary" href="/flagship">See the flagship <Arrow /></Link></p>
        </div>
      </section>

      <section className="section hm-how" id="how">
        <div className="wrap">
          <div className="hm-how-grid">
            <figure className="hm-roots reveal-img">
              <img src={asset('/assets/img/cos-roots.webp')} srcSet={`${asset('/assets/img/cos-roots-900.webp')} 540w, ${asset('/assets/img/cos-roots.webp')} 900w`} sizes="(max-width: 860px) 100vw, 34vw" alt="A cos lettuce lifted from the raft, its long white roots grown in water" loading="lazy" decoding="async" />
              <figcaption>Clean white roots, grown in water</figcaption>
            </figure>
            <div>
              <div className="sec-label reveal">How it works</div>
              <h2 className="reveal">Fish, nutrients, plants, <em>pack, shelf.</em></h2>
              <p className="lead reveal" style={{ '--d': '.06s' } as React.CSSProperties}>Fish provide the nutrient base. We measure the water, add precisely what each crop stage needs, and recirculate it. The plants clean the water for the fish.</p>
              <ol className="hm-loop reveal" aria-label="How it works, in five steps">
                {loop.map(([name, line], i) => (
                  <li key={name} className={i < 3 ? 'in' : 'out'}>
                    <span className="hm-n">{String(i + 1).padStart(2, '0')}</span>
                    <b>{name}</b>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
              <p className="hm-loop-note reveal">The water goes round, from the plants back to the fish. Only the produce leaves the loop.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section hm-produce" id="produce">
        <div className="wrap">
          <div className="sec-label reveal">Produce</div>
          <div className="p-head">
            <h2 className="reveal">Lettuce, herbs, celery, leeks <em>and spring onions.</em></h2>
            <p className="reveal" style={{ '--d': '.08s' } as React.CSSProperties}>Washed, dried and packed on the farm. Ready to eat.</p>
          </div>
          <ul className="hm-heads" aria-label="Lettuce, head by head">
            {heads.map(([file, name, alt], i) => (
              <li key={file} className="reveal" style={{ '--d': `${(i % 4) * 0.05}s` } as React.CSSProperties}>
                <Link href="/produce#heads">
                  <span className="hm-head-pic"><img src={asset(`/assets/img/${file}.webp`)} alt={alt} width={900} height={900} loading="lazy" decoding="async" /></span>
                  <span className="hm-head-name">{name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="reveal hm-more"><Link className="clink" href="/produce"><span>See the whole range</span><Arrow /></Link></p>
        </div>
      </section>

      <ShelfNames />

      <Routes />

      <NextUp href="/flagship" title="The flagship, in detail: the site, water, energy and data" />
    </>
  );
}
