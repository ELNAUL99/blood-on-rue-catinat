"""The window catch in the study (Chapter 1) as layers, so that it can really be lifted:

  cu_latch.jpg         the two leaves, the plates and the hook, without the lever
  cu_latch_shadow.png  the lever's shadow     } full stage size; both turn about PIVOT
  cu_latch_lever.png   the lever, whole       }
  cu_latch_front.png   what is always in front of the lever: the hook's stem and the pivot screw
  cu_latch_lift.png / cu_latch_palm.png   Đông's right hand
  ev_window.jpg        the case-file picture

Masters: backgrounds/cu_v_latch2.jpg, cu_v_latch2_empty.jpg (the same view with and without the lever)
and props/hands_latch.jpg (two hands on green).
"""
import os

import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
V3 = os.path.join(ROOT, 'assets', 'v3')
WEB = os.path.join(ROOT, 'web-demo', 'assets')
W, H = 1920, 1080
PIVOT = (853, 538)
SS = 4

# the outline of the lever, outside its ink line, on the stage; between the two stems it is hidden by the hook
LEVER = [(797, 540), (799, 518), (809, 499), (826, 485), (846, 478), (868, 477), (885, 481), (901, 488), (918, 490),
         (937, 487), (957, 479), (980, 472), (1005, 468), (1035, 467), (1060, 468), (1082, 471), (1110, 479), (1136, 491),
         (1160, 506), (1177, 525), (1184, 545), (1181, 563), (1169, 576), (1152, 581), (1136, 577), (1110, 561),
         (1080, 544), (1050, 535), (1020, 533), (992, 537), (966, 548), (944, 563), (925, 577), (906, 589), (886, 598),
         (862, 601), (838, 598), (818, 587), (804, 567)]
STEM = [(1078, 600), (1078, 452), (1083, 437), (1093, 428), (1104, 426), (1137, 426), (1147, 436), (1149, 448), (1145, 462),
        (1134, 469), (1135, 490), (1138, 520), (1137, 548), (1132, 568), (1122, 590), (1112, 600)]
HIDDEN = (1077, 1139)  # columns of the lever painted here, not taken from the master


def rd(path):
    return cv2.imread(os.path.join(V3, path))


def poly(points, blur=0.7):
    m = np.zeros((H * SS, W * SS), np.uint8)
    cv2.fillPoly(m, [np.int32(np.float32(points) * SS)], 255, cv2.LINE_AA)
    m = cv2.resize(m, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    return cv2.GaussianBlur(m, (0, 0), blur) if blur else m


def png(name, bgr, a):
    bgr = np.where(a[..., None] > 0.002, bgr, 0)  # nothing behind the clear part: a small file
    cv2.imwrite(os.path.join(WEB, name), np.dstack([bgr, a * 255]).clip(0, 255).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 9])


def edge(points, x, top):
    ys = []
    for (x0, y0), (x1, y1) in zip(points, points[1:] + points[:1]):
        if x0 != x1 and min(x0, x1) <= x <= max(x0, x1):
            ys.append(y0 + (y1 - y0) * (x - x0) / (x1 - x0))
    return min(ys) if top else max(ys)


def whole_lever(down):
    """The part behind the hook's stem: the columns on either side of it, stretched and mixed."""
    out = down.copy()
    a, b = HIDDEN
    span = lambda x: (edge(LEVER, x, True), edge(LEVER, x, False))
    for x in range(a, b):
        t = (x - a + 1) / (b - a + 1)
        y0, y1 = span(x)
        n = int(round(y1 - y0))
        cols = []
        for i, c in enumerate((a - 5, b + 3)):
            c += (x % 3) - 1
            c0, c1 = span(c)
            ys = np.linspace(c0, c1, n, dtype=np.float32).reshape(-1, 1)
            cols.append(cv2.remap(down, np.full_like(ys, c), ys, cv2.INTER_LINEAR)[:, 0].astype(np.float32))
        s = int(round(y0))
        out[s:s + n, x] = (cols[0] * (1 - t) + cols[1] * t).clip(0, 255)
    return out


def hands():
    im = rd('props/hands_latch.jpg').astype(np.float32)
    b, g, r = cv2.split(im)
    k = g - np.maximum(r, b)
    a = cv2.GaussianBlur(1 - np.clip((k - 25) / 110, 0, 1), (0, 0), .7)
    im = np.dstack([b, np.minimum(g, np.maximum(r, b) * 1.02), r])
    w = im.shape[1]
    for name, x0, x1, scale in (('lift', 0, w // 2, .9), ('palm', w // 2, w, .72)):
        q, m = im[:, x0:x1], a[:, x0:x1]
        ys, xs = np.where(m > .15)
        box = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
        q, m = (cv2.resize(v[box], None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA) for v in (q, m))
        png(f'cu_latch_{name}.png', q, m)
        print(name, q.shape)


def main():
    down, empty = (cv2.resize(rd(f'backgrounds/{n}.jpg'), (W, H), interpolation=cv2.INTER_AREA) for n in ('cu_v_latch2', 'cu_v_latch2_empty'))
    cv2.imwrite(os.path.join(WEB, 'cu_latch.jpg'), empty, [cv2.IMWRITE_JPEG_QUALITY, 88, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
    lever = poly(LEVER)
    png('cu_latch_lever.png', whole_lever(down), lever)
    shade = cv2.GaussianBlur(cv2.warpAffine(poly(LEVER, 0), np.float32([[1, 0, 5], [0, 1, 17]]), (W, H)), (0, 0), 6) * .5
    png('cu_latch_shadow.png', np.full((H, W, 3), (12, 18, 30), np.uint8), shade)
    screw = np.zeros((H, W), np.float32)
    cv2.circle(screw, PIVOT, 33, 1, -1, cv2.LINE_AA)
    png('cu_latch_front.png', empty, np.maximum(poly(STEM), cv2.GaussianBlur(screw, (0, 0), 1)))
    cv2.imwrite(os.path.join(WEB, 'ev_window.jpg'), cv2.resize(down[140:940, 560:1360], (720, 720), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 88])
    hands()


if __name__ == '__main__':
    main()
