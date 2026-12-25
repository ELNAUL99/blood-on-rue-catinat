"""The hallway at night with the study already sealed (kept for later chapters; Chapter 2's visit is in the kitchen): the lamplit evening picture
(v_corridor.before.jpg), wearing the broken, sealed doors of v_corridor.jpg. Same view, so they lie on each other.
Writes _superseded/v_corridor.night.shelves_by_door.jpg; build_corridor_doorway.py then puts the real kitchen behind the
doorway and writes the master."""
import os

import cv2
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V3 = os.path.join(ROOT, 'assets', 'v3', '_superseded')
day, eve = (cv2.imread(os.path.join(V3, f)).astype(np.float32) for f in ('v_corridor.shelves_by_door.jpg', 'v_corridor.before.shelves_by_door.jpg'))
h, w = day.shape[:2]
k = w / 1920
# stage pixels: the main door with its bands, cracks and splinters; the side door's band
AREAS = [[(1180, 330), (1262, 215), (1655, 215), (1720, 330), (1720, 880), (1700, 1040), (1120, 1040), (1120, 930), (1200, 860)],
         [(828, 478), (900, 470), (900, 545), (828, 545)]]
m = np.zeros((h, w), np.uint8)
for a in AREAS:
    cv2.fillPoly(m, [np.int32(np.float32(a) * k)], 255)
hard = m > 0
near = cv2.dilate(m, np.ones((61, 61), np.uint8)) > 0
ring = near & ~hard  # the plain wall round the doors: how much warmer and darker the evening is
tone = eve[ring].mean(0) / day[ring].mean(0)
soft = cv2.GaussianBlur(m, (0, 0), 9 * k)[..., None] / 255.
out = eve * (1 - soft) + day * tone * soft
g = np.zeros((h, w), np.uint8)  # the garden seen through the kitchen's back door: night
cv2.fillPoly(g, [np.int32(np.float32([(595, 433), (692, 433), (692, 627), (595, 627)]) * k)], 255)
g = cv2.GaussianBlur(g, (0, 0), 1.5 * k)[..., None] / 255.
out = out * (1 - g) + out * np.float32([.42, .32, .27]) * g
print('tone', tone.round(3))
out = out.clip(0, 255).astype(np.uint8)
cv2.imwrite(os.path.join(V3, 'v_corridor.night.shelves_by_door.jpg'), out, [cv2.IMWRITE_JPEG_QUALITY, 95])
