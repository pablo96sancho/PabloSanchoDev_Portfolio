/*
 * Spotlight: buscador de secciones, proyectos, notas y enlaces.
 * Se abre con ⌘K (o Ctrl K) y con la lupa de la barra de menú.
 */

const Spotlight = {
  results: [],
  selected: 0,
  lastFocus: null,

  init() {
    this.box = document.getElementById("spotlight");
    this.input = document.getElementById("spotlight-input");
    this.listBox = document.getElementById("spotlight-results");

    document.getElementById("spotlight-btn").addEventListener("click", () => this.open());
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (this.box.hidden) this.open();
        else this.close();
      }
    });
    this.box.addEventListener("click", (e) => {
      const row = e.target.closest("[data-result]");
      if (row) this.run(Number(row.dataset.result));
      else if (e.target === this.box) this.close();
    });
    this.input.addEventListener("input", () => this.search());
    this.input.addEventListener("keydown", (e) => {
      const move = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (move && this.results.length) {
        e.preventDefault();
        this.selected = (this.selected + move + this.results.length) % this.results.length;
        this.render();
      }
      if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault(); // al cerrar vuelve el foco al botón de antes, y este Enter lo pulsaría
        this.run(this.selected);
      }
      if (e.key === "Tab") e.preventDefault(); // el foco no sale del buscador
      if (e.key === "Escape") {
        e.stopPropagation(); // que no cierre también la ventana de debajo
        this.close();
      }
    });
  },

  // Todo lo que se puede encontrar: { icon, name, kind, words, run }
  items() {
    const open = (id, icon, key = `menu.${id}`, words = "") => ({ icon, name: I18N.t(key), kind: I18N.t("spot.section"), words, run: () => Windows.open(id) });
    const link = (name, url, icon, words = "") => ({ icon, name, kind: I18N.t("spot.link"), words, run: () => window.open(url, "_blank", "noopener") });
    return [
      open("projects", "assets/dock/finder.png", undefined, "apps plugins projects"),
      open("photos", "assets/dock/photos.png", undefined, "capturas screenshots"),
      open("cv", "assets/pdf.png", "cv.title", "curriculum resume cv"),
      open("contact", "assets/dock/terminal.png", undefined, "email correo terminal linkedin"),
      open("about", "assets/dock/about.png"),
      open("stack", "assets/dock/stack.png", undefined, "tecnologias technologies"),
      open("dev", "assets/folder.png"),
      ...[...PROJECTS, ...DEV].map((p) => ({
        icon: p.icon,
        name: I18N.pick(p.name),
        kind: I18N.t("spot.project"),
        words: `${I18N.pick(p.tagline)} ${p.tech.join(" ")}`,
        run: () => { renderDetail(p.id); Windows.open("detail"); },
      })),
      ...NOTES.map((n) => ({
        icon: "assets/dock/notes.png",
        name: I18N.pick(n.title),
        kind: I18N.t("menu.notes"),
        words: I18N.t("desktop.notes"),
        run: () => { Notes.show(n.id); Windows.open("notes"); },
      })),
      open("trash", "assets/trash-full.png"),
      link("GitHub", GITHUB, "assets/folder.png", "codigo code repos"),
      link("LinkedIn", LINKEDIN, "assets/folder.png"),
    ];
  },

  // Sin tildes ni mayúsculas, para que "camara" encuentre "cámara"
  plain(text) {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  },

  search() {
    const query = this.plain(this.input.value.trim());
    const items = this.items();
    if (!query) {
      this.results = items.slice(0, 4);
    } else {
      // Primero los que empiezan por lo escrito, luego los que lo llevan en el nombre y luego el resto
      const score = (item) => {
        const name = this.plain(item.name);
        if (name.startsWith(query)) return 3;
        if (name.includes(query)) return 2;
        return query.split(/\s+/).every((word) => this.plain(`${item.name} ${item.words}`).includes(word)) ? 1 : 0;
      };
      this.results = items.map((item) => ({ item, s: score(item) })).filter(({ s }) => s)
        .sort((a, b) => b.s - a.s).slice(0, 7).map(({ item }) => item);
    }
    this.selected = 0;
    this.render();
  },

  render() {
    const rows = this.results.map((item, i) =>
      el("li", { id: `spot-${i}`, class: "spotlight__row", role: "option", "data-result": i, "aria-selected": String(i === this.selected) },
        el("img", { src: item.icon, alt: "", width: 30, height: 30 }),
        el("span", { class: "spotlight__name" }, item.name),
        el("span", { class: "spotlight__kind" }, item.kind)));
    this.listBox.replaceChildren(...rows);
    document.getElementById("spotlight-empty").hidden = rows.length > 0;
    if (rows.length) this.input.setAttribute("aria-activedescendant", `spot-${this.selected}`);
    else this.input.removeAttribute("aria-activedescendant");
    rows[this.selected]?.scrollIntoView({ block: "nearest" });
  },

  open() {
    this.lastFocus = document.activeElement;
    this.box.hidden = false;
    this.input.value = "";
    this.input.placeholder = I18N.t("spot.placeholder");
    this.search();
    this.input.focus();
  },

  close() {
    this.box.hidden = true;
    this.lastFocus?.focus({ preventScroll: true });
  },

  run(index) {
    const item = this.results[index];
    if (!item) return;
    this.close();
    item.run();
  },
};
