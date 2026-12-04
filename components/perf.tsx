"use client";

import { useEffect, useState } from "react";

/** Measured, not claimed: navigation time and DOM size of the page you are reading. */
export function Perf({ loaded, nodes, locale }: { loaded: string; nodes: string; locale: string }) {
  const [text, setText] = useState("");
  useEffect(() => {
    const id = setTimeout(() => {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const ms = nav ? Math.round(nav.loadEventEnd || nav.domContentLoadedEventEnd) : 0;
      const n = document.getElementsByTagName("*").length.toLocaleString(locale === "fr" ? "fr-FR" : "en-US");
      setText(ms ? `${loaded} ${ms} ms · ${n} ${nodes}` : `${n} ${nodes}`);
    }, 300);
    return () => clearTimeout(id);
  }, [loaded, nodes, locale]);
  return <span className="mono">{text}</span>;
}
