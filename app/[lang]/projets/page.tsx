import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tilt } from "@/components/tilt";
import { hasLocale, localePath } from "@/lib/i18n";
import { PROJECTS } from "@/lib/content/projects";
import { pageMeta } from "@/lib/seo";

const T = {
  fr: { title: "Projets", lede: "Ink, Schedule, Sillon et Pomo : un réseau de neurones dans le navigateur, un emploi du temps étudiant en glisser-déposer, un lecteur de musique pour Linux et Windows, un minuteur Pomodoro natif pour Arch Linux.", product: "Fiche produit" },
  en: { title: "Projects", lede: "Ink, Schedule, Sillon and Pomo: a neural network in the browser, a drag-and-drop student timetable, a music player for Linux and Windows, a native Pomodoro timer for Arch Linux.", product: "Product page" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/projets">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(lang, "/projets", T[lang].title, T[lang].lede);
}

export default async function Projects({ params }: PageProps<"/[lang]/projets">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = T[lang];
  return (
    <>
      <section className="band flush">
        <div className="wrap page-head">
          <h1>{t.title}</h1>
          <p>{t.lede}</p>
        </div>
      </section>
      <section className="band flush">
        <div className="wrap work">
          {PROJECTS.map((p) => {
            const href = localePath(lang, `/projets/${p.slug}`);
            return (
              <article className="proj" key={p.slug}>
                <div>
                  <p className="kicker mono">{p.kind[lang]}{p.version ? ` · v${p.version}` : ""}</p>
                  <h2 style={{ fontSize: "clamp(36px, 4.4vw, 64px)", lineHeight: 1, letterSpacing: "-.04em", marginBottom: 14 }}>
                    <Link href={href} style={{ textDecoration: "none" }}>{p.title}</Link>
                  </h2>
                  <p>{p.summary[lang]}</p>
                  <Link className="more" href={href}>{t.product} {p.title} →</Link>
                </div>
                <Tilt href={href} src={p.image.src} alt={p.image.alt[lang]} width={p.image.width} height={p.image.height} />
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
