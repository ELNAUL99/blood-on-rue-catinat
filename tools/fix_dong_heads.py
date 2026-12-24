"""Put Dong's new head (24 Dec 2026) into the story pictures.

Each head was repainted by Gemini on a close crop of the picture itself (characters/dong/dong2.head.<name>.jpg).
The crop is lined up with the original by its own features, the patch takes the colour of the painting around it,
and only the head is blended back, so the rest of the painting stays as it was.
Originals: assets/v3/_superseded/<name>.dong1.jpg.

usage: python tools/fix_dong_heads.py [name ...]
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
V3, WEB = ROOT / "assets/v3", ROOT / "web-demo/assets"
WORK = 1280
# name: (crop centre x, y, half side) in the master, the web file, and the head's outline in the 1280 px crop
HEADS = {
    "p_title": ((520, 820, 170), "bg_title.jpg", [(410, 640), (420, 520), (500, 460), (620, 455), (735, 530), (745, 680), (735, 800), (690, 815), (600, 800), (510, 770), (455, 760)]),
    "p_return": ((2090, 450, 190), "cg_cat_return.jpg", [(385, 540), (430, 410), (560, 385), (720, 385), (800, 450), (850, 560), (825, 700), (775, 790), (758, 860), (735, 980), (650, 1050), (585, 960), (520, 870), (470, 770), (440, 670), (400, 640)]),
    "cg_1_argument": ((1970, 690, 220), "cg_1_argument.jpg", [(338, 440), (400, 330), (520, 293), (640, 303), (742, 400), (738, 480), (717, 560), (697, 605), (690, 640), (650, 720), (612, 800), (590, 835), (550, 790), (527, 715), (480, 715), (412, 610), (392, 530), (348, 500)]),
    "cg_1_arrival": ((1330, 990, 180), "cg_1_arrival.jpg", [(355, 450), (440, 355), (560, 355), (650, 370), (725, 440), (745, 550), (710, 620), (690, 690), (640, 715), (618, 745), (600, 860), (530, 920), (450, 820), (415, 735), (393, 640), (362, 560)]),
    "cg_2_catch": ((1310, 410, 300), "cg_2_catch.jpg", [(476, 440), (530, 350), (700, 305), (800, 320), (892, 420), (892, 520), (882, 598), (868, 700), (832, 800), (815, 850), (788, 808), (742, 762), (700, 776), (640, 782), (582, 690), (552, 640), (490, 580), (470, 500)]),
}
# The gangplank picture is the look the others were drawn after; only its grey eyes turn brown.
EYES = {"cg_3_gangplank": ((1770, 310, 230), "cg_3_gangplank.jpg", [(545, 596, 19), (649, 590, 21)])}


def lined_up(painted, crop):
    sift = cv2.SIFT_create(6000, contrastThreshold=0.01)
    k1, d1 = sift.detectAndCompute(cv2.cvtColor(painted, cv2.COLOR_BGR2GRAY), None)
    k2, d2 = sift.detectAndCompute(cv2.cvtColor(crop, cv2.COLOR_BGR2GRAY), None)
    good = [m for m, n in cv2.BFMatcher().knnMatch(d1, d2, k=2) if m.distance < 0.8 * n.distance]
    src = np.float32([k1[m.queryIdx].pt for m in good])
    dst = np.float32([k2[m.trainIdx].pt for m in good])
    cv2.setRNGSeed(1)
    M, ok = cv2.estimateAffinePartial2D(src, dst, ransacReprojThreshold=5, maxIters=20000, confidence=0.999)
    print("  lined up on", int(ok.sum()), "of", len(good), "points, scale", round(float(np.hypot(M[0, 0], M[1, 0])), 3))
    return cv2.warpAffine(painted, M, (WORK, WORK), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)


def crops(name):
    (cx, cy, r), web, head = HEADS[name]
    original = cv2.imread(str(V3 / "_superseded" / f"{name}.dong1.jpg"))
    crop = cv2.resize(original[cy - r:cy + r, cx - r:cx + r], (WORK, WORK), interpolation=cv2.INTER_LANCZOS4)
    painted = cv2.imread(str(V3 / "characters/dong" / f"dong2.head.{name}.jpg"))
    painted = cv2.resize(painted, (WORK, WORK), interpolation=cv2.INTER_AREA)
    return original, crop, lined_up(painted, crop)


def main(name):
    print(name)
    (cx, cy, r), web, head = HEADS[name]
    original, crop, warped = crops(name)
    mask = np.zeros((WORK, WORK), np.uint8)
    cv2.fillPoly(mask, [np.array(head)], 255)
    ring = (cv2.dilate(mask, np.ones((61, 61), np.uint8)) > 0) & (mask == 0)
    shift = np.median(crop[ring].astype(np.float32) - warped[ring].astype(np.float32), 0)
    print("  colour shift", shift.round(1))
    warped = np.clip(warped.astype(np.float32) + shift, 0, 255)
    alpha = cv2.GaussianBlur(mask.astype(np.float32) / 255, (0, 0), 7)
    side = 2 * r
    alpha = cv2.resize(alpha, (side, side), interpolation=cv2.INTER_AREA)[..., None]
    patch = cv2.resize(warped, (side, side), interpolation=cv2.INTER_AREA)
    out = original.astype(np.float32)
    area = out[cy - r:cy + r, cx - r:cx + r]
    out[cy - r:cy + r, cx - r:cx + r] = area * (1 - alpha) + patch * alpha
    save(name, web, out)


def save(name, web, out):
    image = Image.fromarray(cv2.cvtColor(np.clip(out + 0.5, 0, 255).astype(np.uint8), cv2.COLOR_BGR2RGB))
    image.save(V3 / "cg" / f"{name}.jpg", quality=95)
    image.resize((1920, 1080), Image.LANCZOS).save(WEB / web, quality=84, progressive=True, optimize=True)


def brown_eyes(name):
    print(name, "eyes")
    (cx, cy, r), web, irises = EYES[name]
    out = cv2.imread(str(V3 / "_superseded" / f"{name}.dong1.jpg")).astype(np.float32)
    k = 2 * r / WORK
    for x, y, rad in irises:
        X, Y, R = cx - r + x * k, cy - r + y * k, rad * k
        yy, xx = np.mgrid[0:out.shape[0], 0:out.shape[1]].astype(np.float32)
        near = np.clip((R - np.hypot(xx - X, yy - Y)) / 1.2 + 0.5, 0, 1)
        lum = out.mean(2)
        skin = np.clip((out[..., 2] - out[..., 0] - 14) / 14, 0, 1)  # the lids stay skin
        white = np.clip((lum - 165) / 35, 0, 1)                      # and the white stays white
        a = (near * (1 - skin) * (1 - white))[..., None]
        brown = lum[..., None] * np.float32([0.34, 0.50, 0.78]) * 0.8
        out = out * (1 - a) + brown * a
    save(name, web, out)


if __name__ == "__main__":
    for n in sys.argv[1:] or [*HEADS, *EYES]:
        (brown_eyes if n in EYES else main)(n)
