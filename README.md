# cheick.dev

Site personnel de Cheick Ouedraogo, ingénieur logiciel orienté Data et IA.

- Next.js 16 (App Router), TypeScript, CSS sans framework.
- Bilingue : français à la racine, anglais sous `/en` (réécriture dans `proxy.ts`).
- `me.cheick.dev` sert la page de profil (`app/[lang]/me`), absente de la navigation, avec un lien discret en pied de page et déclarée dans le sitemap.
- Labo : chaque expérience est déclarée dans `lib/content/labs.ts` et son composant dans `components/labs/registry.tsx`. La première, la reconnaissance de chiffres, exécute le CNN d'[Ink](https://github.com/CheickOuedraogo/ink) en TypeScript pur à partir de ses poids en fp16 (`public/labs/ink/weights.f16`).

```sh
npm install
npm run dev
```
