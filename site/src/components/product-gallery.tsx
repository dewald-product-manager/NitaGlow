"use client";

import Image from "next/image";
import { useEffect, useRef, useState, ViewTransition } from "react";
import { Sheet } from "./sheet";
import { ZoomIcon } from "./icons";

type View = { id: string; label: string; src: string; w: number; h: number; contain?: boolean };

/**
 * Three views of the pack: the coloured editorial scene, a neutral studio shot
 * and the label up close. Swipe on phones (native scroll-snap), tabs on every
 * screen, and a zoom view where pinch works as it does on any photo.
 */
export function ProductGallery({ slug, alt, views }: { slug: string; alt: string; views: View[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);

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

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };
  const v = views[active] ?? views[0];

  return (
    <div className="relative">
      <ViewTransition name={`product-${slug}`} share="morph" default="none">
        <div className="niche-frame relative overflow-hidden rounded-[2rem_2rem_0.875rem_0.875rem] bg-[var(--surface)] max-lg:-mx-[var(--gutter)] max-lg:rounded-none">
          <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Product images. Use the arrow keys to change view." role="region" tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(Math.min(views.length - 1, active + 1));
              else if (e.key === "ArrowLeft") go(Math.max(0, active - 1));
            }}>
            {views.map((view, i) => (
              <div key={view.id} className="relative aspect-[6/7] w-full shrink-0 snap-start snap-always" aria-hidden={i !== active}>
                <Image
                  src={view.src}
                  alt={i === 0 ? alt : `${alt}: ${view.label.toLowerCase()} view`}
                  fill
                  preload={i === 0}
                  fetchPriority={i === 0 ? "high" : undefined}
                  quality={75}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={view.contain ? "object-contain py-[6%]" : "object-cover"}
                />
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setZoom(true)} className="icon-btn absolute right-3 top-3" aria-label={`Zoom: ${v.label} view`} aria-haspopup="dialog">
            <ZoomIcon width={18} height={18} />
          </button>
        </div>
      </ViewTransition>

      <div className="mt-3 flex justify-center gap-1" role="group" aria-label="Choose a view">
        {views.map((view, i) => (
          <button
            key={view.id}
            type="button"
            aria-pressed={active === i}
            onClick={() => go(i)}
            className="relative h-11 select-none px-3 text-sm text-ink-soft aria-pressed:font-bold aria-pressed:text-ink after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:scale-x-0 after:bg-ink after:transition-transform aria-pressed:after:scale-x-100"
          >
            {view.label}
          </button>
        ))}
      </div>

      <Sheet open={zoom} onClose={() => setZoom(false)} label={`${alt}, zoomed`} variant="full" title={<span className="text-sm font-bold">{v.label} view</span>}>
        <div className="-mx-5 overflow-auto bg-[var(--surface)]" style={{ touchAction: "pan-x pan-y pinch-zoom" }}>
          <Image src={v.src} alt={alt} width={v.w} height={v.h} quality={90} sizes="200vw" className="h-auto w-[200%] max-w-none md:w-full" />
        </div>
        <p className="mt-3 text-center text-sm text-muted">Drag to look around. Pinch to zoom closer.</p>
      </Sheet>
    </div>
  );
}
