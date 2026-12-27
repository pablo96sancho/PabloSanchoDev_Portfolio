<div align="center">

<img src="assets/logo-512.png" width="128" alt="Logo: un agujero negro" />

# Pablo Sancho · Portfolio

**Mi web de desarrollador, hecha como un escritorio de macOS.**

[![Ver la web](https://img.shields.io/badge/Ver_la_web-0071E3?style=for-the-badge&logo=safari&logoColor=white)](https://pablosanchodev.vercel.app)

![HTML](https://img.shields.io/badge/HTML-000000?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-000000?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-000000?style=flat-square&logo=javascript&logoColor=white)
![Sin frameworks](https://img.shields.io/badge/sin_frameworks-000000?style=flat-square)

[🇬🇧 English version](./README.en.md)

</div>

<br />

<p align="center">
  <img src="docs/cover.jpg" width="820" alt="La web en ordenador, con el Finder, la Terminal, los widgets, un pósit y el Dock, y en móvil con las ventanas apiladas" />
</p>

En vez de una página con scroll, la web es un escritorio de Mac: cada sección es una ventana.
**Sobre mí**, **Proyectos** y **Stack** están en un Finder, y **Contacto** es una Terminal en
la que se puede escribir de verdad. Está hecha solo con HTML, CSS y JavaScript, sin
frameworks ni librerías.

## Qué tiene

- 🪟 **Ventanas de macOS:** se arrastran, se traen al frente, se amplían con doble clic y se minimizan volando hasta su icono del Dock.
- 📁 **Un Finder de verdad:** la barra lateral cambia de sección dentro de la misma ventana y las flechas ‹ › van atrás y adelante.
- ⌨️ **Terminal de contacto:** entiende `help`, `whoami`, `projects`, `email` (y lo copia), `linkedin`, `open stack`, `lang en`… con historial (↑ ↓) y autocompletado (Tab). Debajo hay sugerencias para quien no quiera escribir.
- 🗂️ **Carpeta "En desarrollo"** en el escritorio, con los proyectos que estoy construyendo ahora.
- 🖼️ **Fotos:** un álbum por proyecto con sus capturas, que también salen en la ficha de cada uno.
- 📝 **Notas:** cómo resolví tres problemas reales, contado en corto.
- 📄 **CV.pdf** en el escritorio: se abre en su ventana y se puede descargar.
- 🔍 **Spotlight:** ⌘K o la lupa para buscar proyectos, notas y secciones.
- 🧲 **Dock** con efecto lupa al pasar el ratón y rebote al abrir una ventana.
- 📦 **Widget "Últimas versiones":** lee en directo de la API de GitHub la última release de cada app.
- 🟢 **Widget "Ahora mismo"** con lo que tengo entre manos, y un pósit que se puede arrastrar.
- 📱 **Móvil:** las ventanas se apilan, el Dock sirve para moverse y la ficha de cada proyecto sube desde abajo.
- 🌍 **Español e inglés:** elige según el idioma del navegador y se puede cambiar desde la barra de menú.
- ♿ **Accesible:** se puede usar con teclado, los botones tienen nombre para lectores de pantalla y respeta "Reducir movimiento".

## Proyectos que aparecen

| | Proyecto | Qué es |
|---|---|---|
| <img src="assets/apps/cleanbruh.png" width="32" /> | [CleanBRUH](https://github.com/pablo96sancho/CleanBRUH) | Bloquea teclado, ratón y trackpad para limpiar el Mac |
| <img src="assets/apps/cafelero.png" width="32" /> | [Cafelero](https://github.com/pablo96sancho/Cafelero) | Mantiene la pantalla del Mac encendida |
| <img src="assets/apps/convertbruh.png" width="32" /> | ConvertBRUH | Convierte archivos desde el Finder · *próximamente* |
| <img src="assets/apps/unrecent.png" width="32" /> | UnRecent | Quita archivos de Recientes sin borrarlos · *próximamente* |
| <img src="assets/apps/djokovox.png" width="32" /> | [Djoko_vox](https://www.djokobeatz.com/plugins/djoko-vox) | Plugin de audio para grabar voces (C++, JUCE) |
| <img src="assets/apps/ghostverb.png" width="32" /> | [GhostVerb](https://www.djokobeatz.com/plugins/ghostverb) | Plugin de audio de reverse reverb y vocal stutter en un clic (C++, JUCE) · gratis por tiempo limitado |
| <img src="assets/apps/bruto.png" width="32" /> | BRUTO | Plugin de audio: saturador para bajos y 808 (C++, JUCE) · *próximamente* |
| <img src="assets/apps/delirium.png" width="32" /> | DELIRIUM | Plugin de audio: pedalera multiefecto para melodías (C++, JUCE) · *próximamente* |
| <img src="assets/apps/switchblade.png" width="32" /> | Switchblade | Plugin de audio: sampler y chopper para Ableton Live (C++, JUCE) · *próximamente* |
| <img src="assets/apps/graindoor.png" width="32" /> | GRAINDOOR | Plugin de audio: efecto granular de texturas (C++, JUCE) · *próximamente* |
| <img src="assets/apps/velo.png" width="32" /> | Velo | Cámara retro para iPhone con el efecto en directo (Swift, Core Image, Metal) · *en desarrollo* |
| <img src="assets/apps/neto.png" width="32" /> | NETO | App de iPhone para llevar las cuentas (Swift, SwiftUI) · *en desarrollo* |
| <img src="assets/apps/backer.png" width="32" /> | BACKER | Plugin de audio: dobles, armonías y adlibs (C++, JUCE) · *en desarrollo* |
| <img src="assets/apps/tienda.png" width="32" /> | djokobeatz.com | Pagos con Stripe, archivos en Cloudflare R2 y descargas firmadas (pagos desactivados por ahora; la web es mi portfolio musical) |

## Cómo está hecha

```
index.html          barra de menú, escritorio con las ventanas y Dock
css/                base · desktop · window · sections · terminal · mobile · apps
js/
  i18n.js           todos los textos en español e inglés
  data.js           proyectos y stack (añadir uno = añadir un objeto)
  render.js         pinta el contenido a partir de data.js
  windows.js        abrir, cerrar, minimizar, ampliar y arrastrar ventanas
  finder.js         paneles del Finder e historial ‹ ›
  dock.js           efecto lupa y rebote
  terminal.js       la terminal y sus comandos
  widget.js         últimas versiones desde la API de GitHub
  photos.js         álbumes de capturas
  notes.js          las notas de "Cómo lo hice"
  spotlight.js      el buscador
  main.js           arranque
tools/
  render_logo.py    genera el logo del agujero negro (numpy + Pillow)
  make_photos.py    prepara las capturas de Fotos (Pillow)
  cv/               genera el CV en PDF, en los dos idiomas
  icons/            iconos de Sobre mí y Stack (Icon Composer)
```

Algunas cosas que usa: `backdrop-filter` para el cristal de las ventanas, la Web Animations
API para abrir y minimizar, máscaras CSS para pintar cada logo del color de su marca,
`Intl` para fechas y horas en cada idioma, y `IntersectionObserver` para que la terminal
arranque cuando se ve.

## Probarla en local

```bash
git clone https://github.com/pablo96sancho/PabloSanchoDev_Portfolio.git
cd PabloSanchoDev_Portfolio
python3 -m http.server 8000
```

Y abrir <http://localhost:8000>. Hace falta un servidor: abriendo `index.html` directamente,
el navegador bloquea las máscaras de los logos.

## El logo

Es un agujero negro tipo Gargantua (*Interstellar*): el disco cruza por delante y su parte
trasera se ve curvada por encima y por debajo por la gravedad. No está dibujado a mano:
[`tools/render_logo.py`](tools/render_logo.py) simula el camino de cada rayo de luz
alrededor del agujero (geodésicas de Schwarzschild).


```bash
pip3 install numpy pillow
python3 tools/render_logo.py
```

## Créditos

- Los iconos del Finder, la Terminal, Fotos, Notas, la carpeta, el PDF y la papelera son de macOS, de Apple.
- Logos de tecnologías: [Simple Icons](https://simpleicons.org) (CC0).
- Fondos de escritorio, recortados y ajustados de tamaño:
  - [Complejo de la nebulosa de Carina](https://www.nasa.gov/news-release/nasa-releases-first-images-from-nancy-grace-roman-space-telescope/), telescopio Nancy Grace Roman. NASA, STScI, Caltech/IPAC; procesado: Joseph DePasquale (STScI), Alyssa Pagan (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA Goddard).
  - [Nebulosa de Orión](https://www.nasa.gov/news-release/nasa-releases-first-images-from-nancy-grace-roman-space-telescope/), telescopio Nancy Grace Roman. NASA, STScI, Caltech/IPAC; procesado: Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Dario Fadda (STScI), Maxime Rizzo (NASA Goddard).
  - [Acantilados Cósmicos](https://science.nasa.gov/asset/webb/cosmic-cliffs-in-the-carina-nebula-nircam-image/), telescopio James Webb. NASA, ESA, CSA, STScI.

---

<div align="center">

Hecho por **Pablo Sancho** en Valencia ·
[LinkedIn](https://www.linkedin.com/in/pablo-sancho-alegre/) ·
[GitHub](https://github.com/pablo96sancho)

</div>
