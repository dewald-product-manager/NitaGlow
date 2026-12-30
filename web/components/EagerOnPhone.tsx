'use client';

import { useEffect } from 'react';

/** Warm images as a swipe row approaches them, without downloading the entire row at once. */
export function EagerOnPhone({ selector }: { selector: string }) {
  useEffect(() => {
    if (!window.matchMedia('(max-width: 860px)').matches) return;
    const images = Array.from(document.querySelectorAll<HTMLImageElement>(selector));
    if (!('IntersectionObserver' in window)) return;

    const observers = new Map<Element, IntersectionObserver>();
    for (const img of images) {
      const row = img.closest('[data-deck]');
      if (!row) continue;
      let observer = observers.get(row);
      if (!observer) {
        observer = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const image = entry.target as HTMLImageElement;
            image.loading = 'eager';
            image.decoding = 'async';
            observer?.unobserve(image);
          }
        }, { root: row, rootMargin: '0px 100% 0px 100%' });
        observers.set(row, observer);
      }
      observer.observe(img);
    }

    return () => observers.forEach((observer) => observer.disconnect());
  }, [selector]);
  return null;
}
