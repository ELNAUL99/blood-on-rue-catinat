"""Put Dong's repainted head onto the title picture.

The head was repainted by Gemini on a close crop of the picture itself
(assets/v3/characters/dong/title.head.painted.jpg). The crop is lined up with
the original by its own features and only the head is blended back, so the rest
of the painting stays as it was.
"""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
ORIGINAL = ROOT / "assets/v3/_superseded/p_title.face.jpg"
PAINTED = ROOT / "assets/v3/characters/dong/title.head.painted.jpg"
MASTER = ROOT / "assets/v3/cg/p_title.jpg"
WEB = ROOT / "web-demo/assets/bg_title.jpg"

X0, Y0, SIDE, WORK = 345, 715, 320, 1280
# Around the old and the new head, in the 1280px working crop.
HEAD = [(462, 330), (485, 270), (560, 240), (680, 238), (770, 265), (808, 330),
        (800, 420), (806, 500), (795, 570), (750, 610), (690, 625), (640, 612),
        (590, 640), (545, 610), (525, 545), (478, 480), (460, 410)]
HAIR = [(455, 230), (830, 230), (830, 440), (740, 420), (650, 390), (600, 420),
        (575, 500), (545, 560), (490, 520), (455, 420)]
HAIR_GAIN_BGR = (0.72, 0.68, 1.28)

original = cv2.imread(str(ORIGINAL))
painted = cv2.imread(str(PAINTED))
crop = cv2.resize(original[Y0:Y0 + SIDE, X0:X0 + SIDE], (WORK, WORK), interpolation=cv2.INTER_LANCZOS4)

sift = cv2.SIFT_create(6000, contrastThreshold=0.01)
k1, d1 = sift.detectAndCompute(cv2.cvtColor(painted, cv2.COLOR_BGR2GRAY), None)
k2, d2 = sift.detectAndCompute(cv2.cvtColor(crop, cv2.COLOR_BGR2GRAY), None)
good = [m for m, n in cv2.BFMatcher().knnMatch(d1, d2, k=2) if m.distance < 0.8 * n.distance]
src = np.float32([k1[m.queryIdx].pt for m in good])
dst = np.float32([k2[m.trainIdx].pt for m in good])
cv2.setRNGSeed(1)
matrix, _ = cv2.estimateAffinePartial2D(src, dst, ransacReprojThreshold=8, maxIters=20000, confidence=0.999)
warped = cv2.warpAffine(painted, matrix, (WORK, WORK), flags=cv2.INTER_AREA).astype(np.float32)

mask = np.zeros((WORK, WORK), np.uint8)
cv2.fillPoly(mask, [np.array(HEAD)], 255)

# Match the colour of the new patch to the painting around it.
ring = (cv2.dilate(mask, np.ones((41, 41), np.uint8)) > 0) & (mask == 0)
warped = np.clip(warped + (np.median(crop[ring].astype(np.float32), 0) - np.median(warped[ring], 0)), 0, 255)

# The repaint's hair came out duller than the model sheet's red: lift it.
hair_area = np.zeros((WORK, WORK), np.uint8)
cv2.fillPoly(hair_area, [np.array(HAIR)], 255)
hsv = cv2.cvtColor(warped.astype(np.uint8), cv2.COLOR_BGR2HSV)
reddish = ((hsv[..., 0] < 8) | (hsv[..., 0] > 155)) & (hsv[..., 1] > 130) & (hair_area > 0)
weight = cv2.GaussianBlur(reddish.astype(np.float32), (0, 0), 1.5)[..., None]
warped = np.clip(warped * (1 + weight * (np.float32(HAIR_GAIN_BGR) - 1)), 0, 255)

alpha = cv2.GaussianBlur(mask.astype(np.float32) / 255, (0, 0), 5)
alpha = cv2.resize(alpha, (SIDE, SIDE), interpolation=cv2.INTER_AREA)[..., None]
patch = cv2.resize(warped, (SIDE, SIDE), interpolation=cv2.INTER_AREA)

out = original.astype(np.float32)
area = out[Y0:Y0 + SIDE, X0:X0 + SIDE]
out[Y0:Y0 + SIDE, X0:X0 + SIDE] = area * (1 - alpha) + patch * alpha
image = Image.fromarray(cv2.cvtColor(np.clip(out + 0.5, 0, 255).astype(np.uint8), cv2.COLOR_BGR2RGB))
image.save(MASTER, quality=95)
image.resize((1920, 1080), Image.LANCZOS).save(WEB, quality=84, progressive=True, optimize=True)
print("wrote", MASTER.name, "and", WEB.name)
