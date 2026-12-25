"""Pictures for the rebuilt Chapter 1 (game-script-full.md §1.1-1.10).

Backgrounds and close views are the approved Gemini masters (assets/v3, see REVIEW-LOG.md) resized
to the stage. Everything the script needs exact is drawn here by code, so it can be checked and moved:
the watch dial at five past seven, the key lying on the splinter, the spider web, the footprints, the
two keyhole views, the things on the desk and floor in the room, and the case-file pictures cut from
those.

usage: python -I web-demo/tools/build_ch1_v2.py
then:  python -I web-demo/tools/build_desk_closeup.py   (the desk view uses the new watch)
"""
import math
import os
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.append(HERE)
from build_study_props import LETTER, SPILL, TRAY, cut, lay, place  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(HERE))
V3 = os.path.join(ROOT, 'assets', 'v3')
WEB = os.path.join(ROOT, 'web-demo', 'assets')
W, H = 1920, 1080
INK = (32, 20, 12)


def stage(path):
    return Image.open(os.path.join(V3, path)).convert('RGB').resize((W, H), Image.LANCZOS)


def save_jpg(im, name, quality=86):
    im.convert('RGB').save(os.path.join(WEB, name), 'JPEG', quality=quality, optimize=True, progressive=True)
    print(' ', name)


def save_png(im, name):
    im.save(os.path.join(WEB, name), optimize=True)
    print(' ', name)


def blank(size=(W, H)):
    return Image.new('RGBA', size, (0, 0, 0, 0))


def square(im, box, name):
    """A case-file picture cut from a larger view."""
    save_jpg(im.convert('RGB').crop(box).resize((720, 720), Image.LANCZOS), name, 88)


def smooth(points, n=60):
    """Catmull-Rom through the points."""
    pts = [points[0]] + points + [points[-1]]
    out = []
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = (np.array(pts[i + k], float) for k in (-1, 0, 1, 2))
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(tuple(0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t
                                    + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3)))
    out.append(points[-1])
    return out


# ---------------- the watch: five past seven ----------------

def watch():
    """Father's watch with the loose minute hand pushed on to I; the hour hand just short of VII."""
    path = os.path.join(V3, 'evidence', 'ev_watch.jpg')
    im = np.asarray(Image.open(path).convert('RGB').resize((720, 720), Image.LANCZOS)).copy()
    centre = (355, 410)
    # both old hands are the only near-black things inside this ring of the dial
    old = np.zeros(im.shape[:2], np.uint8)
    for quad in ([(222, 300), (262, 312), (368, 398), (350, 425), (245, 360)],
                 [(340, 400), (372, 420), (325, 505), (295, 515), (298, 480)]):
        cv2.fillPoly(old, [np.array(quad)], 255)
    dark = (im.astype(int).sum(axis=2) < 560).astype(np.uint8) * 255
    old = cv2.dilate(cv2.bitwise_and(old, dark), np.ones((9, 9), np.uint8))
    im = cv2.inpaint(im, old, 9, cv2.INPAINT_TELEA)
    soft = np.zeros(im.shape[:2], np.float32)
    cv2.fillPoly(soft, [np.array([(236, 318), (270, 318), (344, 374), (318, 396), (240, 362)])], 1.0)
    soft = cv2.GaussianBlur(soft, (0, 0), 3)[..., None]
    mirrored = np.roll(im[:, ::-1], 2 * centre[0] - (im.shape[1] - 1), axis=1)
    im = (im * (1 - soft) + mirrored * soft).astype(np.uint8)
    big = Image.fromarray(im).resize((2880, 2880), Image.LANCZOS)
    d = ImageDraw.Draw(big)

    def at(angle, r, side=0.0):
        a = math.radians(angle)
        return ((centre[0] + r * math.sin(a) + side * math.cos(a)) * 4,
                (centre[1] - r * math.cos(a) + side * math.sin(a)) * 4)

    def hand(angle, length, kink):
        stem = [at(angle, -12), at(angle, 34), at(angle + kink, length * 0.55), at(angle, length * 0.72)]
        d.line(stem, fill=INK, width=26, joint='curve')
        d.polygon([at(angle, length * 0.66), at(angle, length * 0.8, -11), at(angle, length),
                   at(angle, length * 0.8, 11)], fill=INK)

    hand(205, 104, 0)  # hour: still where it stopped, just short of VII
    hand(30, 132, 11)  # minute: bent, on I
    d.ellipse([(centre[0] - 12) * 4, (centre[1] - 12) * 4, (centre[0] + 12) * 4, (centre[1] + 12) * 4],
              fill=(150, 140, 128), outline=INK, width=10)
    save_jpg(big.resize((720, 720), Image.LANCZOS), 'ev_watch.jpg', 90)


# ---------------- the floor by the main door ----------------

def key_only(size):
    """The study key without the police tag."""
    im = Image.open(os.path.join(WEB, 'ev_key2.jpg')).convert('RGBA')
    mask = Image.new('L', im.size, 0)
    ImageDraw.Draw(mask).polygon(
        [(122, 190), (160, 130), (215, 117), (298, 135), (318, 178), (292, 195), (300, 235), (288, 262),
         (318, 285), (468, 450), (505, 462), (530, 455), (578, 505), (582, 535), (545, 550), (548, 596),
         (512, 608), (405, 478), (290, 325), (255, 288), (185, 285), (125, 235)], fill=255)
    rgb = np.asarray(im.convert('RGB')).astype(np.int16)
    paper = np.median(rgb[:10].reshape(-1, 3), axis=0)
    ink = (np.abs(rgb - paper).max(axis=2) > 40).astype(np.uint8)
    ink = cv2.morphologyEx(ink, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)) * 255
    alpha = np.minimum(ink, np.asarray(mask))
    im.putalpha(Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(1)))
    k = im.crop(im.getbbox())
    return k.resize((size, round(k.height * size / k.width)), Image.LANCZOS)


def splinter(length, width):
    """A sliver of pale wood torn from the frame, drawn along +x, centred."""
    s = 4
    w, h = length * s, width * s
    im = blank((w, h))
    d = ImageDraw.Draw(im)
    shape = [(0.00, 0.58), (0.12, 0.36), (0.21, 0.45), (0.34, 0.20), (0.56, 0.27), (0.74, 0.08),
             (0.79, 0.30), (1.00, 0.24), (0.88, 0.46), (0.95, 0.66), (0.68, 0.64), (0.50, 0.78),
             (0.31, 0.64), (0.10, 0.76), (0.15, 0.60)]
    pts = [(x * (w - 1), y * (h - 1) * 0.84) for x, y in shape]
    side = [(x, y + h * 0.15) for x, y in pts]
    d.polygon(side, fill=(120, 80, 46, 255), outline=INK + (255,))
    d.polygon(pts, fill=(196, 150, 98, 255))
    rng = np.random.default_rng(3)
    for _ in range(16):
        x0, y0 = rng.uniform(0.12, 0.7), rng.uniform(0.3, 0.55)
        x1 = x0 + rng.uniform(0.1, 0.28)
        tone = (226, 190, 138, 255) if rng.random() < 0.5 else (146, 100, 58, 255)
        d.line([(x0 * w, y0 * h), (x1 * w, (y0 - 0.06) * h)], fill=tone, width=s)
    d.line(pts + pts[:1], fill=INK + (255,), width=2 * s, joint='curve')
    return im.resize((length, width), Image.LANCZOS)


def shadow_of(layer, offset, blur, strength):
    out = blank(layer.size)
    dark = Image.new('RGBA', layer.size, (28, 14, 6, 0))
    dark.putalpha(layer.getchannel('A').point(lambda v: int(v * strength)))
    out.alpha_composite(dark, offset)
    return out.filter(ImageFilter.GaussianBlur(blur))


KEY_AT, SPLINTER_AT = (1128, 268), (1078, 282)  # beside the upper end of the scratch


def floor():
    base = stage('backgrounds/cu_v_floor.jpg')
    save_jpg(base, 'cu_floor.jpg')

    wood = blank()
    s = splinter(232, 40).rotate(14, expand=True, resample=Image.BICUBIC)
    wood.alpha_composite(s, (SPLINTER_AT[0] - s.width // 2, SPLINTER_AT[1] - s.height // 2))
    under = shadow_of(wood, (5, 7), 4, 0.6)
    under.alpha_composite(wood)
    save_png(under, 'cu_floor_splinter.png')

    key = blank()
    k = key_only(150).rotate(20, expand=True, resample=Image.BICUBIC)
    key.alpha_composite(k, (KEY_AT[0] - k.width // 2, KEY_AT[1] - k.height // 2))
    save_png(shadow_of(key, (6, 8), 4, 0.65), 'cu_floor_keyshadow.png')
    save_png(key, 'cu_floor_key.png')

    all_of_it = base.convert('RGBA')
    all_of_it.alpha_composite(under)
    all_of_it.alpha_composite(shadow_of(key, (6, 8), 4, 0.65))
    all_of_it.alpha_composite(key)
    square(base, (180, 0, 1220, 1040), 'ev_scratch.jpg')
    square(all_of_it, (930, 110, 1250, 430), 'ev_splinter.jpg')


def study_props():
    """What can be seen from the middle of the room: tray and letter on the desk; scratch, splinter and
    key by the door."""
    tea = blank()
    place(tea, lay(cut('tea', [TRAY, SPILL]), 104), 1315, 803)
    save_png(tea, 'prop_study_tea.png')
    letter = blank()
    place(letter, lay(cut('letter', [LETTER]), 92, turn=78, squash=0.46), 1425, 795)
    save_png(letter, 'prop_study_letter.png')

    floor_layer = blank()
    line = smooth([(96, 1036), (196, 1061), (305, 1056), (400, 1028), (458, 990), (490, 946)])
    big = blank((W * 2, H * 2))
    d = ImageDraw.Draw(big)
    rng = np.random.default_rng(9)
    for i in range(len(line) - 1):
        f = i / len(line)
        (x0, y0), (x1, y1) = line[i], line[i + 1]
        width = max(2, int(3 + 5 * math.sin(math.pi * f) + rng.uniform(-1.5, 1.5)))
        j = rng.uniform(-1.2, 1.2)
        if rng.random() < 0.95:  # a groove: dark where the wood is cut, a thin raw lip below it
            d.line([(x0 * 2, (y0 + j) * 2 + width), (x1 * 2, (y1 + j) * 2 + width)], fill=(190, 140, 90, 150), width=max(2, width // 2))
            d.line([(x0 * 2, (y0 + j) * 2), (x1 * 2, (y1 + j) * 2)], fill=(38, 18, 6, 215), width=width)
        if rng.random() < 0.2:
            sx, sy = x0 + rng.uniform(-8, 8), y0 + rng.uniform(-6, 6)
            d.line([(sx * 2, sy * 2), (sx * 2 + rng.uniform(-9, 9), sy * 2 + rng.uniform(-3, 3))], fill=(60, 32, 14, 170), width=2)
    floor_layer.alpha_composite(big.resize((W, H), Image.LANCZOS))
    s = splinter(96, 17).rotate(-28, expand=True, resample=Image.BICUBIC)
    place(floor_layer, s, 476, 985, shadow=0.5)
    k = lay(key_only(150), 88, turn=8, squash=0.7, shade=(1.0, 0.98, 0.92))
    place(floor_layer, k, 510, 996, shadow=0.7)
    save_png(floor_layer, 'prop_study_floor.png')
    print('  floor prop box', floor_layer.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox())


# ---------------- the side window: the web and the petal ----------------

def web_and_petal(bold=1.0, up=1):
    """The web over the shutter's free edge with the petal in it, in the measures of the first close view.
    up: draw it that many times larger, for a view that enlarges it (or the threads turn jagged)."""
    k = 2 * up
    web = blank((W * k, H * k))
    d = ImageDraw.Draw(web)
    hub = (662, 408)
    # anchors: on the free edge of the shutter (left of the joint) and on the fixed frame / wall
    ends = [(578, 300), (648, 262), (716, 288), (744, 372), (752, 462), (712, 548), (650, 574),
            (592, 530), (556, 456), (560, 374)]

    def toward(p, f):
        return (hub[0] + (p[0] - hub[0]) * f, hub[1] + (p[1] - hub[1]) * f)

    def seg(a, b, sag=0.0, alpha=215, width=3):
        mid = ((a[0] + b[0]) / 2 + (hub[0] - (a[0] + b[0]) / 2) * sag,
               (a[1] + b[1]) / 2 + (hub[1] - (a[1] + b[1]) / 2) * sag)
        pts = smooth([a, mid, b], 14)
        d.line([(x * k + 2 * up, y * k + 3 * up) for x, y in pts], fill=(40, 26, 16, 90), width=round(width * bold * up), joint='curve')
        d.line([(x * k, y * k) for x, y in pts], fill=(250, 248, 240, alpha), width=round(width * bold * up), joint='curve')

    for e in ends:
        seg(hub, e, width=3)
    for f in (0.2, 0.33, 0.46, 0.6, 0.75, 0.9):
        for i, e in enumerate(ends):
            seg(toward(e, f), toward(ends[(i + 1) % len(ends)], f), sag=0.14, alpha=190, width=2)
    layer = web.resize((W * up, H * up), Image.LANCZOS)

    # a dry bougainvillea bract caught in the middle
    petal = blank((160, 160))
    p = ImageDraw.Draw(petal)
    for angle in (-20, 100, 215):
        leaf = blank((160, 160))
        ld = ImageDraw.Draw(leaf)
        shape = smooth([(80, 80), (99, 56), (90, 30), (80, 18), (66, 34), (60, 58), (80, 80)], 12)
        ld.polygon(shape, fill=(158, 98, 90, 255))
        ld.line(shape, fill=INK + (255,), width=4)
        ld.line([(80, 76), (80, 30)], fill=(108, 68, 56, 255), width=3)
        petal.alpha_composite(leaf.rotate(angle, center=(80, 80), resample=Image.BICUBIC))
    p.ellipse([72, 72, 88, 88], fill=(148, 110, 62, 255), outline=INK + (255,))
    petal = petal.resize((66 * up, 66 * up), Image.LANCZOS)
    at = ((hub[0] - 33) * up, (hub[1] - 33) * up)
    layer.alpha_composite(shadow_of(petal, (3 * up, 5 * up), 3 * up, 0.5), at)
    layer.alpha_composite(petal, at)
    return layer


def warp(layer, m):
    """A clear layer moved by the matrix m, without dark edges."""
    a = np.asarray(layer).astype(np.float32)
    a[..., :3] *= a[..., 3:] / 255
    big = np.diag([2.0, 2.0, 1.0]) @ m
    a = cv2.warpPerspective(a, big, (W * 2, H * 2), flags=cv2.INTER_LINEAR)
    a = cv2.resize(a, (W, H), interpolation=cv2.INTER_AREA)
    a[..., :3] = a[..., :3] / np.maximum(a[..., 3:], 1) * 255
    return Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')


# The web, the prints and the smears are drawn with the kitchen on the left, then turned over: in the garden
# the kitchen is on the right (see fix_garden_side.py).

CLOSER = (474, 384, 624, 351)  # the close view of the window is this part of the garden picture (stage: x, y, w, h)


def side_window():
    """The close view: the garden picture's own framing, three times larger, so well, trellis, window and wing keep
    their distances. The web goes where the garden has it."""
    x, y, w, h = CLOSER
    web = warp(web_and_petal(1.3, up=2), np.diag([W / w, H / h, 1.]) @ np.float64([[1, 0, -x], [0, 1, -y], [0, 0, 1]])
               @ np.float64([[-1, 0, W], [0, 1, 0], [0, 0, 1]]) @ web_to_garden() @ np.diag([.5, .5, 1.]))
    print('  close web box', web.getbbox())
    master('_parts/side_window_no_web.jpg', 'backgrounds/cu_v_sidewindow.jpg', web)
    base = stage('backgrounds/cu_v_sidewindow.jpg').convert('RGBA')
    save_jpg(base, 'cu_sidewindow.jpg')
    a, b, c, d = web.getbbox()
    mx, my, half = (a + c) // 2, (b + d) // 2, max(c - a, d - b) // 2 + 20
    square(base, (mx - half, my - half, mx + half, my + half), 'ev_web.jpg')


# ---------------- footprints ----------------

def sole(length, toe_left):
    """One smooth rubber sole, toe pointing DOWN the picture: deep heel at the top, shallow toe."""
    s = 4
    w, h = int(length * 0.46) * s, length * s
    im = blank((w, h))
    d = ImageDraw.Draw(im)
    lean = (-0.05 if toe_left else 0.05) * w
    outline = smooth([(w * 0.50, h * 0.02), (w * 0.82, h * 0.09), (w * 0.80, h * 0.28), (w * 0.72, h * 0.46),
                      (w * 0.88 + lean, h * 0.68), (w * 0.84 + lean, h * 0.88), (w * 0.52 + lean, h * 0.98),
                      (w * 0.18 + lean, h * 0.88), (w * 0.12 + lean, h * 0.68), (w * 0.28, h * 0.46),
                      (w * 0.20, h * 0.28), (w * 0.18, h * 0.09), (w * 0.50, h * 0.02)], 10)
    d.polygon(outline, fill=(52, 34, 22, 165))  # the toe barely presses
    deep = blank((w, h))
    ImageDraw.Draw(deep).ellipse([w * 0.2, h * 0.04, w * 0.8, h * 0.33], fill=(26, 15, 9, 255))
    im.alpha_composite(deep.filter(ImageFilter.GaussianBlur(5 * s)))
    d.line(outline, fill=(24, 14, 8, 200), width=2 * s, joint='curve')
    out = np.asarray(im.resize((w // s, h // s), Image.LANCZOS)).astype(np.float32)
    rng = np.random.default_rng(length + int(toe_left))
    blot = cv2.GaussianBlur(rng.normal(0, 1, out.shape[:2]).astype(np.float32), (0, 0), 4)
    grit = cv2.GaussianBlur(rng.normal(0, 1, out.shape[:2]).astype(np.float32), (0, 0), 0.8)
    blot, grit = blot / blot.std(), grit / grit.std()
    out[..., :3] += (blot * 9 + grit * 7)[..., None]
    out[..., 3] *= np.clip(0.88 + blot * 0.09 + grit * 0.05, 0.55, 1.0)
    return Image.fromarray(out.clip(0, 255).astype(np.uint8), 'RGBA')


def fleck(d, x, y, r, rng):
    pts = [(x + math.cos(a) * r * rng.uniform(0.6, 1.3), y + math.sin(a) * r * rng.uniform(0.45, 0.9))
           for a in np.linspace(0, 2 * math.pi, 9)[:-1]]
    d.polygon(pts, fill=(44, 28, 17, 205))


# Straight down on the mud below the study window (cu_v_mud): brick ledge along the top, brick path along
# the bottom, the kitchen off to the left (turned over when it is laid on the picture). In walked order: backwards from the path up to the ledge.
PRINTS = [(1000, 868), (915, 773), (1002, 678), (913, 583), (1000, 488), (915, 393)]
SOLE = 160


def trail(k):
    """The prints and the mud thrown off them, as a clear layer, k times the stage size."""
    rng = np.random.default_rng(5)
    layer = blank((round(W * k), round(H * k)))
    for i, (x, y) in enumerate(PRINTS):
        x, y = x * k, y * k
        spray = blank(layer.size)
        d = ImageDraw.Draw(spray)
        for _ in range(22):  # thrown out behind the heel: up, towards the wall
            back, wide = rng.uniform(81, 117), rng.uniform(-26, 26)
            fleck(d, x + wide * k, y - back * k, rng.uniform(1.1, 3.0) * k, rng)
        if i + 1 < len(PRINTS):  # a few reach the place the next step will cover
            nx, ny = (v * k for v in PRINTS[i + 1])
            for f in np.linspace(0.55, 0.8, 5):
                fleck(d, x + (nx - x) * f + rng.uniform(-5, 5) * k, y + (ny - y) * f + rng.uniform(-5, 5) * k,
                      rng.uniform(1.7, 3.4) * k, rng)
        if i == 2:  # the fleck that shows the order: flattened half under the next sole
            fx, fy, rx, ry = 943 * k, 652 * k, 23 * k, 10 * k
            d.ellipse([fx - rx, fy - ry, fx + rx, fy + ry], fill=(40, 25, 15, 245))
            d.arc([fx - rx, fy - ry, fx + rx, fy + ry], 160, 300, fill=(204, 176, 138, 220), width=round(2.4 * k))
        layer.alpha_composite(spray)
        p = sole(round(SOLE * k), i % 2 == 1)
        at = (round(x - p.width / 2), round(y - p.height / 2))
        rim = Image.new('RGBA', p.size, (186, 160, 124, 0))
        rim.putalpha(p.getchannel('A').point(lambda v: int(v * 0.55)))
        layer.alpha_composite(rim, (at[0] + round(2 * k), at[1] + round(4 * k)))
        layer.alpha_composite(p, at)
    return layer


def ledge_smears(base, k):
    """Wet soles along the top of the ledge, toes to the kitchen (left), drier with every step."""
    rng = np.random.default_rng(11)
    for n, (x, y) in enumerate([(858, 243), (690, 229), (520, 244), (352, 230), (186, 243)]):
        p = sole(round(SOLE * k * 0.94), n % 2 == 1).rotate(-90, expand=True, resample=Image.BICUBIC)
        a = np.asarray(p).astype(np.float32).copy()
        blot = cv2.GaussianBlur(rng.normal(0, 1, a.shape[:2]).astype(np.float32), (0, 0), 7 * k)
        blot /= blot.std()
        a[..., :3] = (74, 50, 33)
        soft = cv2.GaussianBlur(a[..., 3], (0, 0), 2.5 * k)
        a[..., 3] = np.clip(soft * 1.8, 0, 235) * np.clip(0.7 + blot * 0.4, 0.1, 1) * (1, 0.76, 0.54, 0.36, 0.2)[n]
        p = Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')
        base.alpha_composite(p, (round(x * k - p.width / 2), round(y * k - p.height / 2)))


def back(points):
    """Stage points of the first garden picture (drawn with the kitchen on the left) in the present one: the camera
    stands further back, so that the upper floor shows (24 Dec 2026). On the stage: x -> 110 + .82 x, y -> 1080 - .82 (1080 - y)."""
    return np.float32([(W - (110 + .82 * (W - x)), H - .82 * (H - y)) for x, y in points])


def web_to_garden():
    # the shutter's two upright joints, top and bottom, as web_and_petal() draws for them and in v_garden (master pixels)
    close = np.float32([(928, 365), (928, 980), (512, 295), (512, 1020)]) / 1.4
    garden = back(np.float32([(1455, 452), (1455, 835), (1190, 452), (1190, 835)]) / 1.4)
    return cv2.getPerspectiveTransform(close, garden)


def garden_web():
    """The same web on the same window, seen from the garden. Bolder lines, or it is lost at this size."""
    layer = ImageOps.mirror(warp(web_and_petal(2.3), web_to_garden()))
    print('  garden web box', layer.getbbox())
    return layer


def footprints():
    k = 1.4  # the master's own size, so the case-file cut stays sharp
    marks = blank((round(W * k), round(H * k)))
    ledge_smears(marks, k)
    marks.alpha_composite(trail(k))
    base = Image.open(os.path.join(V3, 'backgrounds/cu_v_mud.jpg')).convert('RGBA')
    base.alpha_composite(ImageOps.mirror(marks))
    save_jpg(base.convert('RGB').resize((W, H), Image.LANCZOS), 'cu_prints.jpg')
    square(base, tuple(round(v * k) for v in (W - 1220, 176, W - 640, 756)), 'ev_footprints.jpg')


def garden_prints():
    """The very same trail laid on the garden's ground: four points of the mud strip, seen from above and
    on the stage in v_garden."""
    k = 2
    above = np.float32([(800, 296), (1100, 296), (1100, 957), (800, 957)]) * k
    garden = back([(861, 794), (1025, 794), (1037, 873), (849, 873)])
    m = cv2.getPerspectiveTransform(above, garden)
    layer = ImageOps.mirror(warp(trail(k), m))
    print('  garden prints box', layer.getchannel('A').point(lambda v: 255 if v > 60 else 0).getbbox())
    return layer


def master(bare, whole, *layers):
    """Paint the layers into the picture file itself, so that the window is never seen without its web."""
    im = Image.open(os.path.join(V3, bare)).convert('RGBA')
    for layer in layers:
        im.alpha_composite(layer.resize(im.size, Image.LANCZOS))
    im.convert('RGB').save(os.path.join(V3, whole), quality=95, subsampling=0)


def garden():
    master('_parts/garden_no_web.jpg', 'backgrounds/v_garden.jpg', garden_web(), garden_prints())


# ---------------- through the keyhole ----------------

def keyhole():
    room = stage('backgrounds/v_study.day.jpg')
    seen = room.crop((800, 240, 1520, 960)).resize((960, 960), Image.LANCZOS)
    inside = Image.new('RGB', (W, H), (8, 6, 4))
    inside.paste(seen, (480, 60))
    s = 2
    hole = Image.new('L', (W * s, H * s), 0)
    d = ImageDraw.Draw(hole)
    d.ellipse([(960 - 480) * s, (540 - 480) * s, (960 + 480) * s, (540 + 480) * s], fill=255)
    hole = hole.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(40))
    plate = Image.new('RGB', (W, H), (8, 6, 4))
    view = Image.composite(inside, plate, hole)
    # the shape of an old lock: round above, flaring below
    shape = Image.new('L', (W * s, H * s), 0)
    d = ImageDraw.Draw(shape)
    d.ellipse([(960 - 500) * s, (-10) * s, (960 + 500) * s, 990 * s], fill=255)
    d.polygon([(640 * s, 700 * s), (1280 * s, 700 * s), (1500 * s, H * s), (420 * s, H * s)], fill=255)
    shape = shape.resize((W, H), Image.LANCZOS)
    brass = Image.new('RGB', (W, H), (8, 6, 4))
    empty = Image.composite(view, brass, shape)
    rim = shape.filter(ImageFilter.MaxFilter(15))
    ring = Image.fromarray(np.clip(np.asarray(rim).astype(int) - np.asarray(shape), 0, 255).astype(np.uint8))
    empty.paste((120, 92, 44), (0, 0), ring)
    save_jpg(empty, 'kh_empty.jpg')
    shut = Image.new('RGB', (W, H), (8, 6, 4))
    shut.paste((120, 92, 44), (0, 0), ring)
    save_jpg(shut, 'kh_key.jpg')
    for name in ('kh_empty', 'kh_key'):
        im = Image.open(os.path.join(WEB, name + '.jpg'))
        square(im, (420, 0, 1500, 1080), name.replace('kh_', 'ev_keyhole_') + '.jpg')


def main():
    garden()
    save_jpg(stage('backgrounds/v_study.day.jpg'), 'bg_v_study.jpg', 84)
    save_jpg(stage('backgrounds/v_corridor.jpg'), 'bg_v_corridor.jpg', 84)
    save_jpg(stage('backgrounds/v_garden.jpg'), 'bg_v_garden.jpg', 84)
    save_jpg(stage('cg/cg_1_arrival.jpg'), 'cg_1_arrival.jpg', 84)
    for name in ('hinge', 'ledger', 'well'):  # the window catch: build_latch_scene.py
        save_jpg(stage(f'backgrounds/cu_v_{name}.jpg'), f'cu_{name}.jpg')
    square(stage('backgrounds/cu_v_well.jpg'), (470, 270, 1150, 950), 'ev_well.jpg')
    hinge = stage('backgrounds/cu_v_hinge.jpg')
    square(hinge, (0, 62, 955, 1017), 'ev_hinge.jpg')
    square(hinge, (965, 125, 1920, 1080), 'ev_corner.jpg')
    square(stage('backgrounds/v_study.day.jpg'), (1085, 560, 1265, 740), 'ev_bolt.jpg')
    watch()
    floor()
    study_props()
    side_window()
    footprints()
    keyhole()


if __name__ == '__main__':
    main()
