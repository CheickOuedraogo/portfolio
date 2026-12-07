export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";

export const hasLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/** A string in both languages. */
export type L10n = Record<Locale, string>;

/** Public path for a route in a locale: French has no prefix, English lives under /en. */
export const localePath = (locale: Locale, path = "/") => {
  const clean = path === "/" ? "" : path;
  return locale === DEFAULT_LOCALE ? clean || "/" : `/en${clean}`;
};

export const OG_LOCALE: Record<Locale, string> = { fr: "fr_FR", en: "en_US" };

export const UI = {
  fr: {
    nav: { lab: "Labo", work: "Travaux", skills: "Compétences", path: "Parcours", contact: "Contact" },
    switchTo: "EN",
    switchLabel: "Read in English",
    palette: "Rechercher une action",
    palettePlaceholder: "Aller à, copier, ouvrir…",
    paletteEmpty: "Aucune action",
    copied: "Adresse copiée",
    skip: "Aller au contenu",
    footerMade: "Composé en Geist · Next.js, Vercel",
    source: "code source",
    about: "À propos",
    loaded: "page chargée en",
    nodes: "nœuds",
  },
  en: {
    nav: { lab: "Lab", work: "Work", skills: "Skills", path: "Background", contact: "Contact" },
    switchTo: "FR",
    switchLabel: "Lire en français",
    palette: "Search for an action",
    palettePlaceholder: "Go to, copy, open…",
    paletteEmpty: "No action",
    copied: "Address copied",
    skip: "Skip to content",
    footerMade: "Set in Geist · Next.js, Vercel",
    source: "source code",
    about: "About",
    loaded: "page loaded in",
    nodes: "nodes",
  },
} as const;

export const formatNumber = (locale: Locale, n: number) =>
  n.toLocaleString(locale === "fr" ? "fr-FR" : "en-US");

export const formatPercent = (locale: Locale, ratio: number, digits = 1) =>
  (ratio * 100).toLocaleString(locale === "fr" ? "fr-FR" : "en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }) + (locale === "fr" ? " %" : "%");
