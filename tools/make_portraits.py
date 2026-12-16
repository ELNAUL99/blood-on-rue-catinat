"""Bust portraits (600x800 jpg) for the dialogue box, cut from the approved rig drawings.

portrait_<cid>.jpg from <cid>.rig.jpg, portrait_<cid>_<face>.jpg from <cid>.expr.<face>.jpg.
The crop is centred on the rig's head box (rig.json, canvas = drawing / 2).
"""
import json, sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "assets" / "v3" / "characters"
OUT = ROOT / "web-demo" / "assets"

def crop_box(info):
    l = info["layers"]["head"]
    x, y, w = l["x"], l["y"], l["w"]
    face_h = min(l["h"], 1.45 * w)  # Lai's plait makes the head layer tall: frame the face, not the plait
    cx = x + w / 2
    W = 1.75 * face_h                # head and shoulders
    H = W * 4 / 3
    top = y - 0.12 * face_h
    return [2 * v for v in (cx - W / 2, top, cx + W / 2, top + H)]

for cid in sys.argv[1:]:
    info = json.loads((OUT / "rig" / cid / "rig.json").read_text())
    box = crop_box(info)
    faces = [l[5:] for l in info["layers"] if l.startswith("head_")]
    for face in [""] + faces:
        src = SRC / cid / (f"{cid}.expr.{face}.jpg" if face else f"{cid}.rig.jpg")
        im = Image.open(src).convert("RGB").crop(tuple(round(v) for v in box)).resize((600, 800), Image.LANCZOS)
        name = f"portrait_{cid}_{face}.jpg" if face else f"portrait_{cid}.jpg"
        im.save(OUT / name, quality=88)
        print(name, [round(v) for v in box])
