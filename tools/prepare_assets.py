"""Turn the raw Gemini exports in assets/prologue/ into web-ready files in web-demo/assets/.

Run from anywhere:  python web-demo/tools/prepare_assets.py
Re-run it whenever new art lands in assets/prologue/ (missing sources are skipped).
"""
import time
from pathlib import Path
import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "assets" / "prologue"
OUT = ROOT / "web-demo" / "assets"
OUT.mkdir(parents=True, exist_ok=True)

MAGIC = (255, 0, 255)


def load(name):
    p = SRC / name
    if not p.exists():
        print(f"  skip (missing): {name}")
        return None
    return Image.open(p).convert("RGB")


def save_jpg(img, name, width=1920, quality=84):
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    img.save(OUT / name, "JPEG", quality=quality, optimize=True, progressive=True)
    print(f"  {name}  {img.width}x{img.height}")


def save_png(img, name, max_w=None, max_h=None):
    w, h = img.size
    scale = 1.0
    if max_w and w > max_w:
        scale = min(scale, max_w / w)
    if max_h and h > max_h:
        scale = min(scale, max_h / h)
    if scale < 1:
        img = img.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    img.save(OUT / name, "PNG", optimize=True)
    print(f"  {name}  {img.width}x{img.height}")


def cut_white(img, thresh=38, step=12, min_island=0.0):
    """Flood-fill near-white background from the image border and make it transparent.
    Only background connected to the border is removed, so white shirts etc. survive.
    min_island > 0 also drops leftover specks smaller than that fraction of the largest shape."""
    arr = np.array(img)
    h, w = arr.shape[:2]
    bgr = cv2.cvtColor(arr, cv2.COLOR_RGB2BGR)
    mask = np.zeros((h + 2, w + 2), np.uint8)
    flags = 4 | cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE | (255 << 8)
    seeds = [(x, 0) for x in range(0, w, step)] + [(x, h - 1) for x in range(0, w, step)]
    seeds += [(0, y) for y in range(0, h, step)] + [(w - 1, y) for y in range(0, h, step)]
    for x, y in seeds:
        if mask[y + 1, x + 1] == 0 and arr[y, x].min() > 255 - thresh:
            cv2.floodFill(bgr, mask, (x, y), 0, (thresh,) * 3, (thresh,) * 3, flags)
    fg = (mask[1:-1, 1:-1] == 0).astype(np.uint8)
    if min_island > 0:
        n, labels, stats, _ = cv2.connectedComponentsWithStats(fg, connectivity=8)
        if n > 1:
            areas = stats[1:, cv2.CC_STAT_AREA]
            keep = np.zeros(n, bool)
            keep[1:] = areas >= areas.max() * min_island
            fg = keep[labels].astype(np.uint8)
    rgba = np.dstack([arr, fg * 255])
    return Image.fromarray(rgba, "RGBA")


def largest_component(img):
    """Keep only the biggest opaque shape in an RGBA image (drops neighbours' fragments)."""
    arr = np.array(img)
    fg = (arr[:, :, 3] > 20).astype(np.uint8)
    n, labels, stats, _ = cv2.connectedComponentsWithStats(fg, connectivity=8)
    if n <= 1:
        return img
    big = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    arr[:, :, 3] = np.where(labels == big, arr[:, :, 3], 0)
    return Image.fromarray(arr, "RGBA")


def trim(img, pad=8):
    box = img.getbbox()
    if not box:
        return img
    l, t, r, b = box
    return img.crop((max(l - pad, 0), max(t - pad, 0), min(r + pad, img.width), min(b + pad, img.height)))


def split_columns(img, min_gap=24, min_width=40):
    """Split a transparent sheet into pieces separated by fully transparent vertical gaps."""
    alpha = img.getchannel("A")
    w, h = img.size
    a = alpha.load()
    filled = [any(a[x, y] > 20 for y in range(0, h, 3)) for x in range(w)]
    pieces, start, gap = [], None, 0
    for x, f in enumerate(filled + [False] * (min_gap + 1)):
        if f:
            if start is None:
                start = x
            gap = 0
        elif start is not None:
            gap += 1
            if gap > min_gap:
                end = x - gap
                if end - start >= min_width:
                    pieces.append(trim(img.crop((start, 0, end + 1, h))))
                start, gap = None, 0
    return pieces


def save_layer(img, name):
    """Save a full-size RGBA scene layer; fully transparent pixels are blanked so the PNG stays small."""
    a = np.array(img)
    a[a[:, :, 3] == 0] = 0
    Image.fromarray(a, "RGBA").save(OUT / name, optimize=True)


def main():
    print("Backgrounds")
    # Gemini draws the scene backgrounds on a sheet of paper with a ragged cream margin
    # (~55-110 px at 2752x1536). Crop BG_CROP of every side so the margin never shows;
    # the same fraction on both axes keeps 16:9. game.js maps hotspot coords with BG_CROP too.
    BG_CROP = 0.045
    for src, dst, crop in [("0.13_base.jpg", "bg_title.jpg", True), ("L.1_base.jpg", "card_chapter.jpg", False),
                           ("3.1_base.jpg", "bg_street.jpg", True), ("3.2_base.jpg", "bg_office.jpg", True),
                           ("3.3_base.jpg", "bg_duval.jpg", True)]:
        img = load(src)
        if img:
            if crop:
                w, h = img.size
                dx, dy = round(w * BG_CROP), round(h * BG_CROP)
                img = img.crop((dx, dy, w - dx, h - dy))
            save_jpg(img, dst)

    # Office desk as a foreground layer, so Đông can stand behind it. Same size as bg_office.jpg and
    # drawn exactly over it, so only the outline matters, and only where a character can pass behind:
    # the back edge of the desk top (with the stack of papers on it) between x 1150 and 1450.
    bg = OUT / "bg_office.jpg"
    if bg.exists():
        from PIL import ImageDraw, ImageFilter
        img = Image.open(bg).convert("RGB")
        sx, sy = img.width / 1920, img.height / 1072  # outline below is in 1920x1072 px
        outline = [(940, 735), (1150, 733), (1250, 748), (1256, 757), (1300, 751), (1330, 750),
                   (1368, 770), (1383, 783), (1445, 796), (1452, 806), (1444, 830), (1440, 1072), (940, 1072)]
        mask = Image.new("L", img.size, 0)
        ImageDraw.Draw(mask).polygon([(x * sx, y * sy) for x, y in outline], fill=255)
        img.putalpha(mask.filter(ImageFilter.GaussianBlur(0.8)))
        save_layer(img, "fg_office_desk.png")
        print("  fg_office_desk.png")

    # Office door standing open (3.2open: Gemini edit of 3.2 with only the door changed). Two layers,
    # both full-size and drawn over bg_office.jpg (outline in its 1920x1072 px):
    #   fg_office_door_open.png   the open door region, laid over the closed door
    #   fg_office_door_frame.png  the same minus the dark doorway, so someone standing in the hallway
    #                             is hidden by the frame and the open door until they step through
    img = load("3.2open_base.jpg")
    if img and bg.exists():
        from PIL import ImageDraw, ImageFilter
        w, h = img.size
        dx, dy = round(w * BG_CROP), round(h * BG_CROP)
        img = img.crop((dx, dy, w - dx, h - dy)).resize(Image.open(bg).size, Image.LANCZOS).convert("RGB")
        sx, sy = img.width / 1920, img.height / 1072
        P = lambda pts: [(x * sx, y * sy) for x, y in pts]
        region = Image.new("L", img.size, 0)
        ImageDraw.Draw(region).rectangle(P([(25, 195), (399, 1072)]), fill=255)
        hole = Image.new("L", img.size, 0)  # the dark hallway seen through the doorway
        ImageDraw.Draw(hole).polygon(P([(83, 267), (224, 333), (224, 950), (83, 1000)]), fill=255)
        for name, mask in [("fg_office_door_open.png", region),
                           ("fg_office_door_frame.png", Image.fromarray(np.minimum(np.array(region), 255 - np.array(hole))))]:
            layer = img.copy()
            layer.putalpha(mask.filter(ImageFilter.GaussianBlur(1)))
            save_layer(layer, name)
            print(" ", name)

    img = load("0.7empty_base.jpg")
    if img:  # crop the white margin around the corkboard, plus a small inset so no white corner survives
        l, t, r, b = cut_white(img).getbbox()
        inset = round(0.012 * min(r - l, b - t))
        save_jpg(img.crop((l + inset, t + inset, r - inset, b - inset)), "ui_board.jpg", width=1600)

    print("UI cutouts")
    img = load("0.5_base.jpg")
    if img:
        dialog = trim(cut_white(img))
        # Split the name tab off the top so the frame can be 9-sliced without warping it.
        a = np.array(dialog.getchannel("A")) > 20
        wide_rows = np.where(a.sum(axis=1) > 0.8 * dialog.width)[0]
        top = int(wide_rows[0]) if len(wide_rows) else 0
        frame = trim(dialog.crop((0, top, dialog.width, dialog.height)), pad=0)
        # The tab still overlaps the frame's top edge: paint it out by tiling a clean
        # slice of the top edge taken from the middle of the frame.
        fw, fh = frame.size
        band = int(0.1 * fh)
        clean = frame.crop((fw // 2, 0, fw // 2 + 60, band))
        x = int(0.05 * fw)
        while x < int(0.4 * fw):
            frame.paste(clean, (x, 0))
            x += clean.width
        save_png(frame, "ui_dialog.png", max_w=1600)
    img = load("0.8_base.jpg")
    if img:
        save_png(trim(cut_white(img)), "ui_evidence_frame.png", max_w=320)
    img = load("0.6_base.jpg")
    if img:
        for name, piece in zip(["btn_normal", "btn_hover", "btn_pressed"], split_columns(cut_white(img))):
            save_png(piece, f"ui_{name}.png", max_w=480)
    img = load("0.9_base.jpg")
    if img:
        for name, piece in zip(["gauge_empty", "gauge_full"], split_columns(cut_white(img))):
            save_png(piece, f"ui_{name}.png", max_h=900)
    for code, stem in [("0.10", "stamp_objection"), ("0.11", "stamp_contradiction")]:
        for lang in ("vi", "en"):
            img = load(f"{code}_{lang}.jpg")
            if img:
                save_png(trim(cut_white(img)), f"{stem}_{lang}.png", max_w=900)

    print("Dong sprites")
    img = load("0.3_base.jpg")
    if img:
        # Each pose is its own connected shape on the sheet, so cut every figure along its own
        # outline (fixed vertical windows used to slice off the shoe or arm that reaches into
        # the neighbouring pose's column).
        sheet = trim(cut_white(img, thresh=60, min_island=0.02))
        # One scale for the whole sheet so the poses keep their relative heights.
        sheet = sheet.resize((round(sheet.width * 760 / sheet.height), 760), Image.LANCZOS)
        arr = np.array(sheet)
        h = arr.shape[0]
        n, labels, stats, _ = cv2.connectedComponentsWithStats((arr[:, :, 3] > 20).astype(np.uint8), connectivity=8)
        figures = sorted(1 + np.argsort(-stats[1:, cv2.CC_STAT_AREA])[:5], key=lambda i: stats[i, cv2.CC_STAT_LEFT])
        for name, i in zip(["dong_idle", "dong_walk", "dong_crouch", "dong_run", "dong_magnify"], figures):
            x, w = stats[i, cv2.CC_STAT_LEFT], stats[i, cv2.CC_STAT_WIDTH]
            piece = arr[:, x:x + w].copy()
            piece[:, :, 3] = np.where(labels[:, x:x + w] == i, piece[:, :, 3], 0)
            # Keep the full sheet height so all feet share one baseline.
            save_png(Image.fromarray(piece, "RGBA"), f"{name}.png")

    print("Dong portraits (crops of the expression sheet, 2752x1536)")
    img = load("0.2e_base.jpg")
    if img:
        crops = {
            "dong_bust": (40, 60, 890, 1240),
            "dong_smile": (1045, 90, 1550, 850),
            "dong_neutral": (1730, 80, 2230, 815),
            "dong_angry": (2245, 80, 2745, 815),
            "dong_surprised": (1270, 880, 1700, 1536),
            "dong_thinking": (1765, 850, 2230, 1536),
            "dong_sad": (2245, 870, 2745, 1536),
        }
        for name, box in crops.items():
            save_png(img.crop(box).convert("RGBA"), f"{name}.png", max_h=520)

    print("Expression faces (3x2 sheets: crop each cell)")
    for code, stem, faces in [
        ("2.9e", "cubi", ["grin", "proud", "scared", "crying", "whisper", "surprised"]),
        ("2.5e", "lemaire", ["charm", "polite", "smirk", "cold", "irritated", "panic"]),
    ]:
        img = load(f"{code}_base.jpg")
        if img:
            w, h = img.size
            cw, ch = w / 3, h / 2
            fw = ch * 0.75  # a 3:4 window the height of one row fills the portrait frame
            ink = np.array(img.convert("L")) < 150  # line work and dark paint, not the cream paper
            for k, face in enumerate(faces):
                c, r = k % 3, k // 3
                # Gemini doesn't centre the portraits in an even grid, so find this one's head:
                # the topmost ink in the cell is the hair; the head is the band just below it.
                cell = ink[round(r * ch):round((r + 1) * ch), round(c * cw):round((c + 1) * cw)]
                rows = np.where(cell.sum(axis=1) > 6)[0]
                top = rows[0] if len(rows) else 0
                band = cell[top:top + round(0.35 * ch)]
                cols = band.sum(axis=0) > 0.04 * band.shape[0]
                # Longest run of inked columns = the head (ignores ink splatter beside it).
                best, run, start, best_start = 0, 0, 0, 0
                for x, on in enumerate(list(cols) + [False]):
                    if on:
                        if not run:
                            start = x
                        run += 1
                    else:
                        if run > best:
                            best, best_start = run, start
                        run = 0
                cx = c * cw + (best_start + best / 2 if best else cw / 2)
                x0 = min(max(cx - fw / 2, 0), w - fw)
                save_png(img.crop((round(x0), round(r * ch), round(x0 + fw), round((r + 1) * ch))).convert("RGBA"),
                         f"{stem}_{face}.png", max_h=520)

    print("Evidence pictures made from other art")
    img = load("3.10p_base.jpg")
    if img:  # Bijou's photograph: a 1930s studio print with a deckled border, cut from its white surround
        ink = np.array(img.convert("L")) < 240
        rows, cols = np.where(ink.any(axis=1))[0], np.where(ink.any(axis=0))[0]
        save_jpg(img.crop((cols[0], rows[0], cols[-1] + 1, rows[-1] + 1)), "ev_photo.jpg", width=720, quality=86)

    for code, stem in [("2.9", "cubi"), ("3.5", "sang")]:
        img = load(f"{code}_base.jpg")
        if img:  # statement cards use the witness's head and shoulders
            w, h = img.size
            save_jpg(img.crop((round(w * 0.12), round(h * 0.02), round(w * 0.88), round(h * 0.02 + w * 0.76))),
                     f"ev_{stem}.jpg", width=360, quality=86)

    print("NPC portraits (3:4, shown in the 300x400 portrait frame)")
    for code, stem in [("2.5", "lemaire"), ("2.9", "cubi"), ("3.4", "duval"), ("3.5", "sang")]:
        img = load(f"{code}_base.jpg")
        if img:
            save_jpg(img, f"portrait_{stem}.jpg", width=600, quality=86)

    print("NPC sprites (full body, white background, facing right)")
    # Exported at their true relative heights (Đông's sheet is 760 px tall), so the engine can
    # draw every character with the same scale: a child and a short lady must not come out
    # as tall as the men. Duval's height includes her feathered hat.
    for code, stem, height in [("2.5s", "lemaire", 760), ("2.9s", "cubi", 560),
                               ("3.4s", "duval", 720), ("3.5s", "sang", 730)]:
        img = load(f"{code}_base.jpg")
        if img:
            sprite = trim(cut_white(img, thresh=60, min_island=0.02), pad=0)
            sprite = sprite.resize((round(sprite.width * height / sprite.height), height), Image.LANCZOS)
            save_png(sprite, f"npc_{stem}.png")

    print("Cutscenes & FX")
    img = load("3.10_base.jpg")
    if img:
        save_jpg(img, "cg_cat_return.jpg")
    # Cold open (3 a.m., seen by the cat) and the post-office stinger after the evening scene.
    # Full-screen, so the ragged paper margin is cropped off like the backgrounds.
    for code, name in [("P.1", "cg_night_street.jpg"), ("P.2", "cg_night_pipe.jpg"), ("P.3", "cg_night_watcher.jpg"),
                       ("P.4", "cg_night_eyes.jpg"), ("P.5", "cg_postoffice.jpg")]:
        img = load(f"{code}_base.jpg")
        if img:
            w, h = img.size
            dx, dy = round(w * BG_CROP), round(h * BG_CROP)
            save_jpg(img.crop((dx, dy, w - dx, h - dy)), name)
    # Rain for the cold open: a tileable 512 px sheet of thin slanted streaks (8 down for every 1 left,
    # matching the scroll in style.css). Each streak is also drawn shifted by ±512 so the tile wraps.
    from PIL import ImageDraw
    rng = np.random.default_rng(7)
    rain = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    d = ImageDraw.Draw(rain)
    for _ in range(170):
        x, y = rng.uniform(0, 512), rng.uniform(0, 512)
        ln = rng.uniform(26, 70)
        a = int(rng.uniform(50, 140))
        wdt = 2 if rng.random() < 0.25 else 1
        for ox in (-512, 0, 512):
            for oy in (-512, 0, 512):
                d.line([(x + ox, y + oy), (x + ox - ln / 8, y + oy + ln)], fill=(215, 228, 255, a), width=wdt)
    rain.save(OUT / "fx_rain.png", optimize=True)
    print("  fx_rain.png")
    img = load("P.1_base.jpg")
    if img:  # "What Cu Bi heard at 3 a.m.": the bursting window, square crop of the cold-open street
        w, h = img.size
        s = round(h * 0.75)
        x0, y0 = round(w * 0.38), round(h * 0.04)
        save_jpg(img.crop((x0, y0, x0 + s, y0 + s)), "ev_night.jpg", width=360, quality=86)
    img = load("1.3_base.jpg")
    if img:  # smoke on black -> brightness becomes alpha, so it overlays any scene
        rgb = np.array(img)
        lum = rgb.max(axis=2).astype(np.float32)
        alpha = np.clip((lum - 18) * 255 / (230 - 18), 0, 255).astype(np.uint8)
        smoke = Image.fromarray(np.dstack([rgb, alpha]), "RGBA")
        save_png(trim(smoke), "fx_smoke.png", max_h=600)

    print("Evidence icons (square, centre crop to the object)")
    for code, stem in [("3.6", "fur"), ("3.7", "fish"), ("3.8", "ball")]:
        img = load(f"{code}_base.jpg")
        if img:
            w, h = img.size
            m = round(min(w, h) * 0.18)  # icons are drawn with a wide paper margin
            save_jpg(img.crop((m, m, w - m, h - m)), f"ev_{stem}.jpg", width=360, quality=86)
    img = load("3.11_base.jpg")
    if img:  # the smear on the drainpipe (already cut from Gemini's card, so only a small margin)
        w, h = img.size
        m = round(min(w, h) * 0.08)
        save_jpg(img.crop((m, m, w - m, h - m)), "ev_blood.jpg", width=360, quality=86)
    img = load("3.9f_base.jpg")
    if img:  # Father's note: a blank sheet seen flat; the game writes the words on it (style.css .note-hand)
        w, h = img.size
        m = round(w * 0.07)
        save_jpg(img.crop((m, m, w - m, h - m)), "ev_note.jpg", width=720, quality=86)

    print("Animation sheets (N separate figures in one row -> prefix1..N.png)")
    # (sheet, output prefix, sprite it must match, tallest frame as a share of that sprite's height,
    #  frames to leave out, counted from 1 on the sheet)
    # Frames keep the matched sprite's canvas height and feet baseline, so they swap in place of it.
    anims = {}
    for code, prefix, ref_name, tall, skip in [
        # Motion only (walking, running, actions); standing characters stay still.
        ("0.3w", "dong_walk", "dong_idle.png", 1.0, {4}),  # sheet frame 4 is a hop with both feet off the ground
        ("0.3r", "dong_run", "dong_idle.png", 0.95, set()),  # a runner leans forward: a little shorter
        ("2.9w", "npc_cubi_walk", "npc_cubi.png", 1.0, set()),  # walk-in entrances
        ("3.4w", "npc_duval_walk", "npc_duval.png", 1.0, set()),
        ("2.5w", "npc_lemaire_walk", "npc_lemaire.png", 1.0, set()),
    ]:
        img = load(f"{code}_base.jpg")
        if not img or not (OUT / ref_name).exists():
            continue
        ref = Image.open(OUT / ref_name)
        _, rt, _, rb = ref.getbbox()
        a = np.array(trim(cut_white(img, thresh=60, min_island=0.02), pad=0))
        n, labels, stats, _ = cv2.connectedComponentsWithStats((a[:, :, 3] > 20).astype(np.uint8), connectivity=8)
        figs = [i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] > 0.25 * stats[1:, cv2.CC_STAT_AREA].max()]
        # Each piece = (component id, first column, last column). Neighbouring frames that touch
        # (a shoe, a hat brim) come out as one extra-wide component: split it at the thinnest
        # columns near where the cuts should fall.
        med = float(np.median([stats[i, cv2.CC_STAT_WIDTH] for i in figs]))
        pieces = []
        for i in figs:
            x, w = stats[i, cv2.CC_STAT_LEFT], stats[i, cv2.CC_STAT_WIDTH]
            parts = max(1, round(w / med)) if w > 1.5 * med else 1
            cols = (labels[:, x:x + w] == i).sum(axis=0)
            bounds = [0]
            for p in range(1, parts):
                guess = round(p * w / parts)
                lo, hi = max(1, guess - w // (3 * parts)), min(w - 1, guess + w // (3 * parts))
                bounds.append(lo + int(np.argmin(cols[lo:hi])))
            bounds.append(w)
            pieces += [(i, x + bounds[j], x + bounds[j + 1]) for j in range(parts)]
        pieces.sort(key=lambda p: p[1])
        # Small detached bits (a shoeshine box hanging a hair away from the body) belong to the
        # figure whose columns they sit in; without this they vanish from some frames and flicker.
        pieces = [[{i}, x0, x1] for i, x0, x1 in pieces]
        big = stats[1:, cv2.CC_STAT_AREA].max()
        for j in range(1, n):
            if j in figs or stats[j, cv2.CC_STAT_AREA] < 0.003 * big:
                continue
            jx, jw = stats[j, cv2.CC_STAT_LEFT], stats[j, cv2.CC_STAT_WIDTH]
            home = next((p for p in pieces if p[1] <= jx + jw / 2 < p[2]), None)
            if home:
                home[0].add(j)
                home[1], home[2] = min(home[1], jx), max(home[2], jx + jw)
        pieces = [p for k, p in enumerate(pieces, 1) if k not in skip]
        for old in OUT.glob(f"{prefix}[0-9]*.png"):  # a shorter cycle must not leave stale frames behind
            old.unlink()
        boxes = []
        for i, x0, x1 in pieces:
            m = np.isin(labels[:, x0:x1], list(i))
            ys = np.nonzero(m.any(axis=1))[0]
            boxes.append((i, x0, x1, ys[0], ys[-1] + 1))
        tallest = max(y1 - y0 for *_, y0, y1 in boxes)
        floor = max(y1 for *_, y1 in boxes)  # the sheet's ground line
        scale = (rb - rt) * tall / tallest
        cut = []
        for i, x0, x1, y0, y1 in boxes:
            x, y, w, h = x0, y0, x1 - x0, y1 - y0
            fig = a[y:y + h, x:x + w].copy()
            fig[:, :, 3] = np.where(np.isin(labels[y:y + h, x:x + w], list(i)), fig[:, :, 3], 0)
            fig = Image.fromarray(fig, "RGBA").resize((round(w * scale), round(h * scale)), Image.LANCZOS)
            # Anchor on the head and shoulders (top 30% of the figure), not the bounding box:
            # swinging legs and arms change the box width every frame and would make the body jitter.
            top = np.array(fig.getchannel("A"))[: max(1, round(fig.height * 0.3))] > 20
            anchor = float(np.nonzero(top)[1].mean()) if top.any() else fig.width / 2
            lift = round((floor - (y + h)) * scale)  # keeps a jump/flight frame off the ground
            cut.append((fig, anchor, lift))
        # A cycle frame whose head sits far above or below the others (a crouch, a leap) makes the
        # character hop on screen. Flag it so it can go in the skip set or the sheet can be redone.
        heads = [rb - f.height - lift for f, _, lift in cut]
        mid = float(np.median(heads))
        for k, hy in enumerate(heads, 1):
            if abs(hy - mid) > 0.075 * (rb - rt):  # a normal walk bobs ~5-7%
                print(f"  WARNING {code}: frame {k} head is {hy - mid:+.0f}px off the others (hop/crouch?)")
        half = round(max(max(an, f.width - an) for f, an, _ in cut)) + 2
        for k, (fig, anchor, lift) in enumerate(cut, 1):
            canvas = Image.new("RGBA", (2 * half, ref.height), (0, 0, 0, 0))
            canvas.paste(fig, (round(half - anchor), rb - fig.height - lift), fig)
            save_png(canvas, f"{prefix}{k}.png")
        anims[prefix] = len(cut)
    frames = anims.get("dong_walk", 0)

    print("Game data (assets/anim.js)")
    # Where the blank stamp ring sits on the rubber-ball icon, so the game can letter it in VI/EN.
    stamp = None
    if (OUT / "ev_ball.jpg").exists():
        g = cv2.cvtColor(cv2.imread(str(OUT / "ev_ball.jpg")), cv2.COLOR_BGR2GRAY)
        gw = g.shape[1]
        cnts, _ = cv2.findContours((g < 120).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
        rings = []
        for c in cnts:
            (x, y), r = cv2.minEnclosingCircle(c)
            # a stamp ring: smaller than the ball outline, and its ink runs (almost) all the way round
            if 0.05 * gw < r < 0.27 * gw and cv2.arcLength(c, True) > 1.5 * np.pi * r:
                rings.append((r, x, y))
        if rings:
            r, x, y = max(rings)
            stamp = (x / gw, y / gw, r / gw)
    STAMP_JS = "null" if not stamp else "{ x: %.4f, y: %.4f, r: %.4f }" % stamp
    print(f"  ball stamp ring: {STAMP_JS}")
    # ASSET_VERSION changes on every run so browsers fetch regenerated art instead of a cached copy.
    (OUT / "anim.js").write_text(
        "// Written by tools/prepare_assets.py. Do not edit.\n"
        "// DONG_WALK_FRAMES: 0 = no walk-cycle sheet yet (the game uses the single walk pose).\n"
        "// BALL_STAMP: centre and radius of the blank stamp ring on ev_ball.jpg, as fractions of its width.\n"
        "// ANIM: frame counts of each animation (files prefix1.png .. prefixN.png).\n"
        f"const DONG_WALK_FRAMES = {frames};\n"
        f"const ANIM = {{ {', '.join(f'{k}: {v}' for k, v in anims.items())} }};\n"
        f"const BALL_STAMP = {STAMP_JS};\n"
        f"const ASSET_VERSION = {int(time.time())};\n", encoding="utf-8")
    print(f"  anim.js  DONG_WALK_FRAMES = {frames}")


if __name__ == "__main__":
    main()
