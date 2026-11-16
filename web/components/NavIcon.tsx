/** One icon set for every menu on the site (phone tab bar and the menu sheet), so a page always has the same icon. */
const paths = {
  home: <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z" />,
  about: <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5M16 5.5a3 3 0 0 1 0 5.5M17.5 14c1.7.6 2.7 2.4 3 5" />,
  projects: <path d="M3 19h18M5 19v-7.5C5 8.5 8 6 12 6s7 2.5 7 5.5V19M9 19v-5h6v5" />,
  market: <path d="M4 18l5-5 4 3 7-8M15 8h5v5" />,
  resources: <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 8h6" />,
  contact: <path d="M5 6h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4.5 7l7.5 6 7.5-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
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
};

export type NavIconName = keyof typeof paths;

/** The icon for each page path. */
export const iconFor: Record<string, NavIconName> = {
  '/': 'home', '/about': 'about', '/projects': 'projects', '/market': 'market', '/resources': 'resources', '/contact': 'contact',
};

/** At any size the line keeps the same drawn weight (1.6 units at the menu's 22px, about 1.5px). */
export function NavIcon({ name, size = 22 }: { name: NavIconName; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={(1.6 * 22 / size).toFixed(2)} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
