"""Ikony Panve: paprikový čtverec, pánev s volským okem a rukojetí šikmo dolů doprava (35°).
Stejná geometrie jako brand/ikona.svg. Spuštění: python3 make-icons.py (potřebuje Pillow)."""
import math
from PIL import Image, ImageDraw

PAPRIKA = (0xE4, 0x57, 0x2E, 255)
LITINA = (0x1F, 0x1A, 0x17, 255)
BILEK = (0xFF, 0xF8, 0xEC, 255)
ZLOUTEK = (0xFF, 0xC2, 0x3A, 255)

# V souřadnicích 512 × 512 (z ikona.svg)
CX, CY, ANG = 209.9, 225.3, 35
R_PAN, R_EGG, R_YOLK, HALF = 169.0, 140.2, 50.7, 32.1


def icon(size, shrink=1.0, radius=0.0):
    """shrink < 1 zmenší pánev ke středu (maskable: celá pánev musí být v bezpečném kruhu)."""
    S = size * 4  # kreslí se 4× větší a pak se zmenší kvůli hladkým hranám
    k = S / 512
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, S - 1, S - 1], radius=radius * S, fill=PAPRIKA)
    cx = (256 + (CX - 256) * shrink) * k
    cy = (256 + (CY - 256) * shrink) * k
    s = shrink * k
    a = math.radians(ANG)
    ca, sa = math.cos(a), math.sin(a)
    # rukojeť: obdélník od středu pánve 512 jednotek daleko (přetéká přes okraj)
    pts = []
    for x, y in ((0, -HALF), (900, -HALF), (900, HALF), (0, HALF)):
        pts.append((cx + (x * ca - y * sa) * s, cy + (x * sa + y * ca) * s))
    d.polygon(pts, fill=LITINA)
    for r, col in ((R_PAN, LITINA), (R_EGG, BILEK), (R_YOLK, ZLOUTEK)):
        d.ellipse([cx - r * s, cy - r * s, cx + r * s, cy + r * s], fill=col)
    return img.resize((size, size), Image.LANCZOS)


# Bezpečná zóna maskable ikony je kruh o poloměru 40 % (204,8 z 512).
# Nejvzdálenější bod pánve je 55 + 169 = 224 od středu, proto se pánev zmenší na 0,88.
icon(192).save("icons/icon-192.png")
icon(512).save("icons/icon-512.png")
icon(512, shrink=0.88).save("icons/maskable-512.png")
icon(180).save("icons/apple-touch-icon.png")
icon(180, radius=0.22).save("icons/favicon-180.png")
icon(64, radius=0.22).save("icons/favicon-64.png")
icon(32, radius=0.18).save("icons/favicon-32.png")
print("hotovo")
