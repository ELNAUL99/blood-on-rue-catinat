"""NOTE (25 Dec 2026): parlour() would bring back the old worn walls of v_parlour; give it the clean pictures first.
The study under police seal (Chapter 1, after 1.5):

  backgrounds/v_parlour.jpg   the parlour; through the arch, the smashed and sealed study door in the hall's far wall (master)
  bg_v_parlour.jpg
The hall itself (v_corridor.jpg) is painted with the bands on both doors.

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


def parlour():
    """What the parlour's arch shows: the hall runs along the other side of the arch wall, so the study's main
    door stands in a wall PARALLEL to the arch and is seen at a steep angle, never face on. The approved hall
    picture is projected onto that wall. All points are stage pixels; VP is where the arch wall's lines meet."""
    k = 1.4  # stage -> master
    size = (round(W * k), round(H * k))
    old, hall = (cv2.resize(rd(f), size, interpolation=cv2.INTER_AREA) for f in ('_superseded/v_parlour.door_whole.jpg', '_superseded/v_hall_sealed.other_hall.jpg'))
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
    parlour()
