"""The travel scenes (assets/v3/plan-travel.md): full pictures, the car cut from its white ground with
its two near wheels as separate discs that turn, the tram with its windows cut open, and the strips
that roll past behind them. Prints the wheels' places for travel.js. python tools/build_travel.py"""
import os
import cv2
import numpy as np

cv2.setNumThreads(2)
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
V3, OUT = os.path.join(ROOT, "assets", "v3"), os.path.join(ROOT, "web-demo", "assets")
read = lambda p: cv2.imdecode(np.fromfile(os.path.join(V3, p), np.uint8), 1)


def write(name, im, *q):
    cv2.imencode(os.path.splitext(name)[1], im, list(q))[1].tofile(os.path.join(OUT, name))
    print(name, im.shape[1], "x", im.shape[0], os.path.getsize(os.path.join(OUT, name)) // 1024, "KB")


def full(src, name, trim=0):
    """`trim`: pixels cut off all round, for the strips: the paint fades at the edge of the paper, which would show at every join."""
    if os.path.exists(os.path.join(V3, src)):
        im = read(src)
        im = im[round(trim * 9 / 16):im.shape[0] - round(trim * 9 / 16), trim:im.shape[1] - trim] if trim else im
        write(name, cv2.resize(im, (1920, 1080), interpolation=cv2.INTER_AREA), cv2.IMWRITE_JPEG_QUALITY, 86)


for n in ("street1", "street2", "stairs1", "stairs2"):
    full(f"cg/tr_p_{n}.jpg", f"tr_p_{n}.jpg")
full("backgrounds/tr_road.jpg", "tr_road.jpg", 80)
full("backgrounds/tr_cholon.jpg", "tr_cholon.jpg", 60)


def car():
    im = cv2.resize(read("cg/tr_1_car.jpg"), (1920, 1080), interpolation=cv2.INTER_AREA)
    soft = cv2.GaussianBlur(im, (0, 0), 0.8).astype(int)
    white = (soft.min(2) >= 243).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(white, connectivity=4)
    gone = lab == lab[3, 3]
    # what the ground also shows through: between the spokes and under the car, not the white uniform
    for i in range(1, n):
        x, y, w, h, a = st[i]
        if i != lab[3, 3] and a > 12 and (y > 640 or x < 300):
            gone |= lab == i
        elif i != lab[3, 3] and a > 150:
            print("  white kept:", x, y, w, h, a)
    alpha = cv2.GaussianBlur(cv2.erode((~gone * 255).astype(np.uint8), np.ones((3, 3), np.uint8)), (0, 0), 0.7)
    rgba = np.dstack([im, alpha])
    ys, xs = np.where(alpha > 40)
    x0, x1, y0, y1 = xs.min() - 4, xs.max() + 5, ys.min() - 4, ys.max() + 5
    return rgba, (x0, y0, x1, y1)


CAR_W = 1240  # width of the car picture in the game
RIM = 116  # radius of the green rim, which turns; the tyre round it stands still


def turning_wheel(rgba, cx, cy):
    """The spokes, hub and rim as a disc of their own. The median over the
    twelve spoke places drops what was painted behind them, so nothing but the wheel turns."""
    r = RIM + 6
    m = [cv2.getRotationMatrix2D((r, r), k * 30, 1) for k in range(12)]
    cut = cv2.getRectSubPix(rgba[..., :3], (2 * r + 1, 2 * r + 1), (cx, cy)).astype(np.float32)
    turns = np.stack([cv2.warpAffine(cut, t, (2 * r + 1, 2 * r + 1), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE) for t in m])
    wheel = np.clip(np.median(turns, 0), 0, 255)
    yy, xx = np.mgrid[-r:r + 1, -r:r + 1]
    d = np.hypot(xx, yy)
    b, g, rr = wheel[..., 0], wheel[..., 1], wheel[..., 2]
    spoke = ((rr - b > 34) & (rr < 235)).astype(np.uint8)
    spoke = cv2.dilate(cv2.morphologyEx(spoke, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)), np.ones((5, 5), np.uint8))  # with its ink outline
    solid = (d > RIM - 21) | (d < 42) | (spoke > 0)
    alpha = cv2.GaussianBlur((solid & (d <= RIM)).astype(np.float32), (0, 0), 0.8) * 255
    return np.dstack([wheel, alpha]).astype(np.uint8), r


def rim_centre(rgba, cx, cy):
    """Exact centre: the place where the wheel looks most like itself turned by a spoke."""
    best = None
    for dx in np.arange(-6, 6.1, 1):
        for dy in np.arange(-6, 6.1, 1):
            cut = cv2.getRectSubPix(rgba[..., :3], (221, 221), (cx + dx, cy + dy)).astype(np.float32)
            t = cv2.warpAffine(cut, cv2.getRotationMatrix2D((110, 110), 90, 1), (221, 221))
            e = np.abs(cut - t)[15:-15, 15:-15].mean()
            if best is None or e < best[0]:
                best = (e, cx + dx, cy + dy)
    return best


if os.path.exists(os.path.join(V3, "cg/tr_1_car.jpg")):
    rgba, (x0, y0, x1, y1) = car()
    s = CAR_W / (x1 - x0)
    places = []
    for i, (cx, cy) in enumerate([(423, 808), (1590, 808)]):
        e, cx, cy = rim_centre(rgba, cx, cy)
        disc, r = turning_wheel(rgba, cx, cy)
        # under the turning disc: only the dark of the wheel well
        yy, xx = np.mgrid[0:rgba.shape[0], 0:rgba.shape[1]]
        inner = np.clip(RIM - 6 - np.hypot(xx - cx, yy - cy), 0, 1)[..., None]
        rgba = (rgba * (1 - inner) + np.array([26, 30, 34, 225]) * inner).astype(np.uint8)
        n = round((2 * r + 1) * s)
        write(f"tr_wheel{i + 1}.webp", cv2.resize(disc, (n, n), interpolation=cv2.INTER_AREA), cv2.IMWRITE_WEBP_QUALITY, 90)
        places.append((round((cx - x0) * s, 1), round((cy - y0) * s, 1), n))
        print("  centre", cx, cy, "error", round(float(e), 1))
    crop = rgba[y0:y1, x0:x1]
    write("tr_car.webp", cv2.resize(crop, (CAR_W, round((y1 - y0) * s)), interpolation=cv2.INTER_AREA), cv2.IMWRITE_WEBP_QUALITY, 90)
    print("  wheels in the car picture (x, y, size):", places)

if os.path.exists(os.path.join(V3, "cg/tr_2_tram.jpg")):
    im = cv2.resize(read("cg/tr_2_tram.jpg"), (1920, 1080), interpolation=cv2.INTER_AREA).astype(np.float32)
    b, g, r = im[..., 0], im[..., 1], im[..., 2]
    k = np.clip((np.minimum(r, b) - g - 24) / 190, 0, 1)  # how much window colour
    k[k > 0.9] = 1
    out = im.copy()
    a = np.maximum(1 - k, 1e-3)
    for c, v in ((0, 255), (1, 0), (2, 255)):
        out[..., c] = np.clip((im[..., c] - v * k) / a, 0, 255)
    edge = (k > 0.02)
    lim = out[..., 1] + 22
    for c in (0, 2):
        out[..., c] = np.where(edge, np.minimum(out[..., c], lim), out[..., c])
    write("tr_tram.webp", np.dstack([out, (1 - k) * 255]).astype(np.uint8), cv2.IMWRITE_WEBP_QUALITY, 90)
