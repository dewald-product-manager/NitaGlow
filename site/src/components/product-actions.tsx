"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useRecentlyViewed, useSaved } from "@/lib/local-list";
import { openSheet, showToast } from "@/lib/ui-store";
import { EyeIcon, HeartIcon } from "./icons";

/** Heart toggle. Saved items live on this device only. */
export function SaveButton({ slug, name, className = "", size = 18 }: { slug: string; name: string; className?: string; size?: number }) {
  const { isSaved, toggle } = useSaved();
  const router = useRouter();
  const [justSaved, setJustSaved] = useState(false);
  const on = isSaved(slug);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from saved` : `Save ${name}`}
      data-save-pop={justSaved ? "true" : undefined}
      onClick={() => {
        const now = toggle(slug);
        setJustSaved(now);
        showToast(now ? "Saved for later" : "Removed from saved", now ? { label: "View saved", run: () => router.push("/saved") } : undefined, 2400, now ? "nita" : undefined);
      }}
      className={`icon-btn ${on ? "text-ink" : ""} ${className}`}
    >
      <HeartIcon width={size} height={size} filled={on} />
    </button>
  );
}

export function QuickLookButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  return (
    <button type="button" aria-label={`Quick look: ${name}`} aria-haspopup="dialog" onClick={() => openSheet({ kind: "quick", slug })} className={`icon-btn ${className}`}>
      <EyeIcon width={18} height={18} />
    </button>
  );
}

/** Records a product page visit for "Recently viewed" (this device only). */
export function TrackView({ slug }: { slug: string }) {
  const { push } = useRecentlyViewed();
  useEffect(() => {
    push(slug);
  }, [slug, push]);
  return null;
}
