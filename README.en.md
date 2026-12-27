<div align="center">

<img src="assets/logo-512.png" width="128" alt="Logo: a black hole" />

# Pablo Sancho · Portfolio

**My developer website, built as a macOS desktop.**

[![Visit the site](https://img.shields.io/badge/Visit_the_site-0071E3?style=for-the-badge&logo=safari&logoColor=white)](https://pablosanchodev.vercel.app)

![HTML](https://img.shields.io/badge/HTML-000000?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-000000?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-000000?style=flat-square&logo=javascript&logoColor=white)
![No frameworks](https://img.shields.io/badge/no_frameworks-000000?style=flat-square)

[🇪🇸 Versión en español](./README.md)

</div>

<br />

<p align="center">
  <img src="docs/cover.jpg" width="820" alt="The site on desktop, with Finder, Terminal, widgets, a sticky note and the Dock, and on mobile with the windows stacked" />
</p>

Instead of a scrolling page, the site is a Mac desktop where every section is a window.
**About**, **Projects** and **Stack** live in a Finder window, and **Contact** is a Terminal
you can actually type into. It's built with plain HTML, CSS and JavaScript: no frameworks,
no libraries.

## Features

- 🪟 **macOS windows:** drag them, bring them to the front, double-click to zoom and minimize them into their Dock icon.
- 📁 **A real Finder:** the sidebar switches sections inside the same window, and ‹ › go back and forward.
- ⌨️ **Contact terminal:** understands `help`, `whoami`, `projects`, `email` (and copies it), `linkedin`, `open stack`, `lang es`… with history (↑ ↓) and Tab completion. Suggestions below for anyone who'd rather not type.
- 🗂️ **"In development" folder** on the desktop, with the projects I'm building right now.
- 🖼️ **Photos:** one album of screenshots per project, also shown in each project's details.
- 📝 **Notes:** how I solved three real problems, kept short.
- 📄 **CV.pdf** on the desktop: opens in its own window and can be downloaded.
- 🔍 **Spotlight:** ⌘K or the magnifier to search projects, notes and sections.
- 🧲 **Dock** with hover magnification and a bounce when a window opens.
- 📦 **"Latest releases" widget:** reads each app's latest release live from the GitHub API.
- 🟢 **"Right now" widget** with what I'm working on, and a sticky note you can drag around.
- 📱 **Mobile:** windows stack, the Dock becomes the navigation and each project's details slide up as a sheet.
- 🌍 **Spanish and English:** picked from the browser language, switchable from the menu bar.
- ♿ **Accessible:** keyboard-friendly, buttons are labelled for screen readers and it respects "Reduce motion".

## Projects on the site

| | Project | What it is |
|---|---|---|
| <img src="assets/apps/cleanbruh.png" width="32" /> | [CleanBRUH](https://github.com/pablo96sancho/CleanBRUH) | Locks keyboard, mouse and trackpad so you can clean your Mac |
| <img src="assets/apps/cafelero.png" width="32" /> | [Cafelero](https://github.com/pablo96sancho/Cafelero) | Keeps your Mac's screen awake |
| <img src="assets/apps/convertbruh.png" width="32" /> | ConvertBRUH | Converts files right from Finder · *coming soon* |
| <img src="assets/apps/unrecent.png" width="32" /> | UnRecent | Removes files from Recents without deleting them · *coming soon* |
| <img src="assets/apps/djokovox.png" width="32" /> | [Djoko_vox](https://www.djokobeatz.com/plugins/djoko-vox) | Vocal recording audio plugin (C++, JUCE) |
| <img src="assets/apps/ghostverb.png" width="32" /> | [GhostVerb](https://www.djokobeatz.com/plugins/ghostverb) | One-click reverse reverb and vocal stutter audio plugin (C++, JUCE) · free for a limited time |
| <img src="assets/apps/bruto.png" width="32" /> | BRUTO | Audio plugin: a saturator for bass and 808s (C++, JUCE) · *coming soon* |
| <img src="assets/apps/delirium.png" width="32" /> | DELIRIUM | Audio plugin: a multi-effect pedalboard for melodies (C++, JUCE) · *coming soon* |
| <img src="assets/apps/switchblade.png" width="32" /> | Switchblade | Audio plugin: a sampler and chopper for Ableton Live (C++, JUCE) · *coming soon* |
| <img src="assets/apps/graindoor.png" width="32" /> | GRAINDOOR | Audio plugin: a granular texture effect (C++, JUCE) · *coming soon* |
| <img src="assets/apps/velo.png" width="32" /> | Velo | Retro camera for iPhone with live effects (Swift, Core Image, Metal) · *in development* |
| <img src="assets/apps/neto.png" width="32" /> | NETO | iPhone app to track your money (Swift, SwiftUI) · *in development* |
| <img src="assets/apps/backer.png" width="32" /> | BACKER | Audio plugin: doubles, harmonies and ad-libs (C++, JUCE) · *in development* |
| <img src="assets/apps/tienda.png" width="32" /> | djokobeatz.com | Stripe payments, files on Cloudflare R2 and signed downloads (payments switched off for now; the site is my music portfolio) |

## How it's built

```
index.html          menu bar, desktop with the windows, and Dock
css/                base · desktop · window · sections · terminal · mobile · apps
js/
  i18n.js           every text in Spanish and English
  data.js           projects and stack (adding one = adding an object)
  render.js         renders the content from data.js
  windows.js        open, close, minimize, zoom and drag windows
  finder.js         Finder panes and ‹ › history
  dock.js           magnification and bounce
  terminal.js       the terminal and its commands
  widget.js         latest releases from the GitHub API
  photos.js         screenshot albums
  notes.js          the "How I built it" notes
  spotlight.js      search
  main.js           startup
tools/
  render_logo.py    renders the black hole logo (numpy + Pillow)
  make_photos.py    prepares the Photos screenshots (Pillow)
  cv/               builds the PDF CV in both languages
  icons/            About and Stack icons (Icon Composer)
```

Some of what it uses: `backdrop-filter` for the glass windows, the Web Animations API for
opening and minimizing, CSS masks to paint each logo in its brand colour, `Intl` for dates
and times in each language, and `IntersectionObserver` so the terminal starts when it's seen.

## Run it locally

```bash
git clone https://github.com/pablo96sancho/PabloSanchoDev_Portfolio.git
cd PabloSanchoDev_Portfolio
python3 -m http.server 8000
```

Then open <http://localhost:8000>. It needs a server: opening `index.html` directly makes the
browser block the logo masks.

## The logo

It's a Gargantua-style black hole (*Interstellar*): the disk crosses in front, and its far
side is bent above and below by gravity. It isn't hand-drawn:
[`tools/render_logo.py`](tools/render_logo.py) simulates the path of every light ray
around the hole (Schwarzschild geodesics).


```bash
pip3 install numpy pillow
python3 tools/render_logo.py
```

## Credits

- The Finder, Terminal, Photos, Notes, folder, PDF and trash icons are from macOS, by Apple.
- Technology logos: [Simple Icons](https://simpleicons.org) (CC0).
- Wallpapers, cropped and resized:
  - [Carina Nebula Complex](https://www.nasa.gov/news-release/nasa-releases-first-images-from-nancy-grace-roman-space-telescope/), Nancy Grace Roman Space Telescope. NASA, STScI, Caltech/IPAC; image processing: Joseph DePasquale (STScI), Alyssa Pagan (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA Goddard).
  - [Orion Nebula](https://www.nasa.gov/news-release/nasa-releases-first-images-from-nancy-grace-roman-space-telescope/), Nancy Grace Roman Space Telescope. NASA, STScI, Caltech/IPAC; image processing: Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Dario Fadda (STScI), Maxime Rizzo (NASA Goddard).
  - [Cosmic Cliffs](https://science.nasa.gov/asset/webb/cosmic-cliffs-in-the-carina-nebula-nircam-image/), James Webb Space Telescope. NASA, ESA, CSA, STScI.

---

<div align="center">

Made by **Pablo Sancho** in Valencia ·
[LinkedIn](https://www.linkedin.com/in/pablo-sancho-alegre/) ·
[GitHub](https://github.com/pablo96sancho)

</div>
