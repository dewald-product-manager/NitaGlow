import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { HeroArt } from '@/components/HeroArt';
import { CtaBand } from '@/components/CtaBand';
import { PeopleSpread } from '@/components/PeopleSpread';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { NextUp } from '@/components/NextUp';
import { MilestoneIcon } from '@/components/MilestoneIcon';
import { asset } from '@/lib/site';
import { HeroInside, ORIBI_FIG } from '@/components/HeroInside';

export const metadata: Metadata = pageMeta({
  path: '/about',
  title: "About: a collective of investors and operators | Oribi",
  description: "Oribi is a collective of investors and operators. We identify food Namibia imports, structure the project, build it and run it.",
});

export default function Page() {
  return (
    <>
      <section className="page-hero hero-ed">
        <HeroArt animal="oribi" />
        <div className="wrap">
          <div className="eyebrow reveal">About</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>A collective of investors <em>and operators.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>Oribi brings together people from finance, farming, energy and business structuring. We find food Namibia imports that it could produce or process at home, and we build and run the operations that replace it.</p>
        </div>
        <HeroInside className="page-inside" title="On this page" fig={ORIBI_FIG} items={[
          { href: '#how', title: 'How the collective works', note: 'One method, four steps' },
          { href: '#people', title: 'The people behind Oribi', note: 'Finance, structuring, farming and energy, at one table' },
          { href: '#partners', title: 'Partners in the collective', note: 'Two partners, at the table from the start' },
          { href: '#timeline', title: 'Timeline', note: 'Three years in, and just getting started' },
        ]} />
      </section>
      <section className="section how-ed" id="how">
        <div className="wrap">
          <div className="how-top">
            <div>
              <p className="how-label reveal"><b>01</b><i aria-hidden="true" /><span>How the collective works</span></p>
              <h2 className="reveal">One method, <em>four steps.</em></h2>
            </div>
            <p className="how-lede reveal" style={{ "--d": ".08s" }}>The collective is managed through the Agtech Management Trust. Each project follows the same path, and the same people stay with it from the first numbers to the first delivery.</p>
          </div>
          <div className="how-steps">
            <span className="how-line" aria-hidden="true"><i className="how-drop" /></span>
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
          <p className="how-note reveal">The first project is the Okahandja farm, one of the largest aquaponics facilities in Africa, with 9,800 m² under cover. It began supplying Namibian retailers in late 2023. Potato processing and fish feed production are in development. <Link href="/projects">See the projects</Link>.</p>
        </div>
      </section>
      <PeopleSpread num="02" id="people" more={false} foot={<p>The farm is run day to day by its General Manager.<Link className="fn-link" href="/contact"><span>Contact details</span><span className="fn-arrow"><Arrow /></span></Link></p>} />
      <section className="section">
        <div className="wrap">
          <div className="edp" data-deck="" data-deck-label="Jobs at the farm, in photographs">
            <figure className="edp-a reveal">
              <img src={asset("/assets/img/hands-red.webp")} srcSet={`${asset("/assets/img/hands-red-900.webp")} 1200w, ${asset("/assets/img/hands-red.webp")} 1920w`} sizes="(max-width: 860px) 100vw, 60vw" alt="Two hands setting red lettuce seedlings into the holes of a raft board" width={1920} height={1280} loading="lazy" decoding="async" />
              <figcaption>Seedlings, set by hand</figcaption>
            </figure>
            <p className="edp-fig reveal"><b>35</b> <span>jobs, <em>most of them permanent</em></span></p>
            <figure className="edp-b reveal" style={{ "--d": ".1s" }}>
              <img src={asset("/assets/img/raft-red.webp")} srcSet={`${asset("/assets/img/raft-red-900.webp")} 1200w, ${asset("/assets/img/raft-red.webp")} 1920w`} sizes="(max-width: 860px) 100vw, 40vw" alt="A grower in a green overall carrying a board of red lettuce seedlings" width={1920} height={1280} loading="lazy" decoding="async" />
              <figcaption>A board of red-leaf seedlings</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section navy" id="partners">
        <div className="wrap">
          <p className="how-label reveal"><b>03</b><i aria-hidden="true" /><span>Partners in the collective</span></p>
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
            <img src={asset("/assets/img/farm-illustration.webp")} alt="Illustration of the Okahandja farm from the air: rows of solar panels beside the greenhouse bays, water storage under net and packhouse, with bushveld around them" width={1912} height={823} loading="lazy" decoding="async" />
            <figcaption>Illustration: the solar field beside the greenhouses at Okahandja</figcaption>
          </figure>
        </div>
      </section>
      <section className="band" aria-label="What we grow">
        <img src={asset("/assets/img/tex-herbs-dark.webp")} alt="" loading="lazy" aria-hidden="true" />
        <div className="wrap">
          <div className="sec-label reveal">What this is for</div>
          <p className="q reveal" style={{ "--d": ".06s" }}>Operators first, investors second. Everyone here has run something before.</p>
          <p className="by reveal" style={{ "--d": ".12s" }}>Oribi Collective</p>
        </div>
      </section>
      <section className="section how-ed tl-ed" id="timeline">
        <div className="wrap">
          <div className="how-top">
            <div>
              <p className="how-label reveal"><b>04</b><i aria-hidden="true" /><span>Timeline</span></p>
              <h2 className="reveal">Three years in, <em>and just getting started.</em></h2>
            </div>
          </div>
          <div className="how-steps">
            <span className="how-line" aria-hidden="true"><i className="how-drop" /></span>
            <ol data-deck="" data-deck-label="Timeline">
              {([
                ['truck', 'Late 2023', 'Market entry', <>Oribi begins supplying Namibian retailers.</>],
                ['market', '2025', 'Run on data', <>Production tracking begins in April 2025 across all six systems.</>],
                ['check', '2026', 'Phase 1B', <>The aquaponic growing area doubles; net house, seedling house and expanded packhouse added.</>],
                ['grow', 'Next', 'The next project', <>Potato processing and fish feed production are in development. <Link href="/projects">See the projects.</Link></>],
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
      <CtaBand image="potato-hydroponic.webp" label="Next step" title={<>Considering a role in the <em>next</em> project?</>} secondary={{ href: "/projects", label: "See the projects" }}>
        Tell us what you are looking at. We reply personally, and share project detail under a non-disclosure agreement.
      </CtaBand>
      <NextUp href="/projects" title="The projects: one operating, two in development" />
    </>
  );
}
