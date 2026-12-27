"""Prepara las capturas de la app Fotos: python3 tools/make_photos.py

Lee las capturas de las carpetas de los proyectos (~/CODE) y deja en assets/photos/ dos versiones
de cada una: la grande (máximo 1600 px) y la miniatura (-s, 520 px). Al guardarlas de nuevo se
pierden los metadatos. Solo apps, y plugins que ya hayan salido: de los demás no se enseña nada.
"""
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CODE = Path.home() / "CODE"
APPS, PLUGINS = CODE / "Apps Byself", CODE / "Plugins"
SHOTS = {
    "velo-1": APPS / "VeloRetro/docs/velo.jpg",
    "velo-2": APPS / "VeloRetro/docs/camaras.jpg",
    "velo-3": APPS / "VeloRetro/docs/capturas/noche.png",
    "velo-4": APPS / "VeloRetro/docs/capturas/carrete.png",
    "neto-1": APPS / "Neto/docs/neto.png",
    "neto-2": APPS / "Neto/docs/capturas/resumen-oscuro.png",
    "neto-3": APPS / "Neto/docs/capturas/ano-oscuro.png",
    "ghostverb-1": PLUGINS / "GhostVerb/docs/ghostverb.png",
    "ghostverb-2": PLUGINS / "GhostVerb/docs/ghostverb-stutter.png",
    "djokovox-1": PLUGINS / "djoko-vox/docs/djoko-vox-vintage.jpg",
    "cleanbruh-1": APPS / "CleanBRUH/cover.jpg",
    "cafelero-1": APPS / "Cafelero/screenshot.png",
    "convertbruh-1": APPS / "ConvertBRUH/cover.jpg",
}
CROP = {"cafelero-1": (0, 0, 584, 698)}
# UnRecent: la captura original enseña archivos reales; esta es su interfaz con archivos inventados
if len(sys.argv) > 1:
    SHOTS["unrecent-1"] = Path(sys.argv[1])

for name, src in SHOTS.items():
    img = Image.open(src).convert("RGBA")
    img = img.crop(CROP.get(name, (0, 0, *img.size)))
    flat = Image.new("RGB", img.size, (24, 24, 28))
    flat.paste(img, mask=img.getchannel("A"))
    for suffix, side in (("", 1600), ("-s", 520)):
        out = flat.copy()
        out.thumbnail((side, side), Image.LANCZOS)
        out.save(ROOT / f"assets/photos/{name}{suffix}.webp", quality=84, method=6)
        if not suffix:
            print(f'{name}: {out.width}x{out.height}')
