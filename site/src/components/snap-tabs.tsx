"use client";

import { createContext, use, useEffect, useId, useRef, useState, type ReactNode } from "react";

const CarouselContext = createContext<{ active: number; total: number; go: (i: number) => void } | null>(null);
import { ArrowIcon, BackIcon } from "./icons";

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
    tabs.current[n]?.focus();
    tabs.current[n]?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  };
  return (
    <div className={className}>
      <div role="tablist" aria-label={label} className="rail -mx-[var(--gutter)] gap-1 border-b border-ink/10 px-[var(--gutter)]">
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
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(active + 1);
              else if (e.key === "ArrowLeft") go(active - 1);
            }}
            className="relative h-12 shrink-0 select-none px-3 text-[0.9375rem] text-ink-soft transition-colors aria-selected:font-bold aria-selected:text-ink after:absolute after:inset-x-1 after:-bottom-px after:h-0.5 after:scale-x-0 after:bg-ink after:transition-transform after:duration-[var(--duration-base)] aria-selected:after:scale-x-100"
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
export function SnapCarousel({ labels, slides, label, railClassName = "", trackClassName = "" }: { labels: string[]; slides: ReactNode[]; label: string; railClassName?: string; trackClassName?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const tabRail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(Math.round(el.scrollLeft / el.clientWidth)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const tab = tabRail.current?.children[active] as HTMLElement | undefined;
    const rail = tabRail.current;
    if (tab && rail) rail.scrollTo({ left: tab.offsetLeft - rail.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const n = Math.max(0, Math.min(slides.length - 1, i));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: n * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <CarouselContext value={{ active, total: slides.length, go }}>
    <div aria-roledescription="carousel" aria-label={label}>
      <div ref={tabRail} className={`rail container-x gap-1 ${railClassName}`} role="group" aria-label={`${label}: choose`}>
        {labels.map((l, i) => (
          <button
            key={l}
            type="button"
            aria-current={active === i ? "true" : undefined}
            onClick={() => go(i)}
            className="relative h-12 shrink-0 select-none px-3 text-[0.9375rem] text-ink-soft transition-colors aria-[current]:font-bold aria-[current]:text-ink after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:scale-x-0 after:bg-ink after:transition-transform aria-[current]:after:scale-x-100"
          >
            {l}
          </button>
        ))}
      </div>
      <div
        ref={track}
        className={`flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${trackClassName}`}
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
            className="w-full shrink-0 snap-start snap-always"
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
      <button type="button" className="icon-btn bg-transparent disabled:opacity-35" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous range">
        <BackIcon width={20} height={20} />
      </button>
      <span className="min-w-[3.25rem] text-center text-sm tabular-nums text-ink-soft" aria-hidden>
        {pad(active + 1)} / {pad(total)}
      </span>
      <button type="button" className="icon-btn bg-transparent disabled:opacity-35" onClick={() => go(active + 1)} disabled={active === total - 1} aria-label="Next range">
        <ArrowIcon width={20} height={20} />
      </button>
    </div>
  );
}

