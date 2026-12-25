"""The front of the porridge pot, laid over Thím Năm's ladle in the kitchen (bg_v_kitchen.jpg, stage pixels).
Writes assets/prop_kitchen_pot.png, and assets/prop_hall_lai.png: Lài on her stool, seen from the hallway through the kitchen
doorway (the same place as in the kitchen; the numbers are those of build_corridor_doorway.py)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parents[1] / "assets"
bg = Image.open(OUT / "bg_v_kitchen.jpg").convert("RGB")
m = Image.new("L", bg.size, 0)
d = ImageDraw.Draw(m)
d.rectangle((222, 599, 326, 655), fill=255)  # the pot below the porridge
d.ellipse((236, 592, 313, 605), fill=0)      # its surface, where the ladle goes in
out = bg.convert("RGBA")
out.putalpha(m.filter(ImageFilter.GaussianBlur(0.7)))
out.save(OUT / "prop_kitchen_pot.png", optimize=True)

K, LEFT, TOP, X0, Y0 = 0.33, 525, 84.3, 594.3, 365  # hallway pixels per kitchen pixel; the opening's corner in both pictures
x, y, w, h = 620, 561, 230, 469  # Lài in the kitchen (ch1Kitchen)
lai = Image.open(OUT / "pose/lai2_greens.png").convert("RGBA").transpose(Image.FLIP_LEFT_RIGHT)
lai = lai.resize((round(w * K), round(h * K)), Image.LANCZOS)
far = Image.new("RGBA", lai.size, (170, 160, 135, 255))
soft = Image.blend(lai, far, 0.10)
soft.putalpha(lai.getchannel("A"))
hall = Image.new("RGBA", bg.size, (0, 0, 0, 0))
hall.paste(soft, (round(X0 + (x - LEFT) * K), round(Y0 + (y - TOP) * K)))
hall.save(OUT / "prop_hall_lai.png", optimize=True)
