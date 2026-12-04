import type { Metadata } from "next";
import { localePath, OG_LOCALE, type Locale } from "./i18n";
import { abs, ME_URL, PERSON, PROFILES, SITE_URL } from "./site";

/** Canonical + hreflang for a path that exists in both languages on the main host. */
export const pageMeta = (locale: Locale, path: string, title: string, description: string, image?: string): Metadata => {
  const fr = abs(localePath("fr", path));
  const en = abs(localePath("en", path));
  const url = locale === "fr" ? fr : en;
  return {
    title,
    description,
    alternates: { canonical: url, languages: { fr, en, "x-default": fr } },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: PERSON.name,
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[locale === "fr" ? "en" : "fr"],
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
};

export const PERSON_ID = `${SITE_URL}/#person`;

export const personLd = (locale: Locale) => ({
  "@type": "Person",
  "@id": PERSON_ID,
  name: PERSON.name,
  alternateName: [PERSON.fullName, ...PERSON.alternateNames],
  givenName: PERSON.givenName,
  familyName: PERSON.familyName,
  jobTitle: PERSON.role[locale],
  url: SITE_URL,
  mainEntityOfPage: ME_URL,
  image: `${SITE_URL}${PERSON.photo}`,
  email: `mailto:${PERSON.email}`,
  address: { "@type": "PostalAddress", addressLocality: PERSON.city, addressCountry: PERSON.countryCode },
  knowsAbout: ["Machine learning", "Deep learning", "PyTorch", "ONNX", "Rust", "C++", "TypeScript", "Data science"],
  sameAs: [ME_URL, ...PROFILES.map((p) => p.url)],
});

export const ld = (data: object) => JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
