/*
 * Contenido de Proyectos y Stack.
 * Para añadir un proyecto o una tecnología, basta con añadir un objeto a la lista.
 */

const GITHUB = "https://github.com/pablo96sancho";
const EMAIL = "pablo96sancho@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/pablo-sancho-alegre/";

// Páginas de los plugins en djokobeatz.com (sus repos son privados)
const VOX_PAGE = "https://www.djokobeatz.com/plugins/djoko-vox";
const GHOST_PAGE = "https://www.djokobeatz.com/plugins/ghostverb";

// Enlace de descarga directa del instalador de una app
const dmg = (app) => `${GITHUB}/${app}/releases/latest/download/${app}-Installer.dmg`;

// status: "available" | "soon" | "private" | "dev" (solo en DEV) | "discarded" (solo en TRASH)
// page: página de descarga fuera de GitHub (pageLabel: otro texto para su botón) · note: nota propia de la ficha (si no, la de las apps)
// release: hace que salga en el widget "Últimas versiones" (sin él, no sale)
// release.url: adónde lleva el widget si no hay repo público
const PROJECTS = [
  {
    id: "cleanbruh",
    name: "CleanBRUH",
    icon: "assets/apps/cleanbruh.png",
    status: "available",
    tagline: { es: "Bloquea teclado, ratón y trackpad para limpiar el Mac.", en: "Locks keyboard, mouse and trackpad so you can clean your Mac." },
    description: { es: "App de la barra de menú que bloquea al momento el teclado, el ratón y el trackpad, incluidos los atajos y las teclas de función, para limpiar el Mac sin escribir nada ni abrir apps sin querer. Se activa con un clic y se desbloquea manteniendo la barra espaciadora 3 segundos. Nativa en Swift y sin dependencias.", en: "A menu bar app that instantly locks the keyboard, mouse and trackpad, shortcuts and function keys included, so you can clean your Mac without typing or opening apps by accident. Turn it on with one click; hold the space bar for 3 seconds to unlock. Native Swift, no dependencies." },
    tech: ["Swift", "macOS"],
    repo: `${GITHUB}/CleanBRUH`,
    download: dmg("CleanBRUH"),
    release: { version: "v1.1", date: "2026-08-21" }, // respaldo si GitHub no responde
  },
  {
    id: "cafelero",
    name: "Cafelero",
    icon: "assets/apps/cafelero.png",
    status: "available",
    tagline: { es: "Mantiene la pantalla del Mac encendida.", en: "Keeps your Mac's screen awake." },
    description: { es: "App de la barra de menú que evita que el Mac entre en reposo o active el salvapantallas mientras trabajas, presentas o descargas archivos. Se enciende con un interruptor y tiene duraciones listas, de 15 minutos a 12 horas o sin límite. Hecha en Swift con SwiftUI, sin dependencias ni permisos especiales.", en: "A menu bar app that stops your Mac from sleeping or starting the screen saver while you work, present or download files. Flip a switch and pick a duration, from 15 minutes to 12 hours or unlimited. Built in Swift with SwiftUI, no dependencies and no special permissions." },
    tech: ["Swift", "SwiftUI", "macOS"],
    repo: `${GITHUB}/Cafelero`,
    download: dmg("Cafelero"),
  },
  {
    id: "convertbruh",
    name: "ConvertBRUH",
    icon: "assets/apps/convertbruh.png",
    status: "soon", // repo privado: en djokobeatz.com también sale como "En proceso"
    tagline: { es: "Convierte archivos desde el Finder.", en: "Converts files right from Finder." },
    description: { es: "Mientras arrastras un archivo, mantienes Shift, Option o Control y aparece un anillo de opciones alrededor del cursor: lo sueltas sobre una y listo. Convierte audio, imagen, vídeo y PDF, lo comparte por AirDrop, comprime, normaliza y amplía imágenes ×4 con IA. Todo en local y sin tocar nunca el original.", en: "While you drag a file, hold Shift, Option or Control and a ring of options appears around the cursor: drop it on one and you're done. It converts audio, images, video and PDFs, shares via AirDrop, compresses, normalizes and upscales images ×4 with AI. All on-device, and the original is never touched." },
    tech: ["Swift", "SwiftUI", "AppKit", "FFmpeg"],
  },
  {
    id: "unrecent",
    name: "UnRecent",
    icon: "assets/apps/unrecent.png",
    status: "soon",
    tagline: { es: "Quita archivos de Recientes sin borrarlos.", en: "Removes files from Recents without deleting them." },
    description: { es: "Quita archivos de Finder › Recientes sin moverlos, renombrarlos ni tocar su contenido: el archivo sigue donde estaba y solo desaparece de la lista. Se usa desde la barra de menú, con la lista en tiempo real y un buscador, o con clic derecho en el Finder, también con varios archivos a la vez. Usa la misma consulta de Spotlight que el propio Finder.", en: "Removes files from Finder › Recents without moving, renaming or changing them: the file stays where it was and simply disappears from the list. Use it from the menu bar, with a live list and search, or with a right-click in Finder, even on several files at once. It uses the same Spotlight query as Finder itself." },
    tech: ["Swift", "Spotlight", "macOS"],
  },
  {
    id: "djokovox",
    name: "Djoko_vox",
    icon: "assets/apps/djokovox.png",
    status: "available",
    tagline: { es: "Plugin de audio: channel strip para grabar voces.", en: "Audio plugin: a vocal recording channel strip." },
    description: { es: "Plugin multiefecto para grabar voces de música urbana con pocos controles y sonido «de disco» desde la primera toma. Encadena cinco módulos inspirados en equipos clásicos: previo con EQ, compresor óptico, EQ de aire con de-esser, saturación y reverb/delay. Tiene un modo Tracking con latencia cero para escucharte mientras grabas.", en: "A multi-effect plugin for recording urban-music vocals, with few controls and a record-ready sound from the first take. It chains five modules inspired by classic gear: preamp with EQ, optical compressor, air EQ with de-esser, saturation and reverb/delay. Its zero-latency Tracking mode lets you monitor while you record." },
    tech: ["C++20", "JUCE 8", "VST3 · AU"],
    // Repo privado: toda la información está en su página de djokobeatz.com
    page: VOX_PAGE,
    pageLabel: "detail.view",
    note: { es: "Más información en su página. Mac (macOS 13 o posterior, Apple Silicon e Intel; AU y VST3) y Windows 10/11 (VST3).", en: "More information on its page. Mac (macOS 13 or later, Apple Silicon and Intel; AU and VST3) and Windows 10/11 (VST3)." },
    release: { version: "v1.2.0", date: "2026-10-28", url: VOX_PAGE },
  },
  {
    id: "ghostverb",
    name: "GhostVerb",
    icon: "assets/apps/ghostverb.png",
    status: "available",
    tagline: { es: "Plugin de audio: reverse reverb y vocal stutter en un clic.", en: "Audio plugin: reverse reverb and vocal stutter in one click." },
    description: { es: "Crea solo el efecto reverse reverb, ese riser fantasma que sube justo antes de una palabra. Detecta las sílabas, le aplica reverb a la elegida, invierte la cola y la cuadra al tempo del DAW para que termine justo donde empieza la palabra. La versión 2.0 suma el vocal stutter, las repeticiones de la sílaba antes de la palabra. Tiene curva de subida, tremolo sincronizado y efectos, y el resultado se arrastra al DAW como clip de audio. Usa una reverb FDN propia y tiene tests de DSP.", en: "Builds the reverse reverb effect for you: that ghostly riser that swells right before a word. It detects the syllables, adds reverb to the one you pick, reverses the tail and syncs it to the DAW's tempo so it ends exactly where the word starts. Version 2.0 adds vocal stutter, the syllable repeats that lead into the word. It has a rise curve, tempo-synced tremolo and effects, and you drag the result into your DAW as an audio clip. It runs on a custom FDN reverb and has DSP tests." },
    tech: ["C++20", "JUCE 8", "VST3 · AU"],
    page: GHOST_PAGE,
    note: { es: "Gratis por tiempo limitado. Mac (macOS 12 o posterior, Apple Silicon e Intel; AU y VST3) y Windows 10/11 (VST3).", en: "Free for a limited time. Mac (macOS 12 or later, Apple Silicon and Intel; AU and VST3) and Windows 10/11 (VST3)." },
    release: { version: "v2.0.0", date: "2026-12-21", url: GHOST_PAGE },
  },
  {
    id: "bruto",
    name: "BRUTO",
    icon: "assets/apps/bruto.png",
    status: "soon",
    tagline: { es: "Plugin de audio: saturador para bajos y 808.", en: "Audio plugin: a saturator for bass and 808s." },
    description: { es: "Saturador para que el bajo y la 808 se oigan en un móvil o en un altavoz pequeño: añade growl en los medios-graves y deja el sub limpio y en mono por debajo del crossover. Tiene tres modos (TUBE, CONSOLE y FUZZ), oversampling de hasta 8x con antialiasing (ADAA), igualación interna para que el drive no dispare el nivel, mezcla en fase y clipper de salida. Con tests de DSP e instaladores para Mac y Windows.", en: "A saturator that makes bass and 808s audible on a phone or a small speaker: it adds growl in the low mids and keeps the sub clean and mono below the crossover. It has three modes (TUBE, CONSOLE and FUZZ), up to 8x oversampling with antialiasing (ADAA), internal level matching so the drive doesn't blow up the level, phase-aligned mix and an output clipper. With DSP tests and installers for Mac and Windows." },
    tech: ["C++20", "JUCE 8", "VST3 · AU"],
  },
  {
    id: "delirium",
    name: "DELIRIUM",
    icon: "assets/apps/delirium.png",
    status: "soon",
    tagline: { es: "Plugin de audio: pedalera multiefecto para melodías.", en: "Audio plugin: a multi-effect pedalboard for melodies." },
    description: { es: "Una pedalera para synths, keys, guitarras y pads: montas hasta 8 pedales de entre 12 (saturación, cinta, chorus, delay, reverb con shimmer, un granular de hasta 64 grains…) y la tocas como una física, con knobs, footswitch y latiguillos. El botón GENERATE te monta la cadena según el vibe que elijas, con el nivel compensado, y dos macros (CHAOS y MELT) le dan vida. Sincronizado al tempo del DAW, sin clicks al cambiar pedales y con 20 presets.", en: "A pedalboard for synths, keys, guitars and pads: chain up to 8 of 12 pedals (saturation, tape, chorus, delay, shimmer reverb, a granular with up to 64 grains…) and play it like a real one, with knobs, footswitches and patch cables. The GENERATE button builds the chain for the vibe you pick, level-matched, and two macros (CHAOS and MELT) bring it to life. Synced to the DAW's tempo, click-free when swapping pedals, with 20 presets." },
    tech: ["C++17", "JUCE", "VST3 · AU"],
  },
  {
    id: "switchblade",
    name: "Switchblade",
    icon: "assets/apps/switchblade.png",
    status: "soon",
    tagline: { es: "Plugin de audio: sampler y chopper para Ableton Live.", en: "Audio plugin: a sampler and chopper for Ableton Live." },
    description: { es: "Arrastras una canción, la troceas en 16 pads y la tocas a tempo de tu proyecto en menos de 30 segundos. Detecta el BPM y la tonalidad, propone los cortes y deja cada chop en un pad, con tempo y tono independientes para llevarlo a la key del beat. Se toca sin latencia desde los pads o por MIDI, tiene efectos de directo (roll, gate, stop, reverse…) y arrastra al DAW un clip MIDI con los chops.", en: "Drop in a song, chop it into 16 pads and play it at your project's tempo in under 30 seconds. It detects the BPM and key, suggests the cuts and puts each chop on a pad, with independent tempo and pitch to match the beat's key. It plays with zero latency from the pads or over MIDI, has live effects (roll, gate, stop, reverse…) and drags a MIDI clip of the chops into your DAW." },
    tech: ["C++20", "JUCE 8", "VST3 · AU"],
  },
  {
    id: "graindoor",
    name: "GRAINDOOR",
    icon: "assets/apps/graindoor.png",
    status: "soon",
    tagline: { es: "Plugin de audio: efecto granular de texturas.", en: "Audio plugin: a granular texture effect." },
    description: { es: "Un efecto granular para Ableton Live que graba sin parar el audio que le entra y lo trocea en granos en tiempo real: nubes (CLOUD), glitches rítmicos (GLITCH) y capas armónicas en escala (HARMONIC), siempre a tempo y en tono. Con una vista simple de cuatro knobs, el botón EVOLVE que genera variaciones con historial, CATCH para capturar un bucle y arrastrarlo al DAW como WAV, modulación con LFOs, envelope y step sequencer, y delay y reverb propios.", en: "A granular effect for Ableton Live that keeps recording the audio coming in and chops it into grains in real time: clouds (CLOUD), rhythmic glitches (GLITCH) and in-scale harmonic layers (HARMONIC), always in tempo and in key. With a simple four-knob view, an EVOLVE button that generates variations with history, CATCH to capture a loop and drag it into your DAW as a WAV, modulation with LFOs, an envelope and a step sequencer, and its own delay and reverb." },
    tech: ["C++20", "JUCE 8", "VST3 · AU"],
  },
  {
    id: "tienda",
    name: "djokobeatz.com",
    icon: "assets/apps/tienda.png",
    status: "private",
    featured: true, // sale en grande arriba de Proyectos
    tagline: { es: "Stripe, R2 y descargas firmadas, listo para activarse.", en: "Stripe, R2 and signed downloads, ready to switch on." },
    description: { es: "La web de djokobeatz.com, hecha desde cero con una tienda completa: carrito, pago con Stripe Checkout y entrega automática con enlaces de descarga firmados que caducan a los 10 minutos, servidos desde un bucket privado de Cloudflare R2. Precios, licencias y archivos se validan siempre en el servidor, y se compra sin crear cuenta. Ahora mismo los pagos están desactivados y la web es el portfolio de mi faceta de productor musical, pero la tienda sigue configurada y lista para activarse.", en: "The djokobeatz.com website, built from scratch with a complete store: cart, Stripe Checkout payments and automatic delivery through signed download links that expire after 10 minutes, served from a private Cloudflare R2 bucket. Prices, licences and files are always validated on the server, and you can buy without an account. Payments are switched off for now and the site works as the portfolio for my music production work, but the store is still set up and ready to go live." },
    tech: ["Next.js", "TypeScript", "Stripe", "Cloudflare R2", "Vercel"],
    site: "https://djokobeatz.com",
  },
];

// Carpeta "En desarrollo" del escritorio: lo que estoy construyendo ahora
const DEV = [
  {
    id: "velo",
    listed: true,
    name: "Velo",
    icon: "assets/apps/velo.png",
    status: "dev",
    tagline: { es: "Una cámara antigua dentro del iPhone.", en: "A vintage camera inside your iPhone." },
    description: { es: "Hace fotos con aspecto de cámara antigua, con el efecto en directo en el visor y sin editor: la foto sale como sale. Tiene doce cámaras, de la desechable con flash a la instantánea o el fotomatón, con objetivos y carretes que se combinan como en una de verdad. En el modo carrete disparas 24 fotos sin ver ninguna hasta que se revelan, una hora después. El motor de imagen es propio, con Core Image y Metal, y todo se procesa en el iPhone, sin cuentas ni conexión.", en: "It takes photos that look like they came from an old camera, with the effect live in the viewfinder and no editor: what you shoot is what you get. It has twelve cameras, from a disposable with flash to an instant camera or a photo booth, with lenses and film rolls you combine like on a real one. In film roll mode you shoot 24 photos without seeing any until they're developed, an hour later. It runs on its own image engine, built with Core Image and Metal, and everything is processed on the iPhone, with no accounts or connection." },
    tech: ["Swift 6", "SwiftUI", "SwiftData", "AVFoundation", "Core Image · Metal", "iOS 26+"],
  },
  {
    id: "neto",
    listed: true,
    name: "NETO",
    icon: "assets/apps/neto.png",
    status: "dev",
    tagline: { es: "App de iPhone para llevar tus cuentas sin Excel.", en: "An iPhone app to track your money without a spreadsheet." },
    description: { es: "Nació de mi plantilla de Excel y hace las mismas cuentas, pero apuntando un gasto en menos de 5 segundos. Enseña cuánto ahorras cada mes y a dónde va el dinero, con gráficos, presupuestos y un objetivo de ahorro. El sueldo o el alquiler se apuntan solos, puede rellenar un gasto escaneando el ticket, y tiene widgets, Siri y Face ID. También importa la plantilla de Excel y exporta cada año a CSV.", en: "It grew out of my own Excel template and does the same maths, but logging an expense takes under 5 seconds. It shows how much you save each month and where the money goes, with charts, budgets and a savings goal. Salary and rent log themselves, it can fill in an expense by scanning the receipt, and it has widgets, Siri and Face ID. It also imports the Excel template and exports any year to CSV." },
    tech: ["Swift 6", "SwiftUI", "SwiftData", "Swift Charts", "iOS 18+"],
  },
  {
    id: "backer",
    name: "BACKER",
    icon: "assets/apps/backer.png",
    status: "dev",
    tagline: { es: "Plugin de audio: dobles, armonías y adlibs.", en: "Audio plugin: doubles, harmonies and ad-libs." },
    description: { es: "Un efecto para Ableton Live que coge una voz ya afinada y genera hasta 4 voces más a su alrededor. Tiene tres modos: DOUBLE abre la voz en estéreo con dobles, HARMONY añade armonías que siempre caen en la escala y ADLIB le da carácter con pitch, efecto teléfono, distorsión y delay. Las voces se colocan arrastrando puntos en un escenario, y trae 24 presets de fábrica.", en: "An effect for Ableton Live that takes an already tuned vocal and generates up to 4 more voices around it. It has three modes: DOUBLE widens the vocal in stereo with doubles, HARMONY adds harmonies that always stay in the scale, and ADLIB gives it character with pitch, a telephone effect, distortion and delay. You place the voices by dragging points on a stage, and it comes with 24 factory presets." },
    tech: ["C++20", "JUCE 8", "VST3 · AU"],
  },
];

// Lo que sale en Proyectos: PROJECTS y, de la carpeta "En desarrollo", los que llevan listed
const LISTED = [...PROJECTS, ...DEV.filter((p) => p.listed)];

// Widget "Ahora mismo": project = id de un proyecto; open = ventana o sección que abre
const NOW = [
  { label: "now.building", project: "velo" },
  { label: "now.preparing", project: "unrecent" },
  { label: "now.studying", text: "DAM", icon: "assets/dock/about.png", open: "about" },
  { label: "now.openSub", text: "now.open", dot: true, open: "contact" },
];

// Papelera: proyectos que empecé y dejé a medias (se abren desde el Dock)
const TRASH = [
  {
    id: "notchvault",
    name: "NotchVault",
    icon: "assets/apps/notchvault.png",
    status: "discarded",
    tagline: { es: "El notch del Mac, pero útil. Se quedó a medio pulir.", en: "The Mac's notch, but useful. Never got its final polish." },
    description: { es: "Convertía el notch del MacBook en un panel que se despliega al pasar el ratón: reproductor con la carátula de lo que suena, historial del portapapeles, últimas capturas, una bandeja para soltar archivos y estadísticas del sistema. Llegó a funcionar, pero se quedó a medias con el último arreglo pendiente: que el panel pareciera parte del propio notch.", en: "It turned the MacBook's notch into a panel that drops down on hover: a player with the current song's artwork, clipboard history, recent screenshots, a tray to drop files on and system stats. It worked, but it was left unfinished with one last fix pending: making the panel look like part of the notch itself." },
    tech: ["Swift", "SwiftUI", "AppKit"],
  },
  {
    id: "scansentry",
    name: "ScanSentry",
    icon: "assets/apps/scansentry.png",
    status: "discarded",
    tagline: { es: "Escudo para auditorías. No pasó del plano.", en: "A shield for security audits. Never left the drawing board." },
    description: { es: "Una pantalla de bloqueo para auditorías de ciberseguridad: tapaba todos los monitores, pedía contraseña (guardada como hash con salt en el Llavero, nunca en texto plano) y evitaba que el Mac se suspendiera para que los escaneos de Nmap siguieran corriendo. La diseñé entera, pero se quedó en el plan.", en: "A lock screen for cybersecurity audits: it covered every display, asked for a password (stored as a salted hash in the Keychain, never in plain text) and kept the Mac from sleeping so Nmap scans could keep running. I designed the whole thing, but it never got past the plan." },
    tech: ["Swift", "SwiftUI", "IOKit", "Keychain"],
  },
];

// Grupos de Stack. icon: nombre del SVG en assets/tech · color: tono del logo sobre fondo oscuro
// learning: true = lo estoy aprendiendo en DAM (sale marcado con un punto)
const STACK = [
  {
    group: "stack.mac",
    items: [
      { name: "Swift", icon: "swift", color: "#F05138" },
      { name: "Xcode", icon: "xcode", color: "#3C9BFF" },
    ],
  },
  {
    group: "stack.web",
    items: [
      { name: "HTML", icon: "html5", color: "#E96A3C" },
      { name: "CSS", icon: "css3", color: "#3D8BFF" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "TypeScript", icon: "typescript", color: "#4D8FDB" },
      { name: "Next.js", icon: "nextdotjs", color: "#FFFFFF" },
    ],
  },
  {
    group: "stack.backend",
    items: [
      { name: "Stripe", icon: "stripe", color: "#8A84FF" },
      { name: "Cloudflare R2", icon: "cloudflare", color: "#F38020" },
      { name: "Vercel", icon: "vercel", color: "#FFFFFF" },
      { name: "SQL · MySQL", icon: "mysql", color: "#6FA3CB", learning: true },
      { name: "PostgreSQL", icon: "postgresql", color: "#6E8FEA", learning: true },
      { name: "MongoDB", icon: "mongodb", color: "#47A248", learning: true },
      { name: "Hibernate", icon: "hibernate", color: "#BCAE79", learning: true },
      { name: "Odoo", icon: "odoo", color: "#B07FA8", learning: true },
    ],
  },
  {
    group: "stack.mobile",
    items: [
      { name: "Java", icon: "openjdk", color: "#F89820", learning: true },
      { name: "Kotlin", icon: "kotlin", color: "#A07CFF", learning: true },
      { name: "Android", icon: "android", color: "#3DDC84", learning: true },
      { name: "Python", icon: "python", color: "#FFD43B", learning: true },
      { name: "XML · JSON", icon: "json", color: "#FFFFFF", learning: true },
    ],
  },
  {
    group: "stack.audio",
    items: [
      { name: "C++ · JUCE", icon: "cplusplus", color: "#5A9BD5" },
    ],
  },
  {
    group: "stack.tools",
    items: [
      { name: "Git", icon: "git", color: "#F05032" },
      { name: "GitHub", icon: "github", color: "#FFFFFF" },
      { name: "VS Code", icon: "visualstudiocode", color: "#3BA3F5" },
      { name: "IntelliJ IDEA", icon: "intellijidea", color: "#FE5A84", learning: true },
      { name: "JUnit", icon: "junit5", color: "#25A162", learning: true },
      { name: "Docker", icon: "docker", color: "#2496ED", learning: true },
      { name: "Linux", icon: "linux", color: "#FCC624", learning: true },
    ],
  },
];
