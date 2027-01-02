"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Monogram } from "@/components/logo";

const NitaAssistant = dynamic(() => import("@/components/nita-assistant").then((module) => module.NitaAssistant), { loading: () => null });

export function NitaAssistantLoader() {
  const pathname = usePathname();
  const [started, setStarted] = useState(false);
  const [open, setOpen] = useState(false);
  const fab = useRef<HTMLButtonElement>(null);

  // Yield the corner to page actions and footer links while they pass under it.
  useEffect(() => {
    const button = fab.current;
    if (!button) return;
    let frame = 0;
    let timer = 0;
    let lastCheck = 0;
    const check = () => {
      frame = 0;
      lastCheck = performance.now();
      if (document.querySelector("dialog[open]")) return;
      const { x, y, width, height } = button.getBoundingClientRect();
      const overlaps = [[.5, .5], [.16, .16], [.84, .16], [.16, .84], [.84, .84]].some(([u, v]) =>
        document.elementsFromPoint(x + width * u, y + height * v).some((el) => {
          const target = el.closest("a, button, input, select, summary, textarea");
          return target && target !== button && !target.closest("[inert]");
        })
      );
      button.toggleAttribute("data-obstructing", overlaps);
    };
    const schedule = () => {
      window.clearTimeout(timer);
      timer = 0;
      if (!frame) frame = requestAnimationFrame(check);
    };
    // Hit testing also catches links with stretched pseudo-elements. Sample
    // during a swipe and always check its final position, even on short scrolls.
    const onScroll = () => {
      if (timer || frame) return;
      const delay = 80 - (performance.now() - lastCheck);
      if (delay > 0) timer = window.setTimeout(schedule, delay);
      else schedule();
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    const changes = new MutationObserver(schedule);
    changes.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      observer.disconnect();
      changes.disconnect();
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  if (pathname.startsWith("/checkout")) return null;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        ref={fab}
        aria-expanded={open}
        aria-label="Ask Nita, your skincare guide"
        onClick={() => { setStarted(true); setOpen(true); }}
        data-ng-fab className="nita-fab group fixed z-[35] flex items-center"
      >
        <span className="nita-label pointer-events-none absolute right-[calc(100%+0.5rem)] whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-[0.8125rem] font-bold text-porcelain shadow-[0_0.5rem_1.25rem_-0.5rem_rgb(57_4_31/0.5)]">Ask Nita</span>
        <span className="nita-orb grid size-14 place-items-center rounded-full bg-[radial-gradient(at_32%_24%,#5a1438,#39041f_70%)] shadow-[0_0.875rem_1.75rem_-0.75rem_rgb(57_4_31/0.6),0_0_0_1px_rgb(251_248_242/0.5),inset_0_1px_0_rgb(255_255_255/0.12)] transition-transform duration-200 active:scale-[0.94] lg:size-[3.75rem] [@media(hover:hover)]:group-hover:scale-105">
          <Monogram className="w-[1.9rem] translate-x-[0.06rem] text-porcelain lg:w-[2.05rem]" />
        </span>
      </button>
      {started && <NitaAssistant open={open} onClose={() => setOpen(false)} />}
    </>
  );
}
