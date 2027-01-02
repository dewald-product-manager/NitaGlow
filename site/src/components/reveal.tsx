"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { attachSoftEntrances } from "@/lib/motion.mjs";

export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const main = document.getElementById("main");
    if (main) return attachSoftEntrances(main);
  }, [pathname]);
  return null;
}
