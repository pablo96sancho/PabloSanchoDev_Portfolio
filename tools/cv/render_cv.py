"""CV reducido para la web, sin datos sensibles: python3 tools/cv/render_cv.py

Deja en assets/cv/ el PDF para descargar y la imagen que se ve en la ventana, en español e inglés.
Usa Google Chrome en segundo plano. No poner aquí teléfono, dirección, foto ni las prácticas (FCT).
"""
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parents[2] / "assets/cv"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

CSS = """
@page { size: A4; margin: 0 }
* { box-sizing: border-box; margin: 0 }
body { width: 210mm; height: 296mm; padding: 13mm 13.5mm; background: #fff; color: #2b2b2b; font: 10.6pt/1.3 "Times New Roman", Times, serif }
h1, h2 { font-family: Calibri, Carlito, "Helvetica Neue", Arial, sans-serif; color: #1f3864; text-transform: uppercase }
h1 { font-size: 21pt; line-height: 1.15 }
.role { margin-top: 2px; font-size: 13.5pt; color: #555 }
.links { margin-top: 4px } a { color: #1f3864; text-decoration: none }
header { padding-bottom: 13px; border-bottom: 1.5px solid #2f5496 }
h2 { margin: 13px 0 5px; padding-bottom: 3px; border-bottom: 1px solid #b5b5b5; font-size: 11.5pt }
.row { display: flex; justify-content: space-between; gap: 14px; margin-top: 3px; font-size: 11.4pt }
.row i { color: #666; font-size: 10.8pt } .row span { color: #666; font-weight: bold; font-size: 10.4pt; white-space: nowrap }
ul { padding-left: 20px; list-style: "▸  " } li { margin: 2px 0 } li::marker { color: #1f3864 }
.row + ul { padding-left: 42px; list-style: circle; color: #555 } .row + ul li { margin: 1px 0 } .row + ul li::marker { color: #888 }
"""

LINKS = '<a href="https://github.com/pablo96sancho">github.com/pablo96sancho</a> · <a href="https://www.linkedin.com/in/pablo-sancho-alegre/">linkedin.com/in/pablo-sancho-alegre</a> · <a href="https://pablosanchodev.vercel.app">pablosanchodev.vercel.app</a>'

# Mismo diseño y contenido que su CV completo, sin lo sensible ni lo que está por confirmar.
CV = {
"es": ("Desarrollador de Aplicaciones Multiplataforma Junior", "Valencia", """
<h2>Perfil profesional</h2><p>Desarrollador junior y estudiante de DAM, con formación en ciberseguridad y proyectos propios de escritorio, móvil, web y audio. He llevado productos desde la especificación hasta la publicación, y busco mi primer puesto en un equipo de desarrollo.</p>
<h2>Competencias técnicas</h2><ul>
<li><b>Lenguajes:</b> Java, Swift, C++, SQL, HTML/CSS, JavaScript, TypeScript</li>
<li><b>Frameworks:</b> SwiftUI, JUCE, Next.js</li>
<li><b>Datos y herramientas:</b> MariaDB, Git y GitHub, Stripe, Cloudflare R2, VS Code, Claude Code</li>
<li><b>Ciberseguridad (Blue &amp; Red Team):</b> SIEM (Splunk, Sentinel), phishing, MITRE ATT&amp;CK, pentesting</li></ul>
<h2>Experiencia profesional</h2><div class="row"><div><b>Productor Musical</b> <i>· DJOKOBEATZ</i></div><span>2018 – Actualidad</span></div>
<ul><li>Producción, mezcla y máster para artistas, con trato directo con el cliente.</li><li>Desarrollo de la web y las herramientas propias de la marca.</li></ul>
<h2>Proyectos</h2><ul>
<li><b>Portfolio de desarrollador</b> (HTML, CSS y JavaScript, sin frameworks): web con forma de escritorio de macOS, terminal de contacto funcional y últimas versiones leídas de la API de GitHub.</li>
<li><b>Utilidades para macOS</b> (Swift/SwiftUI): CleanBRUH (bloquea teclado y ratón para limpiar el Mac) y Cafelero (evita el reposo), publicadas con instalador en GitHub; ConvertBRUH (conversor desde el Finder) y UnRecent (quita archivos de Recientes), próximamente.</li>
<li><b>Plugins de audio</b> (C++, JUCE): Djoko_vox, cadena para grabar voces, y GhostVerb, reverb inversa y stutter vocal, disponibles en djokobeatz.com.</li>
<li><b>Velo</b> (Swift, Core Image, Metal, iOS), en desarrollo: cámara retro para iPhone con el efecto en directo.</li>
<li><b>NETO</b> (Swift/SwiftUI, iOS), en desarrollo: app de iPhone para llevar ingresos, gastos y ahorro sin hoja de cálculo.</li>
<li><b>djokobeatz.com</b> (Next.js, Stripe, Cloudflare R2): web con tienda, pagos y descargas firmadas; hoy funciona como mi portfolio musical.</li></ul>
<h2>Formación académica</h2>
<div class="row"><b>Técnico Superior en DAM</b><span>En curso</span></div>
<div class="row"><div><b>Bootcamp de Ciberseguridad</b> <i>· The Bridge Digital Talent Accelerator</i></div><span>Sep 2025 – Abr 2026</span></div>
<div class="row"><b>Técnico Superior en Sonido para Audiovisuales y Espectáculos</b><span>Finalizado</span></div>
<h2>Aptitudes</h2><ul>
<li><b>Autonomía:</b> produzco música desde 2018 y desarrollo proyectos de software por mi cuenta.</li>
<li><b>Trato con el cliente:</b> convierto lo que pide un artista en un encargo claro y entregado.</li>
<li><b>Planificación:</b> escribo la especificación y los casos límite antes de programar.</li>
<li><b>Aprendizaje rápido:</b> he pasado del sonido a la ciberseguridad y al desarrollo.</li></ul>
<h2>Idiomas</h2><p>Español y valenciano (nativos), inglés.</p>"""),
"en": ("Junior Multiplatform App Developer", "Valencia, Spain", """
<h2>Profile</h2><p>Junior developer and Multiplatform App Development (DAM) student, with cybersecurity training and my own desktop, mobile, web and audio projects. I have taken products from the spec to release, and I'm looking for my first role in a development team.</p>
<h2>Technical skills</h2><ul>
<li><b>Languages:</b> Java, Swift, C++, SQL, HTML/CSS, JavaScript, TypeScript</li>
<li><b>Frameworks:</b> SwiftUI, JUCE, Next.js</li>
<li><b>Data and tools:</b> MariaDB, Git and GitHub, Stripe, Cloudflare R2, VS Code, Claude Code</li>
<li><b>Cybersecurity (Blue &amp; Red Team):</b> SIEM (Splunk, Sentinel), phishing, MITRE ATT&amp;CK, pentesting</li></ul>
<h2>Work experience</h2><div class="row"><div><b>Music Producer</b> <i>· DJOKOBEATZ</i></div><span>2018 – Present</span></div>
<ul><li>Production, mixing and mastering for artists, working directly with clients.</li><li>Built the brand's website and its own tools.</li></ul>
<h2>Projects</h2><ul>
<li><b>Developer portfolio</b> (HTML, CSS and JavaScript, no frameworks): a website shaped like a macOS desktop, with a working contact terminal and the latest releases read from the GitHub API.</li>
<li><b>macOS utilities</b> (Swift/SwiftUI): CleanBRUH (locks keyboard and mouse to clean the Mac) and Cafelero (keeps the Mac awake), released with installers on GitHub; ConvertBRUH (file converter in the Finder) and UnRecent (removes files from Recents), coming soon.</li>
<li><b>Audio plugins</b> (C++, JUCE): Djoko_vox, a vocal recording chain, and GhostVerb, reverse reverb and vocal stutter, available at djokobeatz.com.</li>
<li><b>Velo</b> (Swift, Core Image, Metal, iOS), in development: a retro camera for iPhone with live effects.</li>
<li><b>NETO</b> (Swift/SwiftUI, iOS), in development: an iPhone app to track income, expenses and savings without a spreadsheet.</li>
<li><b>djokobeatz.com</b> (Next.js, Stripe, Cloudflare R2): a site with a store, payments and signed downloads; it currently works as my music portfolio.</li></ul>
<h2>Education</h2>
<div class="row"><b>Higher Vocational Degree in Multiplatform App Development (DAM)</b><span>In progress</span></div>
<div class="row"><div><b>Cybersecurity Bootcamp</b> <i>· The Bridge Digital Talent Accelerator</i></div><span>Sep 2025 – Apr 2026</span></div>
<div class="row"><b>Higher Vocational Degree in Sound for Audiovisuals and Shows</b><span>Completed</span></div>
<h2>Strengths</h2><ul>
<li><b>Autonomy:</b> I have produced music since 2018 and build software projects on my own.</li>
<li><b>Working with clients:</b> I turn what an artist asks for into a clear, finished job.</li>
<li><b>Planning:</b> I write the spec and the edge cases before I code.</li>
<li><b>Fast learning:</b> I have moved from sound to cybersecurity and development.</li></ul>
<h2>Languages</h2><p>Spanish and Valencian (native), English.</p>"""),
}


def render(lang):
    role, place, body = CV[lang]
    with tempfile.TemporaryDirectory() as tmp:
        page, shot = Path(tmp, "cv.html"), Path(tmp, "cv.png")
        page.write_text(f'<!doctype html><html lang="{lang}"><meta charset="utf-8"><title>CV · Pablo Sancho</title><style>{CSS}</style>'
                        f'<header><h1>Pablo Sancho</h1><p class="role">{role}</p><p class="links">{place} · <a href="mailto:pablo96sancho@gmail.com">pablo96sancho@gmail.com</a></p>'
                        f'<p class="links">{LINKS}</p></header>{body}</html>')
        base = [CHROME, "--headless=new", f"--user-data-dir={tmp}/chrome", "--hide-scrollbars"]
        subprocess.run([*base, "--no-pdf-header-footer", f"--print-to-pdf={OUT}/cv-{lang}.pdf", page.as_uri()], check=True, capture_output=True)
        subprocess.run([*base, "--window-size=794,1123", "--force-device-scale-factor=2", f"--screenshot={shot}", page.as_uri()], check=True, capture_output=True)
        Image.open(shot).convert("RGB").save(OUT / f"cv-{lang}.webp", quality=88, method=6)
    print("->", f"cv-{lang}")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor() as pool:
        list(pool.map(render, CV))
