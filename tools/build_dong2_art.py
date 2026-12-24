"""Dong's dialogue portraits and end-card bust from the new masters (dong2.portrait.*.jpg).

usage: python web-demo/tools/build_dong2_art.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'assets' / 'v3' / 'characters' / 'dong'
OUT = ROOT / 'web-demo' / 'assets'
FACE = (247, 130, 1336, 1730)  # same crop for every mood, so the head never jumps between lines
BUST = (62, 40, 1666, 2264)


def cut(mood, box, name):
    p = SRC / f'dong2.portrait.{mood}.jpg'
    if not p.exists():
        print('missing', p.name); return
    im = Image.open(p).convert('RGB').crop(box)
    im = im.resize((round(im.width * 520 / im.height), 520), Image.LANCZOS)
    im.convert('RGBA').save(OUT / name, optimize=True)
    print(name, im.size)


for m in ('neutral', 'smile', 'angry', 'sad', 'surprised', 'thinking'):
    cut(m, FACE, f'dong_{m}.png')
cut('neutral', BUST, 'dong_bust.png')
