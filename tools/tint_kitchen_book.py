"""The account book on the kitchen table was painted black; its close view (cu_ledger.jpg) has a dull teal cover.
Run once on freshly drawn kitchens (assets/v3/backgrounds/v_kitchen*.jpg); writes them and the demo's copies."""
import os

import cv2
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
for src, out in (('v_kitchen', 'bg_v_kitchen'), ('v_kitchen.night', 'bg_v_kitchen_night')):
    p = os.path.join(ROOT, 'assets', 'v3', 'backgrounds', src + '.jpg')
    im = cv2.imread(p)
    k = im.shape[1] / 1920
    x0, y0, x1, y1 = [int(v * k) for v in (1462, 672, 1600, 728)]
    r = im[y0:y1, x0:x1].astype(np.float32)
    lum = r.mean(2)
    grey = (np.abs(r[..., 2] - r[..., 0]) < 22) & (lum < 92)
    n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(grey.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)))
    m = (lab == 1 + st[1:, 4].argmax()) & (lum < 92)
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), .8)[..., None] * np.clip((lum[..., None] - 18) / 25, 0, 1)
    r = r * (1 - m) + (lum[..., None] * np.float32([1.12, 1.2, .82]) + np.float32([5, 7, 0])) * m
    im[y0:y1, x0:x1] = r.clip(0, 255)
    cv2.imwrite(p, im, [cv2.IMWRITE_JPEG_QUALITY, 96])
    cv2.imwrite(os.path.join(ROOT, 'web-demo', 'assets', out + '.jpg'), cv2.resize(im, (1920, 1080), interpolation=cv2.INTER_AREA),
                [cv2.IMWRITE_JPEG_QUALITY, 85, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
