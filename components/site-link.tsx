"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import { ME_URL, SITE_URL } from "@/lib/site";

const ME_HOST = new URL(ME_URL).hostname;
const subscribe = () => () => {};

/**
 * True on me.cheick.dev. There "/" is the profile page, so the main site's links
 * (/#labo, /#travaux…) must name cheick.dev or they land back on the profile.
 */
export const useOnMeHost = () => useSyncExternalStore(subscribe, () => location.hostname === ME_HOST, () => false);

export const toMainSite = (href: string) => (href.startsWith("/") ? `${SITE_URL}${href}` : href);

/** A link to a page or section of the main site, correct from either host. */
export function SiteLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const onMe = useOnMeHost();
  if (onMe) {
    return (
      <a href={toMainSite(href)} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
