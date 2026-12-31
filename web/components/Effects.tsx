'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { initEffects } from '@/lib/effects';
import { initSmoothWheel } from '@/lib/smooth';
import { initGlideLinks } from '@/lib/glide';

type VTDocument = Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };

/** Runs the scroll and reveal behaviour, and re-runs it after each client-side navigation. */
export function Effects() {
  const pathname = usePathname();
  const router = useRouter();
  const first = useRef(true);
  const done = useRef<(() => void) | null>(null);
  const crossfaded = useRef(false);
  useEffect(() => initSmoothWheel(), []);
  useEffect(() => initGlideLinks(), []);
  useEffect(() => initEffects(), [pathname]);

  /* moving to another page cross-fades: the browser holds a picture of the old page, the new one is laid out beneath
     it, and the two blend (the header and tab bar stay still). Links keep their own click handlers (a menu still
     closes); only the navigation itself is started here, once the old page has been captured. Without view
     transitions, or with reduced motion, links navigate as before. */
  useEffect(() => {
    const doc = document as VTDocument;
    if (!doc.startViewTransition) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.origin !== location.origin) return;
      if (a.pathname === location.pathname) return;
      if (/\.(pdf|xml|txt|webmanifest|jpe?g|png|webp|svg|zip)$/i.test(a.pathname)) return;
      e.preventDefault();
      const href = a.pathname + a.search + a.hash;
      crossfaded.current = true;
      doc.startViewTransition!(() => new Promise<void>((resolve) => {
        const t = window.setTimeout(resolve, 1500); /* never hold the old picture for long */
        done.current = () => { window.clearTimeout(t); resolve(); };
        router.push(href);
      }));
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  /* the new page is in place: let the cross-fade run */
  useLayoutEffect(() => {
    done.current?.();
    done.current = null;
    if (first.current) return;
    const heading = document.querySelector<HTMLElement>('#main h1');
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }, [pathname]);

  /* a new page reached without a cross-fade (the back button, an older browser) arrives with a soft fade rather than a
     cut (not on the first load, which has its own opening) */
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (crossfaded.current) { crossfaded.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.getElementById('main')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }, [pathname]);
  return null;
}
