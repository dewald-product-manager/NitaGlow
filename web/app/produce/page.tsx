import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { CtaBand } from '@/components/CtaBand';
import Link from 'next/link';
import { NextUp } from '@/components/NextUp';
import { Icon } from '@/components/Icon';
import { asset } from '@/lib/site';
import { Fold } from '@/components/Fold';
import { EagerOnPhone } from '@/components/EagerOnPhone';

export const metadata: Metadata = pageMeta({
  path: '/produce',
  title: "Produce: lettuce, herbs and greens | Oribi",
  description: "Washed, ready-to-eat pillow packs, fresh herbs, celery, leeks, spring onions and salad bowls, grown and packed in Namibia.",
});

export default function Page() {
  return (
    <>
      <section className="page-hero has-img">
        <div className="bg" data-parallax="0.1"><img src={asset("/assets/img/raft-red.webp")} srcSet={`${asset("/assets/img/raft-red-900.webp")} 1200w, ${asset("/assets/img/raft-red.webp")} 1920w`} sizes="100vw" alt="A raft of red oak lettuce seedlings in the greenhouse" fetchPriority="high" decoding="async" /></div>
        <div className="wrap">
          <div className="eyebrow reveal">Produce</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>Washed. Ready to eat. <em>Grown here.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>More than 20 lines of lettuce, herbs and greens, harvested, washed and packed on the farm, and on a shelf 70&nbsp;km away instead of 1,600. Fresher when it arrives, and fresher for longer at home.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> The range</div>
          <div className="p-head" style={{ marginBottom: "clamp(36px,5vw,56px)" }}>
            <h2 className="reveal">Twenty lines, <em>one standard.</em></h2>
            <p className="reveal">Lettuce, spinach, herbs and greens, each grown to the same specification, cut and packed on the farm, and kept cold all the way to the shelf.</p>
          </div>
          <div className="prod-grid" data-deck="" data-deck-label="The range in photographs">
            <figure className="photo a px reveal-img">
              <img src={asset("/assets/img/beds-wide.webp")} srcSet={`${asset("/assets/img/beds-wide-900.webp")} 1200w, ${asset("/assets/img/beds-wide.webp")} 1920w`} sizes="100vw" alt="Rows of green and red lettuce under the greenhouse roof" loading="lazy" />
              <figcaption>Lettuce, by the bed</figcaption>
            </figure>
            <figure className="photo b px reveal-img" style={{ transitionDelay: ".1s" }}>
              <img src={asset("/assets/img/hands-red.webp")} srcSet={`${asset("/assets/img/hands-red-900.webp")} 1200w, ${asset("/assets/img/hands-red.webp")} 1920w`} sizes="100vw" alt="Hands planting a red lettuce seedling" loading="lazy" />
              <figcaption>Planted by hand</figcaption>
            </figure>
            <figure className="photo c px reveal-img">
              <img src={asset("/assets/img/raft-red.webp")} srcSet={`${asset("/assets/img/raft-red-900.webp")} 1200w, ${asset("/assets/img/raft-red.webp")} 1920w`} sizes="100vw" alt="A raft of red oak lettuce seedlings" loading="lazy" />
              <figcaption>Red oak</figcaption>
            </figure>
            <figure className="photo d px reveal-img" style={{ transitionDelay: ".1s" }}>
              <img src={asset("/assets/img/spring-onions.webp")} srcSet={`${asset("/assets/img/spring-onions-900.webp")} 1200w, ${asset("/assets/img/spring-onions.webp")} 1920w`} sizes="100vw" alt="Bunching spring onions growing beside the raft beds" loading="lazy" />
              <figcaption>Bunching spring onions beside the raft beds</figcaption>
            </figure>
            <figure className="photo e px reveal-img" style={{ transitionDelay: ".2s" }}>
              <img src={asset("/assets/img/leeks.webp")} srcSet={`${asset("/assets/img/leeks-900.webp")} 1200w, ${asset("/assets/img/leeks.webp")} 1920w`} sizes="100vw" alt="Leeks growing in the aquaponic greenhouse" loading="lazy" />
              <figcaption>Leeks in the aquaponic greenhouse</figcaption>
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
          <div className="varieties rail small" data-deck="" data-deck-label="Lettuce varieties, as they leave the greenhouse">
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.00s" }}>
              <img src={asset("/assets/img/variety-butter.webp")} alt="A head of butter lettuce held up in the greenhouse, soft cupped leaves" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Green Butter</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.06s" }}>
              <img src={asset("/assets/img/variety-batavia.webp")} alt="A crisp lettuce in the bed, upright leaves with ruffled edges" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Crisp</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.12s" }}>
              <img src={asset("/assets/img/variety-oak.webp")} alt="A green oak leaf lettuce lifted from its raft, roots still on" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Green Oak</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.18s" }}>
              <img src={asset("/assets/img/variety-lollo.webp")} alt="A frilly green lettuce held above the raft beds" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Frilly</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.24s" }}>
              <img src={asset("/assets/img/variety-red.webp")} alt="Red lettuce heads laid out on a white table at harvest" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Red lettuce</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.30s" }}>
              <img src={asset("/assets/img/variety-lollo-heads.webp")} alt="Whole heads of frilled green lettuce laid out after harvest" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Frilly, at harvest</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.36s" }}>
              <img src={asset("/assets/img/variety-butter-top.webp")} alt="Green butter lettuce heads from above, soft rosettes in the raft bed" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Green Butter, from above</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.42s" }}>
              <img src={asset("/assets/img/variety-cos-top.webp")} alt="Salad cos lettuce from above, long upright leaves" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Salad Cos</figcaption>
            </figure>
            <figure className="photo sq reveal-img" style={{ transitionDelay: "0.48s" }}>
              <img src={asset("/assets/img/variety-frilly-top.webp")} alt="Frilly lettuce from above, bright ruffled leaves" width={900} height={900} loading="lazy" decoding="async" />
              <figcaption>Frilly, from above</figcaption>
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
        <EagerOnPhone selector=".rg-tile img, .varieties img" />
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> The lines</div>
          <h2 className="reveal" style={{ marginBottom: "clamp(32px,4vw,52px)" }}>What we grow, <em>week in, week out.</em></h2>
        </div>
        <div className="wrap">
          <div className="rg-range" data-deck="" data-deck-label="What we grow, line by line">
            <section className="rg-row reveal" style={{ "--d": "0.00s" }}>
              <header className="rg-head">
                <span className="rg-ico"><Icon name="sprout" size={40} /></span>
                <h3>Lettuce and salad mixes</h3><p className="rg-pack">Washed pillow packs · 130&nbsp;g and 200&nbsp;g</p><p className="rg-note">Ready to eat. Little Gem comes four heads to a pack; Green Butter and Cos are also sold as whole heads.</p>
                <Fold className="rg-fold" summary="Read more"><p className="rg-why">Leaf lettuce runs on a short clock. Held near 0&nbsp;°C, romaine keeps for around three weeks; at room temperature, dark leafy types start to yellow within one to two days. Packing on the farm and going straight into the cold chain keeps more of that clock for the shopper.</p></Fold>
                <p className="rg-src"><span>Source</span><a href="https://postharvest.ucdavis.edu/node/8101" target="_blank" rel="noopener noreferrer">UC Davis Postharvest Technology Center, Lettuce, Romaine and Leaf</a></p>
              </header>
              <div className="rg-body">
                <div className="rg-tiles"><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-crisp.webp")} alt="Oribi crisp lettuce in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Crisp Lettuce</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-frilly.webp")} alt="Oribi frilly lettuce in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Frilly Lettuce</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-lolla-rosso.webp")} alt="Oribi lolla rosso in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Lolla Rosso</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-red-butter.webp")} alt="Oribi red butter lettuce in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Red Butter Lettuce</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-salad-cos.webp")} alt="Oribi salad cos in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Salad Cos</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-little-gem.webp")} alt="Oribi little gem lettuce in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Little Gem Lettuce</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-mixed-leaf.webp")} alt="Oribi mixed leaf salad in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Mixed Leaf Salad</figcaption></figure></div>
                <p className="rg-more"><span>Also in the range</span></p><ul className="lc-list rg-list"><li>Green Butter Lettuce</li><li>Green Oak Lettuce</li><li>Red Oak Lettuce</li><li>Crispy Crunch Salad Mix</li><li>Lettuce &amp; Herb Mix</li></ul>
              </div>
            </section>
            <section className="rg-row reveal" style={{ "--d": "0.04s" }}>
              <header className="rg-head">
                <span className="rg-ico"><Icon name="leaf" size={40} /></span>
                <h3>Spinach</h3><p className="rg-pack">Washed pillow packs · 125&nbsp;g and 200&nbsp;g</p><p className="rg-note">Ready to eat, from the greenhouse beds.</p>
                <Fold className="rg-fold" summary="Read more"><p className="rg-why">Even at 0&nbsp;°C, spinach rarely keeps good quality for more than two weeks, and it declines faster at the 5 to 10&nbsp;°C common in distribution. It is a crop that rewards a short road.</p></Fold>
                <p className="rg-src"><span>Source</span><a href="https://postharvest.ucdavis.edu/node/8161" target="_blank" rel="noopener noreferrer">UC Davis Postharvest Technology Center, Spinach</a></p>
              </header>
              <div className="rg-body">
                <div className="rg-tiles"><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-spinach.webp")} alt="Oribi spinach in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Spinach</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-cut-spinach.webp")} alt="Oribi cut spinach in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Cut Spinach</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-baby-spinach.webp")} alt="Oribi baby spinach in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Baby Spinach</figcaption></figure></div>
              </div>
            </section>
            <section className="rg-row reveal" style={{ "--d": "0.08s" }}>
              <header className="rg-head">
                <span className="rg-ico"><Icon name="herb" size={40} /></span>
                <h3>Herbs</h3><p className="rg-pack">Clamshell packs · 30&nbsp;g</p><p className="rg-note">Coriander is also packed at 20&nbsp;g and 40&nbsp;g.</p>
                <Fold className="rg-fold" summary="Read more"><p className="rg-why">Fresh herbs are among the most perishable lines in the chiller: coriander and dill hold for about two weeks, and basil cannot even be chilled like other leaves, because it browns below 12&nbsp;°C. Grown in the country, they spend their short life on the shelf rather than on the road.</p></Fold>
                <p className="rg-src"><span>Source</span><a href="https://webarchive.library.unt.edu/eot2008/20090305020046/http:/www.ba.ars.usda.gov/hb66/026annualculinaryherbs.pdf" target="_blank" rel="noopener noreferrer">USDA Agricultural Research Service, Annual Culinary Herbs (Agriculture Handbook 66)</a></p>
              </header>
              <div className="rg-body">
                <div className="rg-tiles"><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-mint-hero.webp")} alt="Oribi mint in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Mint</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-basil.webp")} alt="Oribi basil in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Basil</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-parsley.webp")} alt="Oribi parsley (curly) in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Parsley (curly)</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-italian-parsley.webp")} alt="Oribi italian parsley in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Italian Parsley</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-coriander.webp")} alt="Oribi coriander in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Coriander</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-dill.webp")} alt="Oribi dill in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Dill</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-chives.webp")} alt="Oribi chives in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Chives</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-rocket.webp")} alt="Oribi rocket in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Rocket</figcaption></figure></div>
                <p className="rg-more"><span>Grown to order</span></p><ul className="lc-list rg-list"><li>Thyme</li><li>Rosemary</li><li>Oregano</li><li>Lemongrass</li></ul>
              </div>
            </section>
            <section className="rg-row reveal" style={{ "--d": "0.12s" }}>
              <header className="rg-head">
                <span className="rg-ico"><Icon name="net" size={40} /></span>
                <h3>Greens</h3><p className="rg-pack">Sleeved bunches</p><p className="rg-note">Celery table bunch 300&nbsp;g, leek bunch 400&nbsp;g, spring onion 80&nbsp;g.</p>
                <Fold className="rg-fold" summary="Read more"><p className="rg-why">Green onions kept at 0&nbsp;°C stay fresh for up to four weeks; at 10&nbsp;°C that falls to seven to ten days, as warmth speeds yellowing and decay of the leaves. Bunched greens are grown and sleeved on the farm for exactly that reason.</p></Fold>
                <p className="rg-src"><span>Source</span><a href="https://postharvest.ucdavis.edu/node/8126" target="_blank" rel="noopener noreferrer">UC Davis Postharvest Technology Center, Green Onions</a></p>
              </header>
              <div className="rg-body">
                <div className="rg-tiles"><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-celery.webp")} alt="Oribi celery in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Celery</figcaption></figure><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-leeks.webp")} alt="Oribi leeks in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Leeks</figcaption></figure></div>
                <p className="rg-more"><span>Also in the range</span></p><ul className="lc-list rg-list"><li>Spring Onion</li></ul>
              </div>
            </section>
            <section className="rg-row reveal" style={{ "--d": "0.16s" }}>
              <header className="rg-head">
                <span className="rg-ico"><Icon name="bowl" size={40} /></span>
                <h3>Salad bowls</h3><p className="rg-pack">Heat-sealed, prepared in our high-care facility</p><p className="rg-note">Single serve 170&nbsp;g, for two 340&nbsp;g, for four 680&nbsp;g.</p>
                <Fold className="rg-fold" summary="Read more"><p className="rg-why">Cut leaves are the most delicate form of lettuce: browning on cut surfaces sets in faster and further than on whole heads, and storage at 0 to 2&nbsp;°C is one of the main ways to slow it. Our bowls are prepared on the farm and sealed straight into the cold chain.</p></Fold>
                <p className="rg-src"><span>Source</span><a href="https://postharvest.ucdavis.edu/node/8096" target="_blank" rel="noopener noreferrer">UC Davis Postharvest Technology Center, Lettuce, Crisphead</a></p>
              </header>
              <div className="rg-body">
                <div className="rg-tiles"><figure className="rg-tile"><span className="rg-ph"><img src={asset("/assets/img/pack-salad-bowl.webp")} alt="Oribi salad bowl in its retail pack" loading="lazy" decoding="async" /></span><figcaption>Salad Bowl</figcaption></figure></div>
              </div>
            </section>
          </div>
        </div>
      </section>
      <section className="section navy">
        <div className="wrap split">
          <div>
            <div className="sec-label reveal"><b>04</b> Why a pillow pack</div>
            <h2 className="reveal">The pack protects <em>the leaves.</em></h2>
            <p className="muted reveal">The leaves last longer in your fridge. They are already washed and ready to open. And because the lettuce was cut a short drive from the store, it starts fresher than anything that crossed a border to get there.</p>
          </div>
          <div>
            <div className="sec-label reveal"><b>05</b> Where to buy</div>
            <p className="lead reveal">Look for the ORIBI label at Freshmark Namibia, SPAR stores, Food Lover's Market and Metro across Namibia.</p>
            <p className="muted reveal">Buying for a store or a kitchen? <Link href="/supply">Talk to our sales team.</Link></p>
          </div>
        </div>
        <div className="wrap">
          <div className="grid g3 pack-photos" data-deck="" data-deck-label="The pack on the shelf" style={{ marginTop: "clamp(40px,5vw,64px)" }}>
            <figure className="photo std px reveal-img">
              <img src={asset("/assets/img/oribi-pillow-packs.webp")} srcSet={`${asset("/assets/img/oribi-pillow-packs-900.webp")} 1000w`} sizes="100vw" alt="Oribi pillow packs of mixed leaf salad, cos lettuce, spinach and butter lettuce" width={1000} height={750} loading="lazy" decoding="async" />
              <figcaption>The pillow pack: washed, sealed, ready to eat</figcaption>
            </figure>
            <figure className="photo std px reveal-img" style={{ transitionDelay: ".12s" }}>
              <img src={asset("/assets/img/store-fridge.webp")} srcSet={`${asset("/assets/img/store-fridge-900.webp")} 1200w, ${asset("/assets/img/store-fridge.webp")} 1920w`} sizes="100vw" alt="A store fridge stocked with pillow packs of lettuce and salad leaves" width={2000} height={900} loading="lazy" decoding="async" />
              <figcaption>On the store shelf, ready to eat</figcaption>
            </figure>
            <figure className="photo std px reveal-img" style={{ transitionDelay: ".24s" }}>
              <img src={asset("/assets/img/herbs-shelf.webp")} srcSet={`${asset("/assets/img/herbs-shelf-900.webp")} 1200w, ${asset("/assets/img/herbs-shelf.webp")} 1620w`} sizes="100vw" alt="Clamshell packs of rocket, dill, parsley and coriander on a chiller shelf" width={1620} height={1215} loading="lazy" decoding="async" />
              <figcaption>Fresh herbs, on the chiller shelf</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <CtaBand image="greenhouse-rows.webp" label="For buyers" title={<>Stock Oribi <em>in your store.</em></>} primary={{ href: "/supply", label: "Supply enquiry" }} secondary={{ href: "/contact?as=off-taker#enquiry", label: "Contact sales" }}>
        Weekly programmes for retailers, wholesalers and kitchens, packed to your specification and delivered from 70 kilometres away.
      </CtaBand>
      <NextUp href="/supply" title="Supply: a local partner you can plan around" />
    </>
  );
}
