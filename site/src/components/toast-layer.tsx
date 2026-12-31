"use client";

import { dismissToast, useToast } from "@/lib/ui-store";
import { CloseIcon } from "./icons";

export function ToastLayer() {
  const toast = useToast();
  return (
    <div className={`toast-layer pointer-events-none fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] z-[60] flex justify-center px-4 lg:bottom-6 ${toast?.origin === "nita" ? "toast-layer-nita" : ""}`} aria-live="polite" role="status">
      {toast && (
        <div key={toast.id} className={`pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-sm text-porcelain shadow-[0_18px_40px_-16px_rgba(57,4,31,0.6)] ${toast.origin === "nita" ? toast.closing ? "toast-from-nita-out" : "toast-from-nita" : toast.closing ? "toast-out" : "toast-in"}`}>
          <span className="flex-1 font-bold">{toast.text}</span>
          {toast.action && (
            <button type="button" className="min-h-11 rounded-full bg-porcelain px-4 font-bold text-ink" onClick={() => { toast.action?.run(); dismissToast(); }}>
              {toast.action.label}
            </button>
          )}
          {toast.origin === "nita" && (
            <button type="button" className="toast-dismiss grid size-9 shrink-0 place-items-center rounded-full text-porcelain/80" aria-label="Dismiss saved confirmation" onClick={dismissToast}>
              <CloseIcon width={15} height={15} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
