import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, LOCALES, localePath } from "@/lib/i18n";
import { findProject, PROJECTS, releaseUrl } from "@/lib/content/projects";
import { liveLabs } from "@/lib/content/labs";
import { ld, PERSON_ID, pageMeta } from "@/lib/seo";
import { abs } from "@/lib/site";

const T = {
  fr: { home: "Accueil", projects: "Projets", download: "Télécharger", release: "version", open: "Ouvrir l'application", source: "Code source sur GitHub", features: "Ce qu'il fait", anatomy: "Anatomie", anatomySub: "Comment c'est construit, couche par couche.", install: "Installer", faq: "Questions fréquentes", free: "gratuit et open source", updated: "mis à jour le", lab: "Essayer le modèle dans le labo", other: "Autres projets" },
  en: { home: "Home", projects: "Projects", download: "Download", release: "release", open: "Open the app", source: "Source code on GitHub", features: "What it does", anatomy: "Anatomy", anatomySub: "How it is built, layer by layer.", install: "Install", faq: "Frequently asked questions", free: "free and open source", updated: "updated", lab: "Try the model in the lab", other: "Other projects" },
};

export const generateStaticParams = () => LOCALES.flatMap((lang) => PROJECTS.map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/projets/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = findProject(slug);
  if (!hasLocale(lang) || !p) return {};
  return { ...pageMeta(lang, `/projets/${slug}`, p.seoTitle[lang], p.seoDescription[lang], { url: `/og/projects/${p.slug}.jpg`, width: 1200, height: 750, alt: p.image.alt[lang] }), keywords: p.keywords };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projets/[slug]">) {
  const { lang, slug } = await params;
  const p = findProject(slug);
  if (!hasLocale(lang) || !p) notFound();
  const t = T[lang];
  const url = abs(localePath(lang, `/projets/${slug}`));
  const date = new Date(p.lastCommit).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const main = p.downloads?.[0];
  const lab = liveLabs().find((l) => l.project === p.slug);

  const app = {
    "@type": "SoftwareApplication",
    "@id": `${url}#app`,
    name: p.title,
    description: p.seoDescription[lang],
    url,
    image: abs(p.image.src),
    screenshot: abs(p.image.src),
    applicationCategory: p.applicationCategory,
    operatingSystem: p.operatingSystem,
    ...(p.version ? { softwareVersion: p.version } : {}),
    ...(p.released ? { datePublished: p.released } : {}),
    dateModified: p.lastCommit,
    ...(main ? { downloadUrl: releaseUrl(p, main.file) } : {}),
    ...(p.demo ? { installUrl: p.demo } : {}),
    codeRepository: p.repo,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    author: { "@id": PERSON_ID },
    inLanguage: lang,
  };
  const faq = {
    "@type": "FAQPage",
    mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q[lang], acceptedAnswer: { "@type": "Answer", text: f.a[lang] } })),
  };
  const crumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.home, item: abs(localePath(lang, "/")) },
      { "@type": "ListItem", position: 2, name: t.projects, item: abs(localePath(lang, "/projets")) },
      { "@type": "ListItem", position: 3, name: p.title, item: url },
    ],
  };

  return (
    <>
      <section className="band flush">
        <div className="wrap">
          <nav className="crumbs mono" aria-label="Breadcrumb">
            <Link href={localePath(lang, "/")}>{t.home}</Link> / <Link href={localePath(lang, "/projets")}>{t.projects}</Link> / {p.title}
          </nav>
          <div className="product">
            <div>
              <p className="kicker mono">{p.kind[lang]} · {t.free}</p>
              <h1 className="display">{p.title}</h1>
              <p className="tag-line">{p.tagline[lang]}</p>
              <dl className="spec" style={{ marginTop: 28 }}>
                {p.specs.map((s) => (
                  <div key={s.k.fr} style={{ display: "contents" }}>
                    <dt className="mono">{s.k[lang]}</dt>
                    <dd>{s.v[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="dl">
              <header className="mono">
                <span>{p.version ? `${t.release} ${p.version}` : p.platforms.join(" · ")}</span>
                <span>{t.updated} {date}</span>
              </header>
              {main ? (
                <a className="main" href={releaseUrl(p, main.file)}>
                  <span>{t.download} · {main.label[lang]}</span>
                  <span className="mono">{main.size}</span>
                </a>
              ) : p.demo ? (
                <a className="main" href={p.demo}>
                  <span>{t.open}</span>
                  <span className="mono">↗</span>
                </a>
              ) : null}
              <ul>
                {p.downloads?.slice(1).map((d) => (
                  <li key={d.file}>
                    <a href={releaseUrl(p, d.file)}>{d.label[lang]}</a>
                    <span className="mono note">{d.size}</span>
                  </li>
                ))}
                {lab && (
                  <li><Link href={localePath(lang, `/labo/${lab.slug}`)}>{t.lab}</Link><span className="mono note">{lab.number}</span></li>
                )}
                <li><a href={p.repo}>{t.source}</a><span className="mono note">↗</span></li>
              </ul>
            </div>
          </div>
          <figure className="shot">
            <Image src={p.image.src} alt={p.image.alt[lang]} width={p.image.width} height={p.image.height} priority sizes="(max-width: 1300px) 92vw, 1240px" />
          </figure>
        </div>
      </section>

      <section className="band" aria-labelledby="features-title">
        <div className="wrap">
          <h2 className="section" id="features-title">{t.features}</h2>
          <div className="features" style={{ marginTop: 28 }}>
            {p.features.map((f, i) => (
              <article key={f.t.fr}>
                <span className="n mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.t[lang]}</h3>
                <p>{f.d[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band flush" aria-labelledby="anatomy-title">
        <div className="wrap">
          <h2 className="section" id="anatomy-title">{t.anatomy}</h2>
          <p className="sub">{t.anatomySub}</p>
          <ol className="timeline">
            {p.anatomy.map((a) => (
              <li key={a.t.fr}>
                <b>{a.t[lang]}</b>
                <span>{a.d[lang]}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {p.install && (
        <section className="band" aria-labelledby="install-title">
          <div className="wrap split">
            <h2 id="install-title">{t.install}</h2>
            <div>
              {p.install.map((i) => (
                <div key={i.label}>
                  <p className="note mono" style={{ marginBottom: 8 }}>{i.label}</p>
                  <pre className="cmd mono">{i.cmd}</pre>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band" aria-labelledby="faq-title">
        <div className="wrap split">
          <h2 id="faq-title">{t.faq}</h2>
          <div className="faq">
            {p.faq.map((f) => (
              <details key={f.q.fr}>
                <summary>{f.q[lang]}</summary>
                <p>{f.a[lang]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band flush">
        <div className="wrap">
          <p className="note mono" style={{ marginBottom: 12 }}>{t.other}</p>
          <div className="lab-list">
            {PROJECTS.filter((o) => o.slug !== p.slug).map((o) => (
              <Link key={o.slug} className="lab-card" href={localePath(lang, `/projets/${o.slug}`)}>
                <span className="mono">{o.kind[lang]}</span>
                <b>{o.title}</b>
                <span>{o.tagline[lang]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld({ "@graph": [app, faq, crumbs] }) }} />
    </>
  );
}
