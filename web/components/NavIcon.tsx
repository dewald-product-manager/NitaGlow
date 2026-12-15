/** One icon set for every menu on the site (phone tab bar and the menu sheet), so a page always has the same icon. */
const paths = {
  /* the five places in the tab bar: each fills the same 17 by 16 unit space, so none looks smaller than its neighbour */
  home: <path d="M3.5 10.6 12 3.8l8.5 6.8v7.6a1.8 1.8 0 0 1-1.8 1.8h-3.9v-5.4a1.2 1.2 0 0 0-1.2-1.2h-3.2a1.2 1.2 0 0 0-1.2 1.2V20H5.3a1.8 1.8 0 0 1-1.8-1.8z" />,
  about: <path d="M9.2 11a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8zM3.2 18.6c0-2.7 2.5-4.6 6-4.6s6 1.9 6 4.6a1.2 1.2 0 0 1-1.2 1.2H4.4a1.2 1.2 0 0 1-1.2-1.2zM15.6 4.4a3.4 3.4 0 0 1 0 6.4M17.6 14.4c2 .6 3.2 2.2 3.2 4.2v1.2" />,
  projects: <path d="M12 4l8.7 4.7L12 13.4 3.3 8.7zM3.3 14.3 12 19.8l8.7-5.5" />,
  investors: <path d="M5.3 8h13.4a1.8 1.8 0 0 1 1.8 1.8v8.4a1.8 1.8 0 0 1-1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8V9.8A1.8 1.8 0 0 1 5.3 8zM8.8 8V5.8A1.8 1.8 0 0 1 10.6 4h2.8a1.8 1.8 0 0 1 1.8 1.8V8M3.5 13.2h17M12 12.2v2" />,
  market: <path d="M4 18l5-5 4 3 7-8M15 8h5v5" />,
  resources: <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 8h6" />,
  contact: <path d="M5 6h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4.5 7l7.5 6 7.5-6" />,
  menu: <path d="M5.3 4h3.4a1.3 1.3 0 0 1 1.3 1.3v3.4A1.3 1.3 0 0 1 8.7 10H5.3A1.3 1.3 0 0 1 4 8.7V5.3A1.3 1.3 0 0 1 5.3 4zM15.3 4h3.4A1.3 1.3 0 0 1 20 5.3v3.4a1.3 1.3 0 0 1-1.3 1.3h-3.4A1.3 1.3 0 0 1 14 8.7V5.3A1.3 1.3 0 0 1 15.3 4zM5.3 14h3.4a1.3 1.3 0 0 1 1.3 1.3v3.4A1.3 1.3 0 0 1 8.7 20H5.3A1.3 1.3 0 0 1 4 18.7v-3.4A1.3 1.3 0 0 1 5.3 14zM15.3 14h3.4a1.3 1.3 0 0 1 1.3 1.3v3.4a1.3 1.3 0 0 1-1.3 1.3h-3.4a1.3 1.3 0 0 1-1.3-1.3v-3.4a1.3 1.3 0 0 1 1.3-1.3z" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  back: <path d="M14.5 5.5L8 12l6.5 6.5" />,
  /* milestones on the project timelines, same grid and line */
  study: <path d="M7 3.5h7l4 4V20.5H7zM14 3.5V8h4M10 16.5v-3M12.5 16.5v-5M15 16.5v-2" />,
  permit: <path d="M12 3.5l7 3v5c0 4.4-2.9 7.6-7 9-4.1-1.4-7-4.6-7-9v-5zM9 12l2.2 2.2L15.5 10" />,
  grow: <path d="M12 20.5v-8M12 12.5c0-3.5 2.5-6 6.5-6 0 3.8-2.6 6-6.5 6zM12 14.5c0-2.8-2-4.8-5.5-4.8 0 3 2.2 4.8 5.5 4.8zM6 20.5h12" />,
  truck: <path d="M3 7h11v9H3zM14 10h3.8l3.2 3.2V16h-7M6.5 18.5a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2zM17.5 18.5a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z" />,
  funds: <path d="M3.5 7.5h17v10h-17zM12 15a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6.5 10.5v2M17.5 12.5v2" />,
  sign: <path d="M7 3.5h7l4 4V20.5H7zM14 3.5V8h4M9.5 16.5c1.2-1.4 2-2 2.5-2 .8 0 .3 2 1.2 2 .6 0 1-1 1.8-1" />,
  crane: <path d="M4 20.5h9M8 20.5v-16M4 4.5h16M8 8.5l3-4M17 4.5V10M15.5 10h3v2.5h-3z" />,
  leaf: <path d="M5 19c0-8 5-13 14-14-.5 9-5.5 14-14 14zM5 19l7-7" />,
  check: <path d="M4.5 12.5l4.5 4.5 10.5-10.5" />,
  partners: <path d="M9.5 7.5a4.5 4.5 0 1 0 0 9h1M14.5 7.5a4.5 4.5 0 1 1 0 9h-1M9 12h6" />,
};

export type NavIconName = keyof typeof paths;

/** The icon for each page path. */
export const iconFor: Record<string, NavIconName> = {
  '/': 'home', '/about': 'about', '/projects': 'projects', '/market': 'market', '/investors': 'investors', '/resources': 'resources', '/contact': 'contact',
};

/** At any size the line keeps the same drawn weight (1.6 units at the menu's 22px, about 1.5px). */
export function NavIcon({ name, size = 22 }: { name: NavIconName; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={(1.6 * 22 / size).toFixed(2)} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

/* the same five, filled: the tab you are in. Only the parts that make a body are filled; the rest stays a line */
const solid = {
  home: { fill: 'M3.5 10.6 12 3.8l8.5 6.8v7.6a1.8 1.8 0 0 1-1.8 1.8h-3.9v-5.4a1.2 1.2 0 0 0-1.2-1.2h-3.2a1.2 1.2 0 0 0-1.2 1.2V20H5.3a1.8 1.8 0 0 1-1.8-1.8z', line: '', cut: '' },
  projects: { fill: 'M12 4l8.7 4.7L12 13.4 3.3 8.7z', line: 'M3.3 14.3 12 19.8l8.7-5.5', cut: '' },
  investors: { fill: 'M5.3 8h13.4a1.8 1.8 0 0 1 1.8 1.8v8.4a1.8 1.8 0 0 1-1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8V9.8A1.8 1.8 0 0 1 5.3 8z', line: 'M8.8 8V5.8A1.8 1.8 0 0 1 10.6 4h2.8a1.8 1.8 0 0 1 1.8 1.8V8', cut: 'M3 13.2h6.6M14.4 13.2H21' },
  about: { fill: 'M9.2 11a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8zM3.2 18.6c0-2.7 2.5-4.6 6-4.6s6 1.9 6 4.6a1.2 1.2 0 0 1-1.2 1.2H4.4a1.2 1.2 0 0 1-1.2-1.2z', line: 'M15.6 4.4a3.4 3.4 0 0 1 0 6.4M17.6 14.4c2 .6 3.2 2.2 3.2 4.2v1.2', cut: '' },
  menu: { fill: 'M5.3 4h3.4a1.3 1.3 0 0 1 1.3 1.3v3.4A1.3 1.3 0 0 1 8.7 10H5.3A1.3 1.3 0 0 1 4 8.7V5.3A1.3 1.3 0 0 1 5.3 4zM15.3 4h3.4A1.3 1.3 0 0 1 20 5.3v3.4a1.3 1.3 0 0 1-1.3 1.3h-3.4A1.3 1.3 0 0 1 14 8.7V5.3A1.3 1.3 0 0 1 15.3 4zM5.3 14h3.4a1.3 1.3 0 0 1 1.3 1.3v3.4A1.3 1.3 0 0 1 8.7 20H5.3A1.3 1.3 0 0 1 4 18.7v-3.4A1.3 1.3 0 0 1 5.3 14zM15.3 14h3.4a1.3 1.3 0 0 1 1.3 1.3v3.4a1.3 1.3 0 0 1-1.3 1.3h-3.4a1.3 1.3 0 0 1-1.3-1.3v-3.4a1.3 1.3 0 0 1 1.3-1.3z', line: '', cut: '' },
} as const;

/** A tab's icon: the outline, and the filled version that fades in over it when the tab is the current one. */
export function TabIcon({ name }: { name: keyof typeof solid }) {
  const s = solid[name];
  return (
    <span className="tab-ico" aria-hidden="true">
      <NavIcon name={name} size={24} />
      <svg className="tab-solid" viewBox="0 0 24 24" width={24} height={24} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="ts-fill" d={s.fill} />
        {s.line && <path d={s.line} />}
        {s.cut && <path className="ts-cut" d={s.cut} />}
      </svg>
      {name === 'menu' && <span className="tab-x"><NavIcon name="close" size={24} /></span>}
    </span>
  );
}
