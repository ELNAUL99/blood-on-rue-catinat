// Written by tools/prepare_assets.py. Do not edit.
// DONG_WALK_FRAMES: 0 = no walk-cycle sheet yet (the game uses the single walk pose).
// BALL_STAMP: centre and radius of the blank stamp ring on ev_ball.jpg, as fractions of its width.
// BALL_NUMBERS / PHOTO_BELL: where the sample number and the bell's "B" are lettered (measured by hand on the v3 art;
// prepare_assets.py is the old paper-margin pipeline — re-running it would overwrite these).
// ANIM: frame counts of each animation (files prefix1.png .. prefixN.png).
const DONG_WALK_FRAMES = 5;
const ANIM = { dong_walk: 5, dong_run: 8, npc_cubi_walk: 8, npc_duval_walk: 8, npc_lemaire_walk: 4 };
const BALL_STAMP = { x: 0.440, y: 0.526, r: 0.076 };
const BALL_NUMBERS = { x: 0.613, y: 0.488, size: 3.2, w: 15.5, rot: -16 };
const PHOTO_BELL = { x: 0.496, y: 0.482, size: 1.1 };
const ASSET_VERSION = 1797452684;
