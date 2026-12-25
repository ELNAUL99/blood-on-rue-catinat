"""Build Dong's "envelope" pose for the night ending of Chapter 1.

The line says the empty envelope is in his hands. The cigarette pose already holds something up at
chest height, so: take the cigarette out of the fingers and set the game's own envelope (ev_envelope)
behind the hand in its place.

Writes web-demo/assets/rig/dong/pose_envelope.png and its entry in rig.json.

usage: python -I web-demo/tools/build_dong_envelope.py
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

WEB = Path(__file__).resolve().parents[1]
RIG = WEB / 'assets' / 'rig' / 'dong'

# outline of the envelope on a 500 px copy of ev_envelope.jpg
ENVELOPE = [(82, 178), (118, 103), (208, 101), (320, 101), (392, 104), (419, 165), (419, 398), (82, 399)]
# the cigarette, in pose_smoke pixels; left of FINGER it sticks out into the air, right of it it crosses a finger
CIGARETTE = [(0, 189), (9, 190), (39, 203), (35, 214), (0, 202)]
FINGER = 31
GAP = [(42, 219), (56, 219), (56, 232), (50, 232)]  # a speck of unkeyed paper between two fingers
WIDTH = 100  # envelope width in pose pixels (the figure is 1048 px tall)
TILT = 14
CENTRE = (64, 167)


def outline(size, points, grow=0):
    mask = Image.new('L', size, 0)
    ImageDraw.Draw(mask).polygon(points, fill=255)
    return mask.filter(ImageFilter.MaxFilter(grow)) if grow else mask


def main(rig=RIG, k=1):
    """k: 1 for the web demo's half-size layers, 2 for full size (Unity); the numbers above are half-size pixels."""
    rig = Path(rig)
    cigarette, gap = [(x * k, y * k) for x, y in CIGARETTE], [(x * k, y * k) for x, y in GAP]
    finger = FINGER * k
    hand = np.array(Image.open(rig / 'pose_smoke.png').convert('RGBA'))
    size = (hand.shape[1], hand.shape[0])
    for points, colour in ((cigarette, (196, 140, 106)), (gap, (92, 52, 38))):  # finger skin, shadow between fingers
        patch = np.array(outline(size, points).filter(ImageFilter.GaussianBlur(0.7 * k))).astype(np.float32) / 255
        patch[:, :finger] = 0
        patch *= hand[..., 3] > 0
        hand[..., :3] = (hand[..., :3] * (1 - patch[..., None]) + np.array(colour) * patch[..., None]).astype(np.uint8)
    air = np.array(outline(size, cigarette, grow=2 * k + 1)) > 0
    air[:, finger:] = False
    hand[air, 3] = 0
    # ink along the side of the finger the cigarette used to hide
    big = Image.new('L', (size[0] * 4, size[1] * 4), 0)
    ImageDraw.Draw(big).line([(x * 4 * k, y * 4 * k) for x, y in [(33, 199.5), (31, 202), (31, 209), (30, 214)]], fill=255, width=9 * k, joint='curve')
    line = np.array(big.resize(size, Image.LANCZOS)).astype(np.float32) / 255
    hand[..., :3] = (hand[..., :3] * (1 - line[..., None]) + np.array((20, 12, 10)) * line[..., None]).astype(np.uint8)
    hand[..., 3] = np.maximum(hand[..., 3], (line * 255).astype(np.uint8))

    art = Image.open(WEB / 'assets' / 'ev_envelope.jpg').convert('RGBA').resize((500, 500), Image.LANCZOS)
    art.putalpha(outline(art.size, ENVELOPE))
    art = art.crop(art.getchannel('A').getbbox())
    # the figure's heavy ink line, so it belongs to the drawing
    edged = Image.new('RGBA', (art.width + 24, art.height + 24), (0, 0, 0, 0))
    edged.paste(art, (12, 12))
    ink = Image.new('RGBA', edged.size, (20, 12, 10, 0))
    ink.putalpha(edged.getchannel('A').filter(ImageFilter.MaxFilter(17)))
    ink.alpha_composite(edged)
    fit = WIDTH * k / art.width
    env = ink.resize((round(ink.width * fit), round(ink.height * fit)), Image.LANCZOS)
    env = env.rotate(TILT, resample=Image.BICUBIC, expand=True)

    out = Image.new('RGBA', size, (0, 0, 0, 0))
    out.alpha_composite(env, (CENTRE[0] * k - env.width // 2, CENTRE[1] * k - env.height // 2))
    out.alpha_composite(Image.fromarray(hand, 'RGBA'))
    out.save(rig / 'pose_envelope.png', optimize=True)

    info = json.loads((rig / 'rig.json').read_text(encoding='utf-8'))
    info['layers']['pose_envelope'] = dict(info['layers']['pose_smoke'])
    (rig / 'rig.json').write_text(json.dumps(info, indent=1) + '\n', encoding='utf-8', newline='\n')


if __name__ == '__main__':
    main()
