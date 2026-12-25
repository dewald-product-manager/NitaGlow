import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { Masthead } from '@/components/Masthead';
import { QuoteBand } from '@/components/Band';
import { CtaBand } from '@/components/CtaBand';
import { PeopleSpread } from '@/components/PeopleSpread';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { NextUp } from '@/components/NextUp';
import { MilestoneIcon } from '@/components/MilestoneIcon';
import { PressLine } from '@/components/PressLine';
import { asset } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/about',
  title: "About Oribi: the collective, the team and the timeline | Oribi",
  description: "Oribi is a collective of investors and operators building Namibia’s capacity to grow and process its own food. The thesis, the four principals behind it, and the timeline from market entry in late 2023 to Phase 1B in 2026.",
});

export default function Page() {
  return (
    <>
      <Masthead
        photo="team"
        label="About"
        title={<>A collective of investors <em>and operators.</em></>}
        lede="Oribi is a collective of investors and operators building Namibia’s capacity to grow and process its own food."
        actions={<><a className="btn btn-primary" href="#people">Who is behind it <Arrow /></a> <a className="btn btn-ghost" href="#timeline">The timeline</a></>}
      />
      <nav className="subnav" aria-label="On this page">
        <div className="wrap"><a href="#thesis">Thesis</a><a href="#how">Method</a><a href="#people">Team</a><a href="#press">Press</a><a href="#partners">Partners</a><a href="#timeline">Timeline</a><a href="#next">Next</a></div>
      </nav>
      <section className="section ab-thesis" id="thesis">
        <div className="wrap split top">
          <div>
            <div className="sec-label reveal">The thesis</div>
            <h2 className="reveal">Import replacement, <em>not a technology label.</em></h2>
          </div>
          <div>
            <p className="lead reveal">Namibia buys in much of its fresh and processed food. Producing and processing it locally shortens the chain, cuts transport, and lowers the cost that reaches the shelf.</p>
            <p className="reveal" style={{ "--d": ".06s" }}>Shorter supply chains. Less transport. Fresher product at a lower price: we estimate fancy lettuce in Namibia costs 30 to 50% less than before we entered the market in late 2023, and quality rose as the price fell.</p>
            <p className="muted reveal" style={{ "--d": ".12s" }}>Aquaponics is the method at Okahandja, not the headline. The same thesis fits primary production and processing alike.</p>
          </div>
        </div>
      </section>
      <section className="section how-ed" id="how">
        <div className="wrap">
          <div className="how-top">
            <div>
              <p className="how-label reveal"><span>How the collective works</span></p>
              <h2 className="reveal">One method, <em>four steps.</em></h2>
            </div>
            <p className="how-lede reveal" style={{ "--d": ".08s" }}>The collective is managed through the Agtech Management Trust. Each project follows the same path, and the same people stay with it from the first numbers to the first delivery.</p>
          </div>
          <div className="how-steps">
            <ol data-deck="" data-deck-label="The four steps of the method">
              {[
                ['study', 'Identify an import gap', 'Find food that Namibia imports at a cost it should not have to carry, and size the gap.'],
                ['sign', 'Structure', 'Build the technical and financial case, and put supply, offtake and funding in place.'],
                ['crane', 'Build', 'Choose the technology that does the job best, and build the operation.'],
                ['leaf', 'Operate', 'Run it, supply Namibian customers, and carry what we learn into the next project.'],
              ].map(([ico, title, text], i) => (
                <li key={title} className="reveal" style={{ "--d": `${i * 0.08}s` }}>
                  <span className="how-ico how-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="how-art" aria-hidden="true"><MilestoneIcon name={ico as "study"} size={44} /></span>
                  <span className="how-step">Step {i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="how-note reveal">The first asset is the Okahandja farm, with 9,500 m² under cover. It began supplying Namibian retailers in late 2023. <Link href="/flagship">See the flagship</Link>.</p>
        </div>
      </section>
      <PeopleSpread id="people" more={false} head={false} foot={<p>The farm is run day to day by its General Manager.<Link className="fn-link" href="/contact"><span>Contact details</span><span className="fn-arrow"><Arrow /></span></Link></p>} />
      <PressLine />
      <section className="section">
        <div className="wrap">
          <div className="edp" data-deck="" data-deck-label="Jobs at the farm, in photographs">
            <figure className="edp-a reveal">
              <span className="ph"><img src={asset("/assets/img/hands-red.webp")} srcSet={`${asset("/assets/img/hands-red-900.webp")} 1200w, ${asset("/assets/img/hands-red.webp")} 1920w`} sizes="(max-width: 860px) 100vw, 60vw" alt="Two hands setting red lettuce seedlings into the holes of a raft board" width={1920} height={1280} loading="lazy" decoding="async" /></span>
              <figcaption>Seedlings, set by hand</figcaption>
            </figure>
            <p className="edp-fig reveal"><b>35</b> <span>jobs, <em>22 of them permanent</em></span></p>
            <figure className="edp-b reveal" style={{ "--d": ".1s" }}>
              <span className="ph"><img src={asset("/assets/img/raft-red.webp")} srcSet={`${asset("/assets/img/raft-red-900.webp")} 1200w, ${asset("/assets/img/raft-red.webp")} 1920w`} sizes="(max-width: 860px) 100vw, 40vw" alt="A grower in a green overall carrying a board of red lettuce seedlings" width={1920} height={1280} loading="lazy" decoding="async" /></span>
              <figcaption>A board of red-leaf seedlings</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section navy" id="partners">
        <div className="wrap">
          <p className="how-label reveal"><span>Partners in the collective</span></p>
          <div className="p-head">
            <h2 className="reveal">Two partners, at the table <em>from the start.</em></h2>
            <p className="reveal">Bravura brings structuring, governance and investor relationships. SolarSaver brings the energy. Both are part of the management collective through their principals.</p>
          </div>
          <div className="led" data-deck="" data-deck-label="Partners in the collective">
            <article className="led-row reveal">
              <div className="led-logo"><img src={asset("/assets/img/logo-bravura@2x.png")} alt="Bravura logo" width={520} height={170} loading="lazy" decoding="async" /></div>
              <div className="led-words">
                <span className="led-tag">Management collective · Founding team</span>
                <h3>Bravura</h3>
                <p>Bravura is part of the management collective through its principals. Our chairman, Willem Bodenstein, heads Bravura Namibia, the Windhoek office of the Bravura advisory group, which supports structuring, governance and investor relationships.</p>
              </div>
              <div className="led-side">
                <ul><li>Structuring</li><li>Governance</li><li>Investor relationships</li></ul>
                <div className="led-who"><img src={asset("/assets/img/cut-willem-bodenstein.webp")} alt="" width={72} height={90} loading="lazy" decoding="async" /><span>Led by Willem Bodenstein<small>Chairman, Oribi · Head of Bravura Namibia</small></span></div>
              </div>
            </article>
            <article className="led-row reveal">
              <div className="led-logo"><img src={asset("/assets/img/logo-solarsaver.png")} alt="SolarSaver logo" width={306} height={200} loading="lazy" decoding="async" /></div>
              <div className="led-words">
                <span className="led-tag">Management collective · Energy partner</span>
                <h3>SolarSaver</h3>
                <p>SolarSaver finances, builds and operates solar systems for businesses across southern Africa, so clients pay for the power rather than the equipment. It is part of the management collective through its principals, and supplies the off-grid solar system that runs the Okahandja farm, backed by a generator.</p>
              </div>
              <div className="led-side">
                <ul><li>Off-grid solar</li><li>Generator backup</li><li>Renewable strategy that scales</li></ul>
                <div className="led-who"><img src={asset("/assets/img/cut-stuart-batchelor.webp")} alt="" width={72} height={90} loading="lazy" decoding="async" /><span>Led by Stuart Batchelor<small>Director of SolarSaver</small></span></div>
              </div>
            </article>
            {/* the illustration as the deck's third card on phones; the figure below is for wider screens */}
            <figure className="led-card">
              <img src={asset("/assets/img/farm-illustration.webp")} alt="Illustration of the Okahandja farm from the air: rows of solar panels beside the greenhouse bays, water storage under net and packhouse, with bushveld around them" width={1912} height={823} loading="lazy" decoding="async" />
              <figcaption>Illustration: the solar field beside the greenhouses at Okahandja</figcaption>
            </figure>
          </div>
          <figure className="led-fig reveal">
            <span className="ph"><img src={asset("/assets/img/farm-illustration.webp")} alt="Illustration of the Okahandja farm from the air: rows of solar panels beside the greenhouse bays, water storage under net and packhouse, with bushveld around them" width={1912} height={823} loading="lazy" decoding="async" /></span>
            <figcaption>Illustration: the solar field beside the greenhouses at Okahandja</figcaption>
          </figure>
        </div>
      </section>
      <QuoteBand image="tex-herbs-dark.webp" aria-label="What we grow" label="What this is for" quote="Operators first, investors second. Everyone here has run something before." by="Oribi Collective" />
      <section className="section how-ed tl-ed" id="timeline">
        <div className="wrap">
          <div className="how-top">
            <div>
              <p className="how-label reveal"><span>Timeline</span></p>
              <h2 className="reveal">Three years in, <em>and just getting started.</em></h2>
            </div>
          </div>
          <div className="how-steps">
            <ol data-deck="" data-deck-label="Timeline">
              {([
                ['truck', 'Late 2023', 'Market entry', <>Oribi begins supplying Namibian retailers.</>],
                ['market', '2025', 'Run on data', <>Production tracking begins in April&nbsp;2025 across all six systems.</>],
                ['check', '2026', 'Phase 1B', <>The aquaponic growing area doubles; net house, seedling house and expanded packhouse added.</>],
                ['grow', 'Next', 'Further projects', <>Further projects are in development. <Link href="/contact#partnerships">Talk to us.</Link></>],
              ] as const).map(([ico, when, title, text], i) => (
                <li key={title} className="reveal" style={{ "--d": `${i * 0.08}s` }}>
                  <span className="how-ico how-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="how-art" aria-hidden="true"><MilestoneIcon name={ico} size={44} /></span>
                  <span className="how-step">{when}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <div id="next">
        <CtaBand image="greenhouse-rows.webp" label="What comes next" title={<>Further projects are in development. <em>Talk to us.</em></>} secondary={{ href: "/flagship", label: "See the flagship" }}>
          Partnerships and investment are handled by conversation. Investor information on request.
        </CtaBand>
      </div>
      <NextUp href="/contact" title="Contact: supply, partnerships and investment, and general enquiries" />
    </>
  );
}
