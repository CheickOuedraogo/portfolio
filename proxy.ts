import { NextResponse, type NextRequest } from "next/server";
import { GAMES } from "@/lib/content/games";

/**
 * Public URLs → internal routes under app/[lang]:
 *   cheick.dev/x        → /fr/x     (French has no prefix)
 *   cheick.dev/en/x     → /en/x
 *   cheick.dev/fr/x     → 308 to cheick.dev/x, so there is one URL per page
 *   me.cheick.dev       → /fr/me, me.cheick.dev/en → /en/me (the profile page has its own host)
 *   cheick.dev/me       → 308 to me.cheick.dev, in production only (locally /me stays reachable)
 *   cheick.dev/game/x/  → the game x, served by its own deployment; /game/x gets its slash first,
 *                         because the games load their files relative to it. /game/x/about is a page here.
 *   cheick.dev/x/       → 308 to cheick.dev/x (Next no longer strips the slash itself: skipTrailingSlashRedirect)
 */
const ME_HOST = "me.cheick.dev";
const MAIN = "https://cheick.dev";
const GAME_ORIGINS = new Map(GAMES.map((g) => [g.slug, g.origin]));

const slashed = (request: NextRequest, pathname: string) => {
  const target = new URL(request.url);
  target.pathname = pathname;
  return target;
};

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

  const game = path.match(/^\/game\/([^/]+)(\/.*)?$/);
  const origin = game && GAME_ORIGINS.get(game[1]);
  if (game && origin && !/^\/about\/?$/.test(game[2] ?? "")) {
    // A plain URL: NextURL would format the path back to the trailingSlash setting.
    if (!game[2]) return NextResponse.redirect(slashed(request, `${path}/`), 308);
    return NextResponse.rewrite(new URL(`${game[2]}${url.search}`, origin));
  }

  if (path.length > 1 && path.endsWith("/")) return NextResponse.redirect(slashed(request, path.replace(/\/+$/, "") || "/"), 308);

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
  // /game/… is matched whole, files included: a game's scripts, styles and data come from its own deployment.
  matcher: ["/((?!_next|api|.*\\..*).*)", "/game/:path*", { source: "/favicon.ico", has: [{ type: "host", value: "me.cheick.dev" }] }],
};
