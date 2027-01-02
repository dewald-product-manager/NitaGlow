"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useRecentlyViewed, useSavedProduct } from "@/lib/local-list";
import { openSheet, showToast } from "@/lib/ui-store";
import { EyeIcon, HeartIcon } from "./icons";

/** Scrolling through a grid shouldn't request every product route. */
export function ProductLink(props: { href: string; className: string; children: ReactNode }) {
  const [intent, setIntent] = useState(false);
  const prepare = () => setIntent(true);
  return <Link {...props} prefetch={intent ? "auto" : false} onMouseEnter={prepare} onFocus={prepare} onTouchStart={prepare} />;
}

/** Heart toggle. Saved items live on this device only. */
export function SaveButton({ slug, name, className = "", size = 18 }: { slug: string; name: string; className?: string; size?: number }) {
  const { on, toggle } = useSavedProduct(slug);
  const router = useRouter();
  const [justSaved, setJustSaved] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from saved` : `Save ${name}`}
      data-save-pop={justSaved ? "true" : undefined}
      onClick={() => {
        const now = toggle();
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
