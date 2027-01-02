"use client";

import { createContext, use, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { scrollRangeTo } from "@/lib/motion.mjs";
import { ArrowIcon, BackIcon } from "./icons";

const CarouselContext = createContext<{ active: number; total: number; go: (i: number) => void } | null>(null);

/**
 * Keep the tab controls and panel relationships stable, but mount only the
 * active shelf. This avoids hydrating product actions and image wrappers for
 * several offscreen shelves at once. Arrow keys follow the WAI-ARIA tabs pattern.
 */
export function Tabs({ labels, panels, label, className = "" }: { labels: string[]; panels: ReactNode[]; label: string; className?: string }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number) => {
    const n = (i + labels.length) % labels.length;
    setActive(n);
    const tab = tabs.current[n];
    tab?.focus({ preventScroll: true });
    if (tab) scrollRangeTo(tab.parentElement, tab);
  };
  return (
    <div className={className}>
      <div data-ng-tablist role="tablist" aria-label={label} className="rail -mx-[var(--gutter)] gap-1 border-b border-ink/10 px-[var(--gutter)]">
        {labels.map((l, i) => (
          <button
            key={l}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`${id}-t${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${id}-p${i}`}
            tabIndex={active === i ? 0 : -1}
            data-ng-tab
            onClick={() => go(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(active + 1);
              else if (e.key === "ArrowLeft") go(active - 1);
              else if (e.key === "Home") go(0);
              else if (e.key === "End") go(labels.length - 1);
              else return;
              e.preventDefault();
            }}
          >
            {l}
          </button>
        ))}
      </div>
      {panels.map((p, i) => (
        <div key={i} id={`${id}-p${i}`} role="tabpanel" aria-labelledby={`${id}-t${i}`} hidden={active !== i} className="pt-6">
          {active === i ? p : null}
        </div>
      ))}
    </div>
  );
}

/**
 * Swipeable carousel on native scroll-snap (real momentum on phones), with
 * tabs and a counter that follow the swipe, and buttons for mouse and keyboard.
 */
export function SnapCarousel({ labels, slides, label, railClassName = "" }: { labels: string[]; slides: ReactNode[]; label: string; railClassName?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const tabRail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const lastPortrait = useRef("");
  const navFocus = useRef<string | null>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!el.clientWidth) return;
        const index = Math.round(el.scrollLeft / el.clientWidth);
        setActive(Math.max(0, Math.min(slides.length - 1, index)));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [slides.length]);

  useEffect(() => {
    const rail = tabRail.current;
    scrollRangeTo(rail, rail?.querySelector('[aria-current="true"]') ?? null);
  }, [active]);

  // Only warm adjacent responsive sources once the stage is near the viewport.
  useEffect(() => {
    const el = track.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      for (const i of [active - 1, active + 1]) {
        const img = el.children[i]?.querySelector<HTMLImageElement>("[data-range-portrait]");
        if (img) img.loading = "eager";
      }
    }, { rootMargin: "300px 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  // Keep the last decoded portrait under the incoming photo. Only this
  // decorative layer fades. Links, controls and layout switch immediately.
  useLayoutEffect(() => {
    const slide = track.current?.children[active];
    if (!slide) return;
    if (navFocus.current) {
      const button = slide.querySelector<HTMLButtonElement>(navFocus.current);
      const fallback = slide.querySelector<HTMLButtonElement>("[data-range-nav]:enabled");
      (button?.disabled ? fallback : button)?.focus({ preventScroll: true });
      navFocus.current = null;
    }
    const photo = slide.querySelector<HTMLImageElement>("[data-range-portrait]");
    const frame = photo?.parentElement;
    if (!photo || !frame || !photo.decode) return;
    const prior = lastPortrait.current;
    let cancelled = false;
    let fade: Animation | undefined;
    if (prior) {
      frame.style.backgroundImage = 'url("' + prior + '")';
      photo.style.opacity = "0";
      photo.loading = "eager";
    }
    const clear = () => {
      photo.style.opacity = "";
      frame.style.backgroundImage = "";
    };
    photo.decode().then(() => {
      if (cancelled) return;
      lastPortrait.current = photo.currentSrc;
      if (!prior || prior === photo.currentSrc || !photo.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        clear();
        return;
      }
      photo.style.opacity = "";
      fade = photo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: "cubic-bezier(.22,.75,.24,1)" });
      fade.onfinish = clear;
    }).catch(() => {
      // A failed image leaves the last good frame intact.
      if (!cancelled && photo.naturalWidth) clear();
    });
    return () => {
      cancelled = true;
      fade?.cancel();
      clear();
    };
  }, [active]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const n = Math.max(0, Math.min(slides.length - 1, i));
    const direction = document.activeElement?.getAttribute("data-range-nav");
    if (direction && n !== active) navFocus.current = '[data-range-nav="' + direction + '"]';
    el.scrollTo({ left: n * el.clientWidth, behavior: "instant" });
    setActive(n);
  };
  return (
    <CarouselContext value={{ active, total: slides.length, go }}>
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div data-ng-tablist ref={tabRail} className={`rail container-x gap-1 ${railClassName}`} role="group" aria-label={`${label}: choose`}>
        {labels.map((l, i) => (
          <button
            key={l}
            type="button"
            aria-current={active === i ? "true" : undefined}
            data-ng-tab
            onClick={() => go(i)}
          >
            {l}
          </button>
        ))}
      </div>
      <div
        ref={track}
        data-ng-stage
        className="relative isolate flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-live="polite"
      >
        {slides.map((s, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${labels[i]}`}
            inert={active !== i ? true : undefined}
            aria-hidden={active !== i ? true : undefined}
            className="grid w-full shrink-0 snap-start snap-always"
          >
            {s}
          </div>
        ))}
      </div>
    </div>
    </CarouselContext>
  );
}

/** Previous / counter / next, placed inside each slide. */
export function CarouselNav({ className = "" }: { className?: string }) {
  const ctx = use(CarouselContext);
  if (!ctx) return null;
  const { active, total, go } = ctx;
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className={`inline-flex h-[3.125rem] items-center gap-1 rounded-full bg-[rgb(255_252_245/0.79)] px-0.5 ${className}`}>
      <button type="button" className="icon-btn bg-transparent disabled:opacity-35" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous range" data-range-nav="previous">
        <BackIcon width={20} height={20} />
      </button>
      <span className="min-w-[3.25rem] text-center text-sm tabular-nums text-ink-soft" aria-hidden>
        {pad(active + 1)} / {pad(total)}
      </span>
      <button type="button" className="icon-btn bg-transparent disabled:opacity-35" onClick={() => go(active + 1)} disabled={active === total - 1} aria-label="Next range" data-range-nav="next">
        <ArrowIcon width={20} height={20} />
      </button>
    </div>
  );
}

