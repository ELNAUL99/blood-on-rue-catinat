// Written by tools/prepare_assets.py. Do not edit.
// DONG_WALK_FRAMES: no longer used. DONG_MOTION: his walk and run sheets, printed by tools/build_dong_motion.py.
// BALL_STAMP: centre and radius of the blank stamp ring on ev_ball.jpg, as fractions of its width.
// BALL_NUMBERS / PHOTO_BELL: where the sample number and the bell's "B" are lettered (measured by hand on the v3 art;
// prepare_assets.py is the old paper-margin pipeline — re-running it would overwrite these).
// ANIM: frame counts of each animation (files prefix1.png .. prefixN.png).
const DONG_WALK_FRAMES = 0;
const DONG_MOTION = {"walk": {"n": 48, "cols": 6, "fw": 390, "fh": 570, "cycle": 0.7469}, "run": {"n": 36, "cols": 6, "fw": 496, "fh": 570, "cycle": 1.4639}};
const ANIM = { npc_cubi_walk: 8, npc_duval_walk: 8, npc_lemaire_walk: 4 };
const BALL_STAMP = { x: 0.440, y: 0.526, r: 0.076 };
const BALL_NUMBERS = { boxes: [[0.559, 0.4965], [0.604, 0.482], [0.646, 0.4665], [0.6835, 0.453]], size: 5.4, rot: -17 };
const BALL_DATE = { x: 0.641, y: 0.54, size: 3.9, w: 17, rot: -17 };
const PHOTO_BELL = { x: 0.496, y: 0.482, size: 1.1 };
const ASSET_VERSION = 202612231600;
