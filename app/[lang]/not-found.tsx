import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band">
      <div className="wrap page-head">
        <p className="kicker mono">404</p>
        <h1>Page introuvable · Page not found</h1>
        <p><Link href="/">Retour à l&apos;accueil</Link> · <Link href="/en">Back to home</Link></p>
      </div>
    </section>
  );
}
