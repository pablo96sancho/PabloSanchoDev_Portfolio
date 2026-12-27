/*
 * Arranque: idioma, contenido, ventanas iniciales, reloj, fondo y clics.
 */

// Fotos de la NASA. El crédito sale al dejar el ratón sobre el botón del planeta
const WALLPAPERS = ["assets/wallpapers/carina-roman.jpg", "assets/wallpapers/orion-roman.jpg", "assets/wallpapers/cosmic-cliffs-webb.jpg"];
const WALLPAPER_CREDITS = [
  "Carina Nebula Complex · Roman · NASA, STScI, Caltech/IPAC",
  "Orion Nebula · Roman · NASA, STScI, Caltech/IPAC",
  "Cosmic Cliffs · Webb · NASA, ESA, CSA, STScI",
];
const START_WINDOWS = ["finder"]; // en ordenador; la Terminal se abre desde el Dock o el menú

// ---------- Fondo de escritorio ----------
function setWallpaper(index, animate) {
  document.getElementById("wallpaper-btn").title = WALLPAPER_CREDITS[index];
  const box = document.getElementById("wallpaper");
  const layer = el("div", { class: "wallpaper__layer", style: `background-image: url("${WALLPAPERS[index]}")` });
  box.append(layer);
  if (animate && !REDUCED_MOTION.matches) {
    layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease" })
      .finished.then(() => box.querySelectorAll(".wallpaper__layer:not(:last-child)").forEach((l) => l.remove()));
  } else {
    box.querySelectorAll(".wallpaper__layer:not(:last-child)").forEach((l) => l.remove());
  }
}

function initWallpaper() {
  let index = 0;
  try { index = Number(localStorage.getItem("wallpaper")) % WALLPAPERS.length || 0; } catch (e) { /* sin almacenamiento */ }
  setWallpaper(index, false);

  document.getElementById("wallpaper-btn").addEventListener("click", () => {
    index = (index + 1) % WALLPAPERS.length;
    try { localStorage.setItem("wallpaper", index); } catch (e) { /* sin almacenamiento */ }
    // Se espera a que cargue la imagen para que el fundido no pase por negro
    const chosen = index;
    const img = new Image();
    img.src = WALLPAPERS[chosen];
    img.decode().catch(() => {}).then(() => { if (chosen === index) setWallpaper(chosen, true); });
  });
}

// El fondo se mueve un poco con el ratón, como si hubiera profundidad
function initParallax() {
  const box = document.getElementById("wallpaper");
  let frame = null;
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || MOBILE.matches || REDUCED_MOTION.matches || frame) return;
    // Sobre el Dock se queda quieto: mover el fondo obliga a recalcular el desenfoque de todos los cristales
    if (e.target.closest?.(".dock")) return;
    frame = requestAnimationFrame(() => {
      box.style.setProperty("--px", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      box.style.setProperty("--py", (e.clientY / window.innerHeight - 0.5).toFixed(3));
      frame = null;
    });
  });
}

// ---------- Reloj de la barra de menú ----------
function updateClock() {
  const now = new Date();
  const locale = I18N.lang === "es" ? "es-ES" : "en-US";
  const day = now.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short" });
  const time = now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
  const clock = document.getElementById("clock");
  clock.textContent = `${day}  ${time}`;
  clock.dateTime = now.toISOString();
}

// ---------- Clics (un solo listener para toda la página) ----------
function initEvents() {
  document.addEventListener("click", (e) => {
    // Móvil: tocar fuera de la hoja abierta (ficha, Fotos, Notas o CV) la cierra
    if (document.body.classList.contains("sheet-open") && !e.target.closest(".sheet, .spotlight")) {
      Windows.close(document.querySelector(".sheet.is-open"));
      return;
    }

    const opener = e.target.closest("[data-open]");
    if (opener) {
      if (opener.closest(".dock")) Dock.bounce(opener);
      Windows.open(opener.dataset.open);
      return;
    }

    const project = e.target.closest("[data-project]");
    if (project) {
      if (project.closest(".dock")) Dock.bounce(project);
      renderDetail(project.dataset.project);
      Windows.open("detail");
      return;
    }

    const action = e.target.closest("[data-action]");
    if (action) {
      const win = action.closest(".window");
      if (action.dataset.action === "close") Windows.close(win);
      if (action.dataset.action === "minimize") Windows.minimize(win);
      if (action.dataset.action === "maximize") Windows.toggleMaximize(win);
      return;
    }

    const lang = e.target.closest("[data-lang]");
    if (lang) I18N.set(lang.dataset.lang);
  });

  // Clic dentro de una ventana: traerla al frente
  document.addEventListener("pointerdown", (e) => {
    const win = e.target.closest(".window");
    if (win && !MOBILE.matches) Windows.focus(win);
  });

  // Escape cierra la ficha de proyecto
  document.addEventListener("keydown", (e) => {
    const detail = Windows.get("detail");
    if (e.key === "Escape" && Windows.isVisible(detail)) Windows.close(detail);
  });

  document.addEventListener("langchange", () => {
    renderAll();
    updateClock();
    Windows.syncDock();
  });
}

// ---------- Arranque ----------
function init() {
  I18N.init();
  I18N.apply();
  renderAll();
  Finder.init();
  initWallpaper();
  initParallax();
  initEvents();
  Dock.init();
  Terminal.init();
  Releases.init();
  // Después de initEvents: repintan su ventana al hacer clic y el resto de clics ya está atendido
  Photos.init();
  Notes.init();
  Spotlight.init();
  Windows.enableDragging();
  Windows.enableResizing();
  Windows.enableSticky();

  updateClock();
  setInterval(updateClock, 15000);

  // En ordenador las ventanas se colocan; en móvil van apiladas con CSS
  let laidOut = false;
  const setMode = () => {
    if (!MOBILE.matches && !laidOut) {
      Windows.layout();
      laidOut = true;
    }
    if (MOBILE.matches) {
      document.body.classList.remove("sheet-open");
      document.querySelectorAll(".sheet.is-open").forEach((s) => s.classList.remove("is-open"));
    }
  };
  setMode();
  MOBILE.addEventListener("change", setMode);

  let resizeFrame = null;
  window.addEventListener("resize", () => {
    if (MOBILE.matches || resizeFrame) return;
    resizeFrame = requestAnimationFrame(() => {
      Windows.clampAll();
      resizeFrame = null;
    });
  });

  // Las ventanas iniciales aparecen una detrás de otra (en móvil, sin animar ni hacer scroll)
  if (MOBILE.matches) {
    ["finder", "contact"].forEach((id) => Windows.get(id).classList.add("is-open"));
    Windows.syncDock();
  } else {
    START_WINDOWS.forEach((id, i) => setTimeout(() => Windows.open(id), 250 + i * 140));
  }

  // La terminal arranca la primera vez que se ve
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      Terminal.boot();
      observer.disconnect();
    }
  });
  observer.observe(document.getElementById("win-contact"));
}

init();
