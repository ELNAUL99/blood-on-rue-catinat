"""The quay with berth 6 empty and its lamps out, and barge No. 3 as a cut-out, from the two quay pictures.
Writes assets/bg_c3_quay_gone.jpg and assets/prop_c3_barge.png (facing left, bow lantern lit)."""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets"))
barge = Image.open("bg_c3_quay.jpg").convert("RGB")
empty = Image.open("bg_c3_quay_lamps.jpg").convert("RGB")


def mask(points, blur):
    m = Image.new("L", barge.size, 0)
    ImageDraw.Draw(m).polygon(points, fill=255)
    return m.filter(ImageFilter.GaussianBlur(blur))


# take the warm lamplight off the far pier, then lay the empty berth over the barge
cool = Image.fromarray((np.asarray(empty) * np.array([0.60, 0.72, 0.86])).clip(0, 255).astype("uint8"))
cold = Image.blend(empty.convert("L").convert("RGB"), Image.new("RGB", empty.size, (18, 26, 38)), 0.6)
pier = mask([(1190, 474), (1600, 474), (1920, 480), (1920, 575), (1190, 545)], 14)
reflection = mask([(1290, 660), (1390, 660), (1390, 780), (1290, 780)], 16)
berth = Image.composite(cool, Image.composite(cold, empty, reflection), pier)
hole = mask([(1050, 470), (1130, 440), (1500, 436), (1780, 425), (1830, 470), (1880, 560), (1800, 650), (1700, 800), (1200, 800), (1060, 760)], 9)
Image.composite(berth, barge, hole).save("bg_c3_quay_gone.jpg", quality=88)

# the barge: hull, deck, cabin and lantern. Where the gangplank lies, each column of the hull is
# redrawn from the clean planking on either side, stretched between the rim and the waterline.
RIM = [(1480, 575), (1532, 575), (1576, 575), (1640, 563), (1680, 549), (1720, 533), (1766, 505)]
WATER = [(1420, 712), (1520, 668), (1690, 622), (1752, 590), (1780, 548)]
px = np.asarray(barge).astype(float)
patched = px.copy()
at = lambda line, x: np.interp(x, *zip(*line))
back = lambda n, k: k - abs(n % (2 * k) - k)  # 0..k and back again
for x in range(1526, 1726):
    ys = np.arange(545, 700)
    v = (ys - at(RIM, x)) / (at(WATER, x) - at(RIM, x))
    cols = []
    for sx in (1530 - back(x - 1530, 46), 1722 + back(1722 - x, 40)):
        sy = np.where(v < 0, at(RIM, sx) + ys - at(RIM, x), at(RIM, sx) + v * (at(WATER, sx) - at(RIM, sx)))
        cols.append(px[np.clip(sy, 0, 1079).astype(int), int(sx)])
    w = np.clip((x - 1625) / 40, 0, 1)
    patched[545:700, x] = cols[0] * (1 - w) + cols[1] * w
plank = mask([(1530, 553), (1582, 552), (1612, 566), (1722, 612), (1722, 690), (1560, 690), (1548, 590), (1530, 578)], 1.5)
hull = Image.composite(Image.fromarray(patched.clip(0, 255).astype("uint8")), barge, plank)
outline = [(1083, 545), (1096, 520), (1128, 508), (1130, 480), (1182, 482), (1186, 512), (1262, 530), (1380, 505), (1520, 490), (1516, 444), (1560, 434), (1690, 432),
           (1762, 442), (1764, 472), (1792, 482), (1780, 548), (1752, 590), (1690, 622), (1520, 668), (1420, 712), (1300, 748), (1236, 758), (1170, 700), (1118, 640), (1092, 580)]
hull.putalpha(mask(outline, 1.2))
hull.crop((1070, 420, 1800, 766)).save("prop_c3_barge.png")
