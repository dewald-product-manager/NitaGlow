import type { Metadata } from 'next';
import { HeroArt } from '@/components/HeroArt';
import { CtaBand } from '@/components/CtaBand';
import { TeamReveal } from '@/components/TeamReveal';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { NextUp } from '@/components/NextUp';
import { MilestoneIcon } from '@/components/MilestoneIcon';
import { asset } from '@/lib/site';
import { HeroInside, ORIBI_FIG } from '@/components/HeroInside';

export const metadata: Metadata = {
  title: "About: a collective of investors and operators | Oribi",
  description: "Oribi is a collective of investors and operators. We identify food Namibia imports, structure the project, build it and run it.",
};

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
      <section className="section" id="how">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> How the collective works</div>
          <div className="p-head">
            <h2 className="reveal">One method, <em>four steps.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>The collective is managed through the Agtech Management Trust. Each project follows the same path, and the same people stay with it from the first numbers to the first delivery.</p>
          </div>
          <ol className="stepper">
            <li className="reveal" style={{ "--d": ".00s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="study" size={30} /></span>
              <span className="tl-when">Step 1</span>
              <h3>Identify an import gap</h3>
              <p>Find food that Namibia imports at a cost it should not have to carry, and size the gap.</p>
            </li>
            <li className="reveal" style={{ "--d": ".08s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="sign" size={30} /></span>
              <span className="tl-when">Step 2</span>
              <h3>Structure</h3>
              <p>Build the technical and financial case, and put supply, offtake and funding in place.</p>
            </li>
            <li className="reveal" style={{ "--d": ".16s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="crane" size={30} /></span>
              <span className="tl-when">Step 3</span>
              <h3>Build</h3>
              <p>Choose the technology that does the job best, and build the operation.</p>
            </li>
            <li className="reveal" style={{ "--d": ".24s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="leaf" size={30} /></span>
              <span className="tl-when">Step 4</span>
              <h3>Operate</h3>
              <p>Run it, supply Namibian customers, and carry what we learn into the next project.</p>
            </li>
          </ol>
          <p className="reveal narrow" style={{ marginTop: "32px" }}>The first project is the Okahandja farm, one of the largest aquaponics facilities in Africa, with 9,800 m² under cover. It began supplying Namibian retailers in late 2023. Potato processing and fish feed production are in development. <Link href="/projects">See the projects.</Link></p>
        </div>
      </section>
      <section className="section tint" id="people">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> The people behind Oribi</div>
          <h2 className="reveal" style={{ maxWidth: "22ch" }}>Finance, structuring, farming and energy, <em>at one table.</em></h2>
          <TeamReveal />
          <p className="reveal narrow" style={{ marginTop: "32px" }}>The farm is run day to day by its General Manager.<Link className="fn-link" href="/contact"><span>Contact details</span><span className="fn-arrow"><Arrow /></span></Link></p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid g2 ri-pair" data-imgs>
            <figure className="photo tall ri">
              <img src={asset("/assets/img/batch-portrait.webp")} srcSet={`${asset("/assets/img/batch-portrait-900.webp")} 1200w, ${asset("/assets/img/batch-portrait.webp")} 1920w`} sizes="100vw" alt="A grower in a green overall crouching beside a raft bed, with a hand-written batch sign" loading="lazy" style={{ objectPosition: "50% 0%" }} />
              <figcaption>On the greenhouse floor</figcaption>
            </figure>
            <figure className="photo tall ri">
              <img src={asset("/assets/img/team-hairnets.webp")} srcSet={`${asset("/assets/img/team-hairnets-900.webp")} 1200w, ${asset("/assets/img/team-hairnets.webp")} 1920w`} sizes="100vw" alt="Two growers in hairnets tending lettuce in the greenhouse" loading="lazy" style={{ objectPosition: "62% 50%" }} />
              <figcaption>35 jobs, most of them permanent</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section navy" id="partners">
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> Partners in the collective</div>
          <div className="p-head">
            <h2 className="reveal">Two partners, at the table <em>from the start.</em></h2>
            <p className="reveal">Bravura brings structuring, governance and investor relationships. SolarSaver brings the energy. Both are part of the management collective through their principals.</p>
          </div>
          <div className="allies duo" data-duo>
            <article className="ally reveal" style={{ "--bg": `url(${asset("/assets/img/bg-willem-bodenstein.webp")})` }}>
              <div className="logo-tile"><img src={asset("/assets/img/logo-bravura@2x.png")} alt="Bravura logo" width={520} height={170} loading="lazy" decoding="async" /></div>
              <div className="ally-body">
                <span className="tag">Management collective · Founding team</span>
                <h3>Bravura</h3>
                <p>Bravura is part of the management collective through its principals. Our chairman, Willem Bodenstein, heads Bravura Namibia, the Windhoek office of the Bravura advisory group, which supports structuring, governance and investor relationships.</p>
                <ul className="chips"><li>Structuring</li><li>Governance</li><li>Investor relationships</li></ul>
                <span className="lead"><img src={asset("/assets/img/team-willem-bodenstein.webp")} alt="" width={44} height={44} loading="lazy" decoding="async" /><span>Led by Willem Bodenstein<small>Chairman, Oribi · Head of Bravura Namibia</small></span></span>
              </div>
            </article>
            <article className="ally reveal" style={{ "--d": ".1s", "--bg": `url(${asset("/assets/img/bg-stuart-batchelor.webp")})` }}>
              <div className="logo-tile"><img className="tall" src={asset("/assets/img/logo-solarsaver.png")} alt="SolarSaver logo" width={306} height={200} loading="lazy" decoding="async" /></div>
              <div className="ally-body">
                <span className="tag">Management collective · Energy partner</span>
                <h3>SolarSaver</h3>
                <p>SolarSaver finances, builds and operates solar systems for businesses across southern Africa, so clients pay for the power rather than the equipment. It is part of the management collective through its principals, and supplies the off-grid solar system that runs the Okahandja farm, backed by a generator.</p>
                <ul className="chips"><li>Off-grid solar</li><li>Generator backup</li><li>Renewable strategy that scales</li></ul>
                <span className="lead"><img src={asset("/assets/img/team-stuart-batchelor.webp")} alt="" width={44} height={44} loading="lazy" decoding="async" /><span>Led by Stuart Batchelor<small>Director of SolarSaver</small></span></span>
              </div>
            </article>
          </div>
          <figure className="photo cine px reveal-img" style={{ marginTop: "clamp(28px,3.4vw,44px)" }}>
            <img src={asset("/assets/img/farm-illustration.webp")} alt="Illustration of the Okahandja farm from the air: rows of solar panels beside the greenhouse bays, water storage under net and packhouse, with bushveld around them" width={1080} height={566} loading="lazy" decoding="async" />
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
      <section className="section" id="timeline">
        <div className="wrap">
          <div className="sec-label reveal"><b>04</b> Timeline</div>
          <h2 className="reveal">Three years in, <em>and just getting started.</em></h2>
          <ol className="stepper">
            <li className="reveal" style={{ "--d": ".00s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="truck" size={30} /></span>
              <span className="tl-when">Late 2023</span>
              <h3>Market entry</h3>
              <p>Oribi begins supplying Namibian retailers.</p>
            </li>
            <li className="reveal" style={{ "--d": ".08s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="market" size={30} /></span>
              <span className="tl-when">2025</span>
              <h3>Run on data</h3>
              <p>Production tracking begins in April 2025 across all six systems.</p>
            </li>
            <li className="reveal" style={{ "--d": ".16s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="check" size={30} /></span>
              <span className="tl-when">2026</span>
              <h3>Phase 1B</h3>
              <p>The aquaponic growing area doubles; net house, seedling house and expanded packhouse added.</p>
            </li>
            <li className="reveal" style={{ "--d": ".24s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="grow" size={30} /></span>
              <span className="tl-when">Next</span>
              <h3>The next project</h3>
              <p>Potato processing and fish feed production are in development. <Link href="/projects">See the projects.</Link></p>
            </li>
          </ol>
        </div>
      </section>
      <CtaBand image="tilapia-school.webp" label="Next step" title={<>Considering a role in the <em>next</em> project?</>} secondary={{ href: "/projects", label: "See the projects" }}>
        Tell us what you are looking at. We reply personally, and share project detail under a non-disclosure agreement.
      </CtaBand>
      <NextUp href="/projects" title="The projects: one operating, two in development" />
    </>
  );
}
