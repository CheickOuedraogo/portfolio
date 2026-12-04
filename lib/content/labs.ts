import type { L10n } from "../i18n";

/**
 * Every experiment in the lab. Add one here, give it a component in
 * components/labs/, and register that component in components/labs/registry.tsx.
 */
export type Lab = {
  slug: string;
  number: string;
  title: L10n;
  summary: L10n;
  seoDescription: L10n;
  domain: L10n;
  status: "live" | "soon";
  project?: string;
  facts: { k: L10n; v: L10n }[];
};

export const LABS: Lab[] = [
  {
    slug: "chiffres",
    number: "01",
    title: { fr: "Reconnaissance de chiffres manuscrits", en: "Handwritten digit recognition" },
    summary: {
      fr: "Le réseau convolutif d'Ink, ses 225 034 poids entraînés, réécrit en JavaScript pur et exécuté à chaque trait.",
      en: "Ink's convolutional network, its 225,034 trained weights, rewritten in plain JavaScript and run on every stroke.",
    },
    seoDescription: {
      fr: "Dessinez un chiffre : un réseau de neurones convolutif entraîné en PyTorch le reconnaît en direct dans votre navigateur, avec les activations de chaque couche.",
      en: "Draw a digit: a convolutional neural network trained in PyTorch recognises it live in your browser, with every layer's activations.",
    },
    domain: { fr: "Vision par ordinateur", en: "Computer vision" },
    status: "live",
    project: "ink",
    facts: [
      { k: { fr: "paramètres", en: "parameters" }, v: { fr: "225 034", en: "225,034" } },
      { k: { fr: "précision (test MNIST)", en: "accuracy (MNIST test)" }, v: { fr: "99,55 %", en: "99.55%" } },
      { k: { fr: "dépendances", en: "dependencies" }, v: { fr: "aucune", en: "none" } },
    ],
  },
];

export const liveLabs = () => LABS.filter((l) => l.status === "live");
export const findLab = (slug: string) => LABS.find((l) => l.slug === slug);
