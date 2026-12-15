import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { Arrow } from '@/components/Arrow';
import { CtaBand } from '@/components/CtaBand';
import { EagerOnPhone } from '@/components/EagerOnPhone';
import { PartnerMarquee } from '@/components/Partners';
import { NextUp } from '@/components/NextUp';
import { asset } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/supply',
  title: "Supply: a local fresh-produce supplier in Namibia | Oribi",
  description: "Year-round weekly supply for retailers, wholesalers and food service. Local GAP certified. Custom packs and private label.",
});

export default function Page() {
  return (
    <>
      <section className="page-hero has-img">
        <div className="bg" data-parallax="0.1"><img src={asset("/assets/img/leeks.webp")} srcSet={`${asset("/assets/img/leeks-900.webp")} 1200w, ${asset("/assets/img/leeks.webp")} 1920w`} sizes="100vw" alt="Leeks growing in the aquaponic greenhouse" fetchPriority="high" decoding="async" /></div>
        <div className="wrap">
          <div className="eyebrow reveal">Supply</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>A local supplier <em>you can plan around.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>Buyers need a supplier that holds specification every week of the year. Weekly programmes, custom packs, short lead times, and one person who answers the phone.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> Why buyers switch</div>
          <div className="p-head">
            <h2 className="reveal">Fresher on arrival, <em>steady all year.</em></h2>
            <p className="reveal">Imported leaf spends days on the road before it reaches a shelf. Ours is cut, packed and delivered from 70 kilometres away, to the same specification every week.</p>
          </div>
          <div className="grid g4 rail" data-deck="" data-deck-label="Why buyers switch" style={{ marginTop: "clamp(36px,5vw,56px)" }}>
            <div className="card reveal">
              <span className="k">Consistency</span>
              <h3>A programme you can plan on</h3>
              <p>Weekly planting to a fixed programme means weekly supply to a fixed specification, summer and winter.</p>
            </div>
            <div className="card reveal" style={{ "--d": ".08s" }}>
              <span className="k">Shelf life</span>
              <h3>Days fresher</h3>
              <p>Washed, dried and packed in a high-care facility and kept in the cold chain from harvest to delivery.</p>
            </div>
            <div className="card reveal" style={{ "--d": ".16s" }}>
              <span className="k">Custom packs</span>
              <h3>Your pack, your label</h3>
              <p>Pack sizes, labels and artwork to your specification.</p>
            </div>
            <div className="card reveal" style={{ "--d": ".24s" }}>
              <span className="k">Compliance</span>
              <h3>Certified and registered</h3>
              <p>Local GAP certified under Primary Farm Assurance, and registered with the Namibian Agronomic Board.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="band" aria-label="Harvest">
        <img src={asset("/assets/img/spring-onions.webp")} srcSet={`${asset("/assets/img/spring-onions-900.webp")} 1200w, ${asset("/assets/img/spring-onions.webp")} 1920w`} sizes="100vw" alt="" loading="lazy" aria-hidden="true" />
        <div className="wrap">
          <div className="sec-label reveal">From the net house</div>
          <p className="q reveal">Harvested in the morning, bunched by hand, and on its way to the shelf the same day it is packed.</p>
          <p className="by reveal">Spring onions · Okahandja</p>
        </div>
      </section>
      <section className="section tint sup-who">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> Who we supply</div>
          <div className="p-head">
            <h2 className="reveal">Already on the shelves of <em>the biggest names.</em></h2>
            <p className="reveal">Freshmark Namibia, SPAR stores, Food Lover's Market, Metro Namibia and the Namibian Fresh Produce Market, as well as wholesalers and food-service customers.</p>
          </div>
          <PartnerMarquee />
        </div>
      </section>
      <section className="section navy sup-next">
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> Where we are heading</div>
          <div className="p-head">
            <h2 className="reveal">The markets we serve, and <em>the ones we are building toward.</em></h2>
            <p className="reveal">Retail proved the model. The same weekly reliability is what hotels, lodges and large kitchens struggle to find, especially far from the main towns.</p>
          </div>
          <div className="m-group">
            <div className="m-head reveal"><span className="m-dot now" />Supplying today</div>
            <div className="markets m4 rail" data-deck="" data-deck-label="Markets we supply today">
              <div className="market has-photo reveal" style={{ "--d": ".00s" }}><span className="m-photo"><img src={asset("/assets/img/store-fridge-900.webp")} alt="A retail chiller stocked with packed salad greens" width={1200} height={540} loading="lazy" decoding="async" /></span><div className="m-body"><span className="m-n">01</span><h3>Retail chains</h3><p>National grocery groups, supplied every week of the year, including Freshmark Namibia.</p></div></div>
              <div className="market has-photo reveal" style={{ "--d": ".06s" }}><span className="m-photo"><img src={asset("/assets/img/harvest-crates-900.webp")} alt="Crates of freshly cut lettuce at the packhouse" width={1200} height={800} loading="lazy" decoding="async" /></span><div className="m-body"><span className="m-n">02</span><h3>Wholesale and markets</h3><p>Wholesale buyers including Metro Namibia, and the Namibian Fresh Produce Market.</p></div></div>
              <div className="market has-photo reveal" style={{ "--d": ".12s" }}><span className="m-photo"><img src={asset("/assets/img/wash-line-900.webp")} alt="Leaf being washed and dried on the packhouse line" width={1200} height={800} loading="lazy" decoding="async" /></span><div className="m-body"><span className="m-n">03</span><h3>Food service</h3><p>Restaurants, caterers and distributors who need consistent leaf and herbs to a fixed specification.</p></div></div>
              <div className="market has-photo reveal" style={{ "--d": ".18s" }}><span className="m-photo"><img src={asset("/assets/img/oribi-pillow-packs-900.webp")} alt="Oribi pillow packs of mixed leaf salad, cos lettuce, spinach and butter lettuce" width={1200} height={900} loading="lazy" decoding="async" /></span><div className="m-body"><span className="m-n">04</span><h3>Own label</h3><p>Washed, ready-to-eat packs sold under the ORIBI label.</p></div></div>
            </div>
          </div>
          <div className="m-group">
            <div className="m-head reveal"><span className="m-dot" />Where we are building next</div>
            <div className="markets rail" data-deck="" data-deck-label="Markets we are building toward">
              <div className="market reveal" style={{ "--d": ".00s" }}><div className="m-body"><span className="m-n">05</span><h3>Hospitality and tourism</h3><p>Lodges, hotels and safari operators, where fresh produce matters to the guest and is hard to source far from town.</p></div></div>
              <div className="market reveal" style={{ "--d": ".06s" }}><div className="m-body"><span className="m-n">06</span><h3>Institutional catering</h3><p>Mining camps, hospitals, schools and other large kitchens that buy on contract and value reliable weekly supply.</p></div></div>
              <div className="market reveal" style={{ "--d": ".12s" }}><div className="m-body"><span className="m-n">07</span><h3>Processing</h3><p>Ready-to-eat salads and other value-added lines.</p></div></div>
            </div>
          </div>
          <div className="supply-contact reveal">
            <div className="sc-text">
              <span className="k">Start a supply conversation</span>
              <h3>Tell us what you need each week.</h3>
              <p>We will come back with a programme and a price list. Ordering by WhatsApp catalogue and the trade presenter are available on request.</p>
            </div>
            <div className="sc-person">
              <div className="sc-id">
                <span className="sc-who">Buyers and orders<small>Oribi</small></span>
              </div>
              <dl className="sc-lines">
                <div><dt>Phone</dt><dd><a href="tel:+264831666301">+264 831 666 301</a></dd></div>
              </dl>
              <div className="sc-actions">
                <a className="btn btn-primary" href="tel:+264831666301">Call us <Arrow /></a>
                <button type="button" className="btn btn-line" data-mail="sales">Send an email</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand image="beds-wide.webp" label="Next step" title={<>Need a local supplier you can <em>plan around?</em></>} primary={{ href: "/contact?as=off-taker#enquiry", label: "Start a supply conversation" }} secondary={{ href: "/produce", label: "See the range" }}>
        Weekly programmes, custom packs and short lead times, from a farm 70 kilometres from Windhoek.
      </CtaBand>
      <NextUp href="/contact" title="Contact the team" />
      <EagerOnPhone selector=".markets[data-deck] img" />
    </>
  );
}
