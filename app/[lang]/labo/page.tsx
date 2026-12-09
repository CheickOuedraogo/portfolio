import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, localePath } from "@/lib/i18n";
import { LABS } from "@/lib/content/labs";
import { pageMeta } from "@/lib/seo";

const T = {
  fr: { seo: "Labo : expériences d'IA dans le navigateur", title: "Labo", h1: "Labo", lede: "Des expériences d'apprentissage automatique et de calcul qui tournent dans votre navigateur, sur de vrais modèles entraînés, avec leurs mesures en direct.", soon: "bientôt" },
  en: { seo: "Lab: AI experiments in the browser", title: "Lab", h1: "Lab", lede: "Machine learning and computing experiments that run in your browser, on real trained models, with live measurements.", soon: "soon" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/labo">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(lang, "/labo", T[lang].seo, T[lang].lede);
}

export default async function LabIndex({ params }: PageProps<"/[lang]/labo">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = T[lang];
  return (
    <>
      <section className="band flush">
        <div className="wrap page-head">
          <h1>{t.h1}</h1>
          <p>{t.lede}</p>
        </div>
      </section>
      <section className="band flush">
        <div className="wrap lab-list">
          {LABS.map((l) => (
            <Link key={l.slug} className="lab-card" href={localePath(lang, `/labo/${l.slug}`)}>
              <span className="mono">{l.number} · {l.domain[lang]}{l.status === "soon" ? ` · ${t.soon}` : ""}</span>
              <b>{l.title[lang]}</b>
              <span>{l.summary[lang]}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
