"""Gera as imagens WebP (e a imagem de compartilhamento) a partir de /source-images.

Uso:  python tools/optimize-images.py
Saída: src/assets/img/<nome>.webp  e  <nome>-sm.webp (640) e <nome>-md.webp (1024)  +  og-cora.jpg
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "source-images"
OUT = ROOT / "src" / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)

MAX_W = 1600
SM_W = 640
MD_W = 1024
QUALITY = 76

for f in sorted(SRC.glob("*.jpg")):
    im = Image.open(f).convert("RGB")
    w, h = im.size
    big = im if w <= MAX_W else im.resize((MAX_W, round(h * MAX_W / w)), Image.LANCZOS)
    big.save(OUT / f"{f.stem}.webp", "WEBP", quality=QUALITY, method=6)
    if w > MD_W + 100:
        md = im.resize((MD_W, round(h * MD_W / w)), Image.LANCZOS)
        md.save(OUT / f"{f.stem}-md.webp", "WEBP", quality=QUALITY, method=6)
    sm = im.resize((SM_W, round(h * SM_W / w)), Image.LANCZOS)
    sm.save(OUT / f"{f.stem}-sm.webp", "WEBP", quality=QUALITY - 4, method=6)
    print(f.stem, big.size, "+ sm", sm.size)

# Imagem Open Graph 1200x630 (recorte central da fachada)
fa = Image.open(SRC / "fachada.jpg").convert("RGB")
w, h = fa.size
ch = round(w * 630 / 1200)
top = max(0, round((h - ch) * 0.42))
og = fa.crop((0, top, w, top + ch)).resize((1200, 630), Image.LANCZOS)
og.save(OUT / "og-cora.jpg", "JPEG", quality=84, optimize=True)
print("og-cora.jpg", og.size)
