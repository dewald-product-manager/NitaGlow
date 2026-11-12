/** One icon set for every menu on the site (phone tab bar and the menu sheet), so a page always has the same icon. */
const paths = {
  home: <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z" />,
  about: <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5M16 5.5a3 3 0 0 1 0 5.5M17.5 14c1.7.6 2.7 2.4 3 5" />,
  projects: <path d="M3 19h18M5 19v-7.5C5 8.5 8 6 12 6s7 2.5 7 5.5V19M9 19v-5h6v5" />,
  market: <path d="M4 18l5-5 4 3 7-8M15 8h5v5" />,
  resources: <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 8h6" />,
  contact: <path d="M5 6h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4.5 7l7.5 6 7.5-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
};

export type NavIconName = keyof typeof paths;

/** The icon for each page path. */
export const iconFor: Record<string, NavIconName> = {
  '/': 'home', '/about': 'about', '/projects': 'projects', '/market': 'market', '/resources': 'resources', '/contact': 'contact',
};

export function NavIcon({ name }: { name: NavIconName }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
