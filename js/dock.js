/*
 * Dock: los iconos crecen al acercar el ratón (como en macOS)
 * y rebotan al abrir una ventana que estaba cerrada.
 */

const Dock = {
  MAX_SCALE: 1.6, // igual que --dock-max en css/desktop.css
  RANGE: 150, // px alrededor del ratón que notan el efecto
  FOLLOW: 35, // ms que tarda (más o menos) el efecto en alcanzar al ratón
  GROW: 80, // ms que tarda (más o menos) en crecer al entrar y encoger al salir

  init() {
    const dock = document.getElementById("dock");
    const glass = dock.querySelector(".dock__glass");
    let slots = []; // cada hueco del Dock en reposo: { li, item, center, width }
    let mouse = 0; // dónde está el ratón
    let x = 0; // dónde está el efecto, que lo sigue con suavidad
    let inside = false;
    let power = 0; // 0 = en reposo, 1 = efecto completo
    let frame = null;
    let last = 0;
    let leaveTimer = null;

    // Los <li> no se mueven de su sitio al crecer los iconos, así que sirven de referencia
    const measure = () => {
      slots = [...dock.querySelectorAll("li")].map((li) => {
        const r = li.getBoundingClientRect();
        return { li, item: li.querySelector(".dock__item"), center: r.left + r.width / 2, width: r.width };
      });
    };

    // Solo cambia transformaciones: el navegador no recoloca nada en cada fotograma
    const paint = () => {
      const scales = slots.map(({ item, center }) => {
        if (!item) return 1;
        const distance = Math.min(Math.abs(x - center) / this.RANGE, 1);
        return 1 + (this.MAX_SCALE - 1) * Math.cos((distance * Math.PI) / 2) * power;
      });
      const extra = slots.map(({ width }, i) => width * (scales[i] - 1));
      const total = extra.reduce((sum, n) => sum + n, 0);

      let shift = -total / 2;
      slots.forEach(({ li, item }, i) => {
        li.style.transform = `translateX(${(shift + extra[i] / 2).toFixed(2)}px)`;
        if (item) item.style.setProperty("--s", scales[i].toFixed(4));
        shift += extra[i];
      });
      glass.style.left = glass.style.right = `${(-total / 2).toFixed(2)}px`;
    };

    const reset = () => {
      slots.forEach(({ li, item }) => {
        li.style.transform = "";
        if (item) item.style.removeProperty("--s");
      });
      glass.style.left = glass.style.right = "";
    };

    // Se mueve según el tiempo real, así va igual a 60 Hz que a 120 Hz
    const tick = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const goal = inside ? 1 : 0;
      x += (mouse - x) * (1 - Math.exp(-dt / this.FOLLOW));
      power += (goal - power) * (1 - Math.exp(-dt / this.GROW));

      const settled = Math.abs(goal - power) < 0.002 && Math.abs(mouse - x) < 0.1;
      if (settled) {
        x = mouse;
        power = goal;
      }
      if (power === 0) reset();
      else paint();
      frame = settled ? null : requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    dock.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || MOBILE.matches || REDUCED_MOTION.matches) return;
      clearTimeout(leaveTimer);
      mouse = e.clientX;
      if (!inside) {
        inside = true;
        measure();
        if (power === 0) x = mouse; // al entrar, el efecto nace bajo el ratón
      }
      start();
    });

    // Pequeña espera: entre dos iconos grandes hay huecos que quedan fuera del Dock
    dock.addEventListener("pointerleave", () => {
      clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => {
        inside = false;
        start();
      }, 60);
    });
  },

  bounce(button) {
    if (!button || REDUCED_MOTION.matches || button.classList.contains("is-running")) return;
    button.classList.remove("is-launching");
    void button.offsetWidth; // reinicia la animación CSS
    button.classList.add("is-launching");
    button.addEventListener("animationend", () => button.classList.remove("is-launching"), { once: true });
  },
};
