"""Finish Lemaire's right-facing source set (assets/v3/characters/lemaire_r).

He is never mirrored in the game: the monocle belongs on his RIGHT eye. Gemini drew the
right-facing rig and faces; the armless/headless edits and poses are mirrored copies of the
approved left-facing ones, with the head and monocle chain taken from the new rig.

usage: python -I web-demo/tools/build_lemaire_r.py
"""
import os, shutil
import numpy as np
import cv2
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets', 'v3', 'characters')
CHAIN_END = 660  # px: the head and the monocle chain are all above this line
HEAD_X = (720, 1030)  # ...and between these columns; outside it, differences are only outline noise


def mirrored(name):
    return np.asarray(ImageOps.mirror(Image.open(os.path.join(SRC, 'lemaire', f'lemaire.{name}.jpg')).convert('RGB')))


def main():
    out = lambda n: os.path.join(SRC, 'lemaire_r', f'lemaire_r.{n}.jpg')
    new = np.asarray(Image.open(out('rig')).convert('RGB'))
    old = mirrored('rig')
    diff = (np.abs(new.astype(np.int16) - old).max(axis=2) > 30).astype(np.uint8)
    diff[CHAIN_END:] = 0
    diff[:, :HEAD_X[0]] = 0
    diff[:, HEAD_X[1]:] = 0
    diff = cv2.morphologyEx(diff, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
    mask = cv2.dilate(diff, np.ones((13, 13), np.uint8))
    alpha = cv2.GaussianBlur(mask.astype(np.float32), (9, 9), 0)[..., None]
    for name in ('edit.noarms', 'pose.cat', 'pose.behind'):
        base = mirrored(name)
        drift = np.abs(base.astype(np.int16) - old)[145:520].max(axis=2)
        print(f'{name}: head area differs from the rig on {100 * (drift > 60).mean():.2f}% of pixels')
        img = base * (1 - alpha) + new * alpha
        Image.fromarray(img.round().astype(np.uint8)).save(out(name), quality=95)
    ImageOps.mirror(Image.open(os.path.join(SRC, 'lemaire', 'lemaire.edit.nohead.jpg')).convert('RGB')).save(out('edit.nohead'), quality=95)


if __name__ == '__main__':
    main()
