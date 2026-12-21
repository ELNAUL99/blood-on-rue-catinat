"""The Bót interrogation room's table as a foreground layer, cut from the approved background, so
a character sitting at it (Đông, Ch1 1.2) has his knees under the table top and behind its front legs.

  table top + its front edge + the apron + the two front legs   (the back legs stay in the background)

Output  assets/v3/layers/bg.bot_room.fg.table.png   (master: cut from backgrounds/bot_room.jpg, offset in layers.json)
        web-demo/assets/fg_bot_table.png             (full 1920x1080 stage layer)
usage: python web-demo/tools/build_bot_table.py
"""
import json
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V3, WEB = os.path.join(ROOT, 'assets', 'v3'), os.path.join(ROOT, 'web-demo', 'assets')

# Outline measured on the 1920x1080 stage copy (web-demo/assets/bg_bot_room.jpg).
TABLE = [(838, 658), (1172, 658), (1263, 711), (1263, 742), (1238, 742), (1238, 1016), (1199, 1016),
         (1199, 782), (848, 782), (848, 1016), (811, 1016), (811, 742), (783, 742), (783, 711)]


def cut(bg, k):
    m = Image.new('L', bg.size, 0)
    ImageDraw.Draw(m).polygon([(x * k, y * k) for x, y in TABLE], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(0.8 * k))
    out = bg.convert('RGBA')
    out.putalpha(m)
    return out


master = Image.open(os.path.join(V3, 'backgrounds', 'bot_room.jpg')).convert('RGB')
k = master.width / 1920
lay = cut(master, k)
box = lay.getbbox()
lay.crop(box).save(os.path.join(V3, 'layers', 'bg.bot_room.fg.table.png'))
cut(Image.open(os.path.join(WEB, 'bg_bot_room.jpg')).convert('RGB'), 1).save(os.path.join(WEB, 'fg_bot_table.png'))

path = os.path.join(V3, 'layers', 'layers.json')
d = json.load(open(path, encoding='utf-8'))
d['bg.bot_room.fg.table'] = {
    'file': 'bg.bot_room.fg.table.png', 'source': 'backgrounds/bot_room.jpg', 'offset': [box[0], box[1]],
    'contents': 'interrogation table: top, front edge, apron and the two front legs; a seated actor goes behind it',
}
json.dump(d, open(path, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print('table layer', master.size, 'box', box)
