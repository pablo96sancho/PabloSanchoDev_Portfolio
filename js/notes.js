/*
 * Notas: "Cómo lo hice". Cada nota cuenta un problema real de un proyecto y cómo se resolvió.
 * En el cuerpo, un texto es un párrafo, { h } un título, { list } una lista y { code } un bloque de código.
 */

const NOTES = [
  {
    id: "velo",
    title: { es: "Que una foto no se pierda nunca", en: "Never losing a photo" },
    project: "velo",
    body: {
      es: [
        "Velo es una cámara retro para iPhone. Había dos cosas que no podían fallar: que la foto saliera como se veía en el visor, y que no se perdiera ninguna.",
        { h: "Un solo motor para todo" },
        "El visor, la foto final y las fotos importadas pasan por la misma función. Recibe la imagen, la receta de la cámara y la calidad, y aplica los pasos siempre en el mismo orden:",
        { code: "recorte → exposición → flash → objetivo → color\n→ óptica → viñeteo → grano → fuga de luz\n→ polvo → fecha → marco" },
        "El grano y el polvo se calculan según el tamaño de la imagen. Así se parecen en el visor, que es pequeño, y en la foto de 12 megapíxeles.",
        { h: "Azar que se puede repetir" },
        "Las fugas de luz y el polvo salen por sorpresa, como en un carrete. Pero cada foto guarda la semilla de ese azar, así que el mismo resultado se puede volver a generar, y también probar con tests.",
        { h: "Primero guardar, luego procesar" },
        { list: ["El original se escribe en disco antes de tocar nada.", "Después se procesa.", "Solo se borra cuando la foto final ya está guardada."] },
        "Si la app se cierra a la mitad, la foto se termina de procesar al abrirla otra vez.",
      ],
      en: [
        "Velo is a retro camera for iPhone. Two things couldn't fail: the photo had to match what you saw in the viewfinder, and none could ever be lost.",
        { h: "One engine for everything" },
        "The viewfinder, the final photo and imported photos all go through the same function. It takes the image, the camera's recipe and the quality, and always applies the steps in the same order:",
        { code: "crop → exposure → flash → lens → colour\n→ optics → vignette → grain → light leak\n→ dust → date → frame" },
        "Grain and dust are sized relative to the image. That way they look alike in the small viewfinder and in the 12-megapixel photo.",
        { h: "Randomness you can repeat" },
        "Light leaks and dust show up by surprise, like on real film. But each photo stores the seed behind that randomness, so the same result can be generated again, and tested too.",
        { h: "Save first, process later" },
        { list: ["The original is written to disk before anything else.", "Then it gets processed.", "It's only deleted once the final photo is saved."] },
        "If the app closes halfway through, the photo finishes processing the next time you open it.",
      ],
    },
  },
  {
    id: "tienda",
    title: { es: "Una tienda que no se fía del navegador", en: "A store that doesn't trust the browser" },
    project: "tienda",
    body: {
      es: [
        "En la tienda de djokobeatz.com se venden archivos. El riesgo es claro: que alguien cambie un precio desde el navegador o comparta el enlace de descarga. Ahora los pagos están desactivados, pero el sistema está hecho entero.",
        { h: "El navegador solo manda identificadores" },
        "El carrito envía qué productos quieres y nada más. El precio, el nombre y el archivo los pone siempre el servidor, así que cambiarlos en la página no sirve de nada.",
        { h: "Nadie descarga sin pagar" },
        { list: ["Los archivos están en un almacenamiento privado, sin dirección pública.", "Al pedir una descarga, el servidor le pregunta a Stripe si ese pedido está pagado.", "Si lo está, crea un enlace firmado que caduca a los 10 minutos.", "El pedido permite descargar durante 7 días."] },
        { h: "Y si algo falla" },
        "Stripe avisa al servidor de cada pago, y la firma de ese aviso se comprueba antes de leerlo. Si el correo de la compra no se puede enviar, el servidor responde con un error a propósito: así Stripe lo vuelve a intentar.",
      ],
      en: [
        "The djokobeatz.com store is built to sell files. The risk is clear: someone changing a price from the browser, or sharing a download link. Payments are switched off for now, but the whole system is built.",
        { h: "The browser only sends IDs" },
        "The cart sends which products you want and nothing else. The server always sets the price, the name and the file, so changing them on the page does nothing.",
        { h: "No download without payment" },
        { list: ["Files live in private storage, with no public address.", "When you ask for a download, the server asks Stripe whether that order is paid.", "If it is, it creates a signed link that expires after 10 minutes.", "Each order can be downloaded for 7 days."] },
        { h: "And when something fails" },
        "Stripe notifies the server of every payment, and the signature is checked before reading the message. If the purchase email can't be sent, the server returns an error on purpose, so that Stripe tries again.",
      ],
    },
  },
  {
    id: "logo",
    title: { es: "El agujero negro de esta web", en: "The black hole on this site" },
    body: {
      es: [
        "El logo de esta web empezó siendo un dibujo: unas curvas que imitaban un agujero negro. Por más que las retocaba, la forma no quedaba natural. La solución fue dejar de dibujarlo y simularlo.",
        { h: "Seguir la luz" },
        "Un programa en Python lanza un rayo de luz por cada píxel y sigue su camino. Cerca del agujero, la gravedad lo curva:",
        { list: ["Si cae dentro, el píxel queda negro.", "Si cruza el disco de gas, recoge su luz.", "Si escapa, queda transparente."] },
        "El arco de encima y el de debajo no están puestos a mano. Son la parte trasera del disco, que se ve porque la gravedad dobla la luz a su alrededor.",
        { h: "Los detalles" },
        "Un lado brilla más porque el gas de ese lado se acerca a la cámara. Lo único inventado es el color: azul, para que encaje con la web.",
        "Para la barra de menú hay una versión más simple, porque a 22 píxeles las vetas del gas se convierten en ruido.",
      ],
      en: [
        "This site's logo started as a drawing: a few curves imitating a black hole. However much they were tweaked, the shape never looked natural. The fix was to stop drawing it and simulate it.",
        { h: "Following the light" },
        "A Python program shoots one ray of light per pixel and follows its path. Near the hole, gravity bends it:",
        { list: ["If it falls in, the pixel stays black.", "If it crosses the disk of gas, it picks up its light.", "If it escapes, the pixel is transparent."] },
        "The arcs above and below aren't placed by hand. They're the far side of the disk, visible because gravity bends light around the hole.",
        { h: "The details" },
        "One side is brighter because the gas there is moving towards the camera. The only made-up part is the colour: blue, to match the site.",
        "The menu bar uses a simpler version, because at 22 pixels the streaks of gas turn into noise.",
      ],
    },
  },
];

const Notes = {
  current: NOTES[0].id,

  init() {
    document.addEventListener("click", (e) => {
      const note = e.target.closest("[data-note]");
      if (note) this.show(note.dataset.note);
    });
    document.addEventListener("langchange", () => this.render());
    this.render();
  },

  show(id) {
    this.current = id;
    this.render();
    document.getElementById("notes-content").scrollTop = 0;
  },

  block(b) {
    if (typeof b === "string") return el("p", {}, b);
    if (b.h) return el("h4", {}, b.h);
    if (b.code) return el("pre", {}, b.code);
    return el("ul", {}, ...b.list.map((row) => el("li", {}, row)));
  },

  render() {
    document.getElementById("notes-sidebar").replaceChildren(
      el("div", { class: "traffic" }, ...trafficButtons()),
      el("p", { class: "sidebar__heading" }, I18N.t("desktop.notes")),
      el("ul", { class: "sidebar__list sidebar__list--sections" }, ...NOTES.map((n) =>
        el("li", {}, el("button", { type: "button", class: "sidebar__item note-item", "data-note": n.id, "aria-current": n.id === this.current ? "page" : null },
          I18N.pick(n.title))))));
    const note = NOTES.find((n) => n.id === this.current);
    document.getElementById("notes-title").textContent = I18N.t("menu.notes");
    document.getElementById("notes-content").replaceChildren(
      el("article", { class: "note" },
        el("h3", { class: "note__title" }, I18N.pick(note.title)),
        ...I18N.pick(note.body).map((b) => this.block(b)),
        note.project ? el("button", { type: "button", class: "button note__link", "data-project": note.project }, I18N.t("photos.project")) : null));
  },
};
