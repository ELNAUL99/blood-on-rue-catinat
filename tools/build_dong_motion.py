"""Đông's side-view walk and run, posed on a skeleton instead of played from a few drawn frames.

The parts are cut from the approved motion sheets (assets/prologue/0.3w_base.jpg, 0.3r_base.jpg):
torso, near arm, one trouser leg, one shoe; the far arm and leg are the same parts, darker, behind.
Feet follow a planned path (heel strike, flat, heel off, swing) and the knees are solved from it, so
a planted shoe stays planted: the game advances the loop by DISTANCE (cycle length in motion.json).

Output: assets/dong_walk.webp, dong_run.webp: one sheet per loop, `cols` frames a row, each frame
        fw x fh px with the feet on the 755/760 line and the hips in the middle.
        Copy the printed DONG_MOTION line into assets/anim.js (cycle = ground covered by one loop,
        as a share of the frame's height).
The same parts, pivots and curves can go into Unity's 2D skeleton later.

usage: python web-demo/tools/build_dong_motion.py [--parts out.png]
"""
import json, math, os, sys
import numpy as np
import cv2
from PIL import Image

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(HERE), 'assets', 'prologue')
OUT = os.path.join(HERE, 'assets')
CANVAS_H = 570
FIG_H = 1323.0                       # Đông's height on the walk sheet, hair to sole
S = 751 / 760 * CANVAS_H / FIG_H     # sheet px -> output px
RUN_K = 1.65                         # the run sheet is drawn this much smaller


# ---------- cutting ----------
def sheet(name, size=None, folder=SRC):
    """Sheet as float RGBA. The paper outside the ink becomes transparent; pixels on the rim are
    ink mixed with paper, so they turn into part-transparent ink instead of a pale halo."""
    im = Image.open(os.path.join(folder, name)).convert('RGB')
    if size:
        im = im.resize((round(im.width * size), round(im.height * size)), Image.LANCZOS)
    rgb = np.asarray(im).astype(np.float32)
    lo = rgb.min(axis=2)
    paper = (lo > 226).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(paper, connectivity=4)
    bg = lab == lab[2, 2]
    near = cv2.dilate(bg.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool)
    a = np.where(bg, 0, 1).astype(np.float32)
    rim = near & ~bg
    a[rim] = np.clip((255 - lo[rim]) / 195, 0, 1)
    k = a[rim][:, None]
    rgb[rim] = np.clip((rgb[rim] - 255 * (1 - k)) / np.maximum(k, .05), 0, 255)
    return np.dstack([rgb, a * 255])


def part(img, poly, off=(0, 0)):
    """Cut a polygon out of the sheet onto its own same-size canvas; off moves it (whole px)."""
    m = np.zeros(img.shape[:2], np.uint8)
    cv2.fillPoly(m, [np.int32(poly)], 255, cv2.LINE_AA)
    p = img.copy()
    p[..., 3] *= m / 255.0
    if off != (0, 0):
        p = cv2.warpAffine(p, np.float32([[1, 0, off[0]], [0, 1, off[1]]]), (img.shape[1], img.shape[0]))
    return p


def over(dst, src):
    a = src[..., 3:4] / 255.0
    b = dst[..., 3:4] / 255.0
    o = a + b * (1 - a)
    rgb = (src[..., :3] * a + dst[..., :3] * b * (1 - a)) / np.maximum(o, 1e-4)
    return np.dstack([rgb, o[..., 0] * 255])


def flat(shape, poly, colour):
    m = np.zeros(shape[:2], np.uint8)
    cv2.fillPoly(m, [np.int32(poly)], 255, cv2.LINE_AA)
    p = np.zeros(shape[:2] + (4,), np.float32)
    p[..., :3] = colour
    p[..., 3] = m
    return p


def tame(p, top):
    """Unpainted paper slivers inside dark cloth or leather: pull anything lighter than `top` down."""
    lum = p[..., :3].mean(axis=2, keepdims=True)
    p[..., :3] *= np.where(lum > top, (top + (lum - top) * .12) / np.maximum(lum, 1), 1)
    return p


def crop(p, x0, y0, x1, y1):
    return p[y0:y1, x0:x1].copy(), np.array([x0, y0], np.float32)


def darker(p, k=.74):
    q = p.copy()
    q[..., :3] *= k
    return q


w, r = sheet('0.3w_base.jpg'), sheet('0.3r_base.jpg')
VEST = (66, 92, 88)

# The approved new head (24 Dec 2026): a side view drawn over the walk sheet's pose, so it only needs the sheet's scale.
NEW = sheet('dong2.side.walk.jpg', FIG_H / 1981, os.path.join(os.path.dirname(HERE), 'assets', 'v3', 'characters', 'dong'))
_g = lambda a: cv2.cvtColor(np.clip(a[..., :3], 0, 255).astype(np.uint8), cv2.COLOR_RGB2GRAY)
_t = _g(w)[285:400, 345:480]          # collar and knot on the walk sheet
_, _score, _, _at = cv2.minMaxLoc(cv2.matchTemplate(_g(NEW), _t, cv2.TM_CCOEFF_NORMED))
NEW = cv2.warpAffine(NEW, np.float32([[1, 0, 345 - _at[0]], [0, 1, 285 - _at[1]]]), (700, 700))
print('new head: collar match', round(_score, 2), 'moved', 345 - _at[0], 285 - _at[1])
# above the collar's inner edge, on the walk sheet and on the run sheet
W_HEAD = [(300, 60), (580, 60), (580, 318), (453, 322), (443, 333), (437, 345), (437, 362), (441, 380), (443, 394), (437, 380), (427, 366), (428, 351), (415, 342),
          (400, 327), (384, 313), (372, 297), (369, 281), (300, 276)]
R_HEAD = [(200, 500), (420, 500), (420, 662), (334, 664), (328, 671), (321, 680), (320, 690), (317, 696), (313, 686), (312, 673), (306, 662), (298, 650), (288, 635),
          (285, 627), (200, 625)]
EAR, R_EAR = (408, 256), (313, 622)   # the same earlobe on both sheets


def without(p, poly):
    m = np.zeros(p.shape[:2], np.uint8)
    cv2.fillPoly(m, [np.int32(poly)], 255, cv2.LINE_AA)
    q = p.copy(); q[..., 3] *= 1 - m / 255.0
    return q


def grown(p, poly, px=7):
    """The polygon plus a few px, so the neck goes on under the collar."""
    m = np.zeros(p.shape[:2], np.uint8)
    cv2.fillPoly(m, [np.int32(poly)], 255)
    q = p.copy(); q[..., 3] *= cv2.dilate(m, np.ones((2 * px + 1,) * 2, np.uint8)) / 255.0
    return q


def skin(p):
    r_, g_, b_ = p[..., 0], p[..., 1], p[..., 2]
    return (r_ > 95) & (r_ - g_ > 14) & (r_ - b_ > 28) & (g_ > b_) & (p[..., 3] > 200)


def warm(p):
    """Hands of the old sheets are greyer than the new face."""
    m = cv2.GaussianBlur(skin(p).astype(np.float32), (7, 7), 0)[..., None]
    q = p.copy(); q[..., :3] = np.clip(q[..., :3] * (1 + (SKIN - 1) * m), 0, 255)
    return q


_o, _n = w[290:335, 385:425], NEW[290:335, 385:425]      # the neck, both drawings
SKIN = _n[skin(_n)][:, :3].mean(0) / _o[skin(_o)][:, :3].mean(0)
print('skin gain', SKIN.round(2))

ARM_EDGE = [(326, 341), (347, 375), (360, 425), (362, 455), (355, 487), (328, 508), (311, 540), (306, 566)]
# walk torso: the back of the waistcoat (hidden by the arm in frame 1) comes from frame 6
W_TORSO = flat(w.shape, [(335, 315), (292, 372), (280, 450), (292, 570), (292, 668), (350, 686), (372, 450), (345, 330)], VEST)
W_TORSO = over(W_TORSO, part(w, [(2378, 306), (2352, 340), (2323, 387), (2310, 450), (2313, 500), (2326, 570), (2330, 600), (2320, 675),
                                 (2395, 695), (2402, 655), (2383, 612), (2375, 550), (2352, 490), (2330, 440), (2332, 395), (2355, 360), (2385, 350)], (-2037, 0)))
W_TORSO = over(W_TORSO, part(w, [(300, 90), (560, 90), (560, 318), (482, 335), (470, 362), (485, 400), (496, 450), (500, 500), (500, 600), (502, 726), (494, 726),
                                 (484, 680), (440, 674), (430, 697), (405, 732), (350, 694), (287, 677), (298, 620), (308, 585)]
                                + ARM_EDGE[::-1] + [(288, 345), (300, 328), (340, 300), (338, 200)]))
tame(W_TORSO[540:680, 280:330], 105)  # unpainted specks along the back seam
W_TORSO = without(W_TORSO, W_HEAD)
_h = np.zeros_like(W_TORSO); _h[:700, :700] = grown(NEW, W_HEAD)
W_TORSO = over(_h, W_TORSO)
W_TORSO, O_TORSO = crop(W_TORSO, 250, 90, 560, 740)
UPPER = part(w, [(284, 336)] + ARM_EDGE + [(288, 580), (286, 605), (280, 640), (269, 662), (245, 653), (215, 647), (185, 652), (165, 600), (185, 540), (228, 440), (248, 380)])
UPPER, O_UPPER = crop(UPPER, 150, 320, 380, 680)
FORE = part(w, [(180, 655), (215, 652), (245, 658), (268, 664), (262, 700), (250, 780), (262, 840), (242, 892), (226, 920), (150, 920), (150, 840), (182, 770)])
for y in range(600, 672):  # carry the forearm up under the cuff, so a bent elbow never shows a gap
    FORE[y] = FORE[674]
FORE, O_FORE = crop(warm(FORE), 150, 600, 280, 920)
LEG = part(w, [(296, 664), (492, 664), (488, 740), (486, 800), (480, 835), (504, 900), (524, 1000), (536, 1040), (536, 1120), (549, 1200), (572, 1260), (570, 1300),
               (590, 1340), (540, 1356), (482, 1376), (458, 1310), (436, 1250), (416, 1150), (411, 1080), (404, 1054), (393, 1022), (382, 992), (364, 950), (346, 910), (328, 878), (308, 852), (296, 838),
               (276, 790), (274, 740), (290, 690)])
LEG, O_LEG = crop(tame(LEG, 112), 260, 650, 610, 1390)
SHOE = flat(w.shape, [(500, 1318), (565, 1306), (580, 1345), (560, 1375), (497, 1385)], (52, 34, 28))
SHOE = over(SHOE, part(w, [(484, 1369), (540, 1353), (578, 1335), (620, 1335), (660, 1368), (700, 1374), (709, 1392), (690, 1420), (640, 1440), (488, 1442), (476, 1400)]))
SHOE, O_SHOE = crop(tame(SHOE, 150), 470, 1290, 730, 1445)

# run: torso from frame 1 (tie flying), back of the waistcoat and the bent arm from frame 8
R_TORSO = flat(r.shape, [(242, 662), (219, 745), (214, 790), (204, 820), (255, 850), (276, 740), (266, 680)], VEST)
R_TORSO = over(R_TORSO, part(r, [(2510, 667), (2490, 705), (2481, 745), (2477, 790), (2456, 822), (2500, 846), (2530, 874), (2545, 850), (2545, 835), (2535, 795),
                                 (2515, 765), (2500, 730), (2505, 695), (2520, 678)], (-2268, -2)))
R_TORSO = over(R_TORSO, part(r, [(265, 530), (400, 530), (400, 650), (342, 668), (340, 690), (333, 698), (334, 760), (327, 810), (318, 876), (305, 876), (297, 852),
                                 (272, 852), (254, 870), (215, 838), (186, 822), (201, 790), (207, 764), (238, 757), (263, 738), (272, 708), (266, 684), (258, 668), (256, 648), (270, 638), (282, 622)]))
TIE = part(r, [(148, 632), (170, 620), (216, 621), (241, 634), (264, 654), (287, 679), (301, 696), (296, 706), (272, 692), (255, 667), (236, 651), (215, 643), (178, 652)])
R_ARM = part(r, [(2518, 676), (2545, 675), (2566, 698), (2580, 740), (2591, 779), (2606, 781), (2655, 770), (2664, 745), (2700, 738), (2714, 760), (2706, 796), (2660, 806),
                 (2611, 832), (2608, 840), (2590, 848), (2565, 838), (2550, 832), (2539, 796), (2524, 771), (2509, 753), (2499, 726), (2504, 694)])


R_TORSO, R_ARM = without(R_TORSO, R_HEAD), warm(R_ARM)


def big(p, x0, y0, x1, y1):
    q, o = crop(p, x0, y0, x1, y1)
    q[..., :3] *= q[..., 3:4] / 255
    q = cv2.resize(q, None, fx=RUN_K, fy=RUN_K, interpolation=cv2.INTER_CUBIC)
    q[..., 3] = np.clip(q[..., 3], 0, 255)
    q[..., :3] = np.clip(q[..., :3] / np.maximum(q[..., 3:4] / 255, 1e-3), 0, 255)
    return q, o * RUN_K


R_TORSO, OR_TORSO = big(R_TORSO, 170, 530, 400, 880)
_poly = [tuple((np.array(q) - R_EAR) * RUN_K + EAR) for q in R_HEAD]
_h = grown(NEW, _poly)
_d = np.array(R_EAR) * RUN_K - EAR - OR_TORSO
_h = cv2.warpAffine(_h, np.float32([[1, 0, _d[0]], [0, 1, _d[1]]]), R_TORSO.shape[1::-1])
R_TORSO = over(_h, R_TORSO)
TIE, O_TIE = big(TIE, 140, 590, 310, 720)
R_ARM, OR_ARM = big(R_ARM, 2490, 665, 2720, 855)

P = lambda *v: np.array(v, np.float32)
HIP, KNEE, ANKLE = P(390, 780), P(478, 1066), P(530, 1360)
SHOULDER, ELBOW, FAR_SHOULDER = P(306, 405), P(236, 606), P(455, 412)
R_HIP, R_SHOULDER, R_FAR = P(252, 893) * RUN_K, P(2540, 706) * RUN_K, P(318, 702) * RUN_K
R_NEAR = P(2540 - 2268, 704) * RUN_K
SOLE = 1433.0
THIGH, SHIN = float(np.hypot(*(KNEE - HIP))), float(np.hypot(*(ANKLE - KNEE)))
ang = lambda v: math.atan2(v[0], v[1])           # 0 = straight down, + = forward (picture right)
BIND_THIGH, BIND_SHIN = ang(KNEE - HIP), ang(ANKLE - KNEE)


def rot(a):  # turns a downward vector forward by a
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, s], [-s, c]], np.float32)


# ---------- drawing ----------
class Stage:
    def __init__(self, W, H):
        self.img = np.zeros((H, W, 4), np.float32)   # premultiplied, sheet scale

    def put(self, warped):
        a = warped[..., 3:4] / 255
        self.img = warped + self.img * (1 - a)

    def rigid(self, p, origin, pivot, a, at):
        """Rotate part p (drawn at `origin`) by a about sheet point `pivot`, landing on stage point `at`."""
        q = p.copy(); q[..., :3] *= q[..., 3:4] / 255
        R = rot(a)
        t = np.asarray(at, np.float32) - R @ (pivot - origin)
        self.put(cv2.warpAffine(q, np.hstack([R, t[:, None]]), self.img.shape[1::-1], flags=cv2.INTER_LINEAR))

    def mesh(self, p, origin, bend, step=14):
        """Draw part p with every grid point moved by bend(points): cloth that bends, no cut at the joint."""
        h, w_ = p.shape[:2]
        xs = np.append(np.arange(0, w_ - 1, step), w_ - 1); ys = np.append(np.arange(0, h - 1, step), h - 1)
        gx, gy = np.meshgrid(xs, ys)
        src = np.stack([gx, gy], -1).astype(np.float32)
        dst = bend(src.reshape(-1, 2) + origin).reshape(src.shape).astype(np.float32)
        H, W = self.img.shape[:2]
        mx = np.full((H, W), -9, np.float32); my = mx.copy()
        al = p[..., 3]
        for j in range(len(ys) - 1):
            for i in range(len(xs) - 1):
                if al[ys[j]:ys[j + 1] + 1, xs[i]:xs[i + 1] + 1].max() == 0:
                    continue
                for tri in (((j, i), (j, i + 1), (j + 1, i)), ((j, i + 1), (j + 1, i + 1), (j + 1, i))):
                    d = np.array([dst[t] for t in tri]); s = np.array([src[t] for t in tri])
                    x0, y0 = np.floor(d.min(0)).astype(int) - 1; x1, y1 = np.ceil(d.max(0)).astype(int) + 2
                    x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, W), min(y1, H)
                    if x0 >= x1 or y0 >= y1:
                        continue
                    m = np.zeros((y1 - y0, x1 - x0), np.uint8)
                    cv2.fillConvexPoly(m, np.int32(np.round(d - [x0, y0])), 1)
                    A = cv2.getAffineTransform(d, s)
                    yy, xx = np.nonzero(m)
                    X, Y = xx + x0, yy + y0
                    mx[Y, X] = A[0, 0] * X + A[0, 1] * Y + A[0, 2]
                    my[Y, X] = A[1, 0] * X + A[1, 1] * Y + A[1, 2]
        q = p.copy(); q[..., :3] *= q[..., 3:4] / 255
        self.put(cv2.remap(q, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0)))


def smooth(x):
    x = np.clip(x, 0, 1)
    return x * x * (3 - 2 * x)


def leg(st, hip, thigh, shin, foot, pelvis, far):
    """Trouser leg bent at hip and knee as one piece of cloth; shoe tucked under the hem."""
    knee = hip + rot(thigh) @ P(0, THIGH)
    ankle = knee + rot(shin) @ P(0, SHIN)
    tone = (lambda p: darker(p)) if far else (lambda p: p)
    st.rigid(tone(SHOE), O_SHOE, ANKLE, foot, ankle)
    dt, ds = thigh - BIND_THIGH, (shin - BIND_SHIN)
    axis = (KNEE - HIP) / THIGH
    kaxis = (ANKLE - HIP) / np.hypot(*(ANKLE - HIP))

    def turn(q, c, a):                      # rotate each point about c by its own angle
        v = q - c; co, si = np.cos(a), np.sin(a)
        return np.stack([c[0] + co * v[:, 0] + si * v[:, 1], c[1] - si * v[:, 0] + co * v[:, 1]], 1)

    def bend(q):
        kn = smooth(((q - KNEE) @ kaxis + 62) / 124)
        q2 = turn(q, KNEE, kn * (ds - dt))
        hp = smooth(((q - HIP) @ axis + 50) / 170)
        return turn(q2, HIP, pelvis + hp * (dt - pelvis)) - HIP + hip
    st.mesh(tone(LEG), O_LEG, bend)


def solve(hip, ankle):
    """Thigh and shin angles that put the ankle there, knee bending forward."""
    v = ankle - hip
    d = min(float(np.hypot(*v)), (THIGH + SHIN) * .999)
    base = ang(v)
    A = math.acos(np.clip((THIGH ** 2 + d ** 2 - SHIN ** 2) / (2 * THIGH * d), -1, 1))
    th = base + A
    kn = rot(th) @ P(0, THIGH)
    return th, ang(rot(base) @ P(0, d) - kn)


# ---------- gait ----------
HEEL, BALL = P(-34, SOLE - 1360), P(138, SOLE - 1362)    # from the ankle, foot flat


def on_ground(pivot, a, contact):
    """Ankle position when the foot, turned by a, stands on `contact` with its heel or ball."""
    return contact - rot(a) @ pivot


def hermite(p0, v0, p1, v1, t):
    t2, t3 = t * t, t * t * t
    return (2 * t3 - 3 * t2 + 1) * p0 + (t3 - 2 * t2 + t) * v0 + (-2 * t3 + 3 * t2) * p1 + (t3 - t2) * v1


def foot(ph, g):
    """Ankle (relative to the hip's x, on the ground line y=0 up) and foot angle at phase 0..1 (0 = heel strike)."""
    ph %= 1
    st, L = g['stance'], g['cycle']
    ax = g['strike']                                  # ankle x at heel strike, foot flat
    def stance(p):
        x = ax - p * L                                # where the flat foot's ankle would be
        u = p / st
        if u < g['flat']:
            a = g['toe_up'] * (1 - u / g['flat']) ** 1.5
            return on_ground(HEEL, a, P(x + HEEL[0], 0)), a
        if u < g['heel_off']:
            return P(x, HEEL[1] * -1), 0.0
        k = (u - g['heel_off']) / (1 - g['heel_off'])
        a = -g['push'] * k ** 1.6
        return on_ground(BALL, a, P(x + BALL[0], 0)), a
    if ph < st:
        return stance(ph)
    e = .004
    (p0, a0), (pb, _) = stance(st - 1e-6), stance(st - e)
    (p1, a1), (pf, _) = stance(0), stance(e)
    T = 1 - st
    t = (ph - st) / T
    v0, v1 = (p0 - pb) / e * T, (pf - p1) / e * T
    p = hermite(p0, v0 * .9, p1, v1 * .45, t)
    p = p + P(0, -g['lift'] * math.sin(math.pi * t) ** 1.3 * (1 - .45 * t))
    a = a0 + (a1 - a0) * smooth(t ** g['foot_late']) - g['curl'] * math.sin(math.pi * min(1, t * 1.25)) ** 2
    return p, float(a)


D = math.radians
WALK = dict(n=48, cycle=1000.0, stance=.60, strike=178, flat=.16, heel_off=.50, toe_up=D(18), push=D(45), lift=44, foot_late=1.0, curl=D(6),
            hip=647, bob=10, bob_at=.31, lean=0.0)
RUN = dict(n=36, cycle=1960.0, stance=.33, strike=190, flat=.12, heel_off=.42, toe_up=D(8), push=D(50), lift=235, foot_late=1.3, curl=D(34),
           hip=612, bob=34, bob_at=.52, lean=D(4))


def frame(g, i, run):
    W, H = 1560, 1640
    gx, gy = W / 2, 1500.0
    ph = i / g['n']
    st = Stage(W, H)
    # hip height: lowest just after each foot lands, highest as the body passes over it (walk) / in the air (run)
    y = g['hip'] + g['bob'] * math.cos(4 * math.pi * (ph - g['bob_at']))
    hip = P(gx, gy - y)
    legs = []
    for off in (0, .5):
        p, a = foot(ph + off, g)
        ank = P(gx + p[0], gy + p[1])
        th, sh = solve(hip, ank)
        legs.append((th, sh, a))
    swing = math.cos(2 * math.pi * (ph - .02))      # +1: near leg forward, near arm back
    lean = g['lean'] + D(1.0) * math.sin(4 * math.pi * ph)
    body = lambda q, h0: hip + rot(-lean) @ (q - h0)
    if run:
        arm = lambda s: D(-17) - D(34) * s
        far_at, near_at = body(R_FAR, R_HIP), body(R_NEAR, R_HIP)
        st.rigid(darker(R_ARM, .8), OR_ARM, R_SHOULDER, arm(-swing) - D(4), far_at)
    else:
        def arm(s, at, far):
            up = D(1) - D(18) * s                   # upper arm from straight down
            fo = up + D(9) + D(7) * (1 - s)       # the elbow bends more as the arm comes forward
            t = (lambda p: darker(p, .8)) if far else (lambda p: p)
            b_up, b_fo = ang(ELBOW - SHOULDER), D(-4)
            elbow = np.asarray(at) + rot(up - b_up) @ (ELBOW - SHOULDER)
            st.rigid(t(FORE), O_FORE, ELBOW, fo - b_fo, elbow)
            st.rigid(t(UPPER), O_UPPER, SHOULDER, up - b_up, at)
        far_at, near_at = body(FAR_SHOULDER, HIP), body(SHOULDER, HIP)
        arm(-swing, far_at, True)
    leg(st, hip, *legs[1], -lean, True)
    leg(st, hip, *legs[0], -lean, False)
    if run:
        st.rigid(R_TORSO, OR_TORSO, R_HIP, -lean, hip)
        st.rigid(R_ARM, OR_ARM, R_SHOULDER, arm(swing), near_at)
        def flap(q):                               # the tie ripples behind him, still at the knot
            k = np.clip((245 * RUN_K - q[:, 0]) / (95 * RUN_K), 0, 1)
            d = 17 * k * np.sin(4 * math.pi * ph + 2.6 * k)
            q = q + np.stack([0 * d, d], 1)
            return (q - R_HIP) @ rot(-lean).T + hip
        st.mesh(TIE, O_TIE, flap, 10)
    else:
        st.rigid(W_TORSO, O_TORSO, HIP, -lean, hip)
        arm(swing, near_at, False)
    return st.img, gx, gy


def cell(name, i):
    return _cell(*{'dong_walk': (WALK, False), 'dong_run': (RUN, True)}[name], i)


def _cell(g, run, i):
    im, gx, gy = frame(g, i, run)
    half = 420 if run else 330
    base = 755 / 760 * CANVAS_H                 # the ground line inside the canvas
    Wc = 2 * round(half * S / 0.72)
    M = np.float32([[S, 0, Wc / 2 - gx * S], [0, S, base - gy * S]])
    blur = cv2.GaussianBlur(im, (0, 0), .55 / S * .8)
    q = cv2.warpAffine(blur, M, (Wc, CANVAS_H), flags=cv2.INTER_LINEAR)
    a = np.clip(q[..., 3:4], 0, 255)
    q = np.dstack([np.clip(q[..., :3] * 255 / np.maximum(a, 1), 0, 255), a])
    return Image.fromarray(q.astype(np.uint8), 'RGBA')


def bake(name, g, run, pool):
    out = list(pool.map(cell, [name] * g['n'], range(g['n'])))
    cols = 6
    fw, fh = out[0].size
    sheet_ = Image.new('RGBA', (cols * fw, -(-len(out) // cols) * fh))
    for i, im in enumerate(out):
        sheet_.paste(im, (i % cols * fw, i // cols * fh))
    path = os.path.join(OUT, name + '.webp')
    sheet_.save(path, quality=88, alpha_quality=95, method=6)
    print(name, len(out), 'frames', sheet_.size, os.path.getsize(path) // 1024, 'KB')
    return {'n': g['n'], 'cols': cols, 'fw': fw, 'fh': fh, 'cycle': round(g['cycle'] * S / CANVAS_H, 4)}


if __name__ == '__main__':
    if '--parts' in sys.argv:
        ps = [W_TORSO, UPPER, FORE, LEG, SHOE, R_TORSO, TIE, R_ARM]
        sh = np.zeros((760, sum(p.shape[1] for p in ps) + 90, 4), np.float32); sh[:] = (200, 60, 200, 255); x = 5
        for p in ps:
            hh = min(760, p.shape[0]); a = p[:hh, :, 3:4] / 255
            sh[:hh, x:x + p.shape[1], :3] = p[:hh, :, :3] * a + sh[:hh, x:x + p.shape[1], :3] * (1 - a); x += p.shape[1] + 10
        Image.fromarray(sh[..., :3].astype(np.uint8)).save(sys.argv[sys.argv.index('--parts') + 1]); sys.exit()
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(4) as pool:      # four frames at a time
        m = {'walk': bake('dong_walk', WALK, False, pool), 'run': bake('dong_run', RUN, True, pool)}
    print('const DONG_MOTION = ' + json.dumps(m) + ';')
