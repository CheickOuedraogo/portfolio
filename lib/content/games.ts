import type { L10n } from "../i18n";

/**
 * The games, played on cheick.dev itself: cheick.dev/game/<slug>/ is served by the game's own
 * deployment (see proxy.ts), and cheick.dev/game/<slug>/about is the presentation page built here.
 * They stay out of the main navigation: a section of the home page and the about pages lead to them.
 */
export type Game = {
  slug: string;
  title: string;
  /** Where the game itself is deployed; proxy.ts serves it under /game/<slug>/. */
  origin: string;
  kind: L10n;
  tagline: L10n;
  summary: L10n;
  seoTitle: L10n;
  seoDescription: L10n;
  keywords: string[];
  image: { src: string; alt: L10n; width: number; height: number };
  repo?: string;
  lastCommit: string;
  specs: { k: L10n; v: L10n }[];
  features: { t: L10n; d: L10n }[];
  faq: { q: L10n; a: L10n }[];
};

const both = (fr: string, en: string): L10n => ({ fr, en });

export const GAMES: Game[] = [
  {
    slug: "chess",
    title: "Atelier d'échecs",
    origin: "https://atelier-echecs-psi.vercel.app",
    kind: both("Échecs · centre d'entraînement", "Chess · training centre"),
    tagline: both(
      "Analyser ses parties, corriger ses erreurs, apprendre ses ouvertures et s'entraîner chaque jour, avec Stockfish dans le navigateur.",
      "Analyse your games, fix your mistakes, learn your openings and train every day, with Stockfish running in the browser.",
    ),
    summary: both(
      "Un centre d'entraînement complet et gratuit : analyse de parties, cours d'ouvertures, puzzles, finales et suivi de la progression. Tout tourne sur votre appareil, sans compte.",
      "A complete, free training centre: game analysis, opening courses, puzzles, endgames and progress tracking. Everything runs on your device, with no account.",
    ),
    seoTitle: both(
      "Atelier d'échecs : analyse Stockfish, cours d'ouvertures et puzzles gratuits",
      "Atelier d'échecs: Stockfish analysis, opening courses and free puzzles",
    ),
    seoDescription: both(
      "Analysez vos parties Chess.com et Lichess avec Stockfish dans le navigateur, rejouez vos erreurs, apprenez vos ouvertures en chapitres et résolvez 8 000 puzzles. Gratuit, sans compte.",
      "Analyse your Chess.com and Lichess games with Stockfish in the browser, replay your mistakes, learn openings chapter by chapter and solve 8,000 puzzles. Free, no account.",
    ),
    keywords: ["analyse de partie d'échecs", "Stockfish navigateur", "puzzles d'échecs", "cours d'ouvertures", "chess analysis", "chess training"],
    image: {
      src: "/games/chess.webp",
      alt: both("Atelier d'échecs : un cours d'ouverture, coup par coup", "Atelier d'échecs: an opening course, move by move"),
      width: 1600,
      height: 1000,
    },
    lastCommit: "2026-12-19",
    specs: [
      { k: both("Moteur", "Engine"), v: both("Stockfish 19 en WebAssembly, sur votre appareil", "Stockfish 19 in WebAssembly, on your device") },
      { k: both("Contenu", "Content"), v: both("33 cours · 8 000 puzzles · 19 finales · 189 parties de maîtres", "33 courses · 8,000 puzzles · 19 endgames · 189 master games") },
      { k: both("Compte", "Account"), v: both("aucun : tout reste dans le navigateur", "none: everything stays in the browser") },
      { k: both("Langue", "Language"), v: both("français", "French") },
    ],
    features: [
      {
        t: both("Analyse de parties", "Game analysis"),
        d: both(
          "Import depuis Chess.com ou Lichess, puis Stockfish classe chaque coup, de brillant à gaffe, et calcule la précision de chaque camp.",
          "Import from Chess.com or Lichess, then Stockfish grades every move, from brilliant to blunder, and computes each side's accuracy.",
        ),
      },
      {
        t: both("Corriger ses erreurs", "Fixing mistakes"),
        d: both(
          "Chaque erreur devient un exercice : on revient dans la position et on cherche le bon coup, avec la correction à la demande.",
          "Every mistake becomes an exercise: you go back to the position and look for the right move, with the answer on demand.",
        ),
      },
      {
        t: both("Cours d'ouvertures", "Opening courses"),
        d: both(
          "Des répertoires en chapitres (Londres, attaque est-indienne, gambit du roi, Hollandaise, Caro-Kann, Sicilienne), d'abord guidés puis récités de mémoire, avec révision espacée.",
          "Repertoires in chapters (London, King's Indian Attack, King's Gambit, Dutch, Caro-Kann, Sicilian), guided first and then recited from memory, with spaced repetition.",
        ),
      },
      {
        t: both("Puzzles en séances", "Puzzle sessions"),
        d: both(
          "8 000 puzzles Lichess par classement et par thème, le rush, les coordonnées, et un bilan à la fin de chaque séance.",
          "8,000 Lichess puzzles by rating and theme, puzzle rush, board coordinates, and a summary at the end of every session.",
        ),
      },
      {
        t: both("Finales et parties de maîtres", "Endgames and master games"),
        d: both(
          "19 finales à jouer contre la défense parfaite des tables, et « Devine le coup » sur 189 parties de maîtres jugées par Stockfish.",
          "19 endgames played against perfect tablebase defence, and \"Guess the move\" over 189 master games judged by Stockfish.",
        ),
      },
      {
        t: both("Suivi de la progression", "Progress tracking"),
        d: both(
          "Calendrier d'activité, courbe du classement, précision des parties et réussite par motif tactique, avec un lien pour travailler ses points faibles.",
          "Activity calendar, rating curve, game accuracy and success by tactical motif, with a link to work on weak spots.",
        ),
      },
    ],
    faq: [
      {
        q: both("Faut-il créer un compte ?", "Do I need an account?"),
        a: both(
          "Non. Les parties, la progression et les réglages sont enregistrés dans votre navigateur.",
          "No. Games, progress and settings are stored in your browser.",
        ),
      },
      {
        q: both("Où tourne Stockfish ?", "Where does Stockfish run?"),
        a: both(
          "Sur votre appareil, en WebAssembly : aucune partie n'est envoyée à un serveur pour être analysée.",
          "On your device, in WebAssembly: no game is sent to a server to be analysed.",
        ),
      },
      {
        q: both("D'où viennent les puzzles ?", "Where do the puzzles come from?"),
        a: both(
          "De la base ouverte de Lichess (licence CC0), triés par classement, thème et ouverture.",
          "From Lichess's open database (CC0 licence), sorted by rating, theme and opening.",
        ),
      },
    ],
  },
  {
    slug: "derniere-lueur",
    title: "Dernière Lueur",
    origin: "https://derniere-lueur.vercel.app",
    kind: both("Jeu de survie · navigateur", "Survival game · browser"),
    tagline: both(
      "Le jour, explorer une île noyée dans le brouillard. La nuit, garder le phare allumé face aux monstres.",
      "By day, explore an island lost in the fog. By night, keep the lighthouse burning against the monsters.",
    ),
    summary: both(
      "Un jeu de survie isométrique, sans moteur de jeu : TypeScript et Canvas 2D, graphismes dessinés par le code et musique générée en direct.",
      "An isometric survival game with no game engine: TypeScript and Canvas 2D, graphics drawn in code and music generated live.",
    ),
    seoTitle: both(
      "Dernière Lueur : jeu de survie isométrique gratuit dans le navigateur",
      "Dernière Lueur: free isometric survival game in the browser",
    ),
    seoDescription: both(
      "Explorez l'île le jour, défendez le phare la nuit : un jeu de survie isométrique gratuit, jouable dans le navigateur, avec musique générative et succès.",
      "Explore the island by day, defend the lighthouse by night: a free isometric survival game playable in the browser, with generative music and achievements.",
    ),
    keywords: ["jeu de survie navigateur", "jeu isométrique", "browser survival game", "Canvas 2D", "TypeScript game", "musique générative"],
    image: {
      src: "/games/derniere-lueur.webp",
      alt: both("Dernière Lueur : le phare et l'île au premier jour", "Dernière Lueur: the lighthouse and the island on the first day"),
      width: 1600,
      height: 1000,
    },
    repo: "https://github.com/CheickOuedraogo/derniere-lueur",
    lastCommit: "2026-12-19",
    specs: [
      { k: both("Genre", "Genre"), v: both("survie, défense, exploration", "survival, defence, exploration") },
      { k: both("Technique", "Tech"), v: both("TypeScript et Canvas 2D, sans moteur ni image", "TypeScript and Canvas 2D, no engine and no image files") },
      { k: both("Son", "Sound"), v: both("synthétisé en direct avec WebAudio", "synthesised live with WebAudio") },
      { k: both("Se joue", "Played"), v: both("sur ordinateur, au clavier et à la souris", "on a computer, with keyboard and mouse") },
    ],
    features: [
      {
        t: both("Huile et lumière", "Oil and light"),
        d: both(
          "Le phare brûle de l'huile toute la nuit : plus le réservoir est plein, plus sa lumière porte loin. Vide, il s'éteint et les ombres deviennent invincibles.",
          "The lighthouse burns oil all night: the fuller the tank, the further its light reaches. Empty, it goes dark and the shadows become invincible.",
        ),
      },
      {
        t: both("Le faisceau", "The beam"),
        d: both(
          "Du haut du phare, on vise à la souris et le faisceau brûle les monstres. Concentré, il frappe plus fort mais vide le réservoir plus vite.",
          "From the top of the lighthouse you aim with the mouse and the beam burns the monsters. Focused, it hits harder but drains the tank faster.",
        ),
      },
      {
        t: both("Expéditions", "Expeditions"),
        d: both(
          "Le brouillard cache des nappes d'huile, des coffres, des sanctuaires et des survivants. Plus on va loin, plus le retour avant la nuit est risqué.",
          "The fog hides oil wells, chests, shrines and survivors. The further you go, the riskier the trip back before nightfall.",
        ),
      },
      {
        t: both("Survivants et constructions", "Survivors and buildings"),
        d: both(
          "Les survivants sauvés deviennent bûcherons, huiliers, archers ou réparateurs. Murs, torches, pointes et tourelles s'améliorent jusqu'au niveau 3.",
          "Rescued survivors become woodcutters, oil keepers, archers or repairers. Walls, torches, spikes and turrets upgrade up to level 3.",
        ),
      },
      {
        t: both("Des nuits de plus en plus dures", "Ever harder nights"),
        d: both(
          "Un nouveau monstre apparaît régulièrement, chacun avec sa parade, puis viennent les élites, les boss et les nuits de brume ou de lune de sang.",
          "A new monster shows up regularly, each with its own counter, then come elites, bosses and nights of fog or blood moon.",
        ),
      },
      {
        t: both("Succès et classement", "Achievements and leaderboard"),
        d: both(
          "22 succès, dont un secret, et le classement des dix meilleures parties. La partie est sauvegardée automatiquement.",
          "22 achievements, one of them secret, and a leaderboard of the ten best runs. The game saves automatically.",
        ),
      },
    ],
    faq: [
      {
        q: both("Peut-on y jouer sur téléphone ?", "Can I play on a phone?"),
        a: both(
          "Pas encore : il se joue au clavier et à la souris, sur ordinateur.",
          "Not yet: it is played with keyboard and mouse, on a computer.",
        ),
      },
      {
        q: both("La partie est-elle sauvegardée ?", "Is my game saved?"),
        a: both(
          "Oui, dans le navigateur, toutes les cinq secondes et à chaque pause.",
          "Yes, in the browser, every five seconds and whenever you pause.",
        ),
      },
      {
        q: both("Pourquoi aucun fichier image ni son ?", "Why no image or sound files?"),
        a: both(
          "Tout est dessiné et synthétisé par le code : le code et les styles pèsent moins de 90 Ko compressés, hors police.",
          "Everything is drawn and synthesised in code: code and styles weigh under 90 KB compressed, fonts aside.",
        ),
      },
    ],
  },
];

export const findGame = (slug: string) => GAMES.find((g) => g.slug === slug);
/** Public path of the game itself: the trailing slash matters, the games load their files relative to it. */
export const playPath = (g: Game) => `/game/${g.slug}/`;
export const aboutPath = (g: Game) => `/game/${g.slug}/about`;
