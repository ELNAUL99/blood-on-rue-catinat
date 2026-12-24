"""The study under police seal (Chapter 1, after 1.5):

  backgrounds/v_parlour.jpg   the parlour with the broken, sealed study door across the hall (master)
  bg_v_parlour.jpg, bg_v_hall_sealed.jpg
  prop_side_seal.png          the same two paper bands across the study's side door, in the kitchen corridor

The bands are blank here; chapter1.js letters them (SEAL_*), in the player's language. This prints the matrices it needs.
"""
import os

import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
V3 = os.path.join(ROOT, 'assets', 'v3')
WEB = os.path.join(ROOT, 'web-demo', 'assets')
W, H = 1920, 1080
K = 2576 / 1920  # the points below were read off a 2576-wide view of v_hall_sealed

BANDS = [
    [(935, 640), (990, 636), (1045, 627), (1085, 631), (1200, 625), (1250, 619), (1290, 615), (1440, 609), (1442, 624), (1442, 672),
     (1441, 687), (1380, 691), (1290, 695), (1250, 701), (1150, 704), (1100, 708), (1045, 706), (1000, 715), (975, 718), (943, 721)],
    [(1451, 609), (1480, 606), (1500, 600), (1530, 596), (1570, 596), (1585, 598), (1635, 592), (1637, 620), (1641, 673), (1612, 673),
     (1590, 677), (1570, 676), (1535, 678), (1490, 684), (1457, 684), (1448, 668), (1448, 625)],
    [(947, 969), (1000, 972), (1045, 979), (1150, 987), (1200, 994), (1245, 999), (1330, 1002), (1425, 1010), (1432, 1018), (1430, 1068),
     (1424, 1084), (1380, 1083), (1240, 1074), (1150, 1063), (1100, 1060), (1045, 1059), (1000, 1052), (941, 1048), (943, 1000)],
    [(1450, 1011), (1478, 1013), (1520, 1019), (1570, 1020), (1590, 1023), (1635, 1023), (1632, 1050), (1629, 1101), (1590, 1099),
     (1530, 1099), (1490, 1093), (1460, 1088), (1443, 1086), (1437, 1070), (1440, 1030)],
]
WAX = [(1446, 648), (1435, 1048)]
FRAME = [(1003, 297), (1572, 297), (1572, 1288), (1003, 1288)]  # the door frame in the hall ...
SIDE = [(1306, 268), (1562, 196), (1562, 965), (1306, 862)]  # ... and the side door's, below its fanlight, on the stage
TEXT = {'upper': (1212, 664, -2.9), 'lower': (1216, 1034, 4.35)}  # middle of the lettering on each band
ARCH = [(122, 268), (170, 268), (236, 300), (236, 800), (122, 800)]  # what is seen of the hall's far wall through the parlour's arch


def rd(path):
    return cv2.imread(os.path.join(V3, path))


def jpg(name, im):
    cv2.imwrite(os.path.join(WEB, name), im, [cv2.IMWRITE_JPEG_QUALITY, 86, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])


def stage(im):
    return cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)


def side_seal():
    s = 2
    hall = cv2.resize(rd('backgrounds/v_hall_sealed.jpg'), (W * s, H * s), interpolation=cv2.INTER_AREA)
    m = np.zeros(hall.shape[:2], np.uint8)
    for b in BANDS:
        cv2.fillPoly(m, [np.int32(np.float32(b) / K * s)], 255, cv2.LINE_AA)
    for x, y in WAX:
        cv2.circle(m, (round(x / K * s), round(y / K * s)), round(25 / K * s), 255, -1, cv2.LINE_AA)
    h = cv2.getPerspectiveTransform(np.float32(FRAME) / np.float32(K), np.float32(SIDE))
    big = np.diag([s, s, 1.]) @ h @ np.diag([1 / s, 1 / s, 1.])
    im = cv2.warpPerspective(hall, big, (W * s, H * s), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REFLECT)
    a = cv2.warpPerspective(m, big, (W * s, H * s))
    im, a = stage(im), stage(a).astype(np.float32) / 255
    drop = cv2.GaussianBlur(cv2.warpAffine(a, np.float32([[1, 0, 2], [0, 1, 5]]), (W, H)), (0, 0), 3) * .45
    out = a + drop * (1 - a)
    rgb = im * (a / np.maximum(out, 1e-4))[..., None]
    cv2.imwrite(os.path.join(WEB, 'prop_side_seal.png'), np.dstack([np.where(out[..., None] > .004, rgb, 0), out * 255]).clip(0, 255).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 9])
    for name, (x, y, deg) in TEXT.items():
        t = np.radians(deg)
        p = np.array([x / K, y / K])
        q = lambda v: (lambda u: u[:2] / u[2])(h @ np.array([*v, 1.]))
        o, ex, ey = q(p), q(p + [np.cos(t), np.sin(t)]), q(p + [-np.sin(t), np.cos(t)])
        print(name, 'hall', p.round(1), deg, '| corridor matrix', *(ex - o).round(3), *(ey - o).round(3), *o.round(1))


def parlour():
    old, new = rd('_superseded/v_parlour.door_whole.jpg'), rd('backgrounds/v_parlour_sealed.jpg')
    new = cv2.resize(new, old.shape[1::-1], interpolation=cv2.INTER_AREA)
    orb = cv2.ORB_create(6000)
    a, b = (orb.detectAndCompute(cv2.cvtColor(x, cv2.COLOR_BGR2GRAY), None) for x in (new, old))
    m = sorted(cv2.BFMatcher(cv2.NORM_HAMMING, True).match(a[1], b[1]), key=lambda k: k.distance)[:1500]
    t, ok = cv2.estimateAffine2D(np.float32([a[0][k.queryIdx].pt for k in m]), np.float32([b[0][k.trainIdx].pt for k in m]), ransacReprojThreshold=3)
    print('parlour fit', t.round(3).tolist(), int(ok.sum()), 'of', len(m))
    new = cv2.warpAffine(new, t, old.shape[1::-1], borderMode=cv2.BORDER_REPLICATE)
    k = old.shape[1] / W
    mask = np.zeros(old.shape[:2], np.uint8)
    cv2.fillPoly(mask, [np.int32(np.float32(ARCH) * k)], 255)
    mask = cv2.GaussianBlur(mask, (0, 0), 2)[..., None] / 255.
    out = (new * mask + old * (1 - mask)).astype(np.uint8)
    cv2.imwrite(os.path.join(V3, 'backgrounds', 'v_parlour.jpg'), out, [cv2.IMWRITE_JPEG_QUALITY, 95])
    jpg('bg_v_parlour.jpg', stage(out))


if __name__ == '__main__':
    jpg('bg_v_hall_sealed.jpg', stage(rd('backgrounds/v_hall_sealed.jpg')))
    side_seal()
    parlour()
