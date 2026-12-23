"""The close view of Father's desk (Ch1 1.5): the desk top seen from above with everything on it.

The things are cut from the case-file pictures (as tools/build_study_props.py does for the room), so
what lies on the desk is what turns up in the case file. The wood, blotter, ashtray and open drawer
are painted here.

Output  web-demo/assets/closeup_desk.jpg   (1920x1080)
Prints each item's stage box (chapter1.js draws its hotspots around these, DESK_SPOTS) and, for
each paper, the transform from its picture to the desk (DESK_PAPERS, which lays the writing on it).

usage: python -I web-demo/tools/build_desk_closeup.py
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.append(HERE)
from build_study_props import LETTER, SPILL, TRAY, WEB, cut  # noqa: E402

W, H = 1920, 1080
EDGE = 812  # the desk's front edge: below it, the floor and the drawer pulled out
INK = (43, 24, 14)
rng = np.random.default_rng(11)


def noise(sx, sy, w=W, h=H):
    n = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), sigmaX=sx, sigmaY=sy)
    return n / n.std()


def wood(base, w=W, h=H, grain=1.0):
    """Painted wood: long grain streaks, soft watercolour blooms, a little paper tooth."""
    tone = noise(90, 2.4, w, h) * 9 * grain + noise(30, 0.9, w, h) * 5 * grain + noise(60, 45, w, h) * 7 + noise(0.7, 0.7, w, h) * 2.4
    out = np.array(base, np.float32) + tone[..., None] * np.array([1.0, 0.82, 0.62], np.float32)
    return Image.fromarray(out.clip(0, 255).astype(np.uint8), 'RGB').convert('RGBA')


def shadow(canvas, shape_alpha, at, blur, strength, offset):
    """A soft shadow of `shape_alpha` (an L image) placed at `at`, the light coming from the right."""
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    dark = Image.new('RGBA', shape_alpha.size, (26, 12, 4, 0))
    dark.putalpha(shape_alpha.point(lambda v: int(v * strength)))
    layer.alpha_composite(dark, (at[0] + offset[0], at[1] + offset[1]))
    canvas.alpha_composite(layer.filter(ImageFilter.GaussianBlur(blur)))


def lay(canvas, thing, cx, cy, width, turn=0, shade=(0.96, 0.92, 0.85)):
    """Lay an item on the desk, centred at (cx, cy); returns its stage box and the SVG matrix that
    takes a point on its ev_*.jpg picture to the same point on the desk."""
    t = thing.rotate(turn, expand=True, resample=Image.BICUBIC)
    turned, trim = t.size, t.getbbox()
    t = t.crop(trim)
    s = width / t.width
    t = t.resize((width, round(t.height * width / t.width)), Image.LANCZOS)
    a = np.asarray(t).astype(np.float32)
    a[..., :3] *= shade
    t = Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')
    at = (round(cx - t.width / 2), round(cy - t.height / 2))
    shadow(canvas, t.getchannel('A'), at, 9, 0.55, (-12, 14))
    canvas.alpha_composite(t, at)
    cos, sin = s * np.cos(np.radians(turn)), s * np.sin(np.radians(turn))
    box = thing.info['box']
    px, py = box[0] + thing.width / 2, box[1] + thing.height / 2  # the turn's centre, on the picture
    e = at[0] + s * (turned[0] / 2 - trim[0]) - (cos * px + sin * py)
    f = at[1] + s * (turned[1] / 2 - trim[1]) - (cos * py - sin * px)
    matrix = f'matrix({cos:.4f} {-sin:.4f} {sin:.4f} {cos:.4f} {e:.1f} {f:.1f})'
    return (at[0], at[1], t.width, t.height), matrix


def desk():
    im = wood((126, 80, 46))
    d = ImageDraw.Draw(im)
    # the moulded rim round the top, and the front edge
    d.rectangle([26, 22, W - 27, EDGE - 22], outline=INK + (210,), width=3)
    d.rectangle([36, 32, W - 37, EDGE - 32], outline=(188, 130, 82, 120), width=3)
    front = wood((86, 50, 28), W, 34)
    im.alpha_composite(front, (0, EDGE))
    d.line([(0, EDGE), (W, EDGE)], fill=(205, 148, 96, 255), width=3)
    d.line([(0, EDGE + 34), (W, EDGE + 34)], fill=INK + (255,), width=5)
    # the floor below
    floor = wood((96, 66, 43), W, H - EDGE - 37, grain=1.4)
    im.alpha_composite(floor, (0, EDGE + 37))
    for y in range(EDGE + 112, H, 96):
        d.line([(0, y), (W, y)], fill=INK + (170,), width=3)
    under = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(under).rectangle([0, EDGE + 37, W, EDGE + 110], fill=(20, 9, 3, 150))
    im.alpha_composite(under.filter(ImageFilter.GaussianBlur(30)))
    return im


def blotter(im):
    box = [690, 92, 1440, 740]
    shadow(im, Image.new('L', (box[2] - box[0], box[3] - box[1]), 255), (box[0], box[1]), 6, 0.45, (-7, 9))
    pad = wood((58, 82, 66), box[2] - box[0], box[3] - box[1], grain=0.15)
    d = ImageDraw.Draw(pad)
    d.rectangle([0, 0, pad.width - 1, pad.height - 1], outline=INK + (255,), width=4)
    d.rectangle([18, 18, pad.width - 19, pad.height - 19], outline=(176, 148, 92, 190), width=2)
    for x, y in [(0, 0), (pad.width, 0), (0, pad.height), (pad.width, pad.height)]:  # leather corners
        sx, sy = (1 if x == 0 else -1), (1 if y == 0 else -1)
        d.polygon([(x, y), (x + sx * 74, y), (x, y + sy * 74)], fill=(84, 48, 28, 255), outline=INK + (255,))
    im.alpha_composite(pad, (box[0], box[1]))


def evidence_box(im):
    """The box Vasseur brought the watch in, lid off: card sides, a cloth lining, a sealed tag."""
    x0, y0, x1, y1 = 706, 118, 1024, 548
    shadow(im, Image.new('L', (x1 - x0, y1 - y0), 255), (x0, y0), 10, 0.6, (-12, 16))
    im.alpha_composite(wood((168, 130, 88), x1 - x0, y1 - y0, grain=0.2), (x0, y0))
    d = ImageDraw.Draw(im)
    d.rectangle([x0, y0, x1, y1], outline=INK + (255,), width=5)
    im.alpha_composite(wood((190, 176, 146), x1 - x0 - 36, y1 - y0 - 36, grain=0.1), (x0 + 18, y0 + 18))
    d.rectangle([x0 + 18, y0 + 18, x1 - 18, y1 - 18], outline=INK + (220,), width=3)
    d.line([(x0 + 40, y1 - 8), (x0 - 4, y1 + 46)], fill=(96, 70, 46, 255), width=4)  # the tag's string
    tag = [(x0 - 58, y1 + 40), (x0 + 6, y1 + 30), (x0 + 30, y1 + 108), (x0 - 40, y1 + 118)]
    d.polygon(tag, fill=(222, 208, 176, 255), outline=INK + (255,))
    d.ellipse([x0 - 30, y1 + 68, x0 - 2, y1 + 96], fill=(150, 44, 34, 255), outline=INK + (255,), width=3)


def inkwell(im):
    d = ImageDraw.Draw(im)
    shadow(im, ellipse_alpha(120, 116), (1500, 644), 8, 0.55, (-14, 16))
    d.ellipse([1500, 644, 1620, 760], fill=(150, 170, 172, 255), outline=INK + (255,), width=4)
    d.ellipse([1524, 668, 1596, 736], fill=(24, 30, 44, 255), outline=INK + (255,), width=3)
    d.arc([1512, 656, 1608, 748], 290, 350, fill=(235, 242, 240, 230), width=5)
    d.line([(1566, 700), (1735, 560)], fill=INK + (255,), width=13)  # the pen left in it
    d.line([(1566, 700), (1735, 560)], fill=(120, 72, 40, 255), width=7)


def ellipse_alpha(w, h):
    a = Image.new('L', (w, h), 0)
    ImageDraw.Draw(a).ellipse([0, 0, w - 1, h - 1], fill=255)
    return a


def ashtray(im, cx, cy):
    """A brass dish seen from above, with ash in the bottom; returns its box."""
    w, h = 380, 344
    x, y = cx - w // 2, cy - h // 2
    shadow(im, ellipse_alpha(w, h), (x, y), 10, 0.6, (-14, 18))
    d = ImageDraw.Draw(im)
    d.ellipse([x, y, x + w, y + h], fill=(176, 132, 56, 255), outline=INK + (255,), width=5)
    d.ellipse([x + 16, y + 14, x + w - 16, y + h - 14], outline=(236, 204, 120, 255), width=8)
    d.ellipse([x + 44, y + 40, x + w - 44, y + h - 40], fill=(112, 82, 40, 255), outline=INK + (255,), width=4)
    for ang in (35, 145, 270):  # rests for a cigar
        ex = cx + (w / 2 - 24) * np.cos(np.radians(ang))
        ey = cy + (h / 2 - 22) * np.sin(np.radians(ang))
        d.ellipse([ex - 17, ey - 17, ex + 17, ey + 17], fill=(122, 90, 44, 255), outline=INK + (255,), width=3)
    for _ in range(520):  # grey ash
        r, a = rng.uniform(0, 1) ** 0.5, rng.uniform(0, 2 * np.pi)
        px, py, s = cx + r * 126 * np.cos(a), cy + r * 112 * np.sin(a), rng.uniform(0.8, 3.2)
        g = int(rng.uniform(70, 165))
        d.ellipse([px - s, py - s * 0.7, px + s, py + s * 0.7], fill=(g, g - 6, g - 14, 170))
    return (x, y, w, h)


def drawer(im):
    """The middle drawer pulled out over the floor, seen from above; returns its box."""
    x0, y0, x1, y1 = 96, EDGE + 8, 576, 1052
    shadow(im, Image.new('L', (x1 - x0, y1 - y0), 255), (x0, y0), 14, 0.6, (-10, 18))
    im.alpha_composite(wood((138, 92, 54), x1 - x0, y1 - y0), (x0, y0))
    d = ImageDraw.Draw(im)
    d.rectangle([x0, y0, x1, y1], outline=INK + (255,), width=5)
    im.alpha_composite(wood((72, 42, 24), x1 - x0 - 56, y1 - y0 - 66), (x0 + 28, y0 + 10))
    d.rectangle([x0 + 28, y0 + 10, x1 - 28, y1 - 56], outline=INK + (255,), width=4)
    d.line([(x0 + 4, y1 - 46), (x1 - 4, y1 - 46)], fill=(205, 148, 96, 220), width=3)
    cx = (x0 + x1) // 2
    d.ellipse([cx - 24, y1 - 38, cx + 24, y1 - 4], fill=(190, 146, 62, 255), outline=INK + (255,), width=4)
    d.arc([cx - 16, y1 - 32, cx + 16, y1 - 10], 200, 300, fill=(250, 226, 150, 255), width=4)
    return (x0, y0, x1 - x0, y1 - y0)


def main():
    im = desk()
    blotter(im)
    inkwell(im)
    boxes, papers = {}, {}
    boxes['tea'], _ = lay(im, cut('tea', [TRAY, SPILL]), 350, 318, 520)
    evidence_box(im)
    boxes['watch'], _ = lay(im, cut('watch', thr=62), 862, 330, 262, turn=6)
    boxes['letter'], papers['letter'] = lay(im, cut('letter', [LETTER]), 1222, 410, 340, turn=7)
    boxes['ash'] = ashtray(im, 1660, 300)
    _, papers['scrap'] = lay(im, cut('scrap'), 1662, 298, 230, turn=12)
    boxes['drawer'] = drawer(im)
    _, papers['envelope'] = lay(im, cut('envelope', thr=58), 336, EDGE + 100, 244, turn=-4, shade=(0.9, 0.86, 0.78))
    # warm light from the window on the right, darker toward the far corner
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    light = 1.06 - 0.30 * np.hypot((xx - W * 0.66) / W, (yy - H * 0.36) / H) ** 1.4
    out = np.asarray(im.convert('RGB')).astype(np.float32) * light[..., None]
    Image.fromarray(out.clip(0, 255).astype(np.uint8)).save(os.path.join(WEB, 'closeup_desk.jpg'), quality=92)
    for name, box in boxes.items():
        print(f'{name}: x {box[0]} y {box[1]} w {box[2]} h {box[3]}')
    for name, matrix in papers.items():
        print(f'["{name}", "{matrix}"],')


if __name__ == '__main__':
    main()
