"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

/** Links to the same page in the other language. Works on the main host (/x ↔ /en/x) and on me.cheick.dev (/ ↔ /en). */
export function LangSwitch({ locale, label, text }: { locale: Locale; label: string; text: string }) {
  const path = usePathname() || "/";
  const target =
    locale === "fr" ? (path === "/" ? "/en" : `/en${path}`) : path.replace(/^\/en(?=\/|$)/, "") || "/";
  return (
    <Link href={target} hrefLang={locale === "fr" ? "en" : "fr"} aria-label={label} prefetch={false}>
      {text}
    </Link>
  );
}
