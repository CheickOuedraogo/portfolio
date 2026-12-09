"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { useOnMeHost } from "./site-link";

/**
 * Links to the same page in the other language. Works on the main host (/x ↔ /en/x) and on me.cheick.dev (/ ↔ /en).
 * usePathname() can return the internal route that proxy.ts rewrites to (/fr/x, /fr/me), so the locale prefix and
 * the profile route are normalised back to public paths first.
 */
export function LangSwitch({ locale, label, text }: { locale: Locale; label: string; text: string }) {
  const onMe = useOnMeHost();
  let path = (usePathname() || "/").replace(/^\/(fr|en)(?=\/|$)/, "") || "/";
  if (onMe && path === "/me") path = "/";
  const target = locale === "fr" ? (path === "/" ? "/en" : `/en${path}`) : path;
  return (
    <Link href={target} hrefLang={locale === "fr" ? "en" : "fr"} aria-label={label} prefetch={false}>
      {text}
    </Link>
  );
}
