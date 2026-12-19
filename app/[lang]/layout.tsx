import "../globals.css";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { CommandPalette, type Command } from "@/components/command-palette";
import { LangSwitch } from "@/components/lang-switch";
import { SiteLink } from "@/components/site-link";
import { hasLocale, LOCALES, localePath, UI, type Locale } from "@/lib/i18n";
import { GAMES, playPath } from "@/lib/content/games";
import { PROJECTS } from "@/lib/content/projects";
import { liveLabs } from "@/lib/content/labs";
import { ld, PERSON_ID, personLd } from "@/lib/seo";
import { ME_URL, PERSON, PROFILES, SITE_URL } from "@/lib/site";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: PERSON.name, template: `%s · ${PERSON.name}` },
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9eaec" },
    { media: "(prefers-color-scheme: dark)", color: "#141517" },
  ],
};

const CONTACT = {
  fr: { title: "Un stage, une mission, un poste ?", text: "Je réponds à chaque message. Décrivez le problème, les données et l'échéance : je vous dis franchement si je peux aider." },
  en: { title: "An internship, a project, a role?", text: "I answer every message. Describe the problem, the data and the deadline, and I will tell you plainly whether I can help." },
};

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale: Locale = lang;
  const t = UI[locale];
  const home = localePath(locale, "/");
  const at = (hash: string) => `${home === "/" ? "" : home}/#${hash}`;
  const c = CONTACT[locale];

  const commands: Command[] = [
    { label: t.nav.lab, hint: "#labo", href: at("labo") },
    ...liveLabs().map((l) => ({ label: `${t.nav.lab} ${l.number} · ${l.title[locale]}`, hint: "/labo", href: localePath(locale, `/labo/${l.slug}`) })),
    { label: t.nav.work, hint: "#travaux", href: at("travaux") },
    ...PROJECTS.map((p) => ({ label: p.title, hint: p.kind[locale], href: localePath(locale, `/projets/${p.slug}`) })),
    ...GAMES.map((g) => ({ label: `${locale === "fr" ? "Jouer" : "Play"} · ${g.title}`, hint: g.kind[locale], href: playPath(g) })),
    { label: t.nav.skills, hint: "#competences", href: at("competences") },
    { label: t.nav.path, hint: "#parcours", href: at("parcours") },
    { label: locale === "fr" ? "Copier l'adresse e-mail" : "Copy email address", hint: PERSON.email, copy: PERSON.email },
    ...PROFILES.map((p) => ({ label: p.name, hint: p.handle, href: p.url })),
    { label: t.switchLabel, hint: t.switchTo, href: localePath(locale === "fr" ? "en" : "fr", "/") },
  ];

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: PERSON.name,
    inLanguage: ["fr", "en"],
    author: { "@id": PERSON_ID },
  };

  return (
    <html lang={locale} className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <a className="skip" href="#main">{t.skip}</a>
        <header className="edge">
          <div className="wrap site-header">
            <SiteLink className="brand" href={home}>{PERSON.name}</SiteLink>
            <nav aria-label={locale === "fr" ? "Principale" : "Main"}>
              <SiteLink href={at("labo")}>{t.nav.lab}</SiteLink>
              <SiteLink href={at("travaux")}>{t.nav.work}</SiteLink>
              <SiteLink href={at("competences")}>{t.nav.skills}</SiteLink>
              <SiteLink href={at("parcours")}>{t.nav.path}</SiteLink>
              {/* Contact is in this layout's own footer band, so it works on both hosts. */}
              <a href="#contact">{t.nav.contact}</a>
            </nav>
            <div className="tools">
              <Suspense fallback={<Link href={localePath(locale === "fr" ? "en" : "fr", "/")}>{t.switchTo}</Link>}>
                <LangSwitch locale={locale} label={t.switchLabel} text={t.switchTo} />
              </Suspense>
              <CommandPalette commands={commands} label={t.palette} placeholder={t.palettePlaceholder} empty={t.paletteEmpty} copied={t.copied} />
            </div>
          </div>
        </header>

        <main id="main">{children}</main>

        <section className="band contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <h2 id="contact-title">{c.title}</h2>
            <p>{c.text}</p>
            <a className="mail mono" href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
            <ul className="links">
              {PROFILES.map((p) => (
                <li key={p.name}><a href={p.url} rel="me noopener">{p.name}</a></li>
              ))}
            </ul>
            <footer className="site-footer">
              <span>© {PERSON.name} · {PERSON.city}, {PERSON.country} · <a href={locale === "fr" ? ME_URL : `${ME_URL}/en`}>{t.about}</a></span>
            </footer>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld({ "@graph": [personLd(locale), website] }) }} />
      </body>
    </html>
  );
}
