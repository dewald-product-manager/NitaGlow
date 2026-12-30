"use client";

import dynamic from "next/dynamic";
import { useSheet } from "@/lib/ui-store";
import { ToastLayer } from "@/components/toast-layer";

const GlobalSheets = dynamic(() => import("@/components/global-sheets").then((module) => module.GlobalSheets), { loading: () => null });

export function GlobalSheetsLoader() {
  const sheet = useSheet();
  return <>{sheet.kind !== "none" && <GlobalSheets />}<ToastLayer /></>;
}
