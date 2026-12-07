import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale, OG_LOCALE, type Locale } from "@/lib/i18n";
import { ME, TIMELINE } from "@/lib/content/profile";
import { PROJECTS } from "@/lib/content/projects";
import { ld, PERSON_ID, personLd } from "@/lib/seo";
import { abs, ME_URL, PERSON, PROFILES, SITE_URL } from "@/lib/site";

/** me.cheick.dev: the long-form profile. Kept out of the navigation; linked from the footer, the sitemap and the Person sameAs. */
const meUrl = (locale: Locale) => (locale === "fr" ? ME_URL : `${ME_URL}/en`);

const T = {
  fr: { caption: "Cheick Ouedraogo, photo de profil", path: "Parcours", work: "Ce que j'ai publié", elsewhere: "Ailleurs", write: "Écrire", site: "Site et projets" },
  en: { caption: "Cheick Ouedraogo, profile photo", path: "Background", work: "What I have shipped", elsewhere: "Elsewhere", write: "Write", site: "Site and projects" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/me">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const title = ME.title[lang];
  const description = ME.description[lang];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: meUrl(lang), languages: { fr: meUrl("fr"), en: meUrl("en"), "x-default": meUrl("fr") } },
    openGraph: {
      type: "profile",
      url: meUrl(lang),
      title,
      description,
      siteName: PERSON.name,
      locale: OG_LOCALE[lang],
      firstName: PERSON.givenName,
      lastName: PERSON.familyName,
      images: [{ url: abs(PERSON.photo), width: 400, height: 400, alt: PERSON.name }],
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function Me({ params }: PageProps<"/[lang]/me">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = T[lang];
  const profile = {
    "@type": "ProfilePage",
    "@id": `${meUrl(lang)}#page`,
    url: meUrl(lang),
    name: ME.title[lang],
    inLanguage: lang,
    mainEntity: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  };
  const person = { ...personLd(lang), description: ME.description[lang], image: abs(PERSON.photo) };

  return (
    <>
      <section className="band flush">
        <div className="wrap me">
          <figure>
            <Image src={PERSON.photo} alt={t.caption} width={400} height={400} priority />
            <figcaption className="mono">{PERSON.city} · {PERSON.country}</figcaption>
          </figure>
          <div>
            <p className="kicker mono">{PERSON.role[lang]}</p>
            <h1 className="display">{PERSON.name}</h1>
            <div className="bio" style={{ marginTop: 28 }}>
              {ME.bio.map((p) => <p key={p.fr}>{p[lang]}</p>)}
            </div>
            <dl className="idcard">
              {ME.identity.map((r) => (
                <div key={r.k.fr} style={{ display: "contents" }}>
                  <dt className="mono">{r.k[lang]}</dt>
                  <dd>{r.v[lang]}</dd>
                </div>
              ))}
              <dt className="mono">{t.write}</dt>
              <dd><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></dd>
              <dt className="mono">{t.site}</dt>
              <dd><a href={lang === "fr" ? SITE_URL : `${SITE_URL}/en`}>cheick.dev</a></dd>
            </dl>

            <h2 className="section" style={{ fontSize: 28, marginTop: 40 }}>{t.path}</h2>
            <ol className="timeline" style={{ marginTop: 20 }}>
              {TIMELINE.map((e) => (
                <li key={e.t.fr} className={e.now ? "now" : undefined}>
                  <b>{e.t[lang]}</b>
                  <span>{e.d[lang]}</span>
                </li>
              ))}
            </ol>

            <h2 className="section" style={{ fontSize: 28, marginTop: 24 }}>{t.work}</h2>
            <div className="rules" style={{ marginTop: 20 }}>
              {PROJECTS.map((p) => (
                <div key={p.slug}>
                  <b><a href={`${SITE_URL}${lang === "fr" ? "" : "/en"}/projets/${p.slug}`}>{p.title}</a></b>
                  <span>{p.tagline[lang]}</span>
                </div>
              ))}
            </div>

            <h2 className="section" style={{ fontSize: 28, marginTop: 40 }}>{t.elsewhere}</h2>
            <ul className="links" style={{ marginTop: 16 }}>
              {PROFILES.map((p) => (
                <li key={p.name}><a href={p.url} rel="me noopener">{p.name}</a> <span className="note mono">{p.handle}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld({ "@graph": [profile, person] }) }} />
    </>
  );
}
