"""Cut a character's reviewed v3 images into layers for the cut-out renderer.

Every input is an EDIT of the same rigging image (<cid>.rig.jpg), so all of them
line up to the pixel. Layers come from the differences:

  rig - edit.noarms  -> the two arms     (body under them comes from noarms)
  rig - edit.nohead  -> the head          (neck under it comes from nohead)
  rig - face.blink   -> closed-eye patch  (eyes only)
  rig - face.ah      -> open-mouth patch  (mouth only; the edit drifted the eyes)
  expr.*             -> whole head layer swapped (same head mask)
  pose.point         -> replacement for the screen-left arm

Output: web-demo/assets/rig/<cid>/*.png + rig.json (canvas size, pivots, boxes).
Screen-based names: arm_l is the arm on the LEFT of the picture.
Draw order: body, arms, head (the arm layers cover the body's finished armholes).

usage: python web-demo/tools/build_rig.py dong [scale]
"""
import json, os, sys, glob
import numpy as np
import cv2
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets', 'v3', 'characters')
OUT = os.path.join(ROOT, 'web-demo', 'assets', 'rig')


def load(p):
    return np.asarray(Image.open(p).convert('RGB')).astype(np.int16)


def fg_mask(img):
    """Foreground = everything not connected to the border through near-white."""
    white = (img.min(axis=2) > 232).astype(np.uint8)
    h, w = white.shape
    ff = white.copy()
    m = np.zeros((h + 2, w + 2), np.uint8)
    for x in range(0, w, 8):
        for y in (0, h - 1):
            if ff[y, x] == 1:
                cv2.floodFill(ff, m, (x, y), 2)
    for y in range(0, h, 8):
        for x in (0, w - 1):
            if ff[y, x] == 1:
                cv2.floodFill(ff, m, (x, y), 2)
    fg = (ff != 2).astype(np.uint8)
    fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    return fg


# gaps the test below cannot tell from white cloth: a point inside each, in source pixels
POCKET_SEEDS = {('cubi', 'paper'): [(1087, 1135)]}  # between the strap and the sleeve


def paper_pockets(img, fg, body, min_area=350, seeds=()):
    """Blank paper shut in by the figure (between an arm and the waist, say): fg_mask only clears
    white that reaches the border. A pocket is flat, pure white and lies outside the armless body,
    which tells it from white cloth."""
    white = ((img.min(axis=2) > 246) & (fg > 0)).astype(np.uint8)
    white = cv2.morphologyEx(white, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(white)
    out = np.zeros_like(fg)
    for i in range(1, n):
        if stats[i, cv2.CC_STAT_AREA] < min_area:
            continue
        c = lab == i
        flat = img[c].std() < 1.5 and img[c].mean() >= 254  # bare paper, wherever it is
        if flat or (body[c].mean() < 0.4 and img[c].std() < 2.5) or any(c[y, x] for x, y in seeds):
            out[c] = 1
    return cv2.dilate(out, np.ones((7, 7), np.uint8)) & (img.min(axis=2) > 225).astype(np.uint8)


def diff_mask(a, b, thr=38, close=9, min_area=400):
    d = np.abs(a - b).max(axis=2)
    m = (d > thr).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((close, close), np.uint8))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m)
    keep = np.zeros_like(m)
    for i in range(1, n):
        if stats[i, cv2.CC_STAT_AREA] >= min_area:
            keep[lab == i] = 1
    return keep


def fill_holes(m):
    h, w = m.shape
    inv = (1 - m).astype(np.uint8)
    ff = inv.copy()
    mk = np.zeros((h + 2, w + 2), np.uint8)
    cv2.floodFill(ff, mk, (0, 0), 2)
    return np.where(ff == 2, 0, 1).astype(np.uint8)


def largest(m):
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8))
    if n <= 1:
        return m
    i = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    return (lab == i).astype(np.uint8)


def solid(m, fg, k=25):
    """Close gaps where the part's colour matched what was under it, fill holes, keep one piece."""
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((k, k), np.uint8))
    m = largest(fill_holes(m)) & fg
    # trim thin slivers along the edge (same-colour cloth under the arm leaves ragged
    # strips); fingers are ~25 px wide at full size, so an 11 px opening keeps them.
    core = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((11, 11), np.uint8))
    return largest(core) & fg


def feather(m, r=3):
    a = cv2.GaussianBlur(m.astype(np.float32), (r * 2 + 1, r * 2 + 1), 0)
    return np.clip(a, 0, 1)


def save_layer(img, alpha, path, box=None, scale=1.0):
    rgba = np.dstack([np.clip(img, 0, 255).astype(np.uint8), (np.clip(alpha, 0, 1) * 255).astype(np.uint8)])
    im = Image.fromarray(rgba, 'RGBA')
    if box:
        im = im.crop(box)
    if scale != 1.0:
        im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
    im.save(path, optimize=True)


def bbox(m, pad=0):
    ys, xs = np.nonzero(m)
    h, w = m.shape
    return (max(0, xs.min() - pad), max(0, ys.min() - pad), min(w, xs.max() + 1 + pad), min(h, ys.max() + 1 + pad))


def main(cid, scale, only=None):
    """only: names of the scene poses to build (default: all of them)"""
    d = os.path.join(SRC, cid)
    f = lambda n: os.path.join(d, f'{cid}.{n}.jpg')
    out = os.path.join(OUT, cid)
    os.makedirs(out, exist_ok=True)
    rig = load(f('rig'))
    H, W = rig.shape[:2]
    fg = fg_mask(rig)

    # ---- head ----
    nohead = load(f('edit.nohead'))
    noarms = load(f('edit.noarms'))
    # edit.nohead may be an edit of the rig (arms on) or of edit.noarms (arms already gone):
    # diff it against whichever it came from, i.e. whichever differs least, so only the head shows.
    head_m = min((fill_holes(diff_mask(src, nohead, close=15)) & fg for src in (rig, noarms)), key=lambda m: m.sum())
    head_m = cv2.dilate(head_m, np.ones((5, 5), np.uint8)) & fg
    hb = bbox(head_m, pad=24)

    # ---- arms ----
    noarms = load(f('edit.noarms'))
    arm_m = diff_mask(rig, noarms, close=11) & fg
    arm_m = arm_m & (1 - head_m)
    torso_fg = fg_mask(noarms)
    ys, xs = np.nonzero(torso_fg[int(H * .25):int(H * .45)])
    cx = int(np.median(xs))
    left = arm_m.copy(); left[:, cx:] = 0
    right = arm_m.copy(); right[:, :cx] = 0
    left, right = solid(left, fg), solid(right, fg)

    # ---- body = noarms with the head swapped for nohead's neck ----
    body = noarms.copy()
    hm3 = head_m.astype(bool)
    body[hm3] = nohead[hm3]
    # near the head's outline, paint nohead's neck stub with the rig's own neck, so the
    # stub's inked cap can't peek out past the jaw when the head turns a few degrees
    inner = cv2.erode(head_m.astype(np.uint8), np.ones((25, 25), np.uint8)).astype(bool)
    stub_edge = hm3 & ~inner & fg_mask(nohead).astype(bool)
    body[stub_edge] = rig[stub_edge]
    body_fg = largest(fg_mask(body))

    info = {'canvas': [round(W * scale), round(H * scale)], 'scale': scale, 'layers': {}}

    def put(name, img, alpha, m_for_box, pivot=None):
        b = bbox(m_for_box, pad=4)
        save_layer(img, alpha, os.path.join(out, name + '.png'), b, scale)
        e = {'x': round(b[0] * scale), 'y': round(b[1] * scale),
             'w': max(1, round((b[2] - b[0]) * scale)), 'h': max(1, round((b[3] - b[1]) * scale))}
        if pivot:
            e['pivot'] = [round(pivot[0] * scale), round(pivot[1] * scale)]
        info['layers'][name] = e

    def shoulder(m):
        ys, xs = np.nonzero(m)
        top = ys.min()
        band = xs[ys < top + 60]
        return (int(np.median(band)), int(top + 40))

    put('body', body, feather(body_fg, 1), body_fg)
    put('arm_l', rig, feather(left, 1), left, shoulder(left))
    put('arm_r', rig, feather(right, 1), right, shoulder(right))
    hy, hx = np.nonzero(head_m)
    neck = (int(np.median(hx[hy > hy.max() - 40])), int(hy.max() - 30))
    put('head', rig, feather(head_m, 1), head_m, neck)
    info['layers']['head']['box'] = [round(v * scale) for v in hb]

    # ---- face patches (eyes / mouth) ----
    fy0, fy1 = hb[1], hb[3]
    if fy1 - fy0 > 2 * (hb[2] - hb[0]):
        # long hair carried on the head layer (e.g. Lai's plait): keep the face bands on the face
        fy1 = fy0 + 1.3 * (hb[2] - hb[0])
    def patch(name, edit_name, y_from, y_to):
        p = f(edit_name)
        if not os.path.exists(p):
            return
        e = load(p)
        m = diff_mask(rig, e, thr=30, close=7, min_area=60) & head_m
        lim = np.zeros_like(m); lim[int(fy0 + (fy1 - fy0) * y_from):int(fy0 + (fy1 - fy0) * y_to), :] = 1
        m = cv2.dilate(m & lim, np.ones((9, 9), np.uint8)) & head_m
        if m.sum() == 0:
            print('  (no change found for', name, ')'); return
        put(name, e, feather(m, 4), m)
    patch('eyes_closed', 'face.blink', .25, .62)
    patch('mouth_ah', 'face.ah', .62, .95)

    # ---- expressions: whole head swaps ----
    for p in sorted(glob.glob(os.path.join(d, f'{cid}.expr.*.jpg'))):
        name = 'head_' + p.split('.expr.')[1][:-4]
        e = load(p)
        put(name, e, feather(head_m, 1), head_m, neck)

    # ---- pointing arm (replaces arm_l) ----
    if os.path.exists(f('pose.point')):
        pt = load(f('pose.point'))
        pfg = fg_mask(pt)
        m = diff_mask(rig, pt, close=11) & pfg
        m[:, cx:] = 0
        m = solid(m & (1 - head_m), pfg)
        put('arm_l_point', pt, feather(m, 1), m, shoulder(left))

    # ---- scene poses: one layer each = the whole figure except the head ----
    # <cid>.pose.<name>.jpg is an edit of the rig with the head kept in place (or moved as a
    # whole, e.g. seated: the shift is measured). The game draws pose_<name> instead of body+arms
    # and keeps the rig's heads, blink and mouth on top, offset by head_offset.
    gray = lambda a: cv2.cvtColor(np.clip(a, 0, 255).astype(np.uint8), cv2.COLOR_RGB2GRAY)
    hx0, hy0, hx1, hy1 = bbox(head_m)
    tmpl = gray(rig)[hy0:hy1, hx0:hx1]
    for p in sorted(glob.glob(os.path.join(d, f'{cid}.pose.*.jpg'))):
        pname = p.split('.pose.')[1][:-4]
        if pname == 'point' or (only is not None and pname not in only):
            continue
        pimg = load(p)
        if pimg.shape != rig.shape:
            pimg = np.asarray(Image.fromarray(pimg.astype(np.uint8)).resize((W, H), Image.LANCZOS)).astype(np.int16)
        # Gemini sometimes redraws a pose bigger (e.g. a squat zoomed to fill the frame). Find the
        # head's scale; if it is off, shrink/grow the whole drawing so the head matches the rig's
        # head again, and stand it on the rig's floor line, centred where the rig figure is.
        best = (float(cv2.minMaxLoc(cv2.matchTemplate(gray(pimg), tmpl, cv2.TM_CCOEFF_NORMED))[1]), 1.0)
        for s in (() if best[0] > 0.95 else np.arange(0.6, 1.62, 0.02)):  # already at the rig's size
            t = cv2.resize(tmpl, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
            if t.shape[0] >= H or t.shape[1] >= W:
                continue
            sc = cv2.minMaxLoc(cv2.matchTemplate(gray(pimg), t, cv2.TM_CCOEFF_NORMED))[1]
            if sc > best[0]:
                best = (sc, float(s))
        if abs(best[1] - 1) > 0.04 and best[0] >= 0.55:
            k = 1 / best[1]
            small = cv2.resize(np.clip(pimg, 0, 255).astype(np.uint8), None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
            sfg = fg_mask(small.astype(np.int16))
            ys, xs = np.nonzero(sfg)
            rys, rxs = np.nonzero(fg)
            ox = int((rxs.min() + rxs.max()) / 2 - (xs.min() + xs.max()) / 2)
            oy = int(rys.max() - ys.max())
            canvas = np.full((H, W, 3), 255, np.uint8)
            Mk = np.float32([[1, 0, ox], [0, 1, oy]])
            canvas = cv2.warpAffine(small, Mk, (W, H), borderValue=(255, 255, 255))
            pimg = canvas.astype(np.int16)
            print(f'  pose {pname}: drawn at {best[1]:.2f}x the rig, rescaled to match the head')
        res = cv2.matchTemplate(gray(pimg), tmpl, cv2.TM_CCOEFF_NORMED)
        _, score, _, loc = cv2.minMaxLoc(res)
        dx, dy = loc[0] - hx0, loc[1] - hy0
        if score < 0.55:
            print(f'  ! pose {pname}: head not found (score {score:.2f}), assuming no shift')
            dx = dy = 0
        M = np.float32([[1, 0, dx], [0, 1, dy]])
        shift = lambda a, interp=cv2.INTER_NEAREST: cv2.warpAffine(a, M, (W, H), flags=interp)
        hm_s = shift(head_m.astype(np.uint8)).astype(bool)
        pfg = fg_mask(pimg)
        n, lab, st, _ = cv2.connectedComponentsWithStats(pfg)
        keep = np.zeros_like(pfg)
        for i in range(1, n):
            if st[i, cv2.CC_STAT_AREA] > 4000:
                keep[lab == i] = 1
        # under the head: the rig's own neck (from the body layer), moved with the head
        pockets = paper_pockets(pimg, keep, shift(body_fg.astype(np.uint8)), seeds=POCKET_SEEDS.get((cid, pname), ()))
        if pockets.any():
            print(f'  pose {pname}: cut {int(pockets.sum())} px of enclosed paper')
            keep = keep & (1 - pockets)
        img = pimg.copy()
        body_s = np.dstack([shift(body[..., k].astype(np.float32), cv2.INTER_LINEAR) for k in range(3)])
        bfg_s = shift(body_fg.astype(np.uint8)).astype(bool)
        img[hm_s] = body_s[hm_s]
        m = (keep.astype(bool) & ~hm_s) | (hm_s & bfg_s)
        m = m.astype(np.uint8)
        put('pose_' + pname, img, feather(m, 1), m)
        info['layers']['pose_' + pname]['head_offset'] = [round(dx * scale), round(dy * scale)]
        # Long hair on the head layer (Lai's plait) must hang BEHIND whatever the pose holds in front
        # of it: that part goes on a small layer the game draws over the head.
        if hy1 - hy0 > 2 * (hx1 - hx0):
            rig_s = np.dstack([shift(rig[..., k].astype(np.float32), cv2.INTER_LINEAR) for k in range(3)]).astype(np.int16)
            near = cv2.dilate(hm_s.astype(np.uint8), np.ones((31, 31), np.uint8))
            near[:int(hy0 + dy + 1.6 * (hx1 - hx0))] = 0
            fr = diff_mask(rig_s, pimg, thr=45, close=21, min_area=1500) & near & keep
            fr[:, :] = fill_holes(fr) & near & keep
            if (fr & hm_s).sum() > 1500:
                put('front_' + pname, pimg, feather(fr, 1), fr)
                print(f'  pose {pname}: {int((fr & hm_s).sum())} px drawn in front of the hair')
        print(f'  pose {pname}: head score {score:.2f}, offset ({dx},{dy})')

    with open(os.path.join(out, 'rig.json'), 'w') as fh:
        L = [v for k, v in info['layers'].items() if k in ('body', 'arm_l', 'arm_r', 'head')]
        info['figure'] = [min(v['x'] for v in L), min(v['y'] for v in L),
                          max(v['x'] + v['w'] for v in L), max(v['y'] + v['h'] for v in L)]
        json.dump(info, fh, indent=1)
    print(cid, 'canvas', info['canvas'], 'layers', list(info['layers']))


if __name__ == '__main__':
    main(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 0.5)
