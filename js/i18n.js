/*
 * Textos de la web en español e inglés.
 * En el HTML, un elemento con data-i18n="clave" recibe el texto de esa clave,
 * y uno con data-i18n-aria="clave" lo recibe en su aria-label.
 * Todo lo marcado como provisional se irá rellenando.
 */

const TEXTS = {
  es: {
    "menu.about": "Sobre mí",
    "menu.projects": "Proyectos",
    "menu.stack": "Stack",
    "menu.contact": "Contacto",
    "menu.trash": "Papelera",
    "menu.dev": "En desarrollo",
    "menu.photos": "Fotos",
    "menu.notes": "Notas",
    "desktop.notes": "Cómo lo hice",
    "sticky.label": "Pósit",
    "sticky.text": "Un poco cada día. Así ha salido todo lo que hay aquí.",
    "about.ctaCv": "Ver CV",
    "cv.title": "CV",
    "cv.download": "Descargar",
    "cv.alt": "Currículum de Pablo Sancho: perfil, proyectos, competencias, experiencia, formación e idiomas. Se puede leer entero en el PDF.",
    "photos.all": "Todas",
    "photos.albums": "Álbumes",
    "photos.prev": "Anterior",
    "photos.next": "Siguiente",
    "photos.project": "Ver proyecto",
    "photos.shots": "Capturas",
    "now.title": "Ahora mismo",
    "now.building": "Construyendo",
    "now.preparing": "Preparando el lanzamiento",
    "now.studying": "Estudiando",
    "now.open": "Abierto a proyectos",
    "now.openSub": "y colaboraciones",
    "spot.open": "Buscar",
    "spot.placeholder": "Buscar en el escritorio",
    "spot.section": "Sección",
    "spot.project": "Proyecto",
    "spot.link": "Enlace",
    "spot.empty": "Sin resultados",
    "menu.wallpaper": "Cambiar fondo de escritorio",
    "menu.language": "Idioma",

    "window.close": "Cerrar",
    "window.minimize": "Minimizar",
    "window.maximize": "Ampliar",

    "sidebar.favorites": "Favoritos",
    "sidebar.links": "Enlaces",
    "finder.back": "Atrás",
    "finder.forward": "Adelante",

    "widget.title": "Últimas versiones",

    "about.role": "Desarrollador de apps · Estudiante de DAM",
    "about.lead": "Hago apps para macOS que resuelven cosas pequeñas del día a día, y webs hechas desde cero, con pagos y descargas.",
    "about.ctaProjects": "Ver proyectos",
    "about.ctaContact": "Contactar",
    "about.email": "Correo",
    "about.p1": "Estudio Desarrollo de Aplicaciones Multiplataforma (DAM) en Valencia, aunque ya programaba mis propias herramientas antes de empezar. He publicado dos apps para Mac hechas en Swift, de código abierto y con instalador, y dos plugins de audio en C++, Djoko_vox y GhostVerb. Y tengo más en camino: ConvertBRUH, UnRecent y cuatro plugins más.",
    "about.p2": "Me gusta construir herramientas pequeñas que resuelven algo concreto: limpiar el teclado sin que se pulse nada, que la pantalla no se apague o convertir archivos sin abrir otra app. Todas nacen de algo que yo mismo echaba en falta en el Mac, y las comparto por si le sirven a alguien más.",
    "about.p3": "Vengo del audio: soy Técnico Superior en Sonido y productor musical desde 2018. Gracias a la música estoy acostumbrado a ser organizado, cumplir plazos y cuidar cada detalle. Para mi música hice desde cero djokobeatz.com, con tienda, pagos y descargas seguras. Y del bootcamp de ciberseguridad de The Bridge, la costumbre de pensar en la seguridad desde el primer día.",
    "about.k.studies": "Estudios",
    "about.v.studies": "DAM · Desarrollo de Aplicaciones Multiplataforma",
    "about.k.training": "Formación",
    "about.v.training": "Bootcamp de Ciberseguridad · The Bridge",
    "about.k.now": "Ahora",
    "about.v.now": "Preparando el lanzamiento de UnRecent",
    "about.k.place": "Ubicación",
    "about.v.place": "Valencia, España",
    "about.k.languages": "Idiomas",
    "about.v.languages": "Español · Inglés",

    "projects.items": "{n} elementos",
    "projects.featured": "Proyecto destacado",
    "dev.intro": "Lo que estoy construyendo ahora mismo.",
    "trash.intro": "Proyectos que empecé y dejé a medias. De todos aprendí algo.",
    "trash.empty": "Vaciar",
    "trash.refuse": "Mejor no. Todavía les tengo cariño.",
    "status.available": "Disponible",
    "status.soon": "Próximamente",
    "status.private": "Código privado",
    "status.dev": "En desarrollo",
    "status.discarded": "En la papelera",

    "detail.download": "Descargar .dmg",
    "detail.code": "Ver código",
    "detail.site": "Visitar web",
    "detail.page": "Ver y descargar",
    "detail.view": "Ver el plugin",
    "detail.requirements": "Apple Silicon · macOS 13 o posterior",
    "detail.unsigned": "La app no está firmada: la primera vez, clic derecho → Abrir.",
    "detail.soon": "Todavía no está disponible.",
    "detail.private": "El código es privado, pero la web está en marcha.",
    "detail.dev": "Lo estoy construyendo: todavía no hay descarga.",
    "detail.discarded": "Proyecto abandonado: no hay descarga, solo recuerdos.",
    "detail.tech": "Tecnologías",
    "detail.more": "Más información",

    "stack.legend": "Aprendiendo en DAM",
    "stack.mac": "macOS",
    "stack.mac.sub": "Apps nativas para Mac",
    "stack.web": "Web",
    "stack.web.sub": "Webs y tiendas online",
    "stack.backend": "Backend y datos",
    "stack.backend.sub": "Pagos, archivos, servidores y bases de datos",
    "stack.mobile": "Móvil y multiplataforma",
    "stack.mobile.sub": "Apps para Android y lenguajes de clase",
    "stack.audio": "Audio",
    "stack.audio.sub": "Plugins de audio",
    "stack.tools": "Herramientas",
    "stack.tools.sub": "Con lo que trabajo cada día",

    "term.lastLogin": "Last login: {date} on ttys001",
    "term.hint": "Escribe help para ver los comandos, o toca una sugerencia de abajo.",
    "term.help": [
      "Comandos disponibles:",
      "  whoami      quién soy",
      "  ls          lo que hay en este escritorio",
      "  projects    mis proyectos",
      "  stack       tecnologías que uso",
      "  email       mi correo (y lo copia)",
      "  linkedin    mi perfil de LinkedIn",
      "  github      mi perfil de GitHub",
      "  open <x>    abre una ventana (projects, photos, notes, cv…)",
      "  lang <es|en> cambia el idioma",
      "  clear       limpia la terminal",
    ],
    "term.whoami": "Pablo Sancho — desarrollador de apps para macOS y estudiante de DAM. Valencia.",
    "term.copied": "(copiado al portapapeles)",
    "term.notFound": "zsh: command not found: {cmd}",
    "term.openUsage": "uso: open <about|projects|stack|dev|photos|notes|cv>",
    "term.opening": "Abriendo {name}…",
    "term.langUsage": "uso: lang <es|en>",
    "term.sudo": "pablo no está en el archivo sudoers. Este incidente será reportado.",
    "term.contactMe": "Escríbeme:",
  },

  en: {
    "menu.about": "About",
    "menu.projects": "Projects",
    "menu.stack": "Stack",
    "menu.contact": "Contact",
    "menu.trash": "Trash",
    "menu.dev": "In development",
    "menu.photos": "Photos",
    "menu.notes": "Notes",
    "desktop.notes": "How I built it",
    "sticky.label": "Sticky note",
    "sticky.text": "A little every day. That's how everything here got made.",
    "about.ctaCv": "View CV",
    "cv.title": "CV",
    "cv.download": "Download",
    "cv.alt": "Pablo Sancho's CV: profile, projects, skills, experience, education and languages. The full text is in the PDF.",
    "photos.all": "All",
    "photos.albums": "Albums",
    "photos.prev": "Previous",
    "photos.next": "Next",
    "photos.project": "View project",
    "photos.shots": "Screenshots",
    "now.title": "Right now",
    "now.building": "Building",
    "now.preparing": "Preparing the launch",
    "now.studying": "Studying",
    "now.open": "Open to projects",
    "now.openSub": "and collaborations",
    "spot.open": "Search",
    "spot.placeholder": "Search the desktop",
    "spot.section": "Section",
    "spot.project": "Project",
    "spot.link": "Link",
    "spot.empty": "No results",
    "menu.wallpaper": "Change wallpaper",
    "menu.language": "Language",

    "window.close": "Close",
    "window.minimize": "Minimize",
    "window.maximize": "Zoom",

    "sidebar.favorites": "Favorites",
    "sidebar.links": "Links",
    "finder.back": "Back",
    "finder.forward": "Forward",

    "widget.title": "Latest releases",

    "about.role": "App developer · Multiplatform App Development student",
    "about.lead": "I build macOS apps that fix small everyday annoyances, and websites built from scratch, with payments and downloads.",
    "about.ctaProjects": "See projects",
    "about.ctaContact": "Get in touch",
    "about.email": "Email",
    "about.p1": "I'm studying Multiplatform Application Development (DAM) in Valencia, Spain, though I was already building my own tools before I started. I've released two open-source Mac apps written in Swift, each with an installer, and two audio plugins in C++, Djoko_vox and GhostVerb. More are on the way: ConvertBRUH, UnRecent and four more plugins.",
    "about.p2": "I like building small tools that solve one specific thing: cleaning the keyboard without pressing anything, keeping the screen awake or converting files without opening another app. Each one started as something I was missing on my own Mac, and I share them in case they help someone else.",
    "about.p3": "I come from audio: I'm a qualified Sound Technician and I've been a music producer since 2018, which taught me to meet deadlines and care about every detail. For my music I built djokobeatz.com from scratch, with a store, payments and secure downloads. And The Bridge's cybersecurity bootcamp left me with the habit of thinking about security from day one.",
    "about.k.studies": "Studies",
    "about.v.studies": "DAM · Multiplatform Application Development",
    "about.k.training": "Training",
    "about.v.training": "Cybersecurity Bootcamp · The Bridge",
    "about.k.now": "Now",
    "about.v.now": "Getting UnRecent ready for launch",
    "about.k.place": "Location",
    "about.v.place": "Valencia, Spain",
    "about.k.languages": "Languages",
    "about.v.languages": "Spanish · English",

    "projects.items": "{n} items",
    "projects.featured": "Featured project",
    "dev.intro": "What I'm building right now.",
    "trash.intro": "Projects I started and never finished. I learned something from each one.",
    "trash.empty": "Empty",
    "trash.refuse": "Better not. I'm still fond of them.",
    "status.available": "Available",
    "status.soon": "Coming soon",
    "status.private": "Private code",
    "status.dev": "In development",
    "status.discarded": "In the Trash",

    "detail.download": "Download .dmg",
    "detail.code": "View code",
    "detail.site": "Visit site",
    "detail.page": "View and download",
    "detail.view": "View plugin",
    "detail.requirements": "Apple Silicon · macOS 13 or later",
    "detail.unsigned": "The app isn't signed: the first time, right-click → Open.",
    "detail.soon": "Not available yet.",
    "detail.private": "The code is private, but the site is live.",
    "detail.dev": "I'm still building it: no download yet.",
    "detail.discarded": "Abandoned project: no download, just memories.",
    "detail.tech": "Technologies",
    "detail.more": "More info",

    "stack.legend": "Learning in class",
    "stack.mac": "macOS",
    "stack.mac.sub": "Native Mac apps",
    "stack.web": "Web",
    "stack.web.sub": "Websites and online stores",
    "stack.backend": "Backend & data",
    "stack.backend.sub": "Payments, files, servers and databases",
    "stack.mobile": "Mobile & multiplatform",
    "stack.mobile.sub": "Android apps and the languages I study",
    "stack.audio": "Audio",
    "stack.audio.sub": "Audio plugins",
    "stack.tools": "Tools",
    "stack.tools.sub": "What I work with every day",

    "term.lastLogin": "Last login: {date} on ttys001",
    "term.hint": "Type help to see the commands, or tap a suggestion below.",
    "term.help": [
      "Available commands:",
      "  whoami      who I am",
      "  ls          what's on this desktop",
      "  projects    my projects",
      "  stack       technologies I use",
      "  email       my email (and copy it)",
      "  linkedin    my LinkedIn profile",
      "  github      my GitHub profile",
      "  open <x>    open a window (projects, photos, notes, cv…)",
      "  lang <es|en> change the language",
      "  clear       clear the terminal",
    ],
    "term.whoami": "Pablo Sancho — macOS app developer and Multiplatform App Development student. Valencia, Spain.",
    "term.copied": "(copied to clipboard)",
    "term.notFound": "zsh: command not found: {cmd}",
    "term.openUsage": "usage: open <about|projects|stack|dev|photos|notes|cv>",
    "term.opening": "Opening {name}…",
    "term.langUsage": "usage: lang <es|en>",
    "term.sudo": "pablo is not in the sudoers file. This incident will be reported.",
    "term.contactMe": "Get in touch:",
  },
};

const I18N = {
  lang: "es",

  // Elige el idioma inicial: el guardado, o si no, el del navegador
  init() {
    let saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) { /* sin almacenamiento */ }
    const browser = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
    this.lang = saved === "es" || saved === "en" ? saved : browser;
  },

  // Devuelve el texto de una clave, sustituyendo {variables}
  t(key, vars = {}) {
    const value = TEXTS[this.lang][key] ?? TEXTS.es[key] ?? key;
    if (typeof value !== "string") return value;
    return value.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
  },

  // Coge el texto en el idioma actual de un campo bilingüe { es, en }
  pick(field) {
    return typeof field === "string" ? field : field[this.lang] ?? field.es;
  },

  set(lang) {
    this.lang = lang;
    try { localStorage.setItem("lang", lang); } catch (e) { /* sin almacenamiento */ }
    this.apply();
    document.dispatchEvent(new CustomEvent("langchange"));
  },

  // Rellena todos los textos marcados en el HTML
  apply() {
    document.documentElement.lang = this.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = this.t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", this.t(el.dataset.i18nAria));
    });
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === this.lang);
    });
  },
};
