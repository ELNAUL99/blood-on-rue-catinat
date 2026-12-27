"""Copy the approved Prologue art (assets/v3, see assets/v3/REVIEW-LOG.md) into web-demo/assets.

The v3 Prologue pictures are full-bleed 16:9 masters (2688x1512, no paper margin), so backgrounds
and cutscenes are only resized to 1920x1080 and the Prologue uses stage coordinates like Chapter 1.
Foreground layers (assets/v3/layers/layers.json) are placed at their offset on a transparent
full-frame canvas, so the demo can stack them over the background with inset:0.
Evidence art is resized to 720 px square. Missing files are skipped and listed.
The masters stay the source of truth for Unity; everything written here is a derived copy.
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
V3 = ROOT / "assets" / "v3"
OUT = ROOT / "web-demo" / "assets"
W, H = 1920, 1080

PICTURES = {
    "cg/p_title.jpg": "bg_title.jpg",
    "cg/p_card.jpg": "card_chapter.jpg",
    "backgrounds/p_office.jpg": "bg_office.jpg",
    "backgrounds/p_office_evening.jpg": "bg_office_evening.jpg",
    "backgrounds/p_street.jpg": "bg_street.jpg",
    "backgrounds/cu_p_pigeons.jpg": "cu_p_pigeons.jpg",
    "backgrounds/cu_p_pipe_up.jpg": "cu_p_pipe_up.jpg",
    "backgrounds/cu_p_pipe.jpg": "cu_p_pipe.jpg",
    "backgrounds/p_duval.jpg": "bg_duval.jpg",
    "backgrounds/p_duval_balcony.jpg": "bg_duval_balcony.jpg",
    "cg/p_night_street.jpg": "cg_night_street.jpg",
    "cg/p_window.jpg": "cg_night_window.jpg",
    "cg/p_window_one.jpg": "cg_night_window_one.jpg",
    "cg/p_watcher.jpg": "cg_night_watcher.jpg",
    "cg/p_eyes.jpg": "cg_night_eyes.jpg",
    "cg/p_return.jpg": "cg_cat_return.jpg",
    "cg/p_post.jpg": "cg_postoffice.jpg",
}
LAYERS = {
    "bg.office.fg.desk": "fg_office_desk.png",
    "bg.office.fg.chair_front": "fg_office_chair.png",
    "bg.office.fg.door_open": "fg_office_door_open.png",
    "bg.office.fg.door_frame": "fg_office_door_frame.png",
    "bg.duval_balcony.prop.shard": "prop_balcony_shard.png",
    "bg.duval_balcony.prop.ball": "prop_balcony_ball.png",
    "bg.street.prop.shards": "prop_street_shards.png",
    "bg.duval.fg.front_door_open": "fg_duval_front_door_open.png",
    "bg.duval.fg.kitchen_door_open": "fg_duval_kitchen_door_open.png",
    "bg.duval.fg.chaise": "fg_duval_chaise.png",
}
EVIDENCE = ["photo", "fur", "glass", "cubi", "night", "sang", "fish", "ball", "words", "paper", "note"]


def main():
    missing = []
    for src, dst in PICTURES.items():
        p = V3 / src
        if not p.exists():
            missing.append(src)
            continue
        im = Image.open(p).convert("RGB").resize((W, H), Image.LANCZOS)
        im.save(OUT / dst, "JPEG", quality=84, optimize=True, progressive=True)
        print(" ", dst)

    meta = json.loads((V3 / "layers" / "layers.json").read_text(encoding="utf-8"))
    for lid, dst in LAYERS.items():
        info = meta[lid]
        src = Image.open(V3 / "layers" / info["file"]).convert("RGBA")
        bw, bh = Image.open(V3 / info["source"]).size
        canvas = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
        canvas.paste(src, tuple(info["offset"]))
        canvas.resize((W, H), Image.LANCZOS).save(OUT / dst, optimize=True)
        print(" ", dst)

    for ev in EVIDENCE:
        p = V3 / "evidence" / f"ev_{ev}.jpg"
        if not p.exists():
            missing.append(f"evidence/ev_{ev}.jpg")
            continue
        im = Image.open(p).convert("RGB")
        s = min(im.size)
        im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2)).resize((720, 720), Image.LANCZOS)
        im.save(OUT / f"ev_{ev}.jpg", "JPEG", quality=86, optimize=True, progressive=True)
        print(f"  ev_{ev}.jpg")

    write_unity_manifest()
    bump_asset_version()
    if missing:
        print("  MISSING (not exported):", ", ".join(missing))


def write_unity_manifest():
    """Map every demo file back to its full-res master, so the Unity import starts from the masters."""
    rows = {dst: f"assets/v3/{src}" for src, dst in PICTURES.items()}
    meta = json.loads((V3 / "layers" / "layers.json").read_text(encoding="utf-8"))
    for lid, dst in LAYERS.items():
        rows[dst] = {"master": f"assets/v3/layers/{meta[lid]['file']}", "id": lid,
                     "source": f"assets/v3/{meta[lid]['source']}", "offset": meta[lid]["offset"]}
    for ev in EVIDENCE:
        rows[f"ev_{ev}.jpg"] = f"assets/v3/evidence/ev_{ev}.jpg"
    (V3 / "prologue-manifest.json").write_text(json.dumps(rows, indent=2, ensure_ascii=False), encoding="utf-8")
    print("  assets/v3/prologue-manifest.json written")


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
