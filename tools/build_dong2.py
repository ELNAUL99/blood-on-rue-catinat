"""Give Dong's rig the new face (approved 2026-12-24) and broader shoulders.

The new drawings (dong2.*.jpg) sit on the old rig's canvas to the pixel, so the old bodies stay:
  1. build_rig + build_dong_envelope make the old layers from the old masters
  2. the heads, blink and mouth are replaced by the new ones; pose_folded is the new drawing
  3. every body layer is widened around the neck by up to 10 % and its skin is matched to the new face

usage: python web-demo/tools/build_dong2.py
The Unity export calls main(rigs_folder, 1.0, poses) for the same rig at full size. The numbers below are
half-size pixels; K scales them.
"""
import json, os, shutil, sys, tempfile
import numpy as np
import cv2
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_rig as B
import build_dong_envelope

S, K = 0.5, 1
SRC = os.path.join(B.SRC, 'dong')
OUT = os.path.join(B.OUT, 'dong')
odd = lambda n: (int(n * K) // 2 * 2 + 1,) * 2 if K != 1 else (n, n)   # brush size
new = lambda n: B.load(os.path.join(SRC, f'dong2.{n}.jpg'))

# everything above this line belongs to the head: under the ear, then along the lower edge of the jaw's ink
JAW = [(600, 0), (1080, 0), (1080, 300), (955, 312), (946, 340), (933, 357), (921, 361), (916, 380), (909, 400),
       (893, 420), (870, 438), (850, 451), (832, 455), (808, 452), (800, 442), (786, 424), (740, 380), (600, 330)]
NECK = (844, 448)              # head pivot, as on the old rig
THROAT = [(400, 168), (482, 168), (482, 198), (465, 204), (463, 220), (452, 236), (440, 250), (415, 250), (409, 235), (406, 222), (400, 215)]  # half size
AXIS, TOP, TALL = 422, 66, 1051  # on the half-size canvas
REACH = 125                    # beyond this far from the neck a limb is moved outwards, not stretched
WIDE_AT = [0, .135, .20, .42, .55, .93, 1]
WIDE = [1, 1, 1.10, 1.10, 1.07, 1.04, 1.03]


def widen(rgba, off=(0, 0)):
    h, w = rgba.shape[:2]
    ys = (np.arange(h) - off[1] - TOP * K) / (TALL * K)
    k = np.interp(ys, WIDE_AT, WIDE)
    n = 20 * K
    k = np.convolve(np.pad(k, n, mode='edge'), np.ones(2 * n + 1) / (2 * n + 1), mode='valid')[:, None]
    u = np.arange(w)[None, :] - (AXIS * K + off[0])
    src = np.where(np.abs(u) <= k * REACH * K, u / k, u - np.sign(u) * (k - 1) * REACH * K) + AXIS * K + off[0]
    yy = np.repeat(np.arange(h)[:, None], w, 1)
    a = rgba[..., 3:] / 255
    pm = np.dstack([rgba[..., :3] * a, rgba[..., 3:]]).astype(np.float32)
    o = cv2.remap(pm, src.astype(np.float32), yy.astype(np.float32), cv2.INTER_CUBIC)
    al = np.clip(o[..., 3:], 0, 255)
    return np.dstack([np.clip(o[..., :3] / np.maximum(al / 255, 1e-3), 0, 255), al])


def peel(rgba, depth=3):
    """Take off the thin rim of pale paper left outside the ink line."""
    rgb, a = rgba[..., :3], rgba[..., 3].copy()
    pale = rgb.min(axis=2) > 120
    for _ in range(depth * K):
        outside = cv2.dilate((a < 40).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
        a[outside & pale & (a >= 40)] = 0
    return np.dstack([rgb, np.minimum(a, cv2.GaussianBlur(a, odd(3), 0) * 1.3)])


def skin(rgb):
    r, g, b = [rgb[..., i].astype(np.float32) for i in range(3)]
    return (r > 90) & (r - g > 22) & (r - b > 48) & (r - g < 95) & (g > b)


def main(rigs=None, scale=0.5, poses=('fists', 'folded', 'pockets', 'seated', 'smoke')):
    global S, K, OUT
    S, K = scale, round(scale / .5)
    if rigs:
        B.OUT, OUT = rigs, os.path.join(rigs, 'dong')
    PX, PY = 200 * K, 200 * K   # room around the canvas while working
    # step 1 is slow and its masters are final, so its result is kept
    cache = os.path.join(tempfile.gettempdir(), 'dong_old_layers' + ('' if K == 1 else f'_{K}x_' + '_'.join(poses)))
    if not os.path.exists(os.path.join(cache, 'rig.json')):
        B.main('dong', S, only=poses)
        if not rigs or 'envelope' in poses:
            build_dong_envelope.main(OUT, K)
        shutil.copytree(OUT, cache, dirs_exist_ok=True)
    shutil.copytree(cache, OUT, dirs_exist_ok=True)
    p = os.path.join(OUT, 'rig.json')
    info = json.load(open(p, encoding='utf-8'))
    L = info['layers']
    CW, CH = info['canvas']

    def read(name):
        e = L[name]
        c = np.zeros((CH + PY, CW + 2 * PX, 4), np.float32)
        im = np.asarray(Image.open(os.path.join(OUT, name + '.png')).convert('RGBA')).astype(np.float32)
        c[e['y']:e['y'] + im.shape[0], e['x'] + PX:e['x'] + PX + im.shape[1]] = im
        return c

    def write(name, c, pivot=None, **extra):
        ys, xs = np.nonzero(c[..., 3] > 3)
        x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
        Image.fromarray(np.clip(np.round(c[y0:y1, x0:x1]), 0, 255).astype(np.uint8), 'RGBA').save(os.path.join(OUT, name + '.png'), optimize=True)
        e = {'x': int(x0) - PX, 'y': int(y0), 'w': int(x1 - x0), 'h': int(y1 - y0)}
        if pivot:
            e['pivot'] = pivot
        e.update(extra)
        L[name] = e

    def half(img, alpha):
        """full-size drawing + mask -> half-size canvas layer"""
        a = alpha.astype(np.float32)[..., None]
        pm = np.dstack([np.clip(img, 0, 255) * a, a * 255]).astype(np.float32)
        o = cv2.resize(pm, (CW, CH), interpolation=cv2.INTER_AREA)
        al = o[..., 3:]
        c = np.zeros((CH + PY, CW + 2 * PX, 4), np.float32)
        c[:CH, PX:PX + CW] = np.dstack([o[..., :3] / np.maximum(al / 255, 1e-3), al])
        return c

    base = new('pose.folded')
    H, W = base.shape[:2]
    above = np.zeros((H, W), np.uint8)
    cv2.fillPoly(above, [np.array(JAW, np.int32)], 1)

    def head_mask(img):
        m = B.fg_mask(img) & above
        # the paper shows between the loose strands: a pixel's darkness is its cover
        cover = np.clip((250 - img.min(axis=2)) / 60, 0, 1)
        inside = cv2.erode(B.fill_holes(m), np.ones((7, 7), np.uint8))
        return np.where(inside > 0, 1.0, cv2.GaussianBlur(m.astype(np.float32), (3, 3), 0) * cover)

    pivot = [round(NECK[0] * S), round(NECK[1] * S)]
    heads = {'head': base}
    for n in ('angry', 'sad', 'surprised', 'thinking'):
        heads['head_' + n] = new('expr.' + n)
    for name, img in heads.items():
        write(name, half(img, head_mask(img)), pivot)
    e = L['head']
    e['box'] = [e['x'] - 10 * K, e['y'] - 10 * K, e['x'] + e['w'] + 10 * K, e['y'] + e['h'] + 10 * K]
    hm = (head_mask(base) > .5).astype(np.uint8)
    for name, n, lo, hi in (('eyes_closed', 'face.blink', 270, 335), ('mouth_ah', 'face.ah', 365, 455)):
        img = new(n)
        m = B.diff_mask(base, img, thr=30, close=7, min_area=60) & hm
        m[:lo] = 0; m[hi:] = 0
        m = cv2.dilate(m, np.ones((9, 9), np.uint8)) & hm
        write(name, half(img, B.feather(m, 4) * hm))

    # skin of the new drawing against the old one, measured on the same crossed arms
    old = B.load(os.path.join(SRC, 'dong.pose.folded.jpg'))
    box = np.s_[480:1000, 520:1160]
    so, sn = old[box][skin(old[box])], base[box][skin(base[box])]
    gain = sn.mean(axis=0) / so.mean(axis=0)
    print('skin', so.mean(axis=0).round(), '->', sn.mean(axis=0).round())

    # the new crossed-arms drawing, without its head, on its own neck
    f = B.largest(B.fg_mask(base)) & (1 - above)
    write('pose_folded', half(base, B.feather(f, 1)), head_offset=[0, 0])
    # the old bodies get the new drawing's neck and collar opening: no trace of the old jaw is left
    neck = half(base, B.feather(f, 1))
    zone = np.zeros(neck.shape[:2], np.float32)
    cv2.fillPoly(zone, [np.array(THROAT, np.int32) * K + [PX, 0]], 1)
    zone = cv2.GaussianBlur(zone, odd(5), 0)[..., None]
    for name in [k for k in L if k == 'body' or k.startswith(('arm_', 'pose_'))]:
        off = L[name].get('head_offset', [0, 0])
        c = read(name)
        if name != 'pose_folded':
            m = cv2.GaussianBlur(skin(c[..., :3]).astype(np.float32), odd(5), 0)[..., None]
            c[..., :3] = np.clip(c[..., :3] * (1 + (gain - 1) * m), 0, 255)
        if name == 'body' or name.startswith('pose_') and name != 'pose_folded':
            M = np.float32([[1, 0, off[0]], [0, 1, off[1]]])
            sh = lambda a: cv2.warpAffine(a, M, (c.shape[1], c.shape[0]))
            z, nk = sh(zone)[..., None], sh(neck)
            a0, a1 = c[..., 3:] * (1 - z), nk[..., 3:] * z
            c = np.dstack([(c[..., :3] * a0 + nk[..., :3] * a1) / np.maximum(a0 + a1, 1e-3), a0 + a1])
            c[:168 * K + off[1], :, 3] = 0 if name in ('body', 'pose_seated') else c[:168 * K + off[1], :, 3]
            white = (c[..., :3].min(axis=2) > 240) & (c[..., 3] > 200)  # bare paper; his shirt is cream
            white[:250 * K + off[1]] = False; white[640 * K:] = False; white[:, :PX + K * (430 if name in ('pose_smoke', 'pose_envelope') else 290)] = False
            if name == 'pose_seated':
                c[:207 * K + off[1], PX + 469 * K + off[0]:, 3] = 0  # a tip of the old collar
            n, lab, st, _ = cv2.connectedComponentsWithStats(white.astype(np.uint8))
            gap = np.isin(lab, [i for i in range(1, n) if st[i, cv2.CC_STAT_AREA] >= 14 * K * K]).astype(np.uint8)
            near = cv2.dilate(gap, np.ones(odd(5), np.uint8)) & (c[..., :3].min(axis=2) > 175)
            c[..., 3] *= 1 - near
        if name == 'pose_smoke':  # bare paper between two fingers: the shadow colour the envelope pose uses there
            z = np.s_[284 * K:310 * K, PX + 225 * K:PX + 262 * K]
            pale = cv2.dilate((c[z][..., :3].min(axis=2) > 215).astype(np.uint8), np.ones(odd(3), np.uint8)) > 0
            c[z][pale, :3] = (92, 52, 38)
        raw = widen(c, (PX + off[0], off[1]))
        wide = peel(raw)
        if name == 'pose_envelope':  # the envelope is paper too: leave its edge alone
            wide[:300 * K, :PX + 325 * K] = raw[:300 * K, :PX + 325 * K]
        extra = {'head_offset': off} if 'head_offset' in L[name] else {}
        pv = L[name].get('pivot')
        if pv:
            pv = [int(round(AXIS * K + (pv[0] - AXIS * K) * 1.10)), pv[1]]
        write(name, wide, pv, **extra)
    A = [L[k] for k in ('body', 'arm_l', 'arm_r', 'head')]
    info['figure'] = [min(v['x'] for v in A), min(v['y'] for v in A), max(v['x'] + v['w'] for v in A), max(v['y'] + v['h'] for v in A)]
    with open(p, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump(info, fh, indent=1); fh.write('\n')
    print('figure', info['figure'])


if __name__ == '__main__':
    main()
