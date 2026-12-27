/*
 * Fotos: capturas de los proyectos, en un álbum por proyecto.
 * Las imágenes salen de tools/make_photos.py. Para añadir una, basta con ponerla en PHOTOS.
 * De los plugins que no han salido no se enseña nada.
 */

// Por proyecto (id de data.js): [archivo, ancho, alto, texto]
const PHOTOS = {
  velo: [
    ["velo-1", 1600, 867, { es: "La cámara, el panel de piezas, el modo carrete y la galería", en: "The camera, the gear panel, film roll mode and the gallery" }],
    ["velo-2", 1600, 820, { es: "La misma foto con las doce cámaras", en: "The same photo with all twelve cameras" }],
    ["velo-3", 552, 1200, { es: "De noche, con destellos en las luces", en: "At night, with flares on the lights" }],
    ["velo-4", 552, 1200, { es: "El visor del modo carrete, sin ver el resultado", en: "The film roll viewfinder, with no preview" }],
  ],
  neto: [
    ["neto-1", 1600, 867, { es: "Resumen, movimientos, año y nuevo gasto (datos de prueba)", en: "Summary, transactions, year and new expense (sample data)" }],
    ["neto-2", 552, 1200, { es: "Resumen del mes (datos de prueba)", en: "Monthly summary (sample data)" }],
    ["neto-3", 552, 1200, { es: "El año completo (datos de prueba)", en: "The whole year (sample data)" }],
  ],
  ghostverb: [
    ["ghostverb-1", 1600, 1244, { es: "Pestaña REVERSE: el riser antes de la palabra", en: "REVERSE tab: the riser before the word" }],
    ["ghostverb-2", 1600, 1244, { es: "Pestaña STUTTER: las repeticiones de la sílaba", en: "STUTTER tab: the syllable repeats" }],
  ],
  djokovox: [["djokovox-1", 1600, 902, { es: "Los cinco módulos en una sola ventana", en: "All five modules in one window" }]],
  cleanbruh: [["cleanbruh-1", 1600, 1200, { es: "El Mac bloqueado para limpiarlo", en: "The Mac, locked for cleaning" }]],
  cafelero: [["cafelero-1", 584, 698, { es: "El panel de la barra de menú, con las duraciones", en: "The menu bar panel with its durations" }]],
  convertbruh: [["convertbruh-1", 1600, 853, { es: "Los tres anillos: convertir, acciones y herramientas", en: "The three rings: convert, actions and tools" }]],
  unrecent: [["unrecent-1", 680, 856, { es: "La lista de Recientes (archivos de ejemplo)", en: "The Recents list (sample files)" }]],
};

// Versión de las imágenes: subirla al cambiar una sin cambiarle el nombre
const PHOTOS_V = 2;
const photoSrc = (id, small) => `assets/photos/${id}${small ? "-s" : ""}.webp?v=${PHOTOS_V}`;

const Photos = {
  album: null, // id del proyecto, o null para verlas todas
  current: null, // foto abierta en grande, o null para la cuadrícula

  init() {
    document.addEventListener("click", (e) => {
      const album = e.target.closest("[data-album]");
      if (album) return this.show(album.dataset.album || null);
      const photo = e.target.closest("[data-photo]");
      if (photo) {
        // Desde la ficha de un proyecto se abre su álbum; desde la cuadrícula, se queda en el que esté
        if (photo.closest("#win-detail")) this.album = photo.dataset.photo.replace(/-\d+$/, "");
        this.show(this.album, photo.dataset.photo);
        Windows.open("photos");
        return;
      }
      const step = e.target.closest("[data-photo-step]");
      if (step) this.step(Number(step.dataset.photoStep));
      if (e.target.closest("[data-photo-back]")) this.show(this.album);
    });
    document.addEventListener("keydown", (e) => {
      const win = Windows.get("photos");
      const active = MOBILE.matches ? win.classList.contains("is-open") : win.classList.contains("is-focused");
      if (!this.current || !active || e.target.closest("input")) return;
      if (e.key === "ArrowLeft") this.step(-1);
      if (e.key === "ArrowRight") this.step(1);
      if (e.key === "Escape") this.show(this.album);
    });
    document.addEventListener("langchange", () => this.render());
    this.render();
  },

  project(id) {
    return [...PROJECTS, ...DEV].find((p) => p.id === id);
  },

  // Fotos del álbum actual: [{ id, w, h, text, project }]
  list(album = this.album) {
    return Object.entries(PHOTOS)
      .filter(([project]) => !album || project === album)
      .flatMap(([project, shots]) => shots.map(([id, w, h, text]) => ({ id, w, h, text, project })));
  },

  show(album, photo = null) {
    this.album = album;
    this.current = photo;
    this.render();
    document.getElementById("photos-content").scrollTop = 0;
  },

  step(n) {
    const list = this.list();
    const i = list.findIndex((p) => p.id === this.current);
    this.show(this.album, list[(i + n + list.length) % list.length].id);
  },

  render() {
    const item = (id, label, icon) =>
      el("li", {}, el("button", { type: "button", class: "sidebar__item", "data-album": id, "aria-current": (this.album || "") === id ? "page" : null }, icon, label));
    document.getElementById("photos-sidebar").replaceChildren(
      el("div", { class: "traffic" }, ...trafficButtons()),
      el("p", { class: "sidebar__heading" }, I18N.t("photos.albums")),
      el("ul", { class: "sidebar__list sidebar__list--sections" },
        item("", I18N.t("photos.all"), svgIcon(SIDEBAR_ICONS.photos)),
        ...Object.keys(PHOTOS).map((id) => {
          const p = this.project(id);
          return item(id, I18N.pick(p.name), el("img", { class: "sidebar__app", src: p.icon, alt: "", width: 18, height: 18 }));
        })));

    const album = this.album ? I18N.pick(this.project(this.album).name) : I18N.t("photos.all");
    document.getElementById("photos-title").textContent = album;
    const box = document.getElementById("photos-content");
    const list = this.list();
    const photo = list.find((p) => p.id === this.current);
    box.classList.toggle("is-viewer", Boolean(photo));

    if (!photo) {
      return box.replaceChildren(el("ul", { class: "photo-grid" }, ...list.map((p) =>
        el("li", {}, el("button", { type: "button", class: "photo-grid__item", "data-photo": p.id },
          el("img", { src: photoSrc(p.id, true), alt: `${I18N.pick(this.project(p.project).name)}: ${I18N.pick(p.text)}`, loading: "lazy", draggable: "false" }))))));
    }
    const arrow = (n, label, sign) => el("button", { type: "button", class: "viewer__arrow", "data-photo-step": n, "aria-label": I18N.t(label) }, sign);
    box.replaceChildren(
      el("div", { class: "viewer__bar" },
        el("button", { type: "button", class: "button", "data-photo-back": "" }, `‹ ${album}`),
        list.length > 1 ? el("span", { class: "viewer__count" }, `${list.indexOf(photo) + 1} / ${list.length}`) : null,
        list.length > 1 ? el("span", { class: "viewer__arrows" }, arrow(-1, "photos.prev", "‹"), arrow(1, "photos.next", "›")) : null),
      el("img", { class: "viewer__img", src: photoSrc(photo.id), alt: I18N.pick(photo.text), width: photo.w, height: photo.h, draggable: "false" }),
      el("p", { class: "viewer__text" }, I18N.pick(photo.text), " ",
        el("button", { type: "button", class: "viewer__link", "data-project": photo.project }, I18N.t("photos.project"))));
  },
};
