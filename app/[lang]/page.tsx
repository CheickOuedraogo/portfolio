import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Relief } from "@/components/relief";
import { Tilt } from "@/components/tilt";
import { LAB_COMPONENTS } from "@/components/labs/registry";
import { hasLocale, localePath, type Locale } from "@/lib/i18n";
import { FACTS, HERO, NOTES, PRINCIPLES, SKILLS, TIMELINE } from "@/lib/content/profile";
import { findProject, PROJECTS } from "@/lib/content/projects";
import { LABS, liveLabs } from "@/lib/content/labs";
import { aboutPath, GAMES, playPath } from "@/lib/content/games";
import { pageMeta } from "@/lib/seo";
import { PERSON } from "@/lib/site";

const T = {
  fr: {
    title: "Cheick Ouedraogo, ingénieur logiciel Data et IA",
    description: "Ingénieur logiciel Data et IA à Bobo-Dioulasso : IA dans le navigateur, applications Rust et C++, web. Ouvert aux stages, missions freelance et postes.",
    try: "Essayer le labo",
    write: "Me contacter",
    lab: "Labo",
    labSub: "Des expériences qui tournent dans votre navigateur, sur de vrais modèles, avec leurs mesures affichées. Rien n'est simulé : chaque nombre vient du calcul en cours.",
    open: "Ouvrir l'expérience",
    from: "issu du projet",
    all: "Toutes les expériences",
    work: "Travaux",
    workSub: "Des logiciels publiés, qu'on peut installer ou utiliser aujourd'hui.",
    product: "Fiche produit",
    games: "Jeux",
    gamesSub: "À côté du travail : des jeux faits de A à Z, qui se jouent ici même, dans le navigateur.",
    play: "Jouer",
    aboutGame: "Présentation",
    skills: "Compétences",
    skillsSub: "Ce que je sais faire, et où le vérifier.",
    domain: "Domaine",
    tools: "Outils",
    proof: "Preuve",
    path: "Parcours",
    principles: "Méthode",
    notes: "Carnet",
    notesSub: "Notes techniques tirées des projets, en cours d'écriture.",
  },
  en: {
    title: "Cheick Ouedraogo, software engineer in Data and AI",
    description: "Software engineer in Data and AI in Bobo-Dioulasso: AI in the browser, native apps in Rust and C++, web. Open to internships, freelance and full-time roles.",
    try: "Try the lab",
    write: "Get in touch",
    lab: "Lab",
    labSub: "Experiments that run in your browser, on real models, with their measurements on display. Nothing is faked: every number comes from the computation in progress.",
    open: "Open the experiment",
    from: "from the project",
    all: "All experiments",
    work: "Work",
    workSub: "Shipped software you can install or use today.",
    product: "Product page",
    games: "Games",
    gamesSub: "On the side: games built from scratch, playable right here, in the browser.",
    play: "Play",
    aboutGame: "About",
    skills: "Skills",
    skillsSub: "What I can do, and where to check it.",
    domain: "Domain",
    tools: "Tools",
    proof: "Evidence",
    path: "Background",
    principles: "Method",
    notes: "Notebook",
    notesSub: "Technical notes drawn from the projects, being written.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = T[lang];
  return { ...pageMeta(lang, "/", t.title, t.description), title: { absolute: t.title } };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale: Locale = lang;
  const t = T[locale];
  const featured = liveLabs()[0];
  const FeaturedLab = featured ? LAB_COMPONENTS[featured.slug] : undefined;
  const featuredProject = featured?.project ? findProject(featured.project) : undefined;

  return (
    <>
      <section className="band flush">
        <div className="wrap hero">
          <div className="lede">
            <div>
              <h1 className="display">{PERSON.name}</h1>
              <p>{HERO.lede[locale]}</p>
            </div>
            <div className="ctas">
              <a className="btn solid" href="#labo">{t.try}</a>
              <a className="btn" href="#contact">{t.write}</a>
            </div>
          </div>
          <Relief locale={locale} />
          <dl className="facts">
            {FACTS.map((f) => (
              <div key={f.k.fr}>
                <dt>{f.k[locale]}</dt>
                <dd>{f.v[locale]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band" id="labo" aria-labelledby="labo-title">
        <div className="wrap">
          <h2 className="section" id="labo-title">{t.lab}</h2>
          <p className="sub">{t.labSub}</p>
          {featured && FeaturedLab && (
            <>
              <div className="lab-head">
                <h3><span className="mono">{featured.number}</span> · {featured.title[locale]}</h3>
                <span className="mono">{featured.domain[locale]}</span>
              </div>
              <FeaturedLab locale={locale} />
              <div className="lab-foot">
                <Link className="more" href={localePath(locale, `/labo/${featured.slug}`)}>{t.open} →</Link>
                {featuredProject && (
                  <span className="note">
                    {t.from} <Link href={localePath(locale, `/projets/${featuredProject.slug}`)}>{featuredProject.title}</Link>
                  </span>
                )}
              </div>
            </>
          )}
          {LABS.length > 1 && (
            <div className="lab-list" style={{ marginTop: 40 }}>
              {LABS.filter((l) => l !== featured).map((l) => (
                <Link key={l.slug} className="lab-card" href={localePath(locale, `/labo/${l.slug}`)}>
                  <span className="mono">{l.number} · {l.domain[locale]}</span>
                  <b>{l.title[locale]}</b>
                  <span>{l.summary[locale]}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="band" id="travaux" aria-labelledby="travaux-title">
        <div className="wrap">
          <h2 className="section" id="travaux-title">{t.work}</h2>
          <p className="sub">{t.workSub}</p>
          <div className="work">
            {PROJECTS.map((p) => {
              const href = localePath(locale, `/projets/${p.slug}`);
              return (
                <article className="proj" key={p.slug}>
                  <div>
                    <p className="kicker mono">{p.kind[locale]}{p.version ? ` · v${p.version}` : ""}</p>
                    <h3><Link href={href}>{p.title}</Link></h3>
                    <p>{p.tagline[locale]}</p>
                    <dl className="spec">
                      {p.specs.map((s) => (
                        <div key={s.k.fr} style={{ display: "contents" }}>
                          <dt className="mono">{s.k[locale]}</dt>
                          <dd>{s.v[locale]}</dd>
                        </div>
                      ))}
                    </dl>
                    <Link className="more" href={href}>{t.product} {p.title} →</Link>
                  </div>
                  <Tilt href={href} src={p.image.src} alt={p.image.alt[locale]} width={p.image.width} height={p.image.height} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Side projects: a section of the home page, kept out of the main navigation on purpose. */}
      <section className="band" id="jeux" aria-labelledby="jeux-title">
        <div className="wrap">
          <h2 className="section" id="jeux-title">{t.games}</h2>
          <p className="sub">{t.gamesSub}</p>
          <div className="games">
            {GAMES.map((g) => (
              <article className="game-card" key={g.slug}>
                <Link href={localePath(locale, aboutPath(g))} className="game-shot">
                  <Image src={g.image.src} alt={g.image.alt[locale]} width={g.image.width} height={g.image.height} sizes="(max-width: 900px) 92vw, 600px" />
                </Link>
                <p className="kicker mono">{g.kind[locale]}</p>
                <h3><Link href={localePath(locale, aboutPath(g))}>{g.title}</Link></h3>
                <p>{g.tagline[locale]}</p>
                <div className="ctas">
                  <a className="btn solid" href={playPath(g)}>{t.play}</a>
                  <Link className="btn" href={localePath(locale, aboutPath(g))}>{t.aboutGame}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="competences" aria-labelledby="competences-title">
        <div className="wrap">
          <h2 className="section" id="competences-title">{t.skills}</h2>
          <p className="sub">{t.skillsSub}</p>
          <div className="matrix">
            <table>
              <thead>
                <tr><th scope="col">{t.domain}</th><th scope="col">{t.tools}</th><th scope="col">{t.proof}</th></tr>
              </thead>
              <tbody>
                {SKILLS.map((s) => (
                  <tr key={s.domain.fr}>
                    <th scope="row">{s.domain[locale]}</th>
                    <td>{s.tools.map((tool) => <span className="tag mono" key={tool}>{tool}</span>)}</td>
                    <td>
                      {s.proof[locale]}
                      {s.projects.length > 0 && (
                        <>
                          {" "}
                          {s.projects.map((slug, i) => {
                            const p = findProject(slug);
                            return p ? (
                              <span key={slug}>{i ? ", " : "→ "}<Link href={localePath(locale, `/projets/${slug}`)}>{p.title}</Link></span>
                            ) : null;
                          })}
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band" id="parcours" aria-labelledby="parcours-title">
        <div className="wrap two">
          <div>
            <h2 className="section" id="parcours-title">{t.path}</h2>
            <ol className="timeline" style={{ marginTop: 28 }}>
              {TIMELINE.map((e) => (
                <li key={e.t.fr} className={e.now ? "now" : undefined}>
                  <b>{e.t[locale]}</b>
                  <span>{e.d[locale]}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="section">{t.principles}</h2>
            <div className="rules" style={{ marginTop: 28 }}>
              {PRINCIPLES.map((r) => (
                <div key={r.t.fr}>
                  <b>{r.t[locale]}</b>
                  <span>{r.d[locale]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band flush" aria-labelledby="notes-title">
        <div className="wrap">
          <h2 className="section" id="notes-title">{t.notes}</h2>
          <p className="sub">{t.notesSub}</p>
          <div className="notes">
            {NOTES.map((n) => (
              <article key={n.t.fr}>
                <span className="mono">{n.tag[locale]}</span>
                <b>{n.t[locale]}</b>
                <span>{n.d[locale]}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
