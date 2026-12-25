"""The kitchen seen through the doorway at the end of the hallway: it is the kitchen picture itself, so the garden
door, the clock, the jar, the shelves and the table stand where they stand in the kitchen.
Reads backgrounds/v_kitchen(.night).jpg and the painted hallways in _parts, writes backgrounds/v_corridor.jpg,
v_corridor.before.jpg (evening, 18:20) and v_corridor.night.jpg (door shut)."""
import math
import os

import cv2
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V3 = os.path.join(ROOT, 'assets', 'v3')
BG = os.path.join(V3, 'backgrounds')
SCALE = 0.33                 # hallway pixels per kitchen pixel
LEFT, TOP = 735, 118         # the kitchen pixel in the opening's top left corner
OPENING = [(832, 511), (1096, 514), (1095, 954), (832, 957)]
GARDEN = [(774, 394), (1162, 394), (1162, 1138), (774, 1138)]  # the open garden door in the kitchen picture
CLOCK = (1340, 361)


def read(*p):
    return cv2.imread(os.path.join(V3, *p)).astype(np.float32)


def set_clock(im, hour, minute):
    """Paint out the hands and draw them again."""
    im = im.copy()
    paper = np.median(im[CLOCK[1] + 12:CLOCK[1] + 26, CLOCK[0] + 8:CLOCK[0] + 26].reshape(-1, 3), 0)
    cv2.circle(im, CLOCK, 38, paper.tolist(), -1, cv2.LINE_AA)
    for turn, length, thick in ((hour % 12 / 12 + minute / 720, 24, 7), (minute / 60, 38, 5)):
        a = turn * 2 * math.pi
        end = (round(CLOCK[0] + length * math.sin(a)), round(CLOCK[1] - length * math.cos(a)))
        cv2.line(im, CLOCK, end, (30, 34, 40), thick, cv2.LINE_AA)
    cv2.circle(im, CLOCK, 5, (30, 34, 40), -1, cv2.LINE_AA)
    return im


def through(hall, kitchen, haze):
    """The kitchen behind the opening, a little softer in colour than from inside, darker under the lintel."""
    h, w = hall.shape[:2]
    x0, y0 = OPENING[0]
    m = np.float32([[SCALE, 0, x0 - LEFT * SCALE], [0, SCALE, y0 - TOP * SCALE]])
    soft = cv2.GaussianBlur(kitchen, (0, 0), 0.42 / SCALE)
    view = cv2.warpAffine(soft, m, (w, h), flags=cv2.INTER_AREA)
    crop = view[y0:957, x0:1096]
    view = view * (1 - haze) + crop.reshape(-1, 3).mean(0) * haze
    ys, xs = np.mgrid[0:h, 0:w].astype(np.float32)
    view *= (1 - .28 * np.exp(-(ys - y0).clip(0) / 9) - .22 * np.exp(-(xs - x0).clip(0) / 6))[..., None]
    big = np.zeros((h * 4 // 4, w), np.uint8)
    cv2.fillPoly(big, [np.int32(np.float32(OPENING) * 16)], 255, cv2.LINE_AA, 4)
    a = big[..., None] / 255.
    return hall * (1 - a) + view * a


def save(name, im):
    cv2.imwrite(os.path.join(BG, name), im.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])


day, night = read('backgrounds', 'v_kitchen.jpg'), read('backgrounds', 'v_kitchen.night.jpg')
g = np.zeros(day.shape[:2], np.uint8)
cv2.fillPoly(g, [np.int32(GARDEN)], 255)
g = cv2.GaussianBlur(g, (0, 0), 1.5)[..., None] / 255.
grey = day.mean(2, keepdims=True)
dusk = (day * .55 + grey * .45) * np.float32([.80, .62, .48])
evening = set_clock(night * (1 - g) + dusk * g, 18, 20)

save('v_corridor.jpg', through(read('_parts', 'hallway_day.jpg'), day, .10))
save('v_corridor.before.jpg', through(read('_parts', 'hallway_evening.jpg'), evening, .06))
save('v_corridor.night.jpg', through(read('_parts', 'hallway_night.jpg'), night, .06))
