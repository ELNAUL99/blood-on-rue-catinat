"""Put the game's own Dong head on the figure in the title picture.

The title was painted before Dong's look was settled, and its face was not his. The body stays; the
painted head is cleared away and the head layer of the in-game rig (web-demo/assets/rig/dong) is set
on the same neck: turned to face right, chin up toward the lit window, matched to the night light.

Input   assets/v3/_superseded/p_title.face.jpg   (the picture as painted; copied there on first run)
Output  assets/v3/cg/p_title.jpg  and  web-demo/assets/bg_title.jpg

usage: python -I web-demo/tools/fix_title_head.py
"""
import shutil
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
MASTER = ROOT / 'assets' / 'v3' / 'cg' / 'p_title.jpg'
PAINTED = ROOT / 'assets' / 'v3' / '_superseded' / 'p_title.face.jpg'
WEB = ROOT / 'web-demo' / 'assets' / 'bg_title.jpg'
HEAD = ROOT / 'web-demo' / 'assets' / 'rig' / 'dong' / 'head_thinking.png'
K = 1.4  # the master is 2688 wide; positions below are in 1920x1080 stage px

# the painted head, hair and ear included, down to the jaw line (the neck and collar stay)
OLD = [(346, 612), (339, 599), (334, 592), (332, 583), (333, 575), (339, 568), (342, 563), (349, 558),
       (360, 556), (372, 557), (382, 560), (387, 567), (388, 574), (385, 579), (386, 588), (386, 593),
       (388, 599), (387, 604), (388, 612), (385, 617), (377, 618), (362, 613), (356, 610), (348, 614)]
SKIN_AT = (356, 588, 376, 606)  # a lit patch of cheek, to take the light from
HEIGHT = 74  # the new head, hair top to the foot of its neck stub
TILT = 22  # degrees, chin up
CENTRE = (362, 589)


def mean_skin(rgb, alpha=None):
    px = rgb.reshape(-1, 3).astype(np.float32)
    keep = (px[:, 0] > 120) & (px[:, 0] > px[:, 2] + 25) & (px[:, 1] > px[:, 2]) & (px[:, 1] > px[:, 0] * 0.55)
    if alpha is not None:
        keep &= alpha.reshape(-1) > 250
    return np.median(px[keep], axis=0)


def main():
    if not PAINTED.exists():
        shutil.copy2(MASTER, PAINTED)
    im = Image.open(PAINTED).convert('RGB')
    s = lambda v: round(v * K)

    mask = Image.new('L', im.size, 0)
    ImageDraw.Draw(mask).polygon([(s(x), s(y)) for x, y in OLD], fill=255)
    mask = mask.filter(ImageFilter.MaxFilter(9))  # take the dark outline and its halo with it
    clean = cv2.inpaint(np.asarray(im), np.asarray(mask), 6, cv2.INPAINT_TELEA)
    out = Image.fromarray(clean).convert('RGBA')

    head = Image.open(HEAD).convert('RGBA').transpose(Image.FLIP_LEFT_RIGHT)
    painted_skin = mean_skin(np.asarray(im.crop(tuple(s(v) for v in SKIN_AT))))
    a = np.asarray(head).astype(np.float32)
    gain = painted_skin / mean_skin(np.asarray(head)[..., :3], np.asarray(head)[..., 3])
    a[..., :3] *= np.clip(gain, 0.7, 1.1)
    red = (a[..., 0] > a[..., 1] * 2) & (a[..., 0] > a[..., 2] * 1.6)  # the hair: the deeper red of the body's painting
    a[red, :3] *= (0.82, 0.7, 0.8)
    head = Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')
    k = s(HEIGHT) / head.height
    head = head.resize((round(head.width * k), s(HEIGHT)), Image.LANCZOS)
    head = head.rotate(TILT, resample=Image.BICUBIC, expand=True)
    at = (s(CENTRE[0]) - head.width // 2, s(CENTRE[1]) - head.height // 2)
    # the body is drawn with a heavy ink line; give the head the same, except where the neck joins it
    ink = Image.new('RGBA', head.size, (16, 9, 8, 0))
    alpha = head.getchannel('A').filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(0.6))
    fade = Image.linear_gradient('L').resize(head.size).point(lambda v: 255 if v < 165 else max(0, 255 - (v - 165) * 5))
    ink.putalpha(Image.composite(alpha, Image.new('L', head.size, 0), fade))
    out.alpha_composite(ink, at)
    out.alpha_composite(head, at)

    out = out.convert('RGB')
    out.save(MASTER, quality=95)
    out.resize((1920, 1080), Image.LANCZOS).save(WEB, 'JPEG', quality=84, optimize=True, progressive=True)


if __name__ == '__main__':
    main()
