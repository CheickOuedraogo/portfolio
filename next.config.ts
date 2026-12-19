import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The games under /game/<slug>/ need their trailing slash: proxy.ts handles slashes itself.
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
