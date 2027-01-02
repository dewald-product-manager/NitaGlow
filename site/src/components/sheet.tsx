"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CloseIcon } from "./icons";

/**
 * Native-feeling sheet on a <dialog> (focus trap, Esc, inert page for free).
 * Phones: a bottom sheet that tracks the finger and dismisses on a downward
 * fling. Wider screens: a right-hand panel, or a centred card with `center`.
 */
export function Sheet({
  open,
  onClose,
  onClosed,
  label,
  title,
  children,
  footer,
  variant = "panel",
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  /** Release lazy content after the native dialog restores focus. */
  onClosed?: () => void;
  label: string;
  /** Visible heading in the sheet bar. */
  title?: ReactNode;
  children: ReactNode;
  /** Pinned under the scrolling content (primary action). */
  footer?: ReactNode;
  /** panel: bottom sheet → right panel. full: full-height on phones (search). center: centred card on desktop. */
  variant?: "panel" | "full" | "center" | "search";
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open) {
      d.removeAttribute("data-closing");
      if (panel.current) panel.current.style.transform = "";
      if (!d.open) d.showModal();
      return;
    }
    if (!d.open) return;
    d.setAttribute("data-closing", "");
    const done = () => {
      d.close();
      d.removeAttribute("data-closing");
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done();
      return;
    }
    const timer = window.setTimeout(done, 220);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Drag to dismiss (phones). The handle and title bar own the gesture.
  const drag = useRef<{ y: number; t: number; dy: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button, a, input")) return;
    if (window.matchMedia("(min-width: 768px)").matches) return;
    drag.current = { y: e.clientY, t: performance.now(), dy: 0 };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = drag.current;
    if (!s || !panel.current) return;
    const dy = e.clientY - s.y;
    // Rubber-band upwards, follow 1:1 downwards
    s.dy = dy > 0 ? dy : dy / 6;
    panel.current.style.transition = "none";
    panel.current.style.transform = `translateY(${s.dy}px)`;
  };
  const onPointerUp = () => {
    const s = drag.current;
    drag.current = null;
    if (!s || !panel.current) return;
    const velocity = s.dy / Math.max(1, performance.now() - s.t);
    panel.current.style.transition = "";
    if (s.dy > 110 || velocity > 0.6) {
      panel.current.style.transform = `translateY(100%)`;
      onClose();
    } else {
      panel.current.style.transform = "";
    }
  };

  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-ng-backdrop
      data-variant={variant === "search" ? "full" : variant}
      onClose={() => { if (!open) onClosed?.(); }}
      className="sheet"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panel} data-ng-surface={variant === "panel" ? "drawer" : variant} className={`sheet-panel ${className}`}>
        <div className="sheet-bar" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
          <span aria-hidden className="sheet-handle" />
          <div className="flex min-h-14 items-center justify-between gap-3 px-5">
            <div className="min-w-0 text-lg">{title}</div>
            <button type="button" onClick={onClose} className="icon-btn -mr-2 shrink-0" aria-label="Close">
              <CloseIcon />
            </button>
          </div>
        </div>
        <div className="sheet-body">{children}</div>
        {footer && <div className="sheet-footer">{footer}</div>}
      </div>
    </dialog>
  );
}
