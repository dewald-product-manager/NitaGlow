import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import Link from 'next/link';
import { NextUp } from '@/components/NextUp';
import { Icon } from '@/components/Icon';
import { asset } from '@/lib/site';

export const metadata: Metadata = {
  title: "Produce: lettuce, herbs and greens | Oribi",
  description: "Washed, ready-to-eat pillow packs, fresh herbs, celery, leeks, spring onions and salad bowls, grown and packed in Namibia.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero has-img">
        <div className="bg" data-parallax="0.1"><img src={asset("/assets/img/raft-red.webp")} alt="A raft of red oak lettuce seedlings in the greenhouse" /></div>
        <div className="wrap">
          <div className="eyebrow reveal">Produce</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>Washed. Ready to eat. <em>Grown here.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>More than 20 lines of lettuce, herbs and greens, harvested, washed and packed on the farm, and on a shelf 70 km away instead of 1,600. Fresher when it arrives, and fresher for longer at home.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> The range</div>
          <div className="p-head" style={{ marginBottom: "clamp(36px,5vw,56px)" }}>
            <h2 className="reveal">Twenty lines, <em>one standard.</em></h2>
            <p className="reveal">Lettuce, spinach, herbs and greens, each grown to the same specification, cut and packed on the farm, and kept cold all the way to the shelf.</p>
          </div>
          <div className="prod-grid">
            <figure className="photo a px reveal-img">
              <img src={asset("/assets/img/beds-wide.webp")} alt="Rows of green and red lettuce under the greenhouse roof" loading="lazy" />
              <figcaption>Lettuce, by the bed</figcaption>
            </figure>
            <figure className="photo b px reveal-img" style={{ transitionDelay: ".1s" }}>
              <img src={asset("/assets/img/hands-red.webp")} alt="Hands planting a red lettuce seedling" loading="lazy" />
              <figcaption>Planted by hand</figcaption>
            </figure>
            <figure className="photo c px reveal-img">
              <img src={asset("/assets/img/raft-red.webp")} alt="A raft of red oak lettuce seedlings" loading="lazy" />
              <figcaption>Red oak</figcaption>
            </figure>
            <figure className="photo d px reveal-img" style={{ transitionDelay: ".1s" }}>
              <img src={asset("/assets/img/spring-onions.webp")} alt="Spring onions being bunched by hand at harvest" loading="lazy" />
              <figcaption>Spring onions</figcaption>
            </figure>
            <figure className="photo e px reveal-img" style={{ transitionDelay: ".2s" }}>
              <img src={asset("/assets/img/leeks.webp")} alt="Leeks growing in soil beds in the net house" loading="lazy" />
              <figcaption>Leeks</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section tint" id="heads">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> By the head</div>
          <div className="p-head">
            <h2 className="reveal">Picked at its best, <em>roots and all.</em></h2>
            <p className="reveal">Our lettuce grows in water on floating rafts, so each head lifts out whole and clean. These are the varieties as they leave the greenhouse, before washing and packing.</p>
          </div>
          <div className="varieties rail small">
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.00s" }}>
              <img src={asset("/assets/img/variety-butter.webp")} alt="A head of butter lettuce held up in the greenhouse, soft cupped leaves" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Butter</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.06s" }}>
              <img src={asset("/assets/img/variety-batavia.webp")} alt="A batavia lettuce in the bed, crisp upright leaves with ruffled edges" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Batavia</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.12s" }}>
              <img src={asset("/assets/img/variety-oak.webp")} alt="A green oak leaf lettuce lifted from its raft, roots still on" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Oak leaf</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.18s" }}>
              <img src={asset("/assets/img/variety-lollo.webp")} alt="A frilled green lollo lettuce held above the raft beds" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Lollo</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.24s" }}>
              <img src={asset("/assets/img/variety-red.webp")} alt="Red lettuce heads laid out on a white table at harvest" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Red lettuce</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.30s" }}>
              <img src={asset("/assets/img/variety-lollo-heads.webp")} alt="Whole heads of frilled green lettuce laid out after harvest" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Lollo heads</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="band" aria-label="Fresh herbs">
        <img src={asset("/assets/img/tex-herbs-dark.webp")} alt="" loading="lazy" aria-hidden="true" />
        <div className="wrap">
          <div className="sec-label reveal">The range</div>
          <p className="q reveal" style={{ "--d": ".06s" }}>More than twenty lines, cut and packed a short drive from the shelf.</p>
          <p className="by reveal" style={{ "--d": ".12s" }}>Lettuce · spinach · herbs · greens · salad bowls</p>
        </div>
      </section>
      <section className="section lines-garden">
        <div className="lg-bg" aria-hidden="true"><img src={asset("/assets/img/produce-greens-1200.webp")} srcSet={`${asset("/assets/img/produce-greens-1200.webp")} 1200w, ${asset("/assets/img/produce-greens.webp")} 2400w`} sizes="100vw" alt="" loading="lazy" decoding="async" /></div>
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> The lines</div>
          <h2 className="reveal" style={{ marginBottom: "clamp(32px,4vw,52px)" }}>What we grow, <em>week in, week out.</em></h2>
        </div>
        <div className="wrap">
          <div className="lines">
            <article className="line-card feature reveal">
              <div className="lc-body">
                <div className="lc-top"><span className="ico-chip"><Icon name="sprout" /></span></div>
                <h3>Lettuce and salad mixes</h3><p className="lc-meta"><span>Packed as</span>Pillow packs · 130 g and 200 g · whole heads</p>
                <p>Washed and ready to eat. Butter and Cos are also sold as whole heads.</p>
                <span className="lc-label">In the range</span><ul className="lc-list"><li>Butter</li><li>Red Butter</li><li>Crisp</li><li>Frilly</li><li>Red Oak</li><li>Green Oak</li><li>Lolla Rosso</li><li>Cos</li><li>Little Gem</li><li>Mixed Leaf</li><li>Crispy Crunch</li><li>Lettuce &amp; Herb Mix</li></ul>
              </div>
              <figure className="lc-img"><img src={asset("/assets/img/variety-red.webp")} alt="Red lettuce heads laid out at harvest" width={900} height={900} loading="lazy" decoding="async" /></figure>
            </article>
            <article className="line-card reveal" style={{ "--d": ".06s" }}>
              <div className="lc-top"><span className="ico-chip"><Icon name="leaf" /></span></div>
              <h3>Spinach</h3><p className="lc-meta"><span>Packed as</span>Pillow packs</p>
              <span className="lc-label">In the range</span><ul className="lc-list"><li>Spinach</li><li>Cut Spinach</li><li>Baby Spinach</li></ul>
            </article>
            <article className="line-card reveal" style={{ "--d": ".12s" }}>
              <div className="lc-top"><span className="ico-chip"><Icon name="herb" /></span></div>
              <h3>Herbs</h3><p className="lc-meta"><span>Packed as</span>Clamshell packs</p>
              <span className="lc-label">In the range</span><ul className="lc-list"><li>Mint</li><li>Basil</li><li>Curly parsley</li><li>Italian parsley</li><li>Coriander</li><li>Dill</li><li>Chives</li><li>Rocket</li></ul>
            </article>
            <article className="line-card reveal">
              <div className="lc-top"><span className="ico-chip"><Icon name="net" /></span></div>
              <h3>Greens</h3><p className="lc-meta"><span>Packed as</span>Sleeved in bunches</p>
              <span className="lc-label">In the range</span><ul className="lc-list"><li>Celery</li><li>Leeks</li><li>Spring onions</li></ul>
            </article>
            <article className="line-card reveal" style={{ "--d": ".06s" }}>
              <div className="lc-top"><span className="ico-chip"><Icon name="bowl" /></span></div>
              <h3>Salad bowls</h3><p className="lc-meta"><span>Packed as</span>Heat-sealed, made on the farm</p>
              <span className="lc-label">Sizes</span><ul className="lc-list"><li>Single-serve</li><li>For two</li><li>For four</li></ul>
            </article>
          </div>
        </div>
      </section>
      <section className="section navy">
        <div className="wrap split">
          <div>
            <div className="sec-label reveal"><b>04</b> Why a pillow pack</div>
            <h2 className="reveal">The pack protects <em>the leaves.</em></h2>
            <p className="muted reveal">The leaves last longer in your fridge. They are already washed, so there is nothing to do but open it. And because the lettuce was cut a short drive from the store, it starts fresher than anything that crossed a border to get there.</p>
          </div>
          <div>
            <div className="sec-label reveal"><b>05</b> Where to buy</div>
            <p className="lead reveal">Look for the ORIBI label at Checkers, SPAR, Food Lover's Market and Metro across Namibia.</p>
            <p className="muted reveal">Buying for a store or a kitchen? <Link href="/supply">Talk to our sales team.</Link></p>
          </div>
        </div>
        <div className="wrap">
          <div className="grid g3" style={{ marginTop: "clamp(40px,5vw,64px)" }}>
            <figure className="photo std px reveal-img">
              <img src={asset("/assets/img/cos-pack.webp")} alt="A hand holding a 130 g pillow pack of cos lettuce in a store fridge" width={2000} height={900} loading="lazy" decoding="async" />
              <figcaption>The pillow pack: washed, sealed, ready to eat</figcaption>
            </figure>
            <figure className="photo std px reveal-img" style={{ transitionDelay: ".12s" }}>
              <img src={asset("/assets/img/store-fridge.webp")} alt="A store fridge stocked with pillow packs of lettuce and salad leaves" width={2000} height={900} loading="lazy" decoding="async" />
              <figcaption>On the store shelf, ready to eat</figcaption>
            </figure>
            <figure className="photo std px reveal-img" style={{ transitionDelay: ".24s" }}>
              <img src={asset("/assets/img/shopper-fridge.webp")} alt="A shopper choosing fresh greens from a chilled produce wall" width={1920} height={1280} loading="lazy" decoding="async" />
              <figcaption>Chosen fresh, at the chiller</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <CtaBand label="For buyers" title={<>Stock Oribi <em>in your store.</em></>} primary={{ href: "/supply", label: "Supply enquiry" }} secondary={{ href: "/contact", label: "Contact sales" }}>
        Weekly programmes for retailers, wholesalers and kitchens, packed to your specification and delivered from 70 kilometres away.
      </CtaBand>
      <NextUp href="/supply" title="Supply: a local partner you can plan around" />
    </>
  );
}
