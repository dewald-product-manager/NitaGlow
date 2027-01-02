"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useSheet } from "@/lib/ui-store";
import { ToastLayer } from "@/components/toast-layer";

const GlobalSheets = dynamic(() => import("@/components/global-sheets").then((module) => module.GlobalSheets), { loading: () => null });

export function GlobalSheetsLoader() {
  const sheet = useSheet();
  // Keep the closing panel and its content mounted through dialog.close().
  const [current, setCurrent] = useState(sheet);
  if (sheet.kind !== "none" && current !== sheet) setCurrent(sheet);
  return (
    <>
      {current.kind !== "none" && (
        <GlobalSheets sheet={current} open={sheet.kind !== "none"} onClosed={() => setCurrent(sheet)} />
      )}
      <ToastLayer />
    </>
  );
}
