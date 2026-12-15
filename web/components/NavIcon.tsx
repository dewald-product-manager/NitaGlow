import { milestoneArt } from './MilestoneIcon';
import { pen } from './penArt';

/** Every icon by name: the places in the menu, and the milestones on the project timelines. All are hand drawn, in one pen. */
export type NavIconName = keyof typeof pen | 'study' | 'permit' | 'grow' | 'truck' | 'funds' | 'sign' | 'crane' | 'leaf' | 'check' | 'partners';

/** The icon for each page path. */
export const iconFor: Record<string, NavIconName> = {
  '/': 'home', '/about': 'about', '/projects': 'projects', '/market': 'market', '/investors': 'investors', '/resources': 'resources', '/contact': 'contact',
};

const lineOf = (name: NavIconName) => (name in pen ? pen[name as keyof typeof pen][0] : milestoneArt[name]?.[0]);

/** At any size the pen keeps the same weight, about 1.5px. */
export function NavIcon({ name, size = 22 }: { name: NavIconName; size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={((1.5 * 48) / size).toFixed(2)} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={lineOf(name)} />
    </svg>
  );
}

/** A tab's icon: the pen line, and the green wash that comes up behind it when the tab is the current one. */
export function TabIcon({ name }: { name: 'home' | 'projects' | 'investors' | 'about' | 'menu' }) {
  const [line, wash] = pen[name];
  return (
    <span className="tab-ico" aria-hidden="true">
      <svg viewBox="0 0 48 48" width={27} height={27} fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
        <path className="ti-wash" d={wash} stroke="none" />
        <path className="ti-line" d={line} pathLength={1} />
      </svg>
      {name === 'menu' && <span className="tab-x"><NavIcon name="close" size={25} /></span>}
    </span>
  );
}
