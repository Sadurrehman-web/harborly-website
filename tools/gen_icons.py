"""Generate raster app icons from the Harborly mark (Pillow, supersampled)."""
from __future__ import annotations

import os
from PIL import Image, ImageDraw

PUBLIC = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public")
INK = (11, 26, 30, 255)
PAPER = (244, 239, 228, 255)
ACCENT = (228, 87, 46, 255)
SS = 4  # supersampling


def draw_mark(size: int) -> Image.Image:
    s = size * SS
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    radius = int(0.235 * s)
    d.rounded_rectangle([0, 0, s - 1, s - 1], radius=radius, fill=INK)

    # harbor ring
    r = 0.27 * s
    cx = cy = 0.5 * s
    cy = 0.47 * s
    lw = max(1, int(round(0.038 * s)))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=PAPER, width=lw)

    # horizon
    y = 0.62 * s
    d.line([0.19 * s, y, 0.81 * s, y], fill=PAPER, width=lw)

    # beacon
    br = 0.069 * s
    bx, by = 0.5 * s, 0.37 * s
    d.ellipse([bx - br, by - br, bx + br, by + br], fill=ACCENT)

    return img.resize((size, size), Image.LANCZOS)


def save_png(size: int, name: str) -> None:
    img = draw_mark(size)
    path = os.path.join(PUBLIC, name)
    img.save(path, "PNG", optimize=True)
    print("wrote", path, img.size)


def save_ico() -> None:
    base = draw_mark(256)
    path = os.path.join(PUBLIC, "favicon.ico")
    base.save(path, sizes=[(16, 16), (32, 32), (48, 48)])
    print("wrote", path)


if __name__ == "__main__":
    save_png(512, "icon-512.png")
    save_png(192, "icon-192.png")
    save_png(180, "apple-touch-icon.png")
    save_ico()