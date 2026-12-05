"""Generate Harborly's custom vector artwork.

Everything here is original geometry — no stock imagery, no external assets.
Run: python tools/gen_assets.py
"""
from __future__ import annotations

import math
import os

PUBLIC = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public")
IMAGES = os.path.join(PUBLIC, "images")

INK = "#0a181c"
INK_2 = "#0e242a"
PAPER = "#f6f0e4"
PAPER_2 = "#ece3d2"
ACCENT = "#e2593a"
ACCENT_2 = "#c8431f"
SAGE = "#7f9a88"
SEA = "#16504f"


def write(name: str, body: str) -> None:
    os.makedirs(IMAGES, exist_ok=True)
    path = os.path.join(IMAGES, name)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(body)
    print("wrote", path)


def grain(id_: str, opacity: float = 0.5) -> str:
    return f"""
  <filter id="{id_}">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="linear" slope="0.055"/></feComponentTransfer>
  </filter>
  <rect width="100%" height="100%" filter="url(#{id_})" opacity="{opacity}"/>
"""


def svg(w: int, h: int, inner: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
        f'width="{w}" height="{h}" role="img">\n{inner}\n</svg>\n'
    )


# ---------------------------------------------------------------- favicon
def favicon() -> None:
    body = f"""<rect width="64" height="64" rx="15" fill="{INK}"/>
<circle cx="32" cy="30" r="17.5" fill="none" stroke="{PAPER}" stroke-width="2.4"/>
<path d="M12 39.5h40" stroke="{PAPER}" stroke-width="2.4" stroke-linecap="round"/>
<circle cx="32" cy="23.5" r="4.4" fill="{ACCENT}"/>"""
    with open(os.path.join(PUBLIC, "favicon.svg"), "w", encoding="utf-8") as fh:
        fh.write(svg(64, 64, body))
    print("wrote", os.path.join(PUBLIC, "favicon.svg"))


# ---------------------------------------------------------------- aperture
def aperture() -> None:
    cx, base = 600, 760
    palette = [ACCENT, INK, SAGE, ACCENT, INK, SAGE, ACCENT, INK]
    arches = []
    radii = [650, 570, 490, 410, 330, 250, 170, 92]
    for i, r in enumerate(radii):
        color = palette[i % len(palette)]
        dash = ' stroke-dasharray="2 10"' if i in (1, 4) else ""
        width = 3 if i % 2 == 0 else 1.6
        opacity = 0.95 if i < 5 else 0.75
        arches.append(
            f'<path d="M{cx - r} {base} A {r} {r} 0 0 1 {cx + r} {base}" '
            f'fill="none" stroke="{color}" stroke-width="{width}" '
            f'stroke-opacity="{opacity}"{dash}/>'
        )

    inner = f"""
<rect width="1200" height="750" fill="{PAPER_2}"/>
<rect width="1200" height="750" fill="{PAPER}" opacity="0.35"/>
<g>
  {''.join(arches)}
</g>
<path d="M600 60v700" stroke="{INK}" stroke-opacity="0.18"/>
<circle cx="600" cy="260" r="7" fill="{ACCENT}"/>
<circle cx="600" cy="260" r="24" fill="none" stroke="{ACCENT}" stroke-opacity="0.45"/>
<path d="M80 700h1040" stroke="{INK}" stroke-opacity="0.28"/>
<g stroke="{INK}" stroke-opacity="0.28">
  <path d="M80 694v12"/><path d="M340 694v12"/><path d="M600 694v12"/>
  <path d="M860 694v12"/><path d="M1120 694v12"/>
</g>
<g fill="{INK}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" letter-spacing="3">
  <text x="80" y="120" fill-opacity="0.6">APERTURE</text>
  <text x="80" y="142" fill-opacity="0.35">COMMERCE / 2026</text>
  <text x="1120" y="120" text-anchor="end" fill-opacity="0.35">FORM 01</text>
</g>
<rect x="20" y="20" width="1160" height="710" fill="none" stroke="{INK}" stroke-opacity="0.16"/>
{grain("g1")}
"""
    write("work-aperture.svg", svg(1200, 750, inner))


# ---------------------------------------------------------------- northline
def northline() -> None:
    grid = []
    for x in range(0, 1201, 60):
        opacity = 0.16 if x % 180 == 0 else 0.07
        grid.append(f'<path d="M{x} 0v750" stroke="{SAGE}" stroke-opacity="{opacity}"/>')
    for y in range(0, 751, 60):
        opacity = 0.16 if y % 180 == 0 else 0.07
        grid.append(f'<path d="M0 {y}h1200" stroke="{SAGE}" stroke-opacity="{opacity}"/>')

    points = [(80, 610), (230, 545), (380, 585), (520, 430), (690, 470), (860, 305), (1000, 345), (1140, 185)]
    line = " ".join(f"{'M' if i == 0 else 'L'}{x} {y}" for i, (x, y) in enumerate(points))
    area = f"M80 610 " + " ".join(f"L{x} {y}" for x, y in points[1:]) + " L1140 750 L80 750 Z"
    dots = "".join(f'<circle cx="{x}" cy="{y}" r="4" fill="{PAPER}"/>' for x, y in points[:-1])
    dots += f'<circle cx="1140" cy="185" r="7" fill="{ACCENT}"/>'

    inner = f"""
<defs>
  <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="{ACCENT}" stop-opacity="0.22"/>
    <stop offset="1" stop-color="{ACCENT}" stop-opacity="0"/>
  </linearGradient>
</defs>
<rect width="1200" height="750" fill="{INK}"/>
<g>{''.join(grid)}</g>
<circle cx="1010" cy="180" r="132" fill="none" stroke="{PAPER}" stroke-opacity="0.16"/>
<circle cx="1010" cy="180" r="96" fill="none" stroke="{PAPER}" stroke-opacity="0.1" stroke-dasharray="2 8"/>
<path d="M0 305h1200" stroke="{PAPER}" stroke-opacity="0.22" stroke-dasharray="6 10"/>
<path d="{area}" fill="url(#fill)"/>
<path d="{line}" fill="none" stroke="{ACCENT}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
{dots}
<g fill="{PAPER}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" letter-spacing="3">
  <text x="80" y="110" fill-opacity="0.75">NORTHLINE</text>
  <text x="80" y="132" fill-opacity="0.4">SAAS / 2025</text>
  <text x="1140" y="660" text-anchor="end" fill-opacity="0.4">TRAJECTORY 01</text>
</g>
<rect x="20" y="20" width="1160" height="710" fill="none" stroke="{PAPER}" stroke-opacity="0.14"/>
{grain("g2")}
"""
    write("work-northline.svg", svg(1200, 750, inner))


# ---------------------------------------------------------------- sable
def sable() -> None:
    inner = f"""
<defs>
  <clipPath id="frame"><rect x="20" y="20" width="1160" height="710"/></clipPath>
</defs>
<rect width="1200" height="750" fill="{PAPER}"/>
<g clip-path="url(#frame)">
  <text x="70" y="660" font-family="Georgia, 'Times New Roman', serif" font-size="720"
        fill="{INK}" letter-spacing="-0.06em">S</text>
  <text x="470" y="640" font-family="Georgia, 'Times New Roman', serif" font-size="520"
        font-style="italic" fill="{ACCENT}" opacity="0.92">&amp;</text>
</g>
<path d="M905 90v570" stroke="{INK}" stroke-opacity="0.22"/>
<path d="M950 90v570" stroke="{INK}" stroke-opacity="0.1"/>
<rect x="1040" y="90" width="80" height="80" fill="{INK}"/>
<circle cx="1080" cy="130" r="18" fill="none" stroke="{PAPER}" stroke-opacity="0.5"/>
<path d="M80 690h1040" stroke="{INK}" stroke-opacity="0.3"/>
<g fill="{INK}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" letter-spacing="3">
  <text x="80" y="726" fill-opacity="0.65">SABLE &amp; CO.</text>
  <text x="600" y="726" text-anchor="middle" fill-opacity="0.35">BRAND &amp; WEB / 2025</text>
  <text x="1120" y="726" text-anchor="end" fill-opacity="0.35">EDITION 04</text>
</g>
<rect x="20" y="20" width="1160" height="710" fill="none" stroke="{INK}" stroke-opacity="0.2"/>
{grain("g3", 0.35)}
"""
    write("work-sable.svg", svg(1200, 750, inner))


# ---------------------------------------------------------------- meridian
def meridian() -> None:
    bars = []
    heights = [58, 96, 76, 132, 110, 168, 148]
    for i, h in enumerate(heights):
        x = 130 + i * 62
        color = ACCENT if i == 5 else SAGE
        bars.append(
            f'<rect x="{x}" y="{330 - h}" width="34" height="{h}" rx="5" fill="{color}" '
            f'fill-opacity="{0.95 if i == 5 else 0.55}"/>'
        )

    inner = f"""
<defs>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="{SEA}"/>
    <stop offset="1" stop-color="{INK}"/>
  </linearGradient>
  <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="{PAPER}" stop-opacity="0.1"/>
    <stop offset="0.5" stop-color="{PAPER}" stop-opacity="0.75"/>
    <stop offset="1" stop-color="{PAPER}" stop-opacity="0.1"/>
  </linearGradient>
</defs>
<rect width="1200" height="750" fill="url(#sea)"/>
<g stroke="{PAPER}" stroke-opacity="0.08">
  <path d="M0 120h1200"/><path d="M0 300h1200"/><path d="M0 480h1200"/><path d="M0 660h1200"/>
  <path d="M120 0v750"/><path d="M420 0v750"/><path d="M720 0v750"/><path d="M1020 0v750"/>
</g>
<g>
  <rect x="90" y="90" width="470" height="300" rx="16" fill="{PAPER}" fill-opacity="0.07" stroke="{PAPER}" stroke-opacity="0.18"/>
  <rect x="600" y="90" width="220" height="140" rx="16" fill="{PAPER}" fill-opacity="0.07" stroke="{PAPER}" stroke-opacity="0.18"/>
  <rect x="850" y="90" width="260" height="140" rx="16" fill="{ACCENT}" fill-opacity="0.16" stroke="{ACCENT}" stroke-opacity="0.5"/>
  <rect x="600" y="255" width="510" height="135" rx="16" fill="{PAPER}" fill-opacity="0.07" stroke="{PAPER}" stroke-opacity="0.18"/>
  <rect x="90" y="430" width="1020" height="230" rx="16" fill="{PAPER}" fill-opacity="0.05" stroke="{PAPER}" stroke-opacity="0.16"/>
</g>
{''.join(bars)}
<path d="M130 360h410" stroke="{PAPER}" stroke-opacity="0.2"/>
<path d="M620 150h180" stroke="{PAPER}" stroke-opacity="0.25"/>
<path d="M620 180h120" stroke="{PAPER}" stroke-opacity="0.12"/>
<circle cx="980" cy="160" r="22" fill="none" stroke="{ACCENT}" stroke-width="3"/>
<path d="M968 160h24M980 148v24" stroke="{ACCENT}" stroke-width="3"/>
<path d="M130 570 C 260 490, 380 640, 520 545 S 780 470, 900 550 S 1040 610, 1080 530"
      fill="none" stroke="url(#wave)" stroke-width="3"/>
<g fill="{PAPER}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" letter-spacing="3">
  <text x="130" y="125" fill-opacity="0.55">MERIDIAN / OPS</text>
  <text x="1030" y="640" text-anchor="end" fill-opacity="0.35">WEB APP / 2026</text>
</g>
<rect x="20" y="20" width="1160" height="710" fill="none" stroke="{PAPER}" stroke-opacity="0.14"/>
{grain("g4")}
"""
    write("work-meridian.svg", svg(1200, 750, inner))


# ---------------------------------------------------------------- about plan
def about_plan() -> None:
    cx, cy = 500, 520
    rings = []
    for i, r in enumerate([380, 320, 260, 200, 140, 80]):
        dash = ' stroke-dasharray="2 9"' if i in (1, 3) else ""
        rings.append(
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{PAPER}" '
            f'stroke-opacity="{0.09 + i * 0.035:.3f}"{dash}/>'
        )

    # compass rose
    spikes = []
    for angle in range(0, 360, 45):
        rad = math.radians(angle)
        long = 120 if angle % 90 == 0 else 74
        x2 = cx + math.cos(rad) * long
        y2 = cy + math.sin(rad) * long
        spikes.append(
            f'<path d="M{cx} {cy} L{x2:.1f} {y2:.1f}" stroke="{PAPER}" stroke-opacity="0.28"/>'
        )

    waves = []
    for i, y in enumerate([860, 905, 950, 995]):
        waves.append(
            f'<path d="M40 {y} C 180 {y - 40}, 300 {y + 30}, 440 {y - 6} '
            f'S 720 {y - 50}, 960 {y - 10}" fill="none" stroke="{PAPER}" '
            f'stroke-opacity="{0.3 - i * 0.06:.3f}"/>'
        )

    inner = f"""
<defs>
  <radialGradient id="glow" cx="50%" cy="43%" r="55%">
    <stop offset="0" stop-color="{ACCENT}" stop-opacity="0.22"/>
    <stop offset="100%" stop-color="{ACCENT}" stop-opacity="0"/>
  </radialGradient>
  <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
    <circle cx="1.5" cy="1.5" r="1.1" fill="{PAPER}" fill-opacity="0.13"/>
  </pattern>
</defs>
<rect width="1000" height="1200" fill="{INK}"/>
<rect width="1000" height="1200" fill="url(#dots)"/>
<rect width="1000" height="1200" fill="url(#glow)"/>
<g>
  {''.join(rings)}
  {''.join(spikes)}
  <path d="M0 {cy}h1000" stroke="{PAPER}" stroke-opacity="0.12"/>
  <path d="M{cx} 60v1080" stroke="{PAPER}" stroke-opacity="0.12"/>
</g>
<circle cx="{cx}" cy="{cy}" r="20" fill="none" stroke="{ACCENT}" stroke-opacity="0.55"/>
<circle cx="{cx}" cy="{cy}" r="9" fill="{ACCENT}"/>
<path d="M120 300 A 430 430 0 0 1 880 420" fill="none" stroke="{ACCENT}" stroke-opacity="0.45" stroke-width="1.5"/>
<g>
  {''.join(waves)}
</g>
<g fill="{PAPER}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" letter-spacing="3">
  <text x="60" y="100" fill-opacity="0.6">HARBORLY / STUDIO PLAN</text>
  <text x="60" y="124" fill-opacity="0.32">43° 12' N — 70° 04' W</text>
  <text x="940" y="1130" text-anchor="end" fill-opacity="0.32">SHEET 01 / 01</text>
</g>
<rect x="24" y="24" width="952" height="1152" fill="none" stroke="{PAPER}" stroke-opacity="0.12"/>
{grain("g5")}
"""
    write("about-harbor.svg", svg(1000, 1200, inner))


if __name__ == "__main__":
    favicon()
    aperture()
    northline()
    sable()
    meridian()
    about_plan()
    print("done")