"""Lemaire's fish plate after its fall from the third-floor railing, cut from the approved whole plate
(assets/v3/evidence/ev_fish_whole.jpg, 2048 px), so the china and the fish stay the same drawing.

  one piece of the rim + the fish head   -> what lands on Madame Duval's balcony
  the other pieces                       -> scattered on the street under the balconies

Output  assets/v3/evidence/ev_fish.jpg + web-demo/assets/ev_fish.jpg   (case file)
        assets/v3/layers/bg.duval_balcony.prop.shard.png + web-demo/assets/prop_balcony_shard.png
        assets/v3/layers/bg.street.prop.shards.png + web-demo/assets/prop_street_shards.png
usage: python web-demo/tools/build_broken_plate.py
"""
import os
import cv2
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V3, WEB = os.path.join(ROOT, 'assets', 'v3'), os.path.join(ROOT, 'web-demo', 'assets')
src = np.asarray(Image.open(os.path.join(V3, 'evidence', 'ev_fish_whole.jpg')).convert('RGB')).copy()
K = src.shape[0] / 720                       # outlines below are measured on the 720 px copy
INK, BISCUIT = (38, 32, 28), (206, 180, 148)
rng = np.random.default_rng(14)


def jag(a, b, n, amp):
    """A broken edge from a to b: short straight chips, not a ruler line."""
    a, b = np.array(a, float), np.array(b, float)
    nrm = np.array([-(b - a)[1], (b - a)[0]]) / max(1, np.hypot(*(b - a)))
    return [tuple(a + (b - a) * (i / n) + nrm * rng.uniform(-amp, amp)) for i in range(1, n)]


def shard(rim, broken, thick=8, amp=3.5):
    """Piece of the plate: `rim` follows the drawn rim, `broken` is the snapped side. Returns RGBA + origin."""
    edge = [rim[-1]]
    for p in broken + [rim[0]]:
        edge += jag(edge[-1], p, 4, amp) + [p]
    poly = np.array(rim + edge[1:-1]) * K
    x0, y0 = np.floor(poly.min(0)).astype(int) - 12
    x1, y1 = np.ceil(poly.max(0)).astype(int) + 12 + int(thick * K)
    h, w = y1 - y0, x1 - x0
    q = np.int32(np.round(poly - [x0, y0]))
    t = int(thick * K)
    out = np.zeros((h, w, 4), np.uint8)
    # the snapped edge: unglazed clay showing under the glaze, as thick as the plate
    body = np.zeros((h, w), np.uint8)
    for d in range(t + 1):
        cv2.fillPoly(body, [q + [0, d]], 255)
    out[body > 0] = (*BISCUIT, 255)
    shade = np.zeros((h, w), np.uint8); cv2.fillPoly(shade, [q + [0, t // 2]], 255)
    low = (body > 0) & (shade == 0)
    out[low, :3] = (np.array(BISCUIT) * .82).astype(np.uint8)
    cs, _ = cv2.findContours(body, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    cv2.drawContours(out, cs, -1, (*INK, 255), 5, cv2.LINE_AA)
    top = np.zeros((h, w), np.uint8); cv2.fillPoly(top, [q], 255)
    piece = src[y0:y1, x0:x1]
    out[top > 0, :3] = piece[top > 0]; out[top > 0, 3] = 255
    cv2.polylines(out, [np.int32(np.round((np.array(edge) * K) - [x0, y0]))], False, (*INK, 255), 4, cv2.LINE_AA)
    cv2.polylines(out, [np.int32(np.round((np.array(rim) * K) - [x0, y0]))], False, (*INK, 255), 4, cv2.LINE_AA)
    return Image.fromarray(out, 'RGBA')


def fish_head():
    x0, y0, x1, y1 = [int(v * K) for v in (172, 330, 322, 455)]
    im = src[y0:y1, x0:x1].copy()
    s = lambda pts: np.int32([[(x * K - x0), (y * K - y0)] for x, y in pts])
    m = np.full(im.shape[:2], cv2.GC_BGD, np.uint8)
    cv2.fillPoly(m, [s([(183, 412), (192, 385), (222, 354), (250, 343), (272, 346), (292, 358), (309, 388), (309, 424), (286, 436), (250, 444), (190, 440)])], cv2.GC_PR_FGD)
    cv2.fillPoly(m, [s([(196, 410), (206, 384), (232, 360), (262, 356), (292, 372), (302, 396), (298, 420), (250, 436), (215, 424)])], cv2.GC_FGD)
    cv2.grabCut(cv2.cvtColor(im, cv2.COLOR_RGB2BGR), m, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK)
    a = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8)
    a = cv2.morphologyEx(a, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(a)
    a = np.where(lab == 1 + np.argmax(st[1:, 4]), 255, 0).astype(np.uint8)
    a = cv2.GaussianBlur(a, (5, 5), 0)
    return Image.fromarray(np.dstack([im, a]), 'RGBA').crop(Image.fromarray(a).getbbox())


def shadow(canvas, item, at, dx, dy, blur, strength):
    a = item.getchannel('A').point(lambda v: int(v * strength))
    s = Image.new('RGBA', canvas.size, (0, 0, 0, 0))
    s.paste(Image.new('RGBA', item.size, (44, 38, 34, 255)), (at[0] + dx, at[1] + dy), a)
    canvas.alpha_composite(s.filter(ImageFilter.GaussianBlur(blur)))


def put(canvas, item, at, dx, dy, blur, strength):
    shadow(canvas, item, at, dx, dy, blur, strength)
    canvas.alpha_composite(item, at)


# rim points run along the outer edge of the plate, left to right
BACK = shard([(238, 203), (270, 193), (310, 185), (350, 181), (395, 183), (430, 189), (447, 193)], [(438, 232), (404, 262), (410, 298), (356, 312), (322, 292), (300, 306), (268, 252)], amp=2.2)
OTHERS = [
    shard([(508, 205), (545, 223), (580, 252), (600, 280)], [(560, 262), (522, 246)]),
    shard([(612, 300), (623, 335), (621, 370), (608, 405)], [(572, 398), (566, 350), (580, 318)]),
    shard([(500, 500), (450, 516), (400, 523), (350, 524)][::-1], [(470, 470), (430, 448), (372, 462)]),
    shard([(330, 523), (280, 514), (243, 502)][::-1], [(318, 478), (270, 470)]),
    shard([(97, 330), (102, 290), (125, 255), (160, 228), (190, 215)], [(204, 252), (160, 300), (120, 330)]),
]
HEAD = fish_head()

if __name__ == '__main__':
    # ---- case file picture: the piece and the head on the same cream paper ----
    paper = cv2.inpaint(cv2.resize(src, (512, 512)), cv2.resize((lambda m: (cv2.ellipse(m, (int(372 * K), int(375 * K)), (int(300 * K), int(250 * K)), 0, 0, 360, 255, -1), m)[1])(np.zeros(src.shape[:2], np.uint8)), (512, 512)), 5, cv2.INPAINT_TELEA)
    paper = cv2.GaussianBlur(paper, (0, 0), 14)
    paper = cv2.resize(paper, src.shape[1::-1], interpolation=cv2.INTER_CUBIC).astype(np.float32)
    grain = src[:300, :].astype(np.float32); grain -= cv2.GaussianBlur(grain, (0, 0), 6)
    paper += np.tile(np.concatenate([grain, grain[::-1]]), (4, 1, 1))[:src.shape[0]]
    ev = Image.fromarray(np.clip(paper, 0, 255).astype(np.uint8)).convert('RGBA')
    big = BACK.resize((round(BACK.width * 1.75), round(BACK.height * 1.75)), Image.LANCZOS)
    head = HEAD.resize((round(HEAD.width * 1.75), round(HEAD.height * 1.75)), Image.LANCZOS).rotate(-7, Image.BICUBIC, expand=True)
    big = big.rotate(14, Image.BICUBIC, expand=True)
    put(ev, big, (380, 470), 26, 44, 20, .42)
    put(ev, head, (1090, 1220), 22, 30, 16, .42)
    ev = ev.convert('RGB')
    ev.save(os.path.join(V3, 'evidence', 'ev_fish.jpg'), quality=95)
    ev.resize((720, 720), Image.LANCZOS).save(os.path.join(WEB, 'ev_fish.jpg'), quality=88)

    # ---- props, drawn at the 2688x1512 background size ----
    def lay(item, w, squash, angle=0):
        i = item.rotate(angle, Image.BICUBIC, expand=True)
        k = w / i.width
        return i.resize((max(1, round(w)), max(1, round(i.height * k * squash))), Image.LANCZOS)

    b = Image.new('RGBA', (2688, 1512), (0, 0, 0, 0))
    put(b, lay(BACK, 68, .72, 12), (1486, 1052), 3, 6, 3, .5)
    put(b, lay(HEAD, 40, .88, -6), (1536, 1088), 3, 5, 3, .5)
    st = Image.new('RGBA', (2688, 1512), (0, 0, 0, 0))
    def bit(item, w, ang):                      # tiny pieces: put the ink line back after shrinking
        i = lay(item, w, .66, ang)
        a = i.getchannel('A').point(lambda v: 255 if v > 110 else 0)
        pad = Image.new('L', (i.width + 6, i.height + 6)); pad.paste(a, (3, 3))
        o = Image.new('RGBA', pad.size, (*INK, 255)); o.putalpha(pad.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.6)))
        o.alpha_composite(i, (3, 3))
        return o
    for item, w, at, ang in [(OTHERS[4], 44, (1668, 1284), 0), (OTHERS[1], 20, (1724, 1272), 40), (OTHERS[2], 40, (1746, 1304), -8), (OTHERS[0], 26, (1700, 1326), 12),
                             (OTHERS[3], 27, (1806, 1286), 165), (OTHERS[1], 15, (1646, 1318), 100), (OTHERS[0], 16, (1786, 1336), 70), (OTHERS[3], 13, (1848, 1312), 20), (OTHERS[4], 13, (1742, 1346), 60)]:
        put(st, bit(item, w * .95, ang), (at[0] + 172, at[1] + 32), 1, 3, 2, .5)
    for img, master, web in [(b, 'bg.duval_balcony.prop.shard', 'prop_balcony_shard'), (st, 'bg.street.prop.shards', 'prop_street_shards')]:
        box = img.getbbox()
        img.crop(box).save(os.path.join(V3, 'layers', master + '.png'))
        img.resize((1920, 1080), Image.LANCZOS).save(os.path.join(WEB, web + '.png'), optimize=True)
        print(master, 'offset', box[:2], 'size', (box[2] - box[0], box[3] - box[1]), 'web box', [round(v / 1.4) for v in box])
