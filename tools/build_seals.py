"""The study under police seal (Chapter 1, after 1.5):

  backgrounds/v_parlour.jpg   the parlour; through the arch, the smashed and sealed study door in the hall's far wall (master)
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
K = 2576 / 1920  # the points below were read off a 2576-wide view of v_hall_sealed.wide_room, whose flat bands the side door wears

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
# The parlour: the opening of the arch, the vanishing point of its wall, and how far the hall's other wall is
# below / the door's top above eye level per pixel away from that point.
ARCH = [(122, 270), (242.5, 332), (242.5, 853), (122, 947)]
VP, WALL_FOOT, DOOR_TOP, DOOR_X = (658, 540), .47, -.21, (155, 226)
# The hall picture, stage pixels: the frame of the smashed door, its two bands, the middle of their lettering.
HALL_FRAME = [(1252, 250), (1521, 38), (1519, 1080), (1252, 920)]
HALL_BANDS = [[(1232, 484), (1450, 402), (1572, 342), (1577, 428), (1440, 470), (1240, 534)],
              [(1238, 698), (1450, 790), (1571, 824), (1566, 910), (1420, 842), (1236, 746)]]
HALL_TEXT = {'upper': (1365, 472, -18), 'lower': (1360, 776, 22)}


def rd(path):
    return cv2.imread(os.path.join(V3, path))


def jpg(name, im):
    cv2.imwrite(os.path.join(WEB, name), im, [cv2.IMWRITE_JPEG_QUALITY, 86, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])


def stage(im):
    return cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)


def side_seal():
    s = 2
    hall = cv2.resize(rd('_superseded/v_hall_sealed.wide_room.jpg'), (W * s, H * s), interpolation=cv2.INTER_AREA)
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
    """What the parlour's arch shows: the hall runs along the other side of the arch wall, so the study's main
    door stands in a wall PARALLEL to the arch and is seen at a steep angle, never face on. The approved hall
    picture is projected onto that wall. All points are stage pixels; VP is where the arch wall's lines meet."""
    k = 1.4  # stage -> master
    size = (round(W * k), round(H * k))
    old, hall = (cv2.resize(rd(f), size, interpolation=cv2.INTER_AREA) for f in ('_superseded/v_parlour.door_whole.jpg', 'backgrounds/v_hall_sealed.jpg'))
    at = lambda x, slope: (x, VP[1] + slope * (VP[0] - x))

    def lay(src, dst, points=True):
        m = cv2.getPerspectiveTransform(np.float32(src) * np.float32(k), np.float32(dst) * np.float32(k))
        return m, cv2.warpPerspective(hall, m, size, flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REFLECT)

    def area(pts, soft=.8):
        m = np.zeros(size[::-1], np.uint8)
        cv2.fillPoly(m, [np.int32(np.float32(pts) * k * 16)], 255, cv2.LINE_AA, 4)
        return cv2.GaussianBlur(m, (0, 0), soft)[..., None] / 255.

    x0, x1 = 60, 270
    _, plaster = lay([(1560, 60), (1900, 60), (1900, 960), (1560, 960)], [at(x0, -.6), at(x1, -.6), at(x1, WALL_FOOT), at(x0, WALL_FOOT)])
    _, floor = lay([(1619, 1080), (1168, 800), (708, 800), (268, 1080)], [at(258, WALL_FOOT), at(98, WALL_FOOT), at(98, .8), at(258, .8)])
    a, b = DOOR_X
    hall = cv2.GaussianBlur(hall, (0, 0), sigmaX=2, sigmaY=1)  # it is drawn four times narrower
    m, door = lay(HALL_FRAME, [at(a, DOOR_TOP), at(b, DOOR_TOP), at(b, WALL_FOOT), at(a, WALL_FOOT)])
    view = plaster * 1.
    foot = area([at(x0, WALL_FOOT - .045), at(x1, WALL_FOOT - .045), at(x1, WALL_FOOT), at(x0, WALL_FOOT)])
    view = view * (1 - foot) + np.array([38, 56, 84.]) * foot
    f = area([at(x0, WALL_FOOT), at(x1, WALL_FOOT), at(x1, 1.2), at(x0, 1.2)])
    view = view * (1 - f) + floor * f
    for slope, w in ((WALL_FOOT - .045, 2), (WALL_FOOT, 3)):
        p, q = (tuple(np.int32(np.float32(at(x, slope)) * k * 16)) for x in (x0, x1))
        line = np.zeros(size[::-1], np.uint8)
        cv2.line(line, p, q, 255, w, cv2.LINE_AA, 4)
        view = view * (1 - line[..., None] / 255. * .85) + np.array([22, 28, 36.]) * (line[..., None] / 255. * .85)
    # the frame, and the paper bands that reach past it
    q = lambda pts: cv2.perspectiveTransform(np.float32([pts]) * np.float32(k), m)[0] / k
    d = np.maximum(area(q(HALL_FRAME)), np.maximum(area(q(HALL_BANDS[0])), area(q(HALL_BANDS[1]))))
    view = view * (1 - d) + door * d
    view *= .86  # the hall is darker than the parlour
    mask = area(ARCH, .7)
    out = (view * mask + old * (1 - mask)).clip(0, 255).astype(np.uint8)
    cv2.imwrite(os.path.join(V3, 'backgrounds', 'v_parlour.jpg'), out, [cv2.IMWRITE_JPEG_QUALITY, 95])
    jpg('bg_v_parlour.jpg', stage(out))
    hm = np.diag([1 / k, 1 / k, 1.]) @ m @ np.diag([k, k, 1.])
    for name, (x, y, deg) in HALL_TEXT.items():
        t = np.radians(deg)
        g = lambda v: (lambda u: u[:2] / u[2])(hm @ np.array([*v, 1.]))
        c = np.array([x, y], float)
        o, ex, ey = g(c), g(c + [np.cos(t), np.sin(t)]), g(c + [0, 1])
        print(name, 'parlour matrix', *(ex - o).round(3), *(ey - o).round(3), *o.round(1))


if __name__ == '__main__':
    jpg('bg_v_hall_sealed.jpg', stage(rd('backgrounds/v_hall_sealed.jpg')))
    side_seal()
    parlour()
