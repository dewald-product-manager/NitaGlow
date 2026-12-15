'use client';

import { useEffect } from 'react';

/**
 * Pictures inside a swipe row that start off to the side are never "near the screen" to the browser, so lazy loading
 * leaves them blank until the card arrives. On phones this loads the pictures that match the selector straight away,
 * and paints each together with its card rather than a moment after it.
 */
export function EagerOnPhone({ selector }: { selector: string }) {
  useEffect(() => {
    if (!window.matchMedia('(max-width: 860px)').matches) return;
    document.querySelectorAll<HTMLImageElement>(selector).forEach((img) => { img.decoding = 'sync'; img.loading = 'eager'; });
  }, [selector]);
  return null;
}
