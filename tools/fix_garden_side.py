"""The back garden and its two close views, turned to fit the house plan.

House plan (seen from above, front hall on the left): the corridor runs right to the kitchen, whose door
opens on the garden at the right; the study lies below the corridor, its window on that same garden wall,
below the kitchen. So whoever stands in the garden and faces the wall has the kitchen on the RIGHT and the
study window on the LEFT. All three were painted the other way round.

Reads  backgrounds/v_garden.painted.jpg, _superseded/cu_v_sidewindow.kitchen_left.jpg, _superseded/cu_v_mud.kitchen_left.jpg
Writes backgrounds/v_garden.jpg, cu_v_sidewindow.jpg, cu_v_mud.jpg
"""
from pathlib import Path

import numpy as np
from PIL import Image

ART = Path(__file__).resolve().parents[2] / 'assets' / 'v3'
CROP = (1147, 337, 1511, 891)  # the window, in the painting
Z = 1040 / 554  # the measurements below were taken on this crop, enlarged so many times


def one_leaf(im):
    """The painting has two shutter leaves; the story and the close view have one, hinged on the left."""
    v = lambda n: round(n / Z)
    x0, y0, x1, y1 = CROP
    w = im[y0:y1, x0:x1]
    src = w.copy()

    # the two middle stiles become louvres, and the rail below them runs through, carried on from the left half
    a, b, strip = v(264), v(402), v(24)
    for x in range(a, b):
        n = (x - a) % (2 * strip)
        n = n if n < strip else 2 * strip - 1 - n
        w[v(138):v(934), x] = src[v(138):v(934), a - 1 - n]
    for k in range(1, 5):  # soften the two joins
        w[v(138):v(934), b - 1 + k] = w[v(138):v(934), b - 1] * (1 - k / 5) + src[v(138):v(934), b - 1 + k] * (k / 5)
    # the gap between the leaves in the top rail, and the line where the louvres begin
    for top, bottom, c0, c1 in ((v(82), v(120), v(286), v(376)),):
        for x in range(c0, c1):
            f = (x - c0) / (c1 - c0)
            w[top:bottom, x] = src[top:bottom, c0 - 1] * (1 - f) + src[top:bottom, c1] * f
    for x in range(v(262), v(402)):
        f = (x - v(262)) / (v(402) - v(262))
        w[v(120):v(138), x] = src[v(120):v(138), v(262)] * (1 - f) + src[v(120):v(138), v(402)] * f
    # no hinges on the free edge
    for top, bottom in ((v(314), v(394)), (v(758), v(838))):
        n = bottom - top
        for y in range(n):
            f = y / (n - 1)
            w[top + y, v(552):v(602)] = src[top - 1 - y, v(552):v(602)] * (1 - f) + src[bottom + n - 1 - y, v(552):v(602)] * f


def main():
    new, old = ART / 'backgrounds', ART / '_superseded'
    im = np.asarray(Image.open(new / 'v_garden.painted.jpg').convert('RGB')).copy()
    one_leaf(im)
    Image.fromarray(im[:, ::-1]).save(new / 'v_garden.jpg', quality=95, subsampling=0)
    for name in ('cu_v_sidewindow', 'cu_v_mud'):
        im = np.asarray(Image.open(old / f'{name}.kitchen_left.jpg').convert('RGB'))
        Image.fromarray(im[:, ::-1]).save(new / f'{name}.jpg', quality=95, subsampling=0)


if __name__ == '__main__':
    main()
