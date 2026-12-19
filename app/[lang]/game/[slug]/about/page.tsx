import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, LOCALES, localePath } from "@/lib/i18n";
import { aboutPath, findGame, GAMES, playPath } from "@/lib/content/games";
import { ld, PERSON_ID, pageMeta } from "@/lib/seo";
import { abs } from "@/lib/site";

const T = {
  fr: { home: "Accueil", games: "Jeux", play: "Jouer", playNote: "dans le navigateur, sans installation", source: "Code source sur GitHub", features: "Ce qu'on y fait", faq: "Questions fréquentes", free: "gratuit", updated: "mis à jour le", other: "Autres jeux", french: "" },
  en: { home: "Home", games: "Games", play: "Play", playNote: "in the browser, nothing to install", source: "Source code on GitHub", features: "What you do", faq: "Frequently asked questions", free: "free", updated: "updated", other: "Other games", french: "The game itself is in French." },
};

export const generateStaticParams = () => LOCALES.flatMap((lang) => GAMES.map((g) => ({ lang, slug: g.slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/game/[slug]/about">): Promise<Metadata> {
  const { lang, slug } = await params;
  const g = findGame(slug);
  if (!hasLocale(lang) || !g) return {};
  return {
    ...pageMeta(lang, aboutPath(g), g.seoTitle[lang], g.seoDescription[lang], { url: `/og/games/${g.slug}.jpg`, width: 1200, height: 750, alt: g.image.alt[lang] }),
    keywords: g.keywords,
  };
}

export default async function GameAbout({ params }: PageProps<"/[lang]/game/[slug]/about">) {
  const { lang, slug } = await params;
  const g = findGame(slug);
  if (!hasLocale(lang) || !g) notFound();
  const t = T[lang];
  const url = abs(localePath(lang, aboutPath(g)));
  const play = abs(playPath(g));
  const date = new Date(g.lastCommit).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  const app = {
    "@type": "VideoGame",
    "@id": `${url}#game`,
    name: g.title,
    description: g.seoDescription[lang],
    url: play,
    image: abs(g.image.src),
    screenshot: abs(g.image.src),
    applicationCategory: "GameApplication",
    operatingSystem: "Web",
    gamePlatform: "Web browser",
    inLanguage: "fr",
    dateModified: g.lastCommit,
    ...(g.repo ? { codeRepository: g.repo } : {}),
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    author: { "@id": PERSON_ID },
  };
  const faq = {
    "@type": "FAQPage",
    mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q[lang], acceptedAnswer: { "@type": "Answer", text: f.a[lang] } })),
  };
  const crumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.home, item: abs(localePath(lang, "/")) },
      { "@type": "ListItem", position: 2, name: t.games, item: `${abs(localePath(lang, "/"))}#jeux` },
      { "@type": "ListItem", position: 3, name: g.title, item: url },
    ],
  };

  return (
    <>
      <section className="band flush">
        <div className="wrap">
          <nav className="crumbs mono" aria-label="Breadcrumb">
            <Link href={localePath(lang, "/")}>{t.home}</Link> / <Link href={`${localePath(lang, "/")}#jeux`}>{t.games}</Link> / {g.title}
          </nav>
          <div className="product">
            <div>
              <p className="kicker mono">{g.kind[lang]} · {t.free}</p>
              <h1 className="display game-title">{g.title}</h1>
              <p className="tag-line">{g.tagline[lang]}</p>
              <dl className="spec" style={{ marginTop: 28 }}>
                {g.specs.map((s) => (
                  <div key={s.k.fr} style={{ display: "contents" }}>
                    <dt className="mono">{s.k[lang]}</dt>
                    <dd>{s.v[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="dl">
              <header className="mono">
                <span>{t.playNote}</span>
                <span>{t.updated} {date}</span>
              </header>
              {/* A plain link: the game is served by its own deployment, outside this app's router. */}
              <a className="main" href={playPath(g)}>
                <span>{t.play}</span>
                <span className="mono">→</span>
              </a>
              <ul>
                <li><span>{g.summary[lang]}</span></li>
                {t.french && <li><span className="note">{t.french}</span></li>}
                {g.repo && <li><a href={g.repo}>{t.source}</a><span className="mono note">↗</span></li>}
              </ul>
            </div>
          </div>
          <figure className="shot">
            <a href={playPath(g)} aria-label={`${t.play} : ${g.title}`}>
              <Image src={g.image.src} alt={g.image.alt[lang]} width={g.image.width} height={g.image.height} priority sizes="(max-width: 1300px) 92vw, 1240px" />
            </a>
          </figure>
        </div>
      </section>

      <section className="band" aria-labelledby="features-title">
        <div className="wrap">
          <h2 className="section" id="features-title">{t.features}</h2>
          <div className="features" style={{ marginTop: 28 }}>
            {g.features.map((f, i) => (
              <article key={f.t.fr}>
                <span className="n mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.t[lang]}</h3>
                <p>{f.d[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="faq-title">
        <div className="wrap split">
          <h2 id="faq-title">{t.faq}</h2>
          <div className="faq">
            {g.faq.map((f) => (
              <details key={f.q.fr}>
                <summary>{f.q[lang]}</summary>
                <p>{f.a[lang]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {GAMES.length > 1 && (
        <section className="band flush">
          <div className="wrap">
            <p className="note mono" style={{ marginBottom: 12 }}>{t.other}</p>
            <div className="lab-list">
              {GAMES.filter((o) => o.slug !== g.slug).map((o) => (
                <Link key={o.slug} className="lab-card" href={localePath(lang, aboutPath(o))}>
                  <span className="mono">{o.kind[lang]}</span>
                  <b>{o.title}</b>
                  <span>{o.tagline[lang]}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld({ "@graph": [app, faq, crumbs] }) }} />
    </>
  );
}
