"""Turn the kitchen corridor round so that it fits the house plan: walking from the front hall to the
kitchen, the study is on the RIGHT. The side door is hung the other way (its free edge is nearer the front
hall, as seen from inside the study) and has no keyhole.

Reads assets/v3/_superseded/v_corridor.study_on_left.jpg, writes assets/v3/backgrounds/v_corridor.jpg.
"""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ART = Path(__file__).resolve().parents[2] / 'assets' / 'v3'
OX, OY = 480, 60  # the corner that the measurements below start from
LEAF = np.float32([(64, 284), (322, 352), (322, 1144), (64, 1250)]) + np.float32([OX, OY])  # corners of the door leaf


def main():
    im = np.asarray(Image.open(ART / '_superseded' / 'v_corridor.study_on_left.jpg').convert('RGB')).copy()
    h, w = im.shape[:2]

    # no keyhole: clean brass from just above it
    y, x = OY + 807, OX + 306
    im[y:y + 16, x:x + 12] = im[y - 13:y + 3, x:x + 12][::-1]

    # the leaf turned about its own middle, in perspective
    flipped = LEAF[[1, 0, 3, 2]]
    m = cv2.getPerspectiveTransform(LEAF, flipped)
    turned = cv2.warpPerspective(im, m, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    leaf = np.zeros((h, w), np.uint8)
    cv2.fillConvexPoly(leaf, np.int32(np.round(LEAF)), 255)
    knob = np.zeros((h, w), np.uint8)
    cv2.ellipse(knob, (OX + 326, OY + 782), (10, 16), 0, 0, 360, 255, -1)
    turned_knob = cv2.warpPerspective(knob, m, (w, h))

    # the old knob stuck out over the frame: fill that with the frame from just above
    y0, y1 = OY + 762, OY + 802
    x0, x1 = OX + 322, OX + 340
    im[y0:y1, x0:x1] = im[y0 - 42:y1 - 42, x0:x1]

    a = cv2.GaussianBlur(cv2.max(leaf, turned_knob), (0, 0), 0.7)[..., None] / 255
    im = (im * (1 - a) + turned * a).round().astype(np.uint8)
    Image.fromarray(im[:, ::-1]).save(ART / 'backgrounds' / 'v_corridor.jpg', quality=95, subsampling=0)


if __name__ == '__main__':
    main()
