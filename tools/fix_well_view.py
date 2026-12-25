"""Two repairs on Gemini's close view of the well (25 Dec 2026), which was drawn from the garden picture's own framing:
hairline cracks beside the corner of the yellow wall are painted out, and the scrape on the rim is made wider,
because it is a clue and has to be seen at game size.

usage: python -X utf8 web-demo/tools/fix_well_view.py <Gemini's picture>     -> assets/v3/backgrounds/cu_v_well.jpg
"""
import os
import sys

import cv2
import numpy as np

V3 = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'v3')
a = cv2.imread(sys.argv[1])
out = a.copy()

x0, y0, x1, y1 = 321, 380, 500, 905
part = a[y0:y1, x0:x1]
dark = cv2.morphologyEx(cv2.cvtColor(part, cv2.COLOR_BGR2GRAY), cv2.MORPH_BLACKHAT,
                        cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
yy, xx = np.mgrid[y0:y1, x0:x1]
mask = cv2.dilate((dark > 14).astype(np.uint8) * 255, np.ones((7, 7), np.uint8))
mask[(yy > 640) & (xx > 480 - (yy - 640) * .12)] = 0  # the well's own edge stays
out[y0:y1, x0:x1] = cv2.inpaint(part, mask, 7, cv2.INPAINT_TELEA)

line = np.array([(900, 940), (980, 974), (1060, 999), (1130, 1014), (1210, 1022), (1280, 1025), (1380, 1025)], float)
curve = np.polyfit(line[:, 0] - 1100, line[:, 1], 4)
h, w = a.shape[:2]
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
X0, X1 = 870, 1390
t = np.clip((xx - X0) / (X1 - X0), 0, 1)
amp = np.clip(np.sin(np.pi * t), 0, 1) ** .6
amp[(xx <= X0) | (xx >= X1)] = 0
d = yy - np.polyval(curve, np.clip(xx, X0, X1) - 1100).astype(np.float32)
k = .52 * amp * np.clip(1 - (d / 62) ** 2, 0, 1) ** 1.2
moved = cv2.remap(out, xx, (yy - d * k).astype(np.float32), cv2.INTER_CUBIC)
f = moved.astype(np.float32)
pale = np.clip((f[..., 1] - 150) / 40, 0, 1) * np.clip((f[..., 2] - 190) / 25, 0, 1) * ((np.abs(d) < 40) & (amp > .2))
pale = cv2.GaussianBlur(pale.astype(np.float32), (0, 0), 1.5)[..., None]
f = np.clip(f * (1 - .45 * pale) + np.float32([196, 232, 250]) * .45 * pale, 0, 255).astype(np.uint8)
touched = (k > 0) | (pale[..., 0] > 0)
out[touched] = f[touched]
cv2.imwrite(os.path.join(V3, 'backgrounds', 'cu_v_well.jpg'), out, [cv2.IMWRITE_JPEG_QUALITY, 95])
