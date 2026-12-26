"""The four frames of Cu Bi shining Đông's shoes -> web-demo/assets/cg_shine_*.jpg.

All frames get the same treatment, so nothing jumps when they change:
- everything outside Cu Bi (and Đông's face) is taken from work1, so only what should move moves;
- the awning takes the faded wine red and cream of the street painting;
- the picture moves up by LIFT, so the shoe stays above the dialogue box; the strip this opens at
  the foot is more of the same wet pavement, almost all of it under the box.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
CG, OUT = ROOT / "assets/v3/cg", ROOT / "web-demo/assets"
W, H, LIFT = 1920, 1080, 112
# stage pixels, before the lift
BOY = [(440, 395), (640, 360), (870, 385), (945, 500), (1010, 720), (1090, 760), (1090, 935), (900, 935), (760, 1050), (540, 1050), (440, 960)]
FACE = [(1150, 110), (1360, 110), (1360, 350), (1150, 350)]
AWNING = [(370, 0), (900, 0), (955, 90), (950, 170), (640, 235), (366, 235)]


def poly(pts, blur):
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).polygon(pts, fill=255)
    return m.filter(ImageFilter.GaussianBlur(blur))


def load(name):
    return Image.open(CG / f"p_shine_{name}.jpg").convert("RGB").resize((W, H), Image.LANCZOS)


base = load("work1")
move = Image.fromarray(np.maximum(np.asarray(poly(BOY, 6)), np.asarray(poly(FACE, 6))))
awn = np.asarray(poly(AWNING, 3), float)[..., None] / 255
for name in ("work1", "work2", "talk", "scared"):
    im = np.asarray(Image.composite(load(name), base, move), float)
    r, g, b = im[..., :1], im[..., 1:2], im[..., 2:]
    red = np.clip((r - (g + b) / 2 - 30) / 40, 0, 1)
    lum = im.mean(-1, keepdims=True)
    faded = lum + (im - lum) * .62
    faded = faded * (red * np.array([.66, .62, .66]) + (1 - red) * np.array([.86, .87, .80]))
    im = im * (1 - awn) + faded * awn
    out = np.empty_like(im)
    out[: H - LIFT] = im[LIFT:]
    foot = Image.fromarray(np.uint8(np.clip(im[H - 24:], 0, 255))).resize((W, LIFT), Image.BICUBIC)  # bare stone only
    out[H - LIFT:] = np.asarray(foot, float)[::-1]
    Image.fromarray(np.uint8(np.clip(out, 0, 255))).save(OUT / f"cg_shine_{name}.jpg", quality=86, optimize=True, progressive=True)
