import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LAB_COMPONENTS } from "@/components/labs/registry";
import { hasLocale, LOCALES, localePath } from "@/lib/i18n";
import { findLab, LABS } from "@/lib/content/labs";
import { findProject } from "@/lib/content/projects";
import { ld, PERSON_ID, pageMeta } from "@/lib/seo";
import { abs } from "@/lib/site";

const T = {
  fr: { lab: "Labo", home: "Accueil", from: "Cette expérience vient du projet", product: "voir la fiche produit" },
  en: { lab: "Lab", home: "Home", from: "This experiment comes from the project", product: "see the product page" },
};

export const generateStaticParams = () => LOCALES.flatMap((lang) => LABS.map((l) => ({ lang, slug: l.slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/labo/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const lab = findLab(slug);
  if (!hasLocale(lang) || !lab) return {};
  return pageMeta(lang, `/labo/${slug}`, lab.title[lang], lab.seoDescription[lang]);
}

export default async function LabPage({ params }: PageProps<"/[lang]/labo/[slug]">) {
  const { lang, slug } = await params;
  const lab = findLab(slug);
  if (!hasLocale(lang) || !lab) notFound();
  const t = T[lang];
  const Run = LAB_COMPONENTS[lab.slug];
  const project = lab.project ? findProject(lab.project) : undefined;
  const crumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.home, item: abs(localePath(lang, "/")) },
      { "@type": "ListItem", position: 2, name: t.lab, item: abs(localePath(lang, "/labo")) },
      { "@type": "ListItem", position: 3, name: lab.title[lang], item: abs(localePath(lang, `/labo/${slug}`)) },
    ],
  };
  const page = { "@type": "WebPage", name: lab.title[lang], description: lab.seoDescription[lang], author: { "@id": PERSON_ID }, inLanguage: lang };
  return (
    <>
      <section className="band flush">
        <div className="wrap">
          <nav className="crumbs mono" aria-label="Breadcrumb">
            <Link href={localePath(lang, "/")}>{t.home}</Link> / <Link href={localePath(lang, "/labo")}>{t.lab}</Link> / {lab.number}
          </nav>
          <div className="page-head">
            <p className="kicker mono">{t.lab} {lab.number} · {lab.domain[lang]}</p>
            <h1>{lab.title[lang]}</h1>
            <p>{lab.summary[lang]}</p>
          </div>
        </div>
      </section>
      <section className="band flush">
        <div className="wrap">
          {Run && <Run locale={lang} />}
          {project && (
            <p className="note" style={{ marginTop: 20 }}>
              {t.from} <Link href={localePath(lang, `/projets/${project.slug}`)}>{project.title}</Link> ({t.product}).
            </p>
          )}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld({ "@graph": [page, crumbs] }) }} />
    </>
  );
}
