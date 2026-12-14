'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { initEffects } from '@/lib/effects';
import { initSmoothWheel } from '@/lib/smooth';
import { initBackTop, initGlideLinks } from '@/lib/glide';

/** Runs the scroll and reveal behaviour, and re-runs it after each client-side navigation. */
export function Effects() {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => initSmoothWheel(), []);
  useEffect(() => initGlideLinks(), []);
  useEffect(() => initBackTop(), []);
  useEffect(() => initEffects(), [pathname]);
  /* a new page arrives with a soft fade rather than a cut (not on the first load, which has its own opening) */
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.getElementById('main')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
  }, [pathname]);
  return null;
}
