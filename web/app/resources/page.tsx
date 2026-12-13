import type React from 'react';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { HeroArt, heroFig } from '@/components/HeroArt';
import { HeroInside } from '@/components/HeroInside';
import Link from 'next/link';
import { Arrow, ArrowOut } from '@/components/Arrow';
import { CtaBand } from '@/components/CtaBand';
import { NextUp } from '@/components/NextUp';
import { Newspaper } from '@/components/Newspaper';
import { Journal } from '@/components/Journal';
import { articles } from '@/lib/articles';
import { asset } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/resources',
  title: 'Resources: press coverage and articles | Oribi',
  description: 'Everything written about Oribi in the trade and farming press, our own articles on aquaponics and fresh supply, and the public sources behind the numbers on this site.',
});

const reading = [
  {
    src: 'FAO · 2014',
    title: 'Small-scale aquaponic food production: integrated fish and plant farming (Technical Paper 589)',
    url: 'https://openknowledge.fao.org/items/56712861-9706-4b04-b86d-b0778a903b23',
  },
  {
    src: 'UC Davis · Postharvest',
    title: 'Lettuce, crisphead: storage temperature, shelf life and respiration',
    url: 'https://postharvest.ucdavis.edu/fr/node/8096',
  },
  {
    src: 'Namibian Agronomic Board',
    title: 'Market Share Promotion: the local share importers must buy',
    url: 'https://www.nab.com.na/horticulture/market-share-price/',
  },
  {
    src: 'SADC · Oct 2025',
    title: 'SADC Secretariat and FAO pitch to mobilise US$2.1 billion for regional agri-food investment projects',
    url: 'https://www.sadc.int/latest-news/sadc-secretariat-and-fao-pitch-mobilise-us-21-billion-regional-investments-projects',
  },
];

export default function Page() {
  return (
    <>
      <section className="page-hero hero-ed">
        <HeroArt animal="zebra" />
        <div className="wrap">
          <div className="eyebrow reveal">Resources</div>
          <h1 className="reveal" style={{ '--d': '.08s' }}>Read up before <em>you visit.</em></h1>
          <p className="lede reveal" style={{ '--d': '.16s' }}>What the trade and farming press have written about Oribi, our own notes on how the method works, and the public sources behind the numbers on this site.</p>
          <div className="hero-actions reveal" style={{ '--d': '.24s' }}><a className="btn btn-primary" href="#press">Press coverage <Arrow /></a><a className="btn btn-ghost" href="#articles">Oribi articles</a></div>
        </div>
        <HeroInside className="page-inside" title="On this page" fig={heroFig("zebra")} items={[
          { href: '#press', title: 'Oribi in the press', note: 'What the trade has written about us' },
          { href: '#articles', title: 'Greenhouse journal', note: 'Notes from the greenhouse floor' },
          { href: '#reading', title: 'Further reading', note: 'The sources behind the numbers' },
        ]} />
      </section>
      <section className="section" id="press">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> Oribi in the press</div>
          <div className="p-head">
            <h2 className="reveal">What the trade has <em>written about us.</em></h2>
            <p className="reveal">Independent coverage from the horticulture and farming press, in Namibia, South Africa and internationally. Each link opens the original article.</p>
          </div>
          <Newspaper />
          <p className="note reveal">These links open reports published by third parties. Oribi is not responsible for their content.</p>
        </div>
      </section>
      <section className="section jr-sec wb-sec" id="articles">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> Greenhouse journal</div>
          <div className="p-head">
            <h2 className="reveal">Notes from <em>the greenhouse floor.</em></h2>
            <p className="reveal">Short, sourced pieces on aquaponics, fresh supply and farming in a dry country, written for buyers, partners and anyone curious about how the food gets to the shelf.</p>
          </div>
          <Journal entries={articles.map(({ slug, kicker, title, titleEm, summary, read, date }) => ({ slug, kicker, title, titleEm, summary, read, date }))} />
        </div>
      </section>
      <section className="section" id="reading">
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> Further reading</div>
          <div className="p-head">
            <h2 className="reveal">The sources <em>behind the numbers.</em></h2>
            <p className="reveal">Public research and policy documents we draw on. The full list of market figures and their sources is on the <Link href="/market">Market page</Link>.</p>
          </div>
          <ul className="press press-3 rail refs-cards">
            {reading.map((r, i) => {
              const [pub, when] = r.src.split(' · ');
              return (
                <li className="reveal" key={r.url} style={{ '--d': `${(i % 3) * 0.08}s` } as React.CSSProperties}>
                  <a className="press-card" href={r.url} target="_blank" rel="noopener">
                    <span className="pc-top">
                      <span className="pub">{pub}</span>
                      <span className="go" aria-hidden="true"><ArrowOut /></span>
                    </span>
                    <span className="ttl">{r.title}</span>
                    <span className="pc-foot">
                      <span className="pc-chip">{when ?? 'Reference'}</span>
                      <span className="pc-read">Open the source</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand image="spinach-greenhouse.webp" label="Next step" title={<>Rather see it <em>for yourself?</em></>} secondary={{ href: '/contact', label: 'Arrange a visit' }}>
        Reading only goes so far. Start a conversation, or come and walk the greenhouse at Okahandja.
      </CtaBand>
      <NextUp href="/contact" title="Contact the team" />
    </>
  );
}
