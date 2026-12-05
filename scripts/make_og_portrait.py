"""Redraw the portrait half of public/og-card.png (keeps the text half) so the photo matches the page:
a rounded square cropped like `.photo` in src/index.css (object-fit: cover, object-position 50% 12%,
radius 16px at 240px, light grey #eef1f4 behind the transparent portrait).
Usage: uv run --with pillow python scripts/make_og_portrait.py public/og-card.png out.png src/assets/manoj-portrait.webp
"""
import sys
from PIL import Image, ImageDraw

SRC, OUT, PORTRAIT = sys.argv[1], sys.argv[2], sys.argv[3]
X, Y, SIZE = 790, 155, 330  # where the old circle sat
RADIUS = round(16 * SIZE / 240)
BG = (0xEE, 0xF1, 0xF4)
S = 4  # supersample for smooth edges

card = Image.open(SRC).convert("RGB")
d = ImageDraw.Draw(card)
d.rectangle((771, 12, card.width, card.height), fill=(255, 255, 255))  # clear the old round photo, keep the top bar

p = Image.open(PORTRAIT).convert("RGBA")
w, h = p.size
side = min(w, h)
left = (w - side) * 0.5
top = (h - side) * 0.12  # object-position: 50% 12%
p = p.resize((SIZE * S, SIZE * S), Image.LANCZOS, box=(left, top, left + side, top + side))
tile = Image.new("RGBA", p.size, BG + (255,))
tile.alpha_composite(p)

mask = Image.new("L", tile.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, tile.width - 1, tile.height - 1), radius=RADIUS * S, fill=255)
tile = tile.convert("RGB").resize((SIZE, SIZE), Image.LANCZOS)
mask = mask.resize((SIZE, SIZE), Image.LANCZOS)
card.paste(tile, (X, Y), mask)
card.save(OUT, optimize=True)
print(f"photo {SIZE}x{SIZE} at ({X},{Y}), radius {RADIUS}")
