import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { PressList } from '@/components/Press';
import { Team } from '@/components/Team';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { NextUp } from '@/components/NextUp';
import { asset } from '@/lib/site';

export const metadata: Metadata = {
  title: "About: a collective building Namibia's food capacity | Oribi",
  description: "A collective building Namibia's capacity to grow and process its own food, replacing imports with local supply.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero has-img">
        <div className="bg" data-parallax="0.1"><img src={asset("/assets/img/beds-wide.jpg")} alt="Rows of green and red lettuce under the greenhouse roof" /></div>
        <div className="wrap">
          <div className="eyebrow reveal">About</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>A collective building Namibia's capacity to <em>grow and process its own food.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>Oribi brings together people from finance, farming, energy and business structuring, with Bravura and SolarSaver as stakeholders. We find foods Namibia imports that it could make at home, and we build and run the operations that make them.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div>
            <div className="sec-label reveal"><b>01</b> What we believe</div>
            <h2 className="reveal">The distance shows up <em>twice.</em></h2>
            <p className="muted reveal">Namibia imports a large share of what it eats. Fresh produce crosses the border by road, often from more than a thousand kilometres away. The distance shows up in the price on the shelf, and in the days of freshness lost on the way.</p>
            <p className="muted reveal">What has been missing is local supply at retail scale and retail standard. That is the gap we work in. We start where the import is expensive to move and quick to spoil, because that is where local production wins first.</p>
          </div>
          <div>
            <div className="sec-label reveal"><b>02</b> What we have done</div>
            <h2 className="reveal">The first proof is <em>on the shelf.</em></h2>
            <p className="muted reveal">Our first project is the Oribi farm outside Okahandja. It began supplying retailers in late 2023 and doubled its growing area in 2026. It is now one of the largest commercial aquaponics facilities in Africa, with 9,500 m² under cover.</p>
            <p className="muted reveal">Washed, packed lettuce that once came from South Africa is now grown in Namibia, at higher quality and at a price we estimate to be 30 to 50% lower.</p>
          </div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> The people behind Oribi</div>
          <h2 className="reveal" style={{ maxWidth: "22ch" }}>Finance, structuring, farming and energy, <em>at one table.</em></h2>
          <Team />
          <p className="note" style={{ marginTop: "8px" }}>Titles and biographies are pending each person's approval.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid g2">
            <figure className="photo tall px reveal-img">
              <img src={asset("/assets/img/batch-portrait.jpg")} alt="A grower in a green overall crouching beside a raft bed, with a hand-written batch sign" loading="lazy" style={{ objectPosition: "50% 0%" }} />
              <figcaption>On the greenhouse floor</figcaption>
            </figure>
            <figure className="photo tall px reveal-img" style={{ transitionDelay: ".12s" }}>
              <img src={asset("/assets/img/team-hairnets.jpg")} alt="Two growers in hairnets tending lettuce in the greenhouse" loading="lazy" style={{ objectPosition: "62% 50%" }} />
              <figcaption>35 people work on the farm, 22 in permanent jobs</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="band" aria-label="What we grow">
        <img src={asset("/assets/img/tex-microgreens.jpg")} alt="" loading="lazy" aria-hidden="true" />
        <div className="wrap">
          <div className="sec-label reveal">What this is for</div>
          <p className="q reveal" style={{ "--d": ".06s" }}>Operators first, investors second. Everyone here has run something before.</p>
          <p className="by reveal" style={{ "--d": ".12s" }}>Oribi Collective</p>
        </div>
      </section>
      <section className="section navy">
        <div className="wrap">
          <div className="sec-label reveal"><b>04</b> Timeline</div>
          <h2 className="reveal">Three years in, <em>and just getting started.</em></h2>
          <ol className="stepper rail">
            <li className="reveal" style={{ "--d": ".00s" }}>
              <span className="tl-when">Late 2023</span>
              <h3>Market entry</h3>
              <p>Oribi begins supplying Namibian retailers.</p>
            </li>
            <li className="reveal" style={{ "--d": ".08s" }}>
              <span className="tl-when">2025</span>
              <h3>Run on data</h3>
              <p>Production tracking begins in April 2025 across all six systems.</p>
            </li>
            <li className="reveal" style={{ "--d": ".16s" }}>
              <span className="tl-when">2026</span>
              <h3>Phase 1B</h3>
              <p>The aquaponic growing area doubles; net house, seedling house and expanded packhouse added.</p>
            </li>
            <li className="reveal" style={{ "--d": ".24s" }}>
              <span className="tl-when">Next</span>
              <h3>Further projects</h3>
              <p>In development. <Link href="/investors#enquire">Talk to us.</Link></p>
            </li>
          </ol>
        </div>
      </section>
      <section className="section tint" id="partners">
        <div className="wrap">
          <div className="sec-label reveal"><b>05</b> Stakeholders and strategic partners</div>
          <div className="p-head">
            <h2 className="reveal">Two partners, at the table <em>from the start.</em></h2>
            <p className="reveal">Bravura brings structuring, governance and investor relationships. SolarSaver brings the energy. Both hold a stake in Oribi's projects, so both grow with every farm we build.</p>
          </div>
          <div className="allies rail">
            <article className="ally reveal">
              <div className="logo-tile"><img src={asset("/assets/img/logo-bravura@2x.png")} alt="Bravura logo" width={520} height={170} loading="lazy" decoding="async" /></div>
              <div className="ally-body">
                <span className="tag">Stakeholder · Founding team</span>
                <h3>Bravura</h3>
                <p>Bravura is a stakeholder in Oribi's projects and part of the founding team. Our chairman, Willem Bodenstein, heads Bravura Namibia, the Windhoek office of the Bravura advisory group, which supports structuring, governance and investor relationships.</p>
                <ul className="chips"><li>Structuring</li><li>Governance</li><li>Investor relationships</li></ul>
                <span className="lead"><img src={asset("/assets/img/team-willem-bodenstein.jpg")} alt="" width={44} height={44} loading="lazy" decoding="async" /><span>Led by Willem Bodenstein<small>Chairman, Oribi · Head of Bravura Namibia</small></span></span>
              </div>
            </article>
            <article className="ally reveal" style={{ "--d": ".1s" }}>
              <div className="logo-tile"><img className="tall" src={asset("/assets/img/logo-solarsaver.png")} alt="SolarSaver logo" width={306} height={200} loading="lazy" decoding="async" /></div>
              <div className="ally-body">
                <span className="tag">Stakeholder · Strategic energy partner</span>
                <h3>SolarSaver</h3>
                <p>SolarSaver finances, builds and operates solar systems for businesses across southern Africa, so clients pay for the power rather than the equipment. It supplies the off-grid solar system that runs the Oribi farm, backed by a generator, and its renewable energy strategy scales with each new project.</p>
                <ul className="chips"><li>Off-grid solar</li><li>Generator backup</li><li>Renewable strategy that scales</li></ul>
                <span className="lead"><img src={asset("/assets/img/team-stuart-batchelor.jpg")} alt="" width={44} height={44} loading="lazy" decoding="async" /><span>Led by Stuart Batchelor<small>Director of SolarSaver</small></span></span>
              </div>
            </article>
          </div>
          <figure className="photo cine px reveal-img" style={{ marginTop: "clamp(28px,3.4vw,44px)" }}>
            <img src={asset("/assets/img/aerial-solar.jpg")} alt="Aerial view of the Oribi farm: rows of solar panels beside the greenhouse bays, net house and packhouse, with bushveld around them" width={1080} height={608} loading="lazy" decoding="async" />
            <figcaption>The solar field beside the greenhouses at Okahandja</figcaption>
          </figure>
        </div>
      </section>
      <section className="section" id="press">
        <div className="wrap">
          <div className="sec-label reveal"><b>06</b> In the press</div>
          <div className="p-head">
            <h2 className="reveal">On the record, <em>in the trade press.</em></h2>
            <p className="reveal">Independent coverage from the horticulture and farming press, in Namibia, South Africa and internationally.</p>
          </div>
          <PressList limit={2} />
          <p className="reveal" style={{ marginTop: "28px" }}><Link className="clink" href="/resources"><span>All press coverage and Oribi articles</span><Arrow /></Link></p>
        </div>
      </section>
      <CtaBand label="Next step" title={<>Considering a role in the <em>next</em> project?</>} secondary={{ href: "/flagship", label: "See the flagship" }}>
        Tell us what you are looking at. We reply personally and share investor information on request.
      </CtaBand>
      <NextUp href="/contact" title="Talk to the right person first" />
    </>
  );
}
