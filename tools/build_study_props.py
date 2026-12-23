"""The things to find in Father's study and the back garden (Ch1 1.5 / 1.7), as cut-out layers.

The desk and floor items are cut from the approved case-file pictures (ev_*.jpg), so what lies in
the room is what turns up in the case file. The footprints are drawn here to the script: very short
strides, deep heels, shallow toes, mud kicked out behind the heel, rubber soles, toes pointing out
to the garden. Small things are drawn a little larger than life so they can be seen.

Output  web-demo/assets/prop_study_<name>.png, prop_garden_prints.png   (full 1920x1080 stage layers)
        assets/v3/layers/bg.<bg>.prop.<name>.png                        (masters, offset in layers.json)
Prints each item's stage box; the hotspots in chapter1.js are drawn around these.

usage: python -I web-demo/tools/build_study_props.py
"""
import json
import math
import os
import re
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V3, WEB = os.path.join(ROOT, 'assets', 'v3'), os.path.join(ROOT, 'web-demo', 'assets')
STAGE = (1920, 1080)
MASTER = 1.4  # v3 backgrounds are 2688x1512

# outlines in ev_*.jpg pixels, where the picture has more than the thing itself in it
TRAY = [(117, 297), (345, 221), (352, 200), (375, 186), (415, 182), (465, 188), (492, 205), (497, 220),
        (515, 218), (531, 233), (531, 252), (518, 268), (503, 276), (604, 282), (603, 320), (318, 449),
        (119, 337)]
SPILL = [(366, 432), (388, 416), (430, 398), (466, 400), (482, 417), (510, 440), (506, 486), (496, 486),
         (492, 455), (470, 442), (420, 447), (374, 442)]
LETTER = [(112, 98), (536, 47), (609, 621), (181, 675)]


def cut(name, outlines=None, thr=42):
    """The thing alone, RGBA, cropped to its own box."""
    im = Image.open(os.path.join(WEB, f'ev_{name}.jpg')).convert('RGB')
    a = np.asarray(im).astype(np.int16)
    if outlines:
        m = Image.new('L', im.size, 0)
        for poly in outlines:
            ImageDraw.Draw(m).polygon(poly, fill=255)
        mask = np.asarray(m)
    else:
        paper = np.median(np.concatenate([a[:8].reshape(-1, 3), a[-8:].reshape(-1, 3)]), axis=0)
        mask = (np.abs(a - paper).max(axis=2) > thr).astype(np.uint8)
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
        found, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        mask = np.zeros_like(mask)
        cv2.drawContours(mask, [c for c in found if cv2.contourArea(c) > 900], -1, 255, -1)
    out = im.convert('RGBA')
    out.putalpha(Image.fromarray(mask).filter(ImageFilter.GaussianBlur(1)))
    out.info['box'] = out.getbbox()  # where the cut sits in its picture
    return out.crop(out.info['box'])


def lay(thing, width, turn=0, squash=1.0, shade=(0.9, 0.87, 0.82)):
    """Turn it, lay it flat (seen at a low angle), size it and put it in the room's light."""
    t = thing.rotate(turn, expand=True, resample=Image.BICUBIC)
    t = t.crop(t.getbbox())
    height = max(1, round(t.height * squash * width / t.width))
    t = t.resize((width, height), Image.LANCZOS)
    a = np.asarray(t).astype(np.float32)
    a[..., :3] *= shade
    return Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')


def place(layer, thing, cx, bottom, shadow=0.45):
    x, y = round(cx - thing.width / 2), round(bottom - thing.height)
    if shadow:
        s = Image.new('RGBA', STAGE, (0, 0, 0, 0))
        dark = Image.new('RGBA', thing.size, (30, 16, 8, 0))
        dark.putalpha(thing.getchannel('A').point(lambda v: int(v * shadow)))
        s.alpha_composite(dark, (x + 3, y + 4))
        layer.alpha_composite(s.filter(ImageFilter.GaussianBlur(2)))
    layer.alpha_composite(thing, (x, y))


def blank():
    return Image.new('RGBA', STAGE, (0, 0, 0, 0))


def study():
    out = {}

    out['tea'] = blank()
    place(out['tea'], lay(cut('tea', [TRAY, SPILL]), 102), 1074, 810)

    out['ash'] = blank()  # the burnt scrap, standing up out of the ashtray that is in the picture
    place(out['ash'], lay(cut('scrap'), 42, turn=70, squash=0.62), 1157, 776, shadow=0.35)
    flakes = ImageDraw.Draw(out['ash'])
    for x, y, r in [(1137, 776, 3), (1146, 779, 2), (1170, 777, 3), (1178, 772, 2), (1197, 789, 2), (1110, 791, 2)]:
        flakes.ellipse([x - r, y - r * 0.6, x + r, y + r * 0.6], fill=(52, 38, 30, 235))

    out['watch'] = blank()
    place(out['watch'], lay(cut('watch'), 82, turn=35, squash=0.64), 1256, 802)

    out['letter'] = blank()
    place(out['letter'], lay(cut('letter', [LETTER]), 108, turn=78, squash=0.46), 1398, 797)

    out['envelope'] = blank()  # a corner of it caught in the middle drawer, so it can be seen
    env = lay(cut('envelope'), 66, turn=-9, shade=(0.96, 0.93, 0.88))
    env = env.crop((0, 0, env.width, 22))
    place(out['envelope'], env, 1384, 828, shadow=0.55)
    ImageDraw.Draw(out['envelope']).line([(1353, 829), (1420, 829)], fill=(45, 22, 10, 225), width=2)

    out['key'] = blank()
    scratch = blank()
    d = ImageDraw.Draw(scratch)
    pts = [(392, 938), (414, 955), (431, 972), (452, 990), (466, 1004)]
    d.line([(x, y + 2) for x, y in pts], fill=(60, 32, 14, 190), width=3)
    d.line(pts, fill=(236, 204, 160, 235), width=2)
    out['key'].alpha_composite(scratch.filter(ImageFilter.GaussianBlur(0.6)))
    place(out['key'], lay(cut('key2'), 118, turn=180, squash=0.55), 516, 1040, shadow=0.55)
    return out


def shoe(toe_left):
    """One rubber sole print, toe pointing up in its own picture, at 4x size."""
    w, h = 112, 256
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    lean = -7 if toe_left else 7
    d.ellipse([16 + lean, 8, 96 + lean, 128], fill=(30, 20, 13, 165), outline=(18, 11, 6, 200), width=6)  # shallow toe
    d.polygon([(20, 82), (92, 82), (80, 150), (34, 150)], fill=(30, 20, 13, 140))
    d.ellipse([22, 160, 90, 250], fill=(20, 13, 8, 225))  # deep heel
    for y in (44, 72, 100):  # the ribs of a rubber sole
        d.line([(30 + lean, y), (56 + lean, y + 13), (82 + lean, y)], fill=(168, 142, 112, 225), width=10, joint='curve')
    return im.filter(ImageFilter.GaussianBlur(2))


def dry_mud(rng):
    """The strip under the eaves the rain did not reach: the water goes, the painted grit stays."""
    mask = Image.new('L', STAGE, 0)
    ImageDraw.Draw(mask).polygon([(262, 904), (340, 892), (420, 940), (515, 1000), (556, 1055), (505, 1080),
                                  (400, 1080), (300, 1025), (240, 980), (238, 932)], fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(9))
    bg = np.asarray(Image.open(os.path.join(WEB, 'bg_v_garden.jpg')).convert('RGB')).astype(np.float32)
    near = bg[880:960, 160:300].reshape(-1, 3)  # bare wet earth beside the pot
    mud = np.median(near[near[:, 0] >= near[:, 1]], axis=0)
    soft = cv2.GaussianBlur(bg, (0, 0), 9)
    detail = bg - soft
    detail = np.where(detail > 0, detail * 0.18, detail * 0.8)  # dull the glints, keep the ink strokes
    grain = cv2.GaussianBlur(rng.normal(0, 1, (STAGE[1], STAGE[0])).astype(np.float32), (0, 0), 1.6)
    blot = cv2.GaussianBlur(rng.normal(0, 1, (STAGE[1], STAGE[0])).astype(np.float32), (0, 0), 7)
    shade = (soft - soft[mask.size[1] - 120, 420]).mean(axis=2) * 0.08
    earth = mud + detail + (grain * 11 + blot * 62 + shade)[..., None]
    patch = Image.fromarray(earth.clip(0, 255).astype(np.uint8), 'RGB').convert('RGBA')
    patch.putalpha(mask)
    return patch


def garden():
    rng = np.random.default_rng(7)
    layer = blank()
    layer.alpha_composite(dry_mud(rng))
    start, end = (312, 914), (474, 1050)  # from the kitchen step out into the garden
    heading = math.atan2(end[1] - start[1], end[0] - start[0])
    turn = -90 - math.degrees(heading)  # PIL turns anticlockwise; the print's toe starts pointing up
    across = (-math.sin(heading), math.cos(heading))
    mud = ImageDraw.Draw(layer)
    for i in range(6):
        f = i / 5
        side = 1 if i % 2 else -1
        x = start[0] + (end[0] - start[0]) * f + across[0] * 16 * side
        y = start[1] + (end[1] - start[1]) * f + across[1] * 16 * side
        size = 0.92 + 0.2 * f  # nearer is larger
        p = shoe(side < 0).rotate(turn + rng.uniform(-6, 6), expand=True, resample=Image.BICUBIC)
        p = p.resize((round(p.width * size / 4), round(p.height * size * 0.82 / 4)), Image.LANCZOS)
        rim = Image.new('RGBA', p.size, (168, 140, 108, 0))
        rim.putalpha(p.getchannel('A').point(lambda v: int(v * 0.45)))
        at = (round(x - p.width / 2), round(y - p.height / 2))
        layer.alpha_composite(rim, (at[0] + 1, at[1] + 2))  # the wet lower edge catches the light
        layer.alpha_composite(p, at)
        for _ in range(7):  # mud thrown out behind the heel
            back = rng.uniform(33, 50) * size
            wide = rng.uniform(-12, 12)
            sx = x - math.cos(heading) * back + across[0] * wide
            sy = y - math.sin(heading) * back + across[1] * wide
            r = rng.uniform(0.8, 2.3)
            mud.ellipse([sx - r, sy - r * 0.65, sx + r, sy + r * 0.65], fill=(30, 20, 12, 200))
    return {'prints': layer}


def main():
    manifest = os.path.join(V3, 'layers', 'layers.json')
    with open(manifest, encoding='utf-8') as fh:
        text = fh.read()
    added = {}
    for bg, source, items, web in (
            ('v_study', 'backgrounds/v_study.morning_after.jpg', study(), 'prop_study_{}.png'),
            ('v_garden', 'backgrounds/v_garden.jpg', garden(), 'prop_garden_{}.png')):
        for name, layer in items.items():
            layer.save(os.path.join(WEB, web.format(name)))
            box = layer.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()
            print(f'{bg}.{name}: x {box[0]} y {box[1]} w {box[2] - box[0]} h {box[3] - box[1]}')
            big = layer.resize((round(STAGE[0] * MASTER), round(STAGE[1] * MASTER)), Image.LANCZOS)
            bbox = big.getbbox()
            key = f'bg.{bg}.prop.{name}'
            big.crop(bbox).save(os.path.join(V3, 'layers', key + '.png'))
            added[key] = {'file': key + '.png', 'source': source, 'offset': [bbox[0], bbox[1]],
                           'contents': f'{name}: something to find, drawn over the background (Ch1)'}
    known = json.loads(text)
    for key, entry in added.items():  # a layer that moved: only its offset changes
        if key in known:
            text = re.sub(r'("%s": \{[^}]*?"offset": )\[\d+, \d+\]' % re.escape(key),
                          lambda m: m.group(1) + json.dumps(entry['offset']), text)
    new = {k: v for k, v in added.items() if k not in known}
    body = text.rstrip()[:-1].rstrip()
    extra = ''.join(f',\n {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in new.items())
    with open(manifest, 'w', encoding='utf-8') as fh:
        fh.write(body + extra + '\n}\n')


if __name__ == '__main__':
    main()
