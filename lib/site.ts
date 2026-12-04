import type { L10n } from "./i18n";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://cheick.dev").replace(/\/$/, "");
/** The profile page lives on its own host; it is kept out of the navigation and found through the sitemap and structured data. */
export const ME_URL = (process.env.NEXT_PUBLIC_ME_URL ?? "https://me.cheick.dev").replace(/\/$/, "");

export const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

export const PERSON = {
  name: "Cheick Ouedraogo",
  fullName: "Ouedraogo Bonaventure Cheick Hamed",
  givenName: "Bonaventure Cheick Hamed",
  familyName: "Ouedraogo",
  alternateNames: [
    "Cheick Hamed Ouedraogo",
    "Bonaventure Ouedraogo",
    "Bonaventure Cheick Hamed Ouedraogo",
    "Ouedraogo Bonaventure Cheick Hamed",
    "Cheick Ouédraogo",
  ],
  role: { fr: "Ingénieur logiciel, Data et IA", en: "Software engineer, Data and AI" } satisfies L10n,
  city: "Bobo-Dioulasso",
  country: "Burkina Faso",
  countryCode: "BF",
  geo: { lat: 11.18, lon: -4.3 },
  email: "bonaventureOuedraogo@outlook.com",
  photo: "/me/cheick-ouedraogo.jpg",
  availability: { fr: "stage · freelance · emploi", en: "internship · freelance · full-time" } satisfies L10n,
};

export const PROFILES = [
  { name: "GitHub", url: "https://github.com/CheickOuedraogo", handle: "CheickOuedraogo" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/bonaventure-cheick-hamed-ouedraogo-4315b4415", handle: "Bonaventure Cheick Hamed Ouedraogo" },
  { name: "ORCID", url: "https://orcid.org/0009-0001-5846-1120", handle: "0009-0001-5846-1120" },
  { name: "Kaggle", url: "https://www.kaggle.com/bocheik", handle: "bocheik" },
  { name: "Hugging Face", url: "https://huggingface.co/juju5301", handle: "juju5301" },
] as const;

export const REPO_URL = "https://github.com/CheickOuedraogo/portfolio";
