import type { L10n } from "../i18n";

export type Download = { label: L10n; file: string; size: string; os: "linux" | "windows" };
export type Spec = { k: L10n; v: L10n };
export type Faq = { q: L10n; a: L10n };

export type Project = {
  slug: string;
  title: string;
  kind: L10n;
  tagline: L10n;
  summary: L10n;
  seoTitle: L10n;
  seoDescription: L10n;
  keywords: string[];
  image: { src: string; alt: L10n; width: number; height: number };
  repo: string;
  demo?: string;
  platforms: string[];
  applicationCategory: string;
  operatingSystem: string;
  version?: string;
  released?: string;
  lastCommit: string;
  specs: Spec[];
  features: { t: L10n; d: L10n }[];
  anatomy: { t: L10n; d: L10n }[];
  downloads?: Download[];
  install?: { label: string; cmd: string }[];
  faq: Faq[];
};

const both = (fr: string, en: string): L10n => ({ fr, en });

export const PROJECTS: Project[] = [
  {
    slug: "ink",
    title: "Ink",
    kind: both("IA · application web", "AI · web app"),
    tagline: both(
      "Dessinez un chiffre, un réseau de neurones le reconnaît en direct, dans le navigateur.",
      "Draw a digit and a neural network recognises it live, in the browser.",
    ),
    summary: both(
      "Un réseau de neurones convolutif entraîné en PyTorch, exporté en ONNX et exécuté côté client, avec une vue de chaque couche pendant le dessin.",
      "A convolutional neural network trained in PyTorch, exported to ONNX and run client-side, with a view of every layer as you draw.",
    ),
    seoTitle: both(
      "Ink, reconnaissance de chiffres manuscrits dans le navigateur",
      "Ink, handwritten digit recognition in the browser",
    ),
    seoDescription: both(
      "Ink reconnaît un chiffre dessiné à la main avec un CNN PyTorch exporté en ONNX (99,55 % sur MNIST), entièrement dans le navigateur, sans serveur.",
      "Ink recognises a hand-drawn digit with a PyTorch CNN exported to ONNX (99.55% on MNIST), entirely in the browser, with no server.",
    ),
    keywords: ["reconnaissance de chiffres manuscrits", "handwritten digit recognition", "CNN MNIST", "ONNX Runtime Web", "PyTorch", "réseau de neurones navigateur"],
    image: { src: "/projects/ink.webp", alt: both("Ink : un chiffre dessiné reconnu en direct", "Ink: a hand-drawn digit recognised live"), width: 1600, height: 1000 },
    repo: "https://github.com/CheickOuedraogo/ink",
    demo: "https://ink-sable.vercel.app/",
    platforms: ["Web"],
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web browser",
    lastCommit: "2026-11-30T06:33:04Z",
    specs: [
      { k: both("modèle", "model"), v: both("CNN PyTorch → ONNX, 225 034 paramètres", "PyTorch CNN → ONNX, 225,034 parameters") },
      { k: both("précision", "accuracy"), v: both("99,55 % (test MNIST)", "99.55% (MNIST test set)") },
      { k: both("exécution", "runtime"), v: both("ONNX Runtime Web, WebAssembly", "ONNX Runtime Web, WebAssembly") },
    ],
    features: [
      { t: both("Reconnaissance à chaque trait", "Recognition on every stroke"), d: both("Le dessin est prétraité comme MNIST (recadrage, mise à l'échelle, centrage par centre de gravité) puis envoyé au réseau, sans serveur.", "The drawing is preprocessed like MNIST (crop, scale, centre of mass) and sent to the network, with no server.") },
      { t: both("Une vue de l'intérieur du réseau", "A view inside the network"), d: both("La vue neuronale montre les activations de chaque couche pour le dessin en cours, du premier filtre jusqu'aux scores des dix chiffres.", "The neural view shows each layer's activations for the current drawing, from the first filter to the ten digit scores.") },
      { t: both("Entraîné pour la souris et le doigt", "Trained for mouse and finger"), d: both("Rotations, décalages, zoom et trait épaissi pendant l'entraînement : le modèle reconnaît aussi les dessins faits à la main levée.", "Rotation, shift, zoom and thicker strokes during training, so the model also handles freehand drawings.") },
    ],
    anatomy: [
      { t: both("Entraînement", "Training"), d: both("Deux convolutions 3 × 3 (32 puis 64 filtres), max-pooling, une couche dense de 128 neurones avec dropout, entraînées en PyTorch sur MNIST augmenté.", "Two 3 × 3 convolutions (32 then 64 filters), max-pooling, a 128-unit dense layer with dropout, trained in PyTorch on augmented MNIST.") },
      { t: both("Export", "Export"), d: both("Le graphe est exporté en ONNX avec des sorties supplémentaires pour exposer les activations intermédiaires à l'interface.", "The graph is exported to ONNX with extra outputs that expose intermediate activations to the interface.") },
      { t: both("Inférence", "Inference"), d: both("ONNX Runtime Web exécute le modèle en WebAssembly. L'évaluation (matrice de confusion, erreurs) est versionnée dans le dépôt.", "ONNX Runtime Web runs the model in WebAssembly. The evaluation (confusion matrix, errors) is versioned in the repository.") },
    ],
    faq: [
      { q: both("Mes dessins sont-ils envoyés à un serveur ?", "Are my drawings sent to a server?"), a: both("Non. Le modèle tourne entièrement dans votre navigateur.", "No. The model runs entirely in your browser.") },
      { q: both("Quelle est la précision du modèle ?", "How accurate is the model?"), a: both("99,55 % sur le jeu de test MNIST.", "99.55% on the MNIST test set.") },
    ],
  },
  {
    slug: "schedule",
    title: "Schedule",
    kind: both("Outil · application web", "Tool · web app"),
    tagline: both(
      "Un planning de la semaine en blocs à glisser-déposer, avec des obligations qu'on verrouille.",
      "A weekly planner made of drag-and-drop blocks, with obligations you can lock.",
    ),
    summary: both(
      "On glisse travail, réunions, sport et rendez-vous sur la semaine, on les déplace et on les étire à la souris ou au doigt, on verrouille ce qui est obligatoire, puis on recopie la semaine type sur la suivante en un clic.",
      "Drag work, meetings, workouts and appointments onto the week, move and stretch them with a mouse or a finger, lock what is mandatory, then copy your typical week onto the next one in one click.",
    ),
    seoTitle: both(
      "Schedule, planning de la semaine en glisser-déposer",
      "Schedule, a drag-and-drop weekly planner",
    ),
    seoDescription: both(
      "Schedule est un planning de la semaine gratuit et visuel : blocs à glisser-déposer, obligations verrouillées, copier-coller d'une semaine à l'autre, bilan des heures, sans compte.",
      "Schedule is a free visual weekly planner: drag-and-drop blocks, locked obligations, copy and paste between weeks, hours summary, no account.",
    ),
    keywords: ["planning de la semaine", "weekly planner", "emploi du temps", "timetable", "agenda glisser-déposer", "drag and drop calendar", "organiser sa semaine", "React", "TypeScript"],
    image: { src: "/projects/schedule.webp", alt: both("Schedule : une semaine organisée en blocs de couleur, obligations verrouillées", "Schedule: a week organised in coloured blocks, with locked obligations"), width: 1600, height: 1000 },
    repo: "https://github.com/CheickOuedraogo/schedule",
    demo: "https://schedule.cheick.dev",
    platforms: ["Web"],
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web browser",
    lastCommit: "2026-12-09T19:31:07Z",
    specs: [
      { k: both("pile", "stack"), v: both("React 19 · TypeScript · Vite", "React 19 · TypeScript · Vite") },
      { k: both("gestes", "gestures"), v: both("Pointer Events : souris, stylet, doigt", "Pointer Events: mouse, pen, finger") },
      { k: both("données", "data"), v: both("dans le navigateur, export JSON", "in the browser, JSON export") },
    ],
    features: [
      { t: both("Des blocs qu'on pose", "Blocks you drop in"), d: both("Travail, rendez-vous, tâche, pause, sport, loisirs : chaque bloc garde sa couleur et sa durée. On le glisse sur un créneau, ou on le touche puis on touche le créneau au téléphone.", "Work, appointment, task, break, sport, leisure: each block keeps its colour and length. Drag it onto a slot, or on a phone tap it and then tap the slot.") },
      { t: both("Des obligations verrouillées", "Locked obligations"), d: both("Un rendez-vous ou une réunion porte un cadenas : impossible de le déplacer ou de l'effacer par erreur, et vider la semaine le garde. Le bilan sépare heures obligatoires et heures libres.", "An appointment or a meeting carries a padlock: it cannot be moved or deleted by accident, and clearing the week keeps it. The summary separates fixed hours from free ones.") },
      { t: both("Une semaine se recopie", "A week copies over"), d: both("Copier la semaine, aller sur une autre, coller. Coller deux fois ne crée pas de doublons, et « dupliquer sur la semaine suivante » fait tout d'un coup.", "Copy the week, go to another one, paste. Pasting twice creates no duplicates, and “duplicate to next week” does it all at once.") },
      { t: both("Chaque geste s'annule", "Every gesture can be undone"), d: both("Déplacer, étirer, dupliquer avec Alt : un geste est une étape d'annulation. Le bilan de la semaine montre les heures par activité.", "Move, stretch, Alt-drag to duplicate: one gesture is one undo step. The weekly summary shows hours per activity.") },
    ],
    anatomy: [
      { t: both("Glisser-déposer maison", "Hand-rolled drag and drop"), d: both("Un seul contrôleur sur les Pointer Events gère déplacer, étirer, créer et poser un bloc, avec défilement automatique près des bords. Rien n'est enregistré avant de relâcher.", "A single Pointer Events controller handles moving, stretching, creating and dropping blocks, with auto-scroll near the edges. Nothing is saved until release.") },
      { t: both("Sans serveur", "No server"), d: both("Les données restent dans le navigateur, validées au chargement et à l'import. L'historique annuler/rétablir garde les cent derniers gestes.", "Data stays in the browser, validated on load and on import. The undo history keeps the last hundred gestures.") },
    ],
    faq: [
      { q: both("C'est seulement pour les étudiants ?", "Is it only for students?"), a: both("Non. Les blocs de départ sont génériques (travail, rendez-vous, tâche, pause, loisirs…) et on crée les siens en deux clics.", "No. The starter blocks are generic (work, appointment, task, break, leisure…) and you can create your own in two clicks.") },
      { q: both("Faut-il créer un compte ?", "Do I need an account?"), a: both("Non. Tout est enregistré dans votre navigateur.", "No. Everything is saved in your browser.") },
      { q: both("Comment passer d'un appareil à l'autre ?", "How do I move to another device?"), a: both("Exportez une sauvegarde JSON depuis le menu, puis importez-la sur l'autre appareil.", "Export a JSON backup from the menu, then import it on the other device.") },
      { q: both("Ça marche sur téléphone ?", "Does it work on a phone?"), a: both("Oui : sur téléphone on voit un jour à la fois, on passe d'un jour à l'autre d'un balayage, et les blocs se déplacent au doigt.", "Yes: on a phone you see one day at a time, swipe from one day to the next, and move blocks with a finger.") },
    ],
  },
  {
    slug: "sillon",
    title: "Sillon",
    kind: both("Application de bureau · Linux, Windows", "Desktop app · Linux, Windows"),
    tagline: both(
      "Le lecteur de musique local pour Linux et Windows. Sans compte, sans publicité, hors ligne.",
      "The local music player for Linux and Windows. No account, no ads, fully offline.",
    ),
    summary: both(
      "Un lecteur de musique avec paroles synchronisées et spectre en temps réel, construit avec Tauri : un cœur en Rust, une interface en Svelte.",
      "A music player with synced lyrics and a real-time spectrum, built with Tauri: a Rust core and a Svelte interface.",
    ),
    seoTitle: both(
      "Sillon, lecteur de musique gratuit et hors ligne pour Linux et Windows",
      "Sillon, a free offline music player for Linux and Windows",
    ),
    seoDescription: both(
      "Sillon est un lecteur de musique local gratuit pour Linux et Windows : paroles synchronisées, FLAC, MP3, Opus, playlists, sans compte ni publicité. Téléchargement .deb, .rpm, AppImage, .exe.",
      "Sillon is a free local music player for Linux and Windows: synced lyrics, FLAC, MP3, Opus, playlists, no account and no ads. Download as .deb, .rpm, AppImage or .exe.",
    ),
    keywords: ["lecteur de musique Linux", "music player Linux", "lecteur audio hors ligne", "offline music player", "paroles synchronisées", "synced lyrics", "lecteur FLAC Linux", "Tauri", "Rust"],
    image: { src: "/projects/sillon.webp", alt: both("Sillon : la bibliothèque et le titre en cours", "Sillon: the library and the track playing"), width: 1600, height: 1000 },
    repo: "https://github.com/CheickOuedraogo/sillon",
    platforms: ["Linux", "Windows"],
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Linux, Windows",
    version: "0.2.0",
    released: "2026-11-30",
    lastCommit: "2026-12-01T08:17:22Z",
    specs: [
      { k: both("pile", "stack"), v: both("Rust · Tauri · Svelte", "Rust · Tauri · Svelte") },
      { k: both("version", "version"), v: both("v0.2.0 · .deb .rpm AppImage .exe .msi", "v0.2.0 · .deb .rpm AppImage .exe .msi") },
      { k: both("installateur", "installer"), v: both("3,5 Mo sous Windows", "3.5 MB on Windows") },
    ],
    features: [
      { t: both("Des paroles qui défilent avec la musique", "Lyrics that scroll with the music"), d: both("Paroles synchronisées façon karaoké, lues depuis un fichier .lrc ou les métadonnées, ou trouvées en ligne à la demande puis enregistrées dans le fichier audio.", "Karaoke-style synced lyrics, read from a .lrc file or the metadata, or fetched online on demand and saved into the audio file.") },
      { t: both("Tous vos formats, même le son des vidéos", "All your formats, even video soundtracks"), d: both("MP3, FLAC, OGG, Opus, M4A, WAV et AIFF, ainsi que la piste audio des vidéos de votre bibliothèque.", "MP3, FLAC, OGG, Opus, M4A, WAV and AIFF, plus the audio track of the videos in your library.") },
      { t: both("Une bibliothèque qui se range toute seule", "A library that organises itself"), d: both("Sillon analyse vos dossiers et classe les titres. Playlists, file d'attente et notes sur cinq étoiles.", "Sillon scans your folders and sorts your tracks. Playlists, queue and five-star ratings.") },
      { t: both("Les touches multimédia fonctionnent", "Media keys just work"), d: both("MPRIS sous Linux, contrôles multimédia de Windows, et un affichage immersif avec spectre en temps réel.", "MPRIS on Linux, Windows media controls, and an immersive view with a real-time spectrum.") },
    ],
    anatomy: [
      { t: both("Cœur en Rust", "Rust core"), d: both("Analyse de la bibliothèque, décodage, lecture et intégration MPRIS vivent dans un cœur Rust, exposé à l'interface par Tauri.", "Library scanning, decoding, playback and MPRIS integration live in a Rust core, exposed to the interface through Tauri.") },
      { t: both("Interface en Svelte", "Svelte interface"), d: both("Tauri s'appuie sur la vue web du système plutôt que d'embarquer un navigateur : l'installateur Windows pèse 3,5 Mo.", "Tauri uses the system web view instead of bundling a browser: the Windows installer weighs 3.5 MB.") },
    ],
    downloads: [
      { label: both(".deb · Debian, Ubuntu", ".deb · Debian, Ubuntu"), file: "Sillon_0.2.0_amd64.deb", size: "4,8 Mo", os: "linux" },
      { label: both(".rpm · Fedora, openSUSE", ".rpm · Fedora, openSUSE"), file: "Sillon-0.2.0-1.x86_64.rpm", size: "4,8 Mo", os: "linux" },
      { label: both("AppImage · toutes distributions", "AppImage · any distribution"), file: "Sillon_0.2.0_amd64.AppImage", size: "83 Mo", os: "linux" },
      { label: both("Windows · installateur .exe", "Windows · .exe installer"), file: "Sillon_0.2.0_x64-setup.exe", size: "3,5 Mo", os: "windows" },
      { label: both("Windows · .msi", "Windows · .msi"), file: "Sillon_0.2.0_x64_en-US.msi", size: "4,5 Mo", os: "windows" },
    ],
    install: [
      { label: "Debian / Ubuntu", cmd: "sudo apt install ./Sillon_0.2.0_amd64.deb" },
      { label: "Fedora", cmd: "sudo dnf install ./Sillon-0.2.0-1.x86_64.rpm" },
      { label: "AppImage", cmd: "chmod +x Sillon_0.2.0_amd64.AppImage\n./Sillon_0.2.0_amd64.AppImage" },
    ],
    faq: [
      { q: both("Sillon est-il gratuit ?", "Is Sillon free?"), a: both("Oui. Il se télécharge gratuitement et son code est public sur GitHub.", "Yes. It is a free download and its code is public on GitHub.") },
      { q: both("Faut-il une connexion internet ?", "Does it need an internet connection?"), a: both("Non. Tout fonctionne hors ligne ; la connexion ne sert qu'à chercher des paroles, à votre demande.", "No. Everything works offline; the connection is only used to look up lyrics when you ask.") },
      { q: both("Quels formats audio sont pris en charge ?", "Which audio formats are supported?"), a: both("MP3, FLAC, OGG, Opus, M4A, WAV et AIFF, ainsi que le son des fichiers vidéo.", "MP3, FLAC, OGG, Opus, M4A, WAV and AIFF, plus the sound of video files.") },
      { q: both("Sillon existe-t-il sur macOS ?", "Is Sillon available on macOS?"), a: both("Pas pour l'instant : Sillon est disponible sous Linux et Windows.", "Not yet: Sillon is available on Linux and Windows.") },
    ],
  },
  {
    slug: "pomo",
    title: "Pomo",
    kind: both("Application de bureau · Arch Linux", "Desktop app · Arch Linux"),
    tagline: both(
      "Un minuteur pomodoro natif qui suit le thème et la langue du bureau Omarchy.",
      "A native pomodoro timer that follows the Omarchy desktop's theme and language.",
    ),
    summary: both(
      "Une application C++ et Qt Quick, distribuée en paquet Arch, pensée pour rester discrète jusqu'au moment de s'arrêter.",
      "A C++ and Qt Quick app, shipped as an Arch package, designed to stay quiet until it is time to stop.",
    ),
    seoTitle: both(
      "Pomo, minuteur pomodoro natif pour Arch Linux et Omarchy",
      "Pomo, a native pomodoro timer for Arch Linux and Omarchy",
    ),
    seoDescription: both(
      "Pomo est un minuteur pomodoro natif en C++ et Qt Quick pour Arch Linux et Omarchy (Hyprland) : routines, historique, notifications, thème du bureau suivi en direct.",
      "Pomo is a native C++ and Qt Quick pomodoro timer for Arch Linux and Omarchy (Hyprland): routines, history, notifications, and the desktop theme followed live.",
    ),
    keywords: ["minuteur pomodoro Linux", "pomodoro timer Linux", "pomodoro Arch Linux", "Omarchy", "Hyprland", "Qt Quick", "C++"],
    image: { src: "/projects/pomo.webp", alt: both("Pomo : session en cours, chrono au centre de l'anneau", "Pomo: a session in progress, timer inside the ring"), width: 1600, height: 1000 },
    repo: "https://github.com/CheickOuedraogo/pomo",
    platforms: ["Arch Linux", "Omarchy"],
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Arch Linux",
    version: "0.2.2",
    released: "2026-12-03",
    lastCommit: "2026-12-03T07:02:45Z",
    specs: [
      { k: both("pile", "stack"), v: both("C++ · Qt Quick (QML)", "C++ · Qt Quick (QML)") },
      { k: both("version", "version"), v: both("v0.2.2 · paquet Arch", "v0.2.2 · Arch package") },
      { k: both("paquet", "package"), v: both("458 Ko", "458 KB") },
    ],
    features: [
      { t: both("Discret jusqu'au bon moment", "Quiet until it matters"), d: both("Un grand nom, un grand chrono et un anneau qui se vide. En fin de session : un carillon, une notification, et la fenêtre prend la couleur de l'étape suivante.", "A big name, a big timer and a ring that empties. At the end of a session: a chime, a notification, and the window takes the colour of the next step.") },
      { t: both("Fait pour le bureau Omarchy", "Built for the Omarchy desktop"), d: both("Pomo suit en direct le thème, la langue et l'arrondi des fenêtres du bureau.", "Pomo follows the desktop's theme, language and window rounding live.") },
      { t: both("Routines et historique", "Routines and history"), d: both("Chaque routine est un cycle de travail et de pauses. L'historique garde les totaux, les records, un calendrier sur 20 semaines et un export CSV.", "Each routine is a cycle of work and breaks. The history keeps totals, records, a 20-week calendar and CSV export.") },
    ],
    anatomy: [
      { t: both("Natif et léger", "Native and light"), d: both("C++ et Qt Quick (QML) : un binaire unique, un paquet Arch de 458 Ko.", "C++ and Qt Quick (QML): a single binary in a 458 KB Arch package.") },
    ],
    downloads: [
      { label: both("Paquet Arch · pacman", "Arch package · pacman"), file: "pomo-0.2.2-1-x86_64.pkg.tar.zst", size: "458 Ko", os: "linux" },
    ],
    install: [{ label: "Arch Linux", cmd: "sudo pacman -U ./pomo-0.2.2-1-x86_64.pkg.tar.zst" }],
    faq: [
      { q: both("Pomo fonctionne-t-il hors d'Omarchy ?", "Does Pomo work outside Omarchy?"), a: both("Il est pensé pour Arch Linux et Omarchy ; le suivi du thème s'appuie sur la configuration d'Omarchy.", "It is designed for Arch Linux and Omarchy; theme following relies on Omarchy's configuration.") },
    ],
  },
];

export const findProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const releaseUrl = (p: Project, file: string) => `${p.repo}/releases/download/v${p.version}/${file}`;
