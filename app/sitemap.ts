import type { MetadataRoute } from "next";
import { localePath } from "@/lib/i18n";
import { LABS } from "@/lib/content/labs";
import { aboutPath, GAMES, playPath } from "@/lib/content/games";
import { PROJECTS } from "@/lib/content/projects";
import { abs, ME_URL } from "@/lib/site";

const both = (path: string, lastModified?: string, priority = 0.7): MetadataRoute.Sitemap[number] => ({
  url: abs(localePath("fr", path)),
  ...(lastModified ? { lastModified } : {}),
  priority,
  alternates: { languages: { fr: abs(localePath("fr", path)), en: abs(localePath("en", path)) } },
});

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = PROJECTS.map((p) => p.lastCommit).sort().at(-1);
  const entries = [
    both("/", latest, 1),
    // The profile page lives on its own host and is linked from nowhere else on purpose: this is how it gets found.
    { url: ME_URL, lastModified: latest, priority: 0.9, alternates: { languages: { fr: ME_URL, en: `${ME_URL}/en` } } },
    both("/projets", latest, 0.8),
    ...PROJECTS.map((p) => both(`/projets/${p.slug}`, p.lastCommit, 0.8)),
    both("/labo", latest, 0.6),
    ...LABS.map((l) => both(`/labo/${l.slug}`, latest, 0.6)),
    ...GAMES.map((g) => both(aboutPath(g), g.lastCommit, 0.6)),
  ];
  // One <url> per language, each listing both versions.
  const pages = entries.flatMap((e) => {
    const langs = e.alternates!.languages as Record<string, string>;
    return [e, { ...e, url: langs.en }];
  });
  // Tools that live on their own cheick.dev subdomain (schedule.cheick.dev…): the domain property in Search Console covers them.
  const apps = PROJECTS.filter((p) => p.demo && new URL(p.demo).hostname.endsWith(".cheick.dev")).map((p) => ({
    url: p.demo!,
    lastModified: p.lastCommit,
    priority: 0.7,
  }));
  // The games themselves, served under /game/<slug>/ (in French only).
  const games = GAMES.map((g) => ({ url: abs(playPath(g)), lastModified: g.lastCommit, priority: 0.6 }));
  return [...pages, ...apps, ...games];
}
