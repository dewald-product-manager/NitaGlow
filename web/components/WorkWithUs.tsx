import Link from 'next/link';
import { MilestoneIcon } from './MilestoneIcon';
import { Rows } from './mobile/Rows';
import { WayCards } from './WayCards';

/* written to follow "We bring" and "We look for" in a sentence; on the cards each stands on its own line, so it is capitalised there */
const WAYS = [
  { key: 'investor', img: 'greenhouse-rows', alt: 'Rows of red and green lettuce under cover at the Okahandja farm', short: 'Investors', name: 'Investors', icon: 'funds', href: '/contact?as=investor#enquiry', bring: 'an operating farm you can inspect and a pipeline built on import gaps that have been sized.', look: 'strategic and financial investors for the projects in development.' },
  { key: 'dfi', img: 'team-fish', alt: 'Members of the farm team holding a tilapia from the tanks', short: 'Development finance', name: 'Development finance institutions', icon: 'partners', href: '/contact?as=development-finance#enquiry', bring: 'projects that replace imports, create local jobs and buy from local growers.', look: 'development finance partners for projects in development.' },
  { key: 'grower', img: 'hands-red', alt: 'Hands setting red lettuce seedlings into the growing rafts', short: 'Operators and growers', name: 'Operators and growers', icon: 'grow', href: '/contact?as=grower#enquiry', bring: 'a structured project and a route to market around your crop or your skills.', look: 'growers who can supply the next projects, and operators who can run them.' },
  { key: 'offtaker', img: 'spinach-shelf', alt: 'A retail shelf stocked with packs of spinach', short: 'Off-takers', name: 'Off-takers', icon: 'truck', href: '/contact?as=off-taker#enquiry', bring: 'local supply on a shorter road, with fresher product and steadier availability.', look: 'retailers, wholesalers and processors who will buy what our projects make.' },
] as const;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** "Four ways to work with us", on the home page: a held row of cards on wide screens, a list that opens in place on phones. */
export function WorkWithUs() {
  return (
    <section className="section" id="partners-wanted" aria-labelledby="ww-h">
      <div className="wrap">
        <WayCards
          label="Ways to work with us"
          ways={WAYS.map((w) => ({
            ...w,
            rows: [['We bring', cap(w.bring)], ['We look for', cap(w.look)]] as const,
            cta: <Link className="btn btn-primary" href={w.href}>Start a conversation</Link>,
          }))}
        >
          <div className="sec-label reveal">Who we want to hear from</div>
          <div className="p-head">
            <h2 className="reveal" id="ww-h">Four ways <em>to work with us.</em></h2>
            <p className="reveal">Every project needs capital, people who can run it, growers who can supply it and buyers who will take what it makes.</p>
          </div>
        </WayCards>
        <Rows name="ways" items={WAYS.map((w) => ({
          t: w.short, icon: <MilestoneIcon name={w.icon} size={34} />,
          body: <><p><b>We bring</b> {w.bring}</p><p><b>We look for</b> {w.look}</p><Link className="btn btn-primary" href={w.href}>Start a conversation</Link></>,
        }))} />
      </div>
    </section>
  );
}
