"""Export the approved Chapter 2 to 5 art (assets/v3, REVIEW-LOG.md) into web-demo/assets.

Backgrounds, scenes and close views become 1920x1080 jpg; evidence 720 px square. The whole-figure
poses are cut off their plain background into assets/pose/<cid>_<pose>.png; assets/pose/poses.js gives
each one's size and how tall it stands against the character's standing height. Busts become portraits.
Usage: python tools/export_ch23.py [places] [evidence] [papers] [chase] [poses] [ch4] [ch5]   (no argument: all)
"poses=nguyen,thai" cuts only those people again and keeps the rest of poses.js.
"""
import json
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from export_ch1 import bump_asset_version

ROOT = Path(__file__).resolve().parents[2]
V3 = ROOT / "assets" / "v3"
OUT = ROOT / "web-demo" / "assets"

PLACES = {
    "backgrounds/p_office_predawn.jpg": "bg_office_predawn.jpg",
    "backgrounds/cu_p_drawer.jpg": "cu_p_drawer.jpg",
    **{f"backgrounds/{n}.jpg": f"bg_{n}.jpg" for n in (
        "c2_alley", "c2_cafe", "c2_cafe_closing", "c2_chase", "c2_corner", "c2_papershop", "c2_papershop_night",
        "c3_quay", "c3_quay_dawn", "c3_quay_lamps", "c3_hold", "c3_hold_day", "c3_customs", "c3_khanhhoi",
        "c3_riverroad", "c3_hospital", "c3_hospital_ut")},
    **{f"backgrounds/{n}.jpg": f"{n}.jpg" for n in (
        "cu_c2_cafetable", "cu_c2_cloak", "cu_c2_hatch", "cu_c2_shopcounter", "cu_c3_counter", "cu_c3_plate", "cu_c3_table")},
    "cg/cg_2_catch.jpg": "cg_2_catch.jpg",
    "cg/cg_3_gangplank.jpg": "cg_3_gangplank.jpg",
}

# case-file id -> picture
EVIDENCE = {
    **{f"c2{n}": f"ch2/ev_c2_{n}.jpg" for n in (
        "almanac", "bundle", "custbook", "envelope", "ledger", "ledger_open", "receipt", "scrap", "signed", "ticket", "wrapper")},
    **{f"c3{n}": f"ch3/ev_c3_{n}.jpg" for n in ("note", "tally", "scarf", "manifest", "pass", "cipher", "crane")},
}

# cid -> {pose: picture}; the first one is the everyday pose and gives the portrait
POSES = {
    "ba": {"cup": "ba/ba.pose.cup", "paper": "ba/ba.pose.paper", "parcel": "ba/ba.pose.parcel", "smile": "ba/ba.pose.smile"},
    "lyvan": {"sleeves": "lyvan/lyvan.pose.sleeves", "greet": "lyvan/lyvan.pose.greet", "book": "lyvan/lyvan.pose.book",
              "accuse": "lyvan/lyvan.pose.accuse", "shaken": "lyvan/lyvan.pose.shaken"},
    "hoa": {"tell": "hoa/hoa.pose.tell", "ticket": "hoa/hoa.pose.ticket", "sit": "hoa/hoa.pose.sit"},
    "ut": {"caught": "ut/ut.pose.caught", "bundle": "ut/ut.pose.bundle", "speak": "ut/ut.pose.speak", "sit": "ut/ut.pose.sit",
           "run": "ut/ut.pose.run", "hurt": "ut/ut.pose.hurt", "rescue": "ut/ut_dong.rescue", "court": "ut/ut.pose.court"},
    "constable": {"ask": "constable/constable.pose.ask"},
    "bayghe": {"moustache": "bayghe/bayghe.pose.moustache", "caught": "bayghe/bayghe.pose.caught"},
    "map": {"tally": "map/map.pose.tally", "run": "map/map.pose.run"},
    "fabre": {"write": "fabre/fabre.pose.write", "lamp": "fabre/fabre.pose.lamp"},
    "bachin": {"pour": "bachin/bachin.pose.pour"},
    "merchant": {"worried": "merchant/merchant.pose.worried"},
    "nurse": {"towel": "nurse/nurse.pose.towel"},
    "khiem2": {"camen": "khiem/khiem.pose.camen", "rail": "khiem/khiem.pose.rail", "confess": "khiem/khiem.pose.confess"},
    "tu2": {"stand": "tu/tu.pose.stand", "coffee": "tu/tu.pose.coffee", "carrier": "tu/tu.pose.carrier"},
    "lai2": {"book": "lai/lai.pose.book", "greens": "lai/lai.pose.greens"},
    "thimnam2": {"ladle": "thimnam/thimnam.pose.ladle"},
    "lemaire2": {"cane": "lemaire/lemaire.pose.cane"},
    "vasseur2": {"bundle": "vasseur/vasseur.pose.bundle"},
    "seo": {"smug": "seo/seo.pose.smug", "shaken": "seo/seo.pose.shaken"},
    "bertrand": {"listen": "bertrand/bertrand.pose.listen", "rule": "bertrand/bertrand.pose.rule"},
    "girard": {"paper": "girard/girard.pose.paper", "point": "girard/girard.pose.point", "taken": "girard/girard.pose.taken"},
    "nguyen": {"notes": "nguyen/nguyen.pose.notes", "hurt": "nguyen/nguyen.pose.hurt", "plate": "nguyen/nguyen.pose.plate"},
    "hanh": {"proofs": "hanh/hanh.pose.proofs", "headset": "hanh/hanh.pose.headset", "firm": "hanh/hanh.pose.firm"},
    "thai": {"desk": "thai/thai.pose.desk", "glasses": "thai/thai.pose.glasses", "receiver": "thai/thai.pose.receiver"},
    "van": {"greet": "van/van.pose.greet", "court": "van/van.pose.court"},
    "dong2": {"bundle": "dong/dong2.pose.bundle", "crouch": "dong/dong2.pose.crouch", "ledger": "dong/dong2.pose.ledger", "asleep": "dong/dong2.pose.asleep",
              "cell": "dong/dong2.pose.cell", "table": "dong/dong2.pose.table", "point": "dong/dong2.pose.point", "free": "dong/dong2.pose.free"},
}
LONG = 900  # px of the longer side of an exported pose


def cut(path, least=24):
    """The figure on a plain ground: flood the ground from the border, then the enclosed gaps of the same colour."""
    im = Image.open(path).convert("RGB")
    im.thumbnail((1536, 1536), Image.LANCZOS)
    pad = Image.new("RGB", (im.width + 4, im.height + 4), im.getpixel((3, 3)))
    pad.paste(im, (2, 2))
    ground = np.asarray(im.crop((4, 4, im.width - 4, 24)), float).reshape(-1, 3).mean(0)
    soft = pad.filter(ImageFilter.GaussianBlur(0.8))
    KEY = (255, 0, 255)
    ImageDraw.floodfill(soft, (0, 0), KEY, thresh=30)
    a = np.asarray(soft).astype(int)
    gone = (a[..., 0] == 255) & (a[..., 1] == 0) & (a[..., 2] == 255)
    # Gaps shut in by arms and legs: the ground's own colour, and flat. Looked for at a quarter of the size.
    small = np.asarray(soft.resize((pad.width // 4, pad.height // 4), Image.BOX)).astype(int)
    flat = np.abs(small - ground).max(2) < 5
    H, W = flat.shape
    seen = np.zeros_like(flat)
    for y in range(H):
        for x in range(W):
            if not flat[y, x] or seen[y, x]:
                continue
            stack, blob = [(y, x)], []
            seen[y, x] = True
            while stack:
                j, i = stack.pop()
                blob.append((j, i))
                for n, m in ((j + 1, i), (j - 1, i), (j, i + 1), (j, i - 1)):
                    if 0 <= n < H and 0 <= m < W and flat[n, m] and not seen[n, m]:
                        seen[n, m] = True
                        stack.append((n, m))
            if len(blob) > least:
                j, i = blob[len(blob) // 2]
                ImageDraw.floodfill(soft, (i * 4 + 2, j * 4 + 2), KEY, thresh=24)
                now = np.asarray(soft).astype(int)
                gone = (now[..., 0] == 255) & (now[..., 1] == 0) & (now[..., 2] == 255)
                print(f"  {path.stem}: gap of {len(blob)} at {i * 100 // W}%, {j * 100 // H}%", flush=True)
    alpha = Image.fromarray((~gone * 255).astype("uint8")).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    pad.putalpha(alpha)
    return pad.crop(alpha.point(lambda v: 255 * (v > 60)).getbbox())


def places():
    for src, dst in PLACES.items():
        im = Image.open(V3 / src).convert("RGB").resize((1920, 1080), Image.LANCZOS)
        im.save(OUT / dst, "JPEG", quality=84, optimize=True, progressive=True)
    lay = Image.open(V3 / "layers/ch3/hold_sacks.png").resize((1920, 1080), Image.LANCZOS)
    box = lay.getbbox()
    lay.crop(box).save(OUT / "prop_hold_sacks.png", optimize=True)
    clock = Image.open(V3 / "layers/ch3/quay_clock_2315.png")
    k = 1920 / 2688
    clock.resize((round(clock.width * k), round(clock.height * k)), Image.LANCZOS).save(OUT / "prop_clock_2315.png")
    print("places:", len(PLACES), "sacks at", box, "clock at", round(2464 * k), round(446 * k), clock.size)


def evidence():
    for eid, src in EVIDENCE.items():
        im = Image.open(V3 / "evidence" / src).convert("RGB")
        s = min(im.size)
        im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2))
        im.resize((720, 720), Image.LANCZOS).save(OUT / f"ev_{eid}.jpg", "JPEG", quality=86, optimize=True, progressive=True)
    # The opium: the split red-3 sack itself, on the same cream ground as the other exhibits.
    sack = Image.open(V3 / "layers/ch3/sack_split.png")
    sack.thumbnail((600, 600), Image.LANCZOS)
    ground = Image.new("RGB", (720, 720), (248, 243, 230))
    shadow = Image.new("L", (720, 720), 0)
    ImageDraw.Draw(shadow).ellipse((110, 590, 620, 670), fill=90)
    ground.paste((150, 135, 110), (0, 0), shadow.filter(ImageFilter.GaussianBlur(18)))
    ground.paste(sack, ((720 - sack.width) // 2, 650 - sack.height), sack)
    ground.save(OUT / "ev_c3opium.jpg", "JPEG", quality=88)
    print("evidence:", len(EVIDENCE) + 1)


CUTOUTS = ("c2ledger", "c2wrapper", "c2envelope", "c2receipt", "c2custbook", "c2scrap", "c2bundle", "c2ticket", "c2signed")


def ground_cut(im, dark=0.62, thresh=None):
    """Take an object off its plain ground and its painted shadow, keeping the canvas size (so documents.js
    coordinates still fit). Ground and shadow are the same colour, only darker: every channel falls alike."""
    im = im.convert("RGB")
    a = np.asarray(im.filter(ImageFilter.GaussianBlur(1))).astype(float)
    ground = np.median(a[:12].reshape(-1, 3), axis=0)
    r = a / ground
    like = (r.max(2) - r.min(2) < 0.10) & (r.mean(2) > dark)
    pad = np.ones((im.height + 2, im.width + 2), bool)
    pad[1:-1, 1:-1] = like
    f = Image.fromarray((pad * 255).astype("uint8")).copy()
    ImageDraw.floodfill(f, (0, 0), 128)
    keep = np.asarray(f)[1:-1, 1:-1] != 128
    alpha = Image.fromarray((keep * 255).astype("uint8")).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    out = im.copy()
    out.putalpha(alpha)
    return out


def papers():
    """Things that lie on a table in a close view, the signatures, and the kitchen book's case-file picture."""
    for eid in CUTOUTS:
        art = Image.open(OUT / f"ev_{eid}.jpg").convert("RGB")
        if eid == "c2signed":  # paper and ground are one colour: cut along the drawn edge
            cut_ = art.copy()
            m = Image.new("L", art.size, 0)
            ImageDraw.Draw(m).rectangle((75, 229, 642, 512), fill=255)
            cut_.putalpha(m.filter(ImageFilter.GaussianBlur(0.7)))
        else:
            cut_ = ground_cut(art, {"c2scrap": 0.86, "c2ticket": 0.88}.get(eid, 0.62))
        cut_.save(OUT / f"cut_{eid}.png", optimize=True)
        print("  cut", eid, cut_.getchannel("A").point(lambda v: 255 * (v > 128)).getbbox())
    (OUT / "sig").mkdir(exist_ok=True)
    for f in sorted((V3 / "evidence/ch2/signatures").glob("*.png")):
        im = Image.open(f)
        im.thumbnail((420, 420), Image.LANCZOS)
        im.save(OUT / "sig" / f.name, optimize=True)
    book = Image.open(OUT / "cu_ledger.jpg")
    book.crop((420, 0, 1500, 1080)).resize((720, 720), Image.LANCZOS).save(OUT / "ev_c2kitchen.jpg", "JPEG", quality=86)
    # The desk and chair of the pre-dawn office, with the outline of the daytime cut-outs.
    dark = Image.open(OUT / "bg_office_predawn.jpg").convert("RGB")
    for part in ("desk", "chair"):
        mask = Image.open(OUT / f"fg_office_{part}.png").convert("RGBA").resize((1920, 1080)).getchannel("A")
        layer = dark.copy()
        layer.putalpha(mask)
        layer.save(OUT / f"fg_office_{part}_predawn.png", optimize=True)


def chase():
    """The run through the alleys: four obstacles and Út's six running drawings, feet on one line."""
    im = Image.open(V3 / "backgrounds/c2_chase.obstacles.jpg").convert("RGB").resize((1344, 756), Image.LANCZOS)
    for name, (x0, x1) in {"fence": (50, 366), "crates": (398, 574), "rickshaw": (596, 1076), "basket": (1088, 1290)}.items():
        part = im.crop((x0, 170, x1, 620))
        a = np.asarray(part).astype(int)
        line = 586 - 170 + 1  # the drawn ground line sticks out on both sides: whiten it there
        for y in range(line - 3, line + 4):
            row = np.nonzero(a[y - 9, :, :].min(1) < 200)[0]
            if len(row):
                a[y, : row[0]] = 255
                a[y, row[-1] + 1:] = 255
        fig = ground_cut(Image.fromarray(a.astype("uint8")), 0.9)
        # the gaps of the fence and the wheels
        px = np.asarray(fig).astype(int).copy()
        white = px[..., :3].min(2) > 236
        px[..., 3] = np.where(white, 0, px[..., 3])
        fig = Image.fromarray(px.astype("uint8"), "RGBA")
        fig = fig.crop(fig.getchannel("A").point(lambda v: 255 * (v > 100)).getbbox())
        fig.save(OUT / f"chase_{name}.png", optimize=True)
        print("  obstacle", name, fig.size)
    sheet = cut(V3 / "characters/ut/ut.run_sheet.jpg")
    # six drawings side by side: label the connected columns at the hips, then take each figure's own blob
    px = np.asarray(sheet).astype(int).copy()  # white showing between arm, bag and legs
    px[..., 3] = np.where((px[..., :3].min(2) > 238) & (np.ptp(px[..., :3], axis=2) < 9), 0, px[..., 3])
    sheet = Image.fromarray(px.astype("uint8"), "RGBA")
    small = sheet.resize((round(sheet.width * 0.8), round(sheet.height * 0.8)), Image.LANCZOS)
    m = np.asarray(small.getchannel("A")) > 60
    seen = np.zeros_like(m)
    blobs = []
    for y in range(0, m.shape[0], 5):
        for x in range(0, m.shape[1], 5):
            if m[y, x] and not seen[y, x]:
                stack, pts = [(y, x)], []
                seen[y, x] = True
                while stack:
                    j, i = stack.pop()
                    pts.append((j, i))
                    for n, k in ((j + 1, i), (j - 1, i), (j, i + 1), (j, i - 1)):
                        if 0 <= n < m.shape[0] and 0 <= k < m.shape[1] and m[n, k] and not seen[n, k]:
                            seen[n, k] = True
                            stack.append((n, k))
                if len(pts) > 3000:
                    blobs.append(np.array(pts))
    blobs.sort(key=lambda b: b[:, 1].mean())
    print("  run drawings:", len(blobs))
    cells = []
    for b in blobs:
        own = np.zeros_like(m)
        own[b[:, 0], b[:, 1]] = True
        alpha = Image.fromarray((own * 255).astype("uint8")).filter(ImageFilter.MaxFilter(3))
        fig = small.copy()
        fig.putalpha(Image.fromarray(np.minimum(np.asarray(alpha), np.asarray(small.getchannel("A")))))
        cells.append(fig.crop((b[:, 1].min(), b[:, 0].min(), b[:, 1].max() + 1, b[:, 0].max() + 1)))
    w, h = max(c.width for c in cells) + 8, max(c.height for c in cells) + 4
    strip = Image.new("RGBA", (w * len(cells), h))
    for i, c in enumerate(cells):
        strip.alpha_composite(c, (i * w + (w - c.width) // 2, h - c.height))
    strip.save(OUT / "chase_ut_run.png", optimize=True)
    print("  strip", strip.size, "frame", w, h)


def clear_hair(fig):
    """Paper left between the outer strands of the red hair: white that reaches the outside edge (never the
    highlights inside the hair, or the teeth)."""
    import cv2
    a = np.asarray(fig).astype(int)
    red = (a[..., 0] > 90) & (a[..., 0] > 2.2 * a[..., 1]) & (a[..., 3] > 150)
    near = cv2.dilate(red.astype(np.uint8), np.ones((25, 25), np.uint8)) > 0
    white = near & (a[..., :3].min(2) > 222) & (a[..., 3] > 0)
    outside = cv2.dilate((a[..., 3] < 60).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
    n, lab = cv2.connectedComponents(white.astype(np.uint8), connectivity=4)
    keep = np.isin(lab, np.setdiff1d(np.unique(lab[outside]), [0]))
    # and pure white shut in behind one thin strand at the very edge
    keep |= near & (a[..., :3].min(2) > 243) & (cv2.dilate((a[..., 3] < 60).astype(np.uint8), np.ones((29, 29), np.uint8)) > 0)
    keep = cv2.GaussianBlur(cv2.dilate(keep.astype(np.uint8) * 255, np.ones((3, 3), np.uint8)), (0, 0), 0.8)
    out = np.asarray(fig).copy()
    out[..., 3] = np.minimum(out[..., 3], 255 - keep)
    return Image.fromarray(out)


# Drawn facing right; the game expects every figure to face left.
FACING_RIGHT = {"thimnam2_ladle", "lai2_greens", "nguyen_hurt", "van_court"}


def pose_group(cid):
    info = {}
    for i, (pose, src) in enumerate(POSES[cid].items()):
        fig = cut(V3 / "characters" / (src + ".jpg"), 3 if cid == "dong2" else 6 if pose == "greens" else 24)
        if i == 0 and not cid.endswith("2"):
            portrait(cid, fig)
        if cid == "dong2":
            fig = clear_hair(fig)
        if f"{cid}_{pose}" in FACING_RIGHT:
            fig = fig.transpose(Image.FLIP_LEFT_RIGHT)
        k = LONG / max(fig.size)
        out = fig.resize((round(fig.width * k), round(fig.height * k)), Image.LANCZOS)
        if f"{cid}_{pose}" == "dong2_cell":  # the cell has a bunk of its own: take away the one he was drawn on
            m = Image.new("L", out.size, 255)
            for poly in ([(0, 470), (149, 470), (149, 500), (154, 560), (163, 610), (176, 662), (170, 740), (0, 740)],
                         [(577, 480), (574, 503), (556, 540), (520, 565), (507, 573), (499, 600), (493, 640), (480, 700), (709, 700), (709, 480)],
                         [(326, 543), (398, 540), (400, 625), (262, 603), (257, 566), (280, 580), (306, 583), (326, 574)]):
                ImageDraw.Draw(m).polygon(poly, fill=0)
            out.putalpha(Image.fromarray(np.minimum(np.asarray(out.getchannel("A")), np.asarray(m.filter(ImageFilter.GaussianBlur(0.8))))))
        out.save(OUT / "pose" / f"{cid}_{pose}.png", optimize=True)
        info[f"{cid}_{pose}"] = [out.width, out.height]
    return info


CH4 = {**{f"backgrounds/{n}.jpg": f"bg_{n}.jpg" for n in ("c4_newsroom", "c4_newsroom_wrecked", "c4_switchboard", "c4_darkroom")},
       **{f"backgrounds/{n}.jpg": f"{n}.jpg" for n in ("cu_c4_ledge", "cu_c4_editordesk")},
       **{f"cg/{n}.jpg": f"{n}.jpg" for n in ("cg_4_intruder", "cg_4_telephone")}}


def ch4():
    """The newspaper office. The two photographs keep their own shape: 1200 x 800, a grey print."""
    for src, dst in CH4.items():
        if not (V3 / src).exists():
            print("  not drawn yet:", src)
            continue
        im = Image.open(V3 / src).convert("RGB")
        if "darkroom" in src:  # the clock was drawn with hands at twelve: the game sets the hour
            im = no_hands(im)
        im.resize((1920, 1080), Image.LANCZOS).save(OUT / dst, "JPEG", quality=84, optimize=True, progressive=True)
    for name in ("bennghe", "parade"):
        src = V3 / f"evidence/photo_{name}.jpg"
        if not src.exists():
            print("  not drawn yet:", src.name)
            continue
        im = Image.open(src).convert("RGB")
        if name == "bennghe":  # the top edge just catches a chin
            im = im.crop((0, round(im.height * 0.03), im.width, im.height))
        w = min(im.width, round(im.height * 1.5))
        h = round(w / 1.5)
        left = (im.width - w) // 2
        im = im.crop((left, im.height - h, left + w, im.height)).resize((1200, 800), Image.LANCZOS)
        im.save(OUT / f"photo_c4{name}.jpg", "JPEG", quality=88, optimize=True, progressive=True)


CH5 = {**{f"backgrounds/{n}.jpg": f"bg_{n}.jpg" for n in ("c5_court", "c5_cell", "c5_cell_night", "c5_steps")},
       **{f"cg/{n}.jpg": f"{n}.jpg" for n in ("cg_5_khiem", "cg_5_gallery", "cg_5_tie", "cg_5_cafe", "cg_5_dawn")},
       **{f"closeups/{n}.jpg": f"{n}.jpg" for n in ("cu_c5_table", "cu_c5_bundle", "cu_c5_cloth")}}
# What stands in front of people in the courtroom, traced on the 1920 x 1080 picture: whole shapes, and for the
# rail narrow strips in which only the wood is kept (the floor shows between the balusters).
COURT_FRONT = {
    "table": [[(131, 710), (390, 630), (563, 629), (563, 641), (378, 722), (131, 722)], [(150, 720), (374, 720), (374, 757), (150, 757)], [(372, 720), (553, 640), (553, 676), (384, 754)],
              [(150, 720), (178, 720), (177, 942), (151, 942)], [(358, 720), (386, 720), (384, 942), (360, 942)], [(533, 655), (553, 648), (553, 806), (536, 806)], [(392, 738), (411, 734), (411, 802), (393, 802)],
              [(170, 888), (362, 888), (362, 906), (170, 906)], [(384, 830), (470, 768), (538, 765), (538, 778), (478, 779), (384, 842)]],
    "bench": [[(757, 487), (1161, 487), (1161, 503), (1152, 506), (1154, 641), (764, 641), (766, 506), (757, 503)]],
    "pdesk": [[(1209, 515), (1385, 515), (1385, 526), (1382, 640), (1238, 640), (1212, 628), (1209, 526)]],
    "rail": [[(1396, 575), (1424, 575), (1776, 667), (1920, 667), (1920, 693), (1766, 693), (1396, 591)], [(1402, 588), (1424, 594), (1424, 746), (1402, 744)], [(1753, 690), (1796, 690), (1796, 972), (1753, 972)],
             [(1393, 741), (1424, 744), (1752, 962), (1796, 970), (1920, 970), (1920, 1040), (1764, 1040), (1393, 776)]],
}
BALUSTERS = [(1432, 14, 750), (1448, 14, 756), (1465, 15, 770), (1483, 16, 783), (1503, 17, 796), (1523, 18, 809), (1546, 19, 824), (1570, 20, 840), (1597, 21, 857), (1625, 23, 875),
             (1655, 25, 895), (1689, 27, 917), (1725, 29, 940), (1834, 30, 972), (1888, 32, 972)]

def ch5():
    """The trial. Pictures that are not drawn yet are only reported."""
    for src, dst in CH5.items():
        if not (V3 / src).exists():
            print("  not drawn yet:", src)
            continue
        Image.open(V3 / src).convert("RGB").resize((1920, 1080), Image.LANCZOS).save(OUT / dst, "JPEG", quality=84, optimize=True, progressive=True)
    for name in ("photo", "shoes"):
        src = V3 / f"evidence/ch5/ev_c5_{name}.jpg"
        if not src.exists():
            print("  not drawn yet:", src.name)
            continue
        im = Image.open(src).convert("RGB")
        s = min(im.size)
        im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2))
        im.resize((720, 720), Image.LANCZOS).save(OUT / f"ev_c5{name}.jpg", "JPEG", quality=88, optimize=True, progressive=True)
    import cv2
    room = Image.open(OUT / "bg_c5_court.jpg").convert("RGB")
    a = np.asarray(room).astype(int)
    wood = ((a[..., 0] - a[..., 2] > 26) & (a[..., 0] - a[..., 1] > 14) & (a.max(2) < 178)).astype(np.uint8)
    wood = cv2.morphologyEx(wood, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    wood = cv2.dilate(wood, np.ones((3, 3), np.uint8))
    for name, shapes in COURT_FRONT.items():
        m = Image.new("L", room.size, 0)
        for poly in shapes:
            ImageDraw.Draw(m).polygon(poly, fill=255)
        m = np.asarray(m).copy()
        for x, w, foot in BALUSTERS if name == "rail" else []:
            top = 590 + max(0, x - 1396) * 0.275 if x < 1760 else 690
            m[int(top):foot, x - w // 2:x + w // 2 + 1] = np.maximum(m[int(top):foot, x - w // 2:x + w // 2 + 1], wood[int(top):foot, x - w // 2:x + w // 2 + 1] * 255)
        layer = room.convert("RGBA")
        layer.putalpha(Image.fromarray(m).filter(ImageFilter.GaussianBlur(0.7)))
        layer.save(OUT / f"fg_c5_{name}.png", optimize=True)


def no_hands(im):
    """Fill the hands of the darkroom clock with the dial around them."""
    import cv2
    k = im.width / 1280
    a = np.asarray(im).copy()
    x0, y0, x1, y1 = (round(v * k) for v in (1000, 118, 1036, 184))
    dial = a[y0:y1, x0:x1]
    dark = (dial.max(2) < 120).astype(np.uint8)
    yy, xx = np.mgrid[y0:y1, x0:x1] / k
    inside = ((xx - 1015.5) / 8) ** 2 + ((yy - 151) / 25) ** 2 < 1
    m = cv2.dilate(dark * inside.astype(np.uint8), np.ones((7, 7), np.uint8))
    a[y0:y1, x0:x1] = cv2.inpaint(dial.copy(), m, 9, cv2.INPAINT_TELEA)
    return Image.fromarray(a)


def poses(only=None):
    (OUT / "pose").mkdir(exist_ok=True)
    js = OUT / "pose" / "poses.js"
    info = json.loads(js.read_text(encoding="utf-8").split("POSE_SIZE = ")[1].rstrip().rstrip(";")) if only else {}
    with ProcessPoolExecutor(4) as pool:
        for part in pool.map(pose_group, only or POSES):
            info.update(part)
    (OUT / "pose" / "poses.js").write_text("// Written by tools/export_ch23.py: [width, height] of each whole-figure pose.\nconst POSE_SIZE = " + json.dumps(info) + ";\n", encoding="utf-8")
    print("poses:", len(info))


def portrait(cid, fig):
    """Head and shoulders on the paper colour of the Chapter 1 portraits."""
    ref = Image.open(OUT / "portrait_tu.jpg")
    a = np.asarray(fig.getchannel("A"))
    side = round(fig.height * (0.76 if cid == "bertrand" else 0.30))  # the judge is drawn from the waist up
    top = np.nonzero(a.any(1))[0][0]
    rows = a[top + round(side * 0.15): top + round(side * 0.55)]
    cx = int(np.median(np.nonzero(rows > 128)[1]))
    w = round(side * ref.width / ref.height)
    box = (cx - w // 2, top - round(side * 0.08), cx - w // 2 + w, top - round(side * 0.08) + side)
    ground = Image.new("RGB", (w, side), ref.convert("RGB").getpixel((4, 4)))
    bust = fig.crop(box)
    ground.paste(bust, (0, 0), bust)
    ground.resize(ref.size, Image.LANCZOS).save(OUT / f"portrait_{cid}.jpg", "JPEG", quality=88)


if __name__ == "__main__":
    want = sys.argv[1:] or ["places", "evidence", "papers", "chase", "poses", "ch4", "ch5"]
    for name in want:
        name, _, only = name.partition("=")
        globals()[name](only.split(",")) if only else globals()[name]()
    bump_asset_version()
