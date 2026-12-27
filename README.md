# Huyết Án Phố Catinat / Blood on Rue Catinat — web demo (Prologue to Chapter 3)

A Đông Tóc Đỏ (The Red-Haired Detective) mystery.

Plain HTML/CSS/JS, no build step. Upload the whole `web-demo/` folder (minus `tools/`) to any static host: GitHub Pages, Netlify, Vercel, itch.io (HTML game).

## Run locally
```
python -m http.server 8137 --directory web-demo
```
Then open http://localhost:8137. Opening `index.html` directly from disk also works, but fonts need internet.

## What's playable

**Official demo** (the plain address): the Prologue and Chapters 1 to 3. It ends on the "To be continued" card of Chapter 3.

**Test version** (the same address with `?test` at the end): everything built so far, now up to Chapter 5, plus the "Test" menu that jumps to any scene. New chapters go in the list in `index.html` until they are ready for players.

The whole Prologue, "Madame Duval's Cat" (~15–25 min), then Chapter 1, "Death in a Locked Room" (title screen → "Chapter 1", or play on from the Prologue). Chapter 1 code is in `chapter1.js`, its text in `strings_ch1.js`.

### Prologue
1. Title → chapter card → **office**: examine objects; Madame Duval bursts in and hires Đông (photo of Bijou).
2. **Rue Catinat**: walk with ← → / A D or click the pavement. Talk to **Cu Bi** (shoeshine boy, the key witness) and **Sang** (the accused houseboy); find cat fur on the **drainpipe**. Then "Go up to Mme Duval's flat".
3. **Madame Duval's flat**: search the basket, balcony door, drainpipe, balcony (the **fish saucer**), then question her.
4. **Cross-examination**: 4 statements, 3 contradictions to expose (Cu Bi's statement, the fur, the fish saucer), one red herring. Press / Present, pressure gauge (4 mistakes = hear it again; exposed statements stay exposed), PHẢN ĐỐI / MÂU THUẪN stamps.
5. **Lemaire** knocks with the cat → cutscene → he gives Đông the "Red Earth Plantation" rubber ball and mentions his father; Sang is cleared.
6. **Evening, office**: Cu Bi brings Father's note (handwriting shown in the chosen language) → end card.

All 11 Prologue evidence items have art in the Case File (click the picture to enlarge it). VI/EN switch top-right, at any moment.

## Files
- `strings.js`: **every line of text in VI and EN**. Edit dialogue here.
- `game.js`: scenes, dialogue, walking, testimony logic.
- `style.css`: layout; the stage is a fixed 1920×1080 canvas scaled to the window.
- `assets/`: web-sized images, generated, don't edit by hand.
- `tools/prepare_assets.py`: turns the raw Gemini exports in `../assets/prologue/` into `assets/` (cuts white backgrounds, splits sprite/button sheets, crops Đông's faces, resizes). Needs `pip install pillow opencv-python-headless numpy`.

## Adding new art
1. Save the approved image to `assets/prologue/` with its checklist name (e.g. `3.3_base.jpg`).
2. Run `python web-demo/tools/prepare_assets.py`. Replacing an existing file is enough: the game picks it up.
3. New kinds of art need wiring in `game.js`.
4. After editing `game.js`, `strings.js` or `style.css`, bump the `?v=` number in `index.html` so browsers don't use a cached copy.

Motion cycles: save a sheet of separate side-view frames (white background, facing right) and the script cuts, scales and aligns them, then lists the frame counts in `assets/anim.js`. The game uses them automatically:
- `0.3w_base.jpg`, `0.3r_base.jpg` → `dong_walk.webp`, `dong_run.webp`, made by `tools/build_dong_motion.py` (not by
  `prepare_assets.py`): Đông is cut into parts and posed on a skeleton, 48 walk and 36 run frames, played by distance covered
- `2.9w`, `3.4w`, `2.5w` → `npc_cubi_walk`, `npc_duval_walk`, `npc_lemaire_walk` (characters walking into a scene, 9 fps)

Standing characters stay still on purpose: only motion gets animation.

When cutting a sheet, the script prints `WARNING ... head is Npx off the others` for any frame where the character crouches or leaps. Those frames make the character hop on screen. Put the frame number in that sheet's skip set in `prepare_assets.py`, or regenerate the sheet and ask for "head at the same height in every frame, no crouch, no leap".

Office visitors (Madame Duval, Cu Bi) come in through the door: `enterThroughDoor()` lays `fg_office_door_open.png` (made from `3.2open_base.jpg`) over the closed door, keeps the visitor behind `fg_office_door_frame.png` while they are still in the hallway, walks them to their spot, then the door closes. Store custom data on sprites under names like `markX`, never `x`/`y`: `<img>` elements already have read-only `x`/`y`.

Depth: everything in the scene is sorted by where it meets the floor (CSS `z-index` = floor y in stage px). Characters use their feet. Furniture someone can stand behind is cut out of its background in `prepare_assets.py` as a full-size transparent PNG (e.g. `fg_office_desk.png`) and added with `addProp(file, floorY)`. Anyone whose feet are further back than `floorY` is then drawn behind it. Only the outline where a character actually passes behind needs to be exact.
