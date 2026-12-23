"""The two cut-out layers of the dinner before the argument.

prop_dinner_father.png  the seated Mr Duc, cut out of the argument picture. cg_1_argument was painted
                        over bg_v_dining, so a soft-edged rectangle of it laid back on the background
                        sits exactly in place: the same man in the same chair before and during the fight.
prop_dinner_table.png   the right end of the table (top, apron, near leg and what stands there), cut
                        out of the background itself and drawn over Dong, so he sits AT the table.

usage: python -I web-demo/tools/build_dinner_father.py
"""
import os
from PIL import Image, ImageDraw, ImageFilter

ASSETS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets')
FATHER = (826, 512, 1102, 946)  # head, outstretched hand and shoes, in stage px
# Stage px, clockwise from the foot of the apron: far edge of the top (round the rice pot, cup and
# bowl that stick up over it), the corner, then down and back up the near right leg.
TABLE = [(1180, 809), (1180, 690), (1205, 697), (1222, 700), (1223, 693), (1245, 693), (1248, 704),
         (1263, 703), (1268, 699), (1276, 695), (1290, 694), (1303, 696), (1311, 702), (1312, 712),
         (1320, 719), (1340, 721), (1393, 732), (1436, 741), (1438, 749), (1435, 755), (1413, 759),
         (1413, 797), (1405, 805), (1406, 815), (1402, 828), (1408, 850), (1403, 877), (1401, 953),
         (1404, 965), (1399, 977), (1398, 996), (1382, 998), (1380, 978), (1376, 965), (1378, 953),
         (1374, 877), (1372, 850), (1377, 835), (1372, 823), (1377, 807), (1385, 798), (1380, 793)]


def layer(picture, shape, soft, name):
    """`picture` seen only inside `shape` (a rectangle or a polygon), its edge softened by `soft` px."""
    im = Image.open(os.path.join(ASSETS, picture)).convert('RGBA')
    big = Image.new('L', (im.width * 4, im.height * 4), 0)  # drawn at 4x, so slanted edges are smooth
    draw = ImageDraw.Draw(big)
    if len(shape) == 4 and isinstance(shape[0], int):
        draw.rectangle([v * 4 for v in shape], fill=255)
    else:
        draw.polygon([(x * 4, y * 4) for x, y in shape], fill=255)
    mask = big.resize(im.size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(soft))
    im.putalpha(mask)
    # Blank what can't be seen, or the whole picture stays in the file and the layer weighs megabytes.
    clear = Image.new('RGBA', im.size, (0, 0, 0, 0))
    clear.paste(im, (0, 0), mask.point(lambda v: 255 if v else 0))
    clear.save(os.path.join(ASSETS, name), optimize=True)


def main():
    layer('cg_1_argument.jpg', FATHER, 4, 'prop_dinner_father.png')
    layer('bg_v_dining.jpg', TABLE, 0.7, 'prop_dinner_table.png')


if __name__ == '__main__':
    main()
