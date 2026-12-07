import { NextResponse, type NextRequest } from "next/server";

/**
 * Public URLs → internal routes under app/[lang]:
 *   cheick.dev/x        → /fr/x     (French has no prefix)
 *   cheick.dev/en/x     → /en/x
 *   cheick.dev/fr/x     → 308 to cheick.dev/x, so there is one URL per page
 *   me.cheick.dev       → /fr/me, me.cheick.dev/en → /en/me (the profile page has its own host)
 *   cheick.dev/me       → 308 to me.cheick.dev, in production only (locally /me stays reachable)
 */
const ME_HOST = "me.cheick.dev";
const MAIN = "https://cheick.dev";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = (request.headers.get("host") ?? "").split(":")[0];
  const path = url.pathname;

  if (host === ME_HOST) {
    // Its own tab and search-result icon: Google keeps one per host.
    if (path === "/favicon.ico") {
      url.pathname = "/me/favicon.ico";
      return NextResponse.rewrite(url);
    }
    if (path === "/" || path === "/en") {
      url.pathname = path === "/en" ? "/en/me" : "/fr/me";
      return NextResponse.rewrite(url);
    }
    return NextResponse.redirect(`${MAIN}${path}`, 308);
  }

  if (path === "/fr" || path.startsWith("/fr/")) {
    url.pathname = path.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (host.endsWith("cheick.dev") && (path === "/me" || path === "/en/me")) {
    return NextResponse.redirect(`https://${ME_HOST}${path === "/en/me" ? "/en" : ""}`, 308);
  }

  if (path === "/en" || path.startsWith("/en/")) return NextResponse.next();

  url.pathname = `/fr${path === "/" ? "" : path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and any path with a file extension (images, weights, sitemap.xml, robots.txt).
  matcher: ["/((?!_next|api|.*\\..*).*)", { source: "/favicon.ico", has: [{ type: "host", value: "me.cheick.dev" }] }],
};
