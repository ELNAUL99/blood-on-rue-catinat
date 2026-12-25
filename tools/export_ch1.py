"""Copy the approved Chapter 1 art (assets/v3, see assets/v3/REVIEW-LOG.md) into web-demo/assets.

Chapter 1 pictures are drawn full-bleed at 16:9 (no paper margin), so backgrounds and cutscenes are
only resized to 1920x1080; evidence art is resized to 720 px square like the Prologue's.
Missing files are skipped: chapter1.js falls back to a stand-in picture until they exist.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
V3 = ROOT / "assets" / "v3"
OUT = ROOT / "web-demo" / "assets"

BACKGROUNDS = {
    "backgrounds/v_study.day.jpg": "bg_v_study.jpg",
    "backgrounds/v_corridor.jpg": "bg_v_corridor.jpg",
    "backgrounds/v_corridor.before.jpg": "bg_v_corridor_before.jpg",
    "backgrounds/v_kitchen.jpg": "bg_v_kitchen.jpg",
    "backgrounds/v_kitchen.night.jpg": "bg_v_kitchen_night.jpg",
    "backgrounds/v_garden.jpg": "bg_v_garden.jpg",
    "backgrounds/v_dining.jpg": "bg_v_dining.jpg",
    "backgrounds/v_parlour.jpg": "bg_v_parlour.jpg",
    "backgrounds/v_gate.jpg": "bg_v_gate.jpg",
    "backgrounds/bot_room.jpg": "bg_bot_room.jpg",
    "backgrounds/bot_desk.jpg": "bg_bot_desk.jpg",
    "cg/cg_1_arrival.jpg": "cg_1_arrival.jpg",
    "cg/cg_1_argument.jpg": "cg_1_argument.jpg",
}
# The watch and the footprints are drawn to the script by tools/build_ch1_v2.py; run that after this.
EVIDENCE = ["bail", "autopsy", "statements", "letter", "key2", "tea", "scrap", "envelope"]

def main():
    for src, dst in BACKGROUNDS.items():
        p = V3 / src
        if not p.exists():
            print("  missing:", src)
            continue
        im = Image.open(p).convert("RGB").resize((1920, 1080), Image.LANCZOS)
        im.save(OUT / dst, "JPEG", quality=84, optimize=True, progressive=True)
        print(" ", dst)
    for ev in EVIDENCE:
        p = V3 / "evidence" / f"ev_{ev}.jpg"
        if not p.exists():
            print("  missing: evidence", ev)
            continue
        im = Image.open(p).convert("RGB")
        s = min(im.size)
        im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2)).resize((720, 720), Image.LANCZOS)
        im.save(OUT / f"ev_{ev}.jpg", "JPEG", quality=86, optimize=True, progressive=True)
        print(f"  ev_{ev}.jpg")
    bump_asset_version()

def bump_asset_version():
    """New pictures keep their file names, so move ASSET_VERSION on or browsers show the cached ones."""
    import re, time
    anim = OUT / "anim.js"
    text = anim.read_text(encoding="utf-8")
    text = re.sub(r"const ASSET_VERSION = \d+;", f"const ASSET_VERSION = {int(time.time())};", text)
    anim.write_text(text, encoding="utf-8")
    print("  ASSET_VERSION bumped")

if __name__ == "__main__":
    main()
