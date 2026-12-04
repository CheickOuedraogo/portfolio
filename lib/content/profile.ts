import type { L10n } from "../i18n";

const both = (fr: string, en: string): L10n => ({ fr, en });

export const HERO = {
  lede: both(
    "Ingénieur logiciel, Data et IA. Je fais passer des modèles au produit : réseaux de neurones dans le navigateur, applications natives en Rust et C++, web et API.",
    "Software engineer, Data and AI. I take models all the way to product: neural networks in the browser, native apps in Rust and C++, web and APIs.",
  ),
};

export const FACTS: { v: L10n; k: L10n }[] = [
  { v: both("3", "3"), k: both("logiciels publiés et utilisables", "shipped, usable pieces of software") },
  { v: both("4", "4"), k: both("langages en production : Python, Rust, C++, TypeScript", "languages in production: Python, Rust, C++, TypeScript") },
  { v: both("2 OS", "2 OSes"), k: both("ciblés en natif : Linux et Windows", "targeted natively: Linux and Windows") },
];

export const SKILLS: { domain: L10n; tools: string[]; proof: L10n; projects: string[] }[] = [
  { domain: both("Machine learning", "Machine learning"), tools: ["Python", "PyTorch", "ONNX", "MNIST / EMNIST"], proof: both("Entraînement, augmentation de données, évaluation, export et inférence sans serveur.", "Training, data augmentation, evaluation, export and serverless inference."), projects: ["ink"] },
  { domain: both("Logiciel natif", "Native software"), tools: ["Rust", "C++", "Tauri", "Qt Quick / QML"], proof: both("Cœur audio en Rust avec intégration MPRIS ; application Qt empaquetée pour Arch.", "Rust audio core with MPRIS integration; a Qt app packaged for Arch."), projects: ["sillon", "pomo"] },
  { domain: both("Web et interfaces", "Web and interfaces"), tools: ["TypeScript", "React", "Svelte", "Next.js"], proof: both("Les interfaces d'Ink et de Sillon, et ce site.", "The Ink and Sillon interfaces, and this site."), projects: ["ink", "sillon"] },
  { domain: both("Back-end et données", "Back-end and data"), tools: ["FastAPI", "Laravel", "Node.js", "PostgreSQL", "MySQL"], proof: both("Projets universitaires et APIs, à documenter ici.", "University projects and APIs, to be documented here."), projects: [] },
  { domain: both("Mobile", "Mobile"), tools: ["Flutter", "React Native"], proof: both("À documenter.", "To be documented."), projects: [] },
  { domain: both("Outils", "Tooling"), tools: ["Linux (Arch, Hyprland)", "Git", "GitHub Releases"], proof: both("Binaires publiés pour chaque version de Sillon et Pomo.", "Binaries published for every Sillon and Pomo release."), projects: ["sillon", "pomo"] },
];

export const TIMELINE: { t: L10n; d: L10n; now?: boolean }[] = [
  { t: both("Licence en informatique", "Bachelor's in computer science"), d: both("Diplômé, avec un stage de fin de licence.", "Graduated, with a final-year internship.") },
  { t: both("Master Data Science", "Master's in Data Science"), d: both("En cours : apprentissage automatique, statistiques, traitement des données.", "In progress: machine learning, statistics, data processing."), now: true },
  { t: both("2026 · Ink, Sillon, Pomo", "2026 · Ink, Sillon, Pomo"), d: both("Trois logiciels publiés, du modèle entraîné à l'application native.", "Three pieces of software shipped, from trained model to native app."), now: true },
];

export const PRINCIPLES: { t: L10n; d: L10n }[] = [
  { t: both("Mesurer avant d'affirmer", "Measure before claiming"), d: both("Ink est évalué sur un jeu de test séparé, avec matrice de confusion et analyse des erreurs dans le dépôt.", "Ink is evaluated on a held-out test set, with a confusion matrix and error analysis in the repository.") },
  { t: both("Livrer des binaires, pas des captures", "Ship binaries, not screenshots"), d: both("Sillon sort en .deb, .rpm, AppImage, .exe et .msi ; Pomo en paquet Arch.", "Sillon ships as .deb, .rpm, AppImage, .exe and .msi; Pomo as an Arch package.") },
  { t: both("Choisir l'outil pour la contrainte", "Pick the tool for the constraint"), d: both("Rust pour la lecture audio, C++ et Qt pour un utilitaire natif léger, ONNX pour exécuter un modèle sans serveur.", "Rust for audio playback, C++ and Qt for a light native utility, ONNX to run a model without a server.") },
];

export const NOTES: { tag: L10n; t: L10n; d: L10n }[] = [
  { tag: both("IA · en préparation", "AI · in progress"), t: both("Faire tourner un CNN dans le navigateur, sans serveur", "Running a CNN in the browser, with no server"), d: both("Export ONNX, prétraitement façon MNIST, et un passage avant écrit à la main.", "ONNX export, MNIST-style preprocessing, and a hand-written forward pass.") },
  { tag: both("Rust · en préparation", "Rust · in progress"), t: both("Un lecteur audio en Tauri : Rust côté système, Svelte côté interface", "An audio player in Tauri: Rust for the system, Svelte for the interface"), d: both("Décodage, MPRIS, et un installateur Windows de 3,5 Mo.", "Decoding, MPRIS, and a 3.5 MB Windows installer.") },
  { tag: both("Linux · en préparation", "Linux · in progress"), t: both("Suivre le thème d'Omarchy en direct depuis Qt Quick", "Following the Omarchy theme live from Qt Quick"), d: both("Lire la configuration du bureau et réagir à chaque changement.", "Reading the desktop configuration and reacting to every change.") },
];

/** The long-form profile shown on me.cheick.dev. */
export const ME = {
  title: both("Cheick Ouedraogo, ingénieur logiciel à Bobo-Dioulasso", "Cheick Ouedraogo, software engineer in Bobo-Dioulasso"),
  description: both(
    "Cheick Ouedraogo (Ouedraogo Bonaventure Cheick Hamed) est ingénieur logiciel, Data et IA, à Bobo-Dioulasso au Burkina Faso, diplômé en informatique et en Master Data Science.",
    "Cheick Ouedraogo (Ouedraogo Bonaventure Cheick Hamed) is a software engineer in Data and AI based in Bobo-Dioulasso, Burkina Faso, with a degree in computer science and a Master's in Data Science in progress.",
  ),
  bio: [
    both(
      "Je m'appelle Cheick Ouedraogo ; mon nom complet est Ouedraogo Bonaventure Cheick Hamed. Je vis à Bobo-Dioulasso, au Burkina Faso. Je suis diplômé en informatique et je prépare un Master en Data Science.",
      "My name is Cheick Ouedraogo; my full name is Ouedraogo Bonaventure Cheick Hamed. I live in Bobo-Dioulasso, Burkina Faso. I hold a degree in computer science and I am studying for a Master's in Data Science.",
    ),
    both(
      "Je travaille à l'endroit où un modèle devient un outil qu'on utilise vraiment. J'entraîne des réseaux de neurones en PyTorch et je les fais tourner sans serveur, comme Ink, qui reconnaît un chiffre dessiné directement dans le navigateur.",
      "I work where a model becomes a tool people actually use. I train neural networks in PyTorch and run them without a server, like Ink, which recognises a hand-drawn digit right in the browser.",
    ),
    both(
      "J'écris aussi des applications de bureau natives pour Linux, le système sur lequel je travaille tous les jours : Sillon, un lecteur de musique en Rust et Tauri, et Pomo, un minuteur en C++ et Qt Quick pour le bureau Omarchy.",
      "I also write native desktop apps for Linux, the system I use every day: Sillon, a music player in Rust and Tauri, and Pomo, a timer in C++ and Qt Quick for the Omarchy desktop.",
    ),
    both(
      "Je suis ouvert aux stages, aux missions freelance et aux postes en ingénierie logicielle, data ou IA, sur place ou à distance.",
      "I am open to internships, freelance work and full-time roles in software engineering, data or AI, on site or remote.",
    ),
  ],
  identity: [
    { k: both("Nom", "Name"), v: both("Cheick Ouedraogo", "Cheick Ouedraogo") },
    { k: both("Nom complet", "Full name"), v: both("Ouedraogo Bonaventure Cheick Hamed", "Ouedraogo Bonaventure Cheick Hamed") },
    { k: both("Métier", "Role"), v: both("Ingénieur logiciel, Data et IA", "Software engineer, Data and AI") },
    { k: both("Formation", "Education"), v: both("Licence en informatique · Master Data Science (en cours)", "Bachelor's in computer science · Master's in Data Science (in progress)") },
    { k: both("Basé à", "Based in"), v: both("Bobo-Dioulasso, Burkina Faso", "Bobo-Dioulasso, Burkina Faso") },
    { k: both("Disponible pour", "Available for"), v: both("Stage, freelance, emploi", "Internship, freelance, full-time") },
  ],
};
