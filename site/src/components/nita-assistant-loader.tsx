"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { Monogram } from "@/components/logo";

const NitaAssistant = dynamic(() => import("@/components/nita-assistant").then((module) => module.NitaAssistant), { loading: () => null });

export function NitaAssistantLoader() {
  const pathname = usePathname();
  const [started, setStarted] = useState(false);
  const [assistantReady, setAssistantReady] = useState(false);
  const onReady = useCallback(() => setAssistantReady(true), []);
  if (pathname.startsWith("/checkout")) return null;

  return (
    <>
      {!assistantReady && (
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={false}
          aria-label="Ask Nita, your skincare guide"
          aria-busy={started}
          onClick={() => setStarted(true)}
          className="nita-fab group fixed right-4 z-[35] flex items-center bottom-[calc(3.75rem+env(safe-area-inset-bottom,0px)+0.875rem)] [html[data-docked]_&]:bottom-[calc(3.75rem+env(safe-area-inset-bottom,0px)+5.25rem)] lg:bottom-6 lg:right-6"
        >
          <span className="nita-label pointer-events-none absolute right-[calc(100%+0.5rem)] whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-[0.8125rem] font-bold text-porcelain shadow-[0_0.5rem_1.25rem_-0.5rem_rgb(57_4_31/0.5)]">Ask Nita</span>
          <span className="nita-orb grid size-14 place-items-center rounded-full bg-[radial-gradient(at_32%_24%,#5a1438,#39041f_70%)] shadow-[0_0.875rem_1.75rem_-0.75rem_rgb(57_4_31/0.6),0_0_0_1px_rgb(251_248_242/0.5),inset_0_1px_0_rgb(255_255_255/0.12)] transition-transform duration-200 active:scale-[0.94] lg:size-[3.75rem] [@media(hover:hover)]:group-hover:scale-105">
            <Monogram className="w-[1.9rem] translate-x-[0.06rem] text-[#FBF8F2] lg:w-[2.05rem]" />
          </span>
        </button>
      )}
      {started && <NitaAssistant initialOpen showLauncher={assistantReady} onReady={onReady} />}
    </>
  );
}
