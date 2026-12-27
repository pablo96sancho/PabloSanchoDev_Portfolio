"""
Renderiza el logo: un agujero negro con su disco de acreción, en los azules de la web.

  python3 tools/render_logo.py   -> assets/logo-512.png y assets/logo-64.png

Necesita numpy y Pillow (en este Mac numpy no está instalado: usar un venv).

No está dibujado: se simula. Por cada píxel sale un rayo de luz desde la cámara y se
sigue su camino, curvado por la gravedad (geodésicas de Schwarzschild). Donde cruza el
disco, recoge su luz; si cae al agujero, queda negro. La campana de arriba y el arco de
abajo son la parte trasera del disco, que la gravedad deja ver por encima y por debajo.

Unidades: radio del agujero (horizonte) = 1. La sombra que se ve mide unas 2,6.

Dos versiones con la misma física:
  - Realista (logo-512: avatar, apple-touch-icon y README): vetas de gas y resplandor.
  - Pequeña (logo-64: favicon y barra de menú): disco más corto y sin vetas, para que se lea.
"""

from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CAMERA = 40.0        # distancia de la cámara
TILT = 10            # grados; el disco baja hacia la izquierda

# Intensidad de la luz -> azul oscuro, acento de la web (#0A84FF), celeste y blanco
STOPS = np.array([0, .22, .48, .74, 1])
COLORS = np.array([[0.01, 0.20, 0.66], [0.02, 0.34, 0.92], [0.10, 0.58, 1.0], [0.56, 0.84, 1.0], [1, 1, 1]])


def smoothstep(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def blur(img, sigma):
    """Desenfoque gaussiano con FFT."""
    fy = np.fft.fftfreq(img.shape[0])[:, None]
    fx = np.fft.fftfreq(img.shape[1])[None, :]
    k = np.exp(-2 * (np.pi * sigma) ** 2 * (fy ** 2 + fx ** 2))
    return np.real(np.fft.ifft2(np.fft.fft2(img) * k))


def trace(size, view, incline, inner, outer):
    """Lanza los rayos. Devuelve la sombra y los cruces con el disco (radio, ángulo, brillo Doppler)."""
    lin = np.linspace(-view, view, size, dtype=np.float32)
    sx, sy = [a.ravel() for a in np.meshgrid(lin, -lin)]
    a = np.radians(incline)                     # 90 = disco de canto
    eye = np.array([0, np.cos(a), np.sin(a)]) * CAMERA
    fwd = -eye / CAMERA
    up = np.array([0, np.sin(a), -np.cos(a)])

    pos = np.stack([np.full_like(sx, eye[i]) for i in range(3)])
    vel = np.stack([fwd[0] * CAMERA + sx, fwd[1] * CAMERA + sy * up[1], fwd[2] * CAMERA + sy * up[2]])
    vel = (vel / np.linalg.norm(vel, axis=0)).astype(np.float32)
    pos = pos.astype(np.float32)
    h2 = (np.cross(pos, vel, axis=0) ** 2).sum(0)

    shadow = np.zeros(sx.size, bool)
    hits = []                                   # hasta 3 cruces por rayo: (índices, radio, ángulo, doppler)
    live = np.arange(sx.size)
    for _ in range(900):
        r = np.sqrt((pos ** 2).sum(0))
        dt = np.clip(0.035 * r, 0.02, 1.2) * np.where(r < 4, 0.7, 1)
        half = vel - 0.75 * dt * h2 * pos / r ** 5
        new = pos + half * dt
        nr = np.sqrt((new ** 2).sum(0))
        nvel = half - 0.75 * dt * h2 * new / nr ** 5

        cross = np.flatnonzero(pos[1] * new[1] < 0)
        if cross.size:
            k = pos[1, cross] / (pos[1, cross] - new[1, cross])
            p = pos[:, cross] + (new[:, cross] - pos[:, cross]) * k
            rad = np.hypot(p[0], p[2])
            ok = (rad > inner) & (rad < outer)
            cross, p, rad = cross[ok], p[:, ok], rad[ok]
            d = nvel[:, cross] / np.linalg.norm(nvel[:, cross], axis=0)
            speed = np.sqrt(0.5 / (rad - 1))    # velocidad de la órbita
            along = speed * (d[0] * -p[2] + d[2] * p[0]) / rad
            g = np.sqrt(1 - 1 / rad) * np.sqrt(1 - speed ** 2) / (1 - along)
            hits.append((live[cross], rad, np.arctan2(p[2], p[0]), g))

        fell = nr < 1.02
        shadow[live[fell]] = True
        keep = ~fell & ~((nr > CAMERA * 0.6) & ((new * nvel).sum(0) > 0))
        pos, vel, h2, live = new[:, keep], nvel[:, keep], h2[keep], live[keep]
        if not live.size:
            break
    return shadow.reshape(size, size), hits


def gas(rad, ang, amount, seed=11):
    """Vetas del gas: anillos finos que se retuercen un poco, porque lo de dentro gira más deprisa."""
    if not amount:
        return np.ones_like(rad)
    rng = np.random.default_rng(seed)
    swirl = ang + 9 / np.sqrt(rad)
    s = np.zeros_like(rad)
    for i in range(16):
        f = 1.6 * 1.24 ** i
        m = rng.integers(1, 5)
        s += np.sin(f * rad + rng.uniform(0.3, 1.1) * np.sin(m * swirl + rng.uniform(0, 6.3)) + rng.uniform(0, 6.3)) / (1 + 0.09 * i)
    return np.exp(amount * s / 2.6)


def render(size, view, incline, inner, outer, streaks, glow, gain, doppler=1.6, falloff=1.7, haze=0.6, ring=1.1):
    shadow, hits = trace(size, view, incline, inner, outer)
    light = np.zeros(size * size)
    seen = np.zeros(size * size, int)
    clear = np.ones(size * size)                # lo que deja pasar el gas que ya se ha cruzado
    for idx, rad, ang, g in hits:
        first = seen[idx] < 2                   # del tercer cruce en adelante es más fino que un píxel:
        seen[idx] += 1                          # eso lo pinta el anillo de abajo
        idx, rad, ang, g = idx[first], rad[first], ang[first], g[first]
        edge = smoothstep(inner, inner * 1.12, rad) * smoothstep(outer, outer * haze, rad)
        texture = gas(rad, ang, streaks)
        glowing = edge * (inner / rad) ** falloff * texture * g ** doppler
        light[idx] += clear[idx] * glowing
        clear[idx] *= 1 - 0.75 * np.clip(edge * texture ** 0.5, 0, 1)
    light = light.reshape(size, size) * gain
    front = 1 - clear.reshape(size, size)       # cuánto tapa el disco

    # Anillo de fotones: la luz que da varias vueltas antes de escapar, pegada a la sombra
    lin = np.linspace(-view, view, size)
    dist = np.hypot(*np.meshgrid(lin, lin))
    edge = np.sqrt(shadow.sum() / np.pi) * 2 * view / size
    light += ring * np.exp(-((dist - edge - 0.02) / 0.035) ** 2) * (1 - front)

    soft = sum(blur(light, s * size) * w for s, w in glow)
    dark = blur(shadow.astype(float), 0.0008 * size) * (1 - np.clip(front * 1.35, 0, 1))
    total = light + soft * (1 - 0.9 * dark)
    tone = 1 - np.exp(-total)
    rgb = np.dstack([np.interp(tone, STOPS, COLORS[:, c]) for c in range(3)])

    alpha = np.clip(tone * 1.5, 0, 1)
    solid = np.clip(blur(shadow.astype(float), 0.0008 * size), 0, 1)
    rgb *= (alpha + (1 - alpha) * (1 - solid))[..., None]  # detrás de lo tenue, dentro de la sombra, negro
    alpha = np.maximum(alpha, solid)
    lin = np.linspace(-1, 1, size)
    alpha *= smoothstep(1.0, 0.86, np.hypot(*np.meshgrid(lin, lin)))  # nada llega al borde
    rgba = np.dstack([np.clip(rgb, 0, 1), alpha])
    return Image.fromarray((rgba * 255).round().astype(np.uint8)).rotate(TILT, resample=Image.BICUBIC)


def fill_square(img, margin=0.02):
    """Recorta lo transparente y centra el dibujo en un cuadrado con poco margen."""
    box = img.getchannel("A").point(lambda a: 255 if a > 24 else 0).getbbox()
    img = img.crop(box)
    side = round(max(img.size) * (1 + 2 * margin))
    square = Image.new("RGBA", (side, side))
    square.paste(img, ((side - img.width) // 2, (side - img.height) // 2))
    return square


def realistic(size=1536):
    return render(size, view=10.6, incline=83.5, inner=2.7, outer=11, streaks=0.55,
                  glow=[(0.004, .35), (0.016, .3), (0.05, .3)], gain=2.6)


def small(size=768):
    return fill_square(render(size, view=9, incline=79, inner=2.7, outer=6.4, streaks=0,
                              glow=[(0.01, .3)], gain=2.6, doppler=1.2, falloff=1.7, haze=0.8, ring=0.5))


if __name__ == "__main__":
    for img, px in ((realistic(), 512), (small(), 64)):
        out = ROOT / "assets" / f"logo-{px}.png"
        img.resize((px, px), Image.LANCZOS).save(out, optimize=True)
        print("->", out.relative_to(ROOT))
