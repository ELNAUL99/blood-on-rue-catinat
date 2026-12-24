"""The inspection pass cut from its cream ground, for laying over other views: assets/cut_c3pass.png."""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets"))
im = Image.open("ev_c3pass.jpg").convert("RGB").resize((720, 720))
flood = im.copy()
for p in [(2, 2), (717, 2), (2, 717), (717, 717)]:
    ImageDraw.floodfill(flood, p, (255, 0, 255), thresh=38)
a = np.asarray(flood)
bg = (a[..., 0] == 255) & (a[..., 1] == 0) & (a[..., 2] == 255)
mask = Image.fromarray(np.where(bg, 0, 255).astype("uint8")).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
im.putalpha(mask)
im.save("cut_c3pass.png")
print("opaque share", (np.asarray(mask) > 128).mean())
