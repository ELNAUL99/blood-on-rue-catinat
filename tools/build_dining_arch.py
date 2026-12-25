"""What the dining room's arch shows: the hall's far wall, parallel to the arch wall, with the maids' room door in it,
a plain plank door seen at a steep angle (the same geometry as the parlour's arch, build_seals.py).
Reads _parts/dining_door_facing.jpg, _parts/argument_door_facing.jpg (the painted rooms), _parts/hallway_evening.jpg,
backgrounds/v_kitchen.night.jpg (the plank door). Writes backgrounds/v_dining.jpg and cg/cg_1_argument.jpg; in the
second one Khiem stands in front of the view, so he is cut free first."""
import os

import cv2
import numpy as np

from build_seals import ARCH, V3, VP, WALL_FOOT

K = 1.4  # stage -> master
SIZE = (2688, 1512)
DOOR_X, DOOR_TOP = (150, 226), -.30
PLANK = [(742, 212), (1178, 212), (1178, 1146), (742, 1146)]   # door and frame in the kitchen at night, master pixels
KHIEM = (195, 570, 425, 1310)                                  # around him in the argument picture, master pixels


def rd(*p):
    return cv2.resize(cv2.imread(os.path.join(V3, *p)), SIZE, interpolation=cv2.INTER_AREA)


def at(x, slope):
    return x, VP[1] + slope * (VP[0] - x)


def deep(y, slope):
    """On the floor: y stage pixels below eye level, on the line of that slope. Same y = same distance from us."""
    return VP[0] - y / slope, VP[1] + y


def area(pts, soft=.8):
    m = np.zeros(SIZE[::-1], np.uint8)
    cv2.fillPoly(m, [np.int32(np.float32(pts) * K * 16)], 255, cv2.LINE_AA, 4)
    return cv2.GaussianBlur(m, (0, 0), soft)[..., None] / 255.


def lay(im, src, dst):
    m = cv2.getPerspectiveTransform(np.float32(src), np.float32(dst) * np.float32(K))
    return cv2.warpPerspective(im, m, SIZE, flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REFLECT)


def view():
    hall, kitchen = rd('_parts', 'hallway_evening.jpg'), rd('backgrounds', 'v_kitchen.night.jpg')
    x0, x1 = 60, 270
    out = lay(hall, [(2320, 180), (2660, 180), (2660, 1200), (2320, 1200)],
              [at(x0, -.6), at(x1, -.6), at(x1, WALL_FOOT), at(x0, WALL_FOOT)]) * 1.
    floor = lay(hall, [(2033, 1312), (973, 1312), (1000, 1505), (2400, 1505)],
                [deep(170, WALL_FOOT), deep(330, WALL_FOOT), deep(330, .8), deep(170, .8)])
    for a, im in ((area([at(x0, WALL_FOOT - .045), at(x1, WALL_FOOT - .045), at(x1, WALL_FOOT), at(x0, WALL_FOOT)]), np.array([38, 56, 84.])),
                  (area([at(x0, WALL_FOOT), at(x1, WALL_FOOT), at(x1, 1.2), at(x0, 1.2)]), floor)):
        out = out * (1 - a) + im * a
    for slope, w in ((WALL_FOOT - .045, 2), (WALL_FOOT, 3)):
        line = np.zeros(SIZE[::-1], np.uint8)
        p, q = (tuple(int(v) for v in np.int32(np.float32(at(x, slope)) * K * 16)) for x in (x0, x1))
        cv2.line(line, p, q, 255, w, cv2.LINE_AA, 4)
        line = line[..., None] / 255. * .85
        out = out * (1 - line) + np.array([22, 28, 36.]) * line
    soft = cv2.GaussianBlur(kitchen, (0, 0), sigmaX=2, sigmaY=1)
    a, b = DOOR_X
    quad = [at(a, DOOR_TOP), at(b, DOOR_TOP), at(b, WALL_FOOT), at(a, WALL_FOOT)]
    d = area(quad)
    out = out * (1 - d) + lay(soft, PLANK, quad) * d
    return out * .84


def khiem(im):
    """1 where he stands."""
    x0, y0, x1, y1 = KHIEM
    pad = 40
    crop = im[y0 - pad:y1 + pad, x0 - pad:x1 + pad].copy()
    m = np.zeros(crop.shape[:2], np.uint8)
    cv2.grabCut(crop, m, (pad, pad, x1 - x0, y1 - y0), np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_RECT)
    f = np.uint8((m == 1) | (m == 3)) * 255
    f = cv2.morphologyEx(cv2.morphologyEx(f, cv2.MORPH_OPEN, np.ones((5, 5))), cv2.MORPH_CLOSE, np.ones((13, 13)))
    n, lab, stat, _ = cv2.connectedComponentsWithStats(f)
    f = np.uint8(lab == 1 + np.argmax(stat[1:, 4])) * 255
    full = np.zeros(im.shape[:2], np.uint8)
    full[y0 - pad:y1 + pad, x0 - pad:x1 + pad] = f
    return cv2.GaussianBlur(full, (0, 0), 1)[..., None] / 255.


def save(path, im):
    cv2.imwrite(os.path.join(V3, path), im.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])


if __name__ == '__main__':
    seen, hole = view(), area(ARCH, .7)
    room, scene = rd('_parts', 'dining_door_facing.jpg'), rd('_parts', 'argument_door_facing.jpg')
    save('backgrounds/v_dining.jpg', seen * hole + room * (1 - hole))
    hole = hole * (1 - khiem(scene))
    save('cg/cg_1_argument.jpg', seen * hole + scene * (1 - hole))
