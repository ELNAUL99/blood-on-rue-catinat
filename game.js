// Đông Tóc Đỏ — web demo: the whole Prologue, "Madame Duval's Cat". Plain JS, no build step.
// ASSET_VERSION (assets/anim.js) busts the browser cache whenever prepare_assets.py re-exports art.
const A = (f) => `assets/${f}` + (typeof ASSET_VERSION === "number" ? `?v=${ASSET_VERSION}` : "");
const $ = (s) => document.querySelector(s);

// Backgrounds are cropped by BG_CROP on every side in tools/prepare_assets.py (the paper margin).
// Hotspot coordinates are measured on the uncropped art; artX/artY map them onto the stage.
const BG_CROP = 0.045;
const BG_K = 1 / (1 - 2 * BG_CROP);
const artX = (v) => (v - BG_CROP * 1920) * BG_K;
const artY = (v) => (v - BG_CROP * 1080) * BG_K;

// Sprites are exported on a common scale where Đông is 760 px tall (see prepare_assets.py).
const SPRITE_FULL = 760;
// ANIM comes from assets/anim.js: frame counts of motion loops (dong_walk, dong_run, npc_duval_walk …),
// files prefix1.png … prefixN.png. Only motion is animated; a missing loop falls back to the still sprite.
const ANIMS = typeof ANIM === "object" && ANIM ? ANIM : {};
const frameFile = (prefix, t, fps) => (ANIMS[prefix] ? `${prefix}${1 + (Math.floor(Math.max(0, t) * fps) % ANIMS[prefix])}.png` : null);

const state = {
  lang: (() => { try { return localStorage.getItem("dtd-lang") || "vi"; } catch { return "vi"; } })(), // storage can be blocked when embedded
  evidence: [],
  flags: {},
  pressure: 0,
  inDialog: false,
  rerender: null, // current scene's language refresh
  lineHook: null, // current scene's reaction to dialogue lines (enter/exit/cg)
};
const t = (o) => (o == null ? "" : typeof o === "string" ? o : o[state.lang]);

/* ---------------- stage scaling ---------------- */
function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  document.documentElement.style.setProperty("--s", s);
}
addEventListener("resize", fit);
fit();

/* ---------------- language ---------------- */
function setLang(l) {
  state.lang = l;
  try { localStorage.setItem("dtd-lang", l); } catch {}
  document.documentElement.lang = l;
  document.querySelectorAll("#lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === l));
  document.querySelectorAll("[data-i18n]").forEach((e) => (e.textContent = t(UI[e.dataset.i18n])));
  if (dialogLine) showLine(dialogLine, true);
  if (state.rerender) state.rerender();
  if (state.modalRender) state.modalRender();
}
document.querySelectorAll("#lang button").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));

/* ---------------- helpers ---------------- */
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function fadeTo(fn) {
  $("#fade").classList.add("on");
  await wait(450);
  clearScene();
  fn(); // scenes keep running (waiting on the player) after the fade lifts
  await wait(60);
  $("#fade").classList.remove("on");
}
function clearScene() {
  $("#world").innerHTML = "";
  $("#scene-ui").innerHTML = "";
  $("#stage").classList.remove("dialog-top", "dialog-cg");
  $("#cg").hidden = true;
  $("#bg").style.filter = "";
  state.rerender = null;
  state.lineHook = null;
  walker = null;
  // Every playable scene opens with a line of dialogue a moment after the fade. Until that line has
  // been read nothing in the scene can be clicked, or two conversations would run at once.
  state.inDialog = true;
}
function el(tag, cls, parent, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  (parent || $("#scene-ui")).appendChild(e);
  return e;
}
function toast(text) {
  const tt = $("#toast");
  tt.textContent = text;
  tt.hidden = false;
  clearTimeout(toast.h);
  toast.h = setTimeout(() => (tt.hidden = true), 2400);
}
function giveEvidence(id) {
  if (state.evidence.includes(id)) return;
  state.evidence.push(id);
  toast(t(UI.newEvidence) + t(EVIDENCE[id].name));
}
const has = (...ids) => ids.every((id) => state.evidence.includes(id));

/* ---------------- dialogue ---------------- */
let dialogLine = null;
let typing = null;
let advance = null;

// Portrait art per speaker: Đông, Cu Bi and Lemaire have expression crops; the others one portrait.
function portraitFor(line) {
  const face = line.face;
  switch (line.who) {
    case "dong": return `dong_${face || "neutral"}.png`;
    case "cubi": return `cubi_${face || "grin"}.png`;
    case "lemaire": return `lemaire_${face || "charm"}.png`;
    case "duval": return "portrait_duval.jpg";
    case "sang": return "portrait_sang.jpg";
    default: return null;
  }
}

function showLine(line, instant) {
  dialogLine = line;
  const box = $("#dialog");
  const txt = $("#text");
  const port = $("#portrait");
  box.hidden = false;
  const isNarr = line.who === "narr" || line.who === "sfx";
  $("#nametag").textContent = isNarr ? "" : t(NAMES[line.who]);
  txt.className = isNarr ? "narr" : "";

  const pic = portraitFor(line);
  port.hidden = !pic;
  if (pic) port.style.backgroundImage = `url(${A(pic)})`;

  const full = t(line);
  clearInterval(typing);
  if (instant) {
    txt.textContent = full;
    $("#next").classList.remove("hide");
    typing = null;
    return;
  }
  let i = 0;
  txt.textContent = "";
  $("#next").classList.add("hide");
  typing = setInterval(() => {
    i += 1;
    txt.textContent = full.slice(0, i);
    if (i >= full.length) {
      clearInterval(typing);
      typing = null;
      $("#next").classList.remove("hide");
    }
  }, 24);
}

function say(lines) {
  return new Promise((resolve) => {
    state.inDialog = true;
    let i = 0;
    const step = () => {
      if (i >= lines.length) {
        $("#dialog").hidden = true;
        $("#portrait").hidden = true;
        dialogLine = null;
        state.inDialog = false;
        advance = null;
        resolve();
        return;
      }
      const line = lines[i++];
      if (state.lineHook) state.lineHook(line);
      showLine(line);
      if (line.give) giveEvidence(line.give);
    };
    advance = () => (typing ? showLine(dialogLine, true) : step());
    step();
  });
}
$("#dialog").addEventListener("click", () => advance && advance());
addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && advance && $("#modal").hidden) {
    e.preventDefault();
    advance();
  }
});

/* ---------------- stamps ---------------- */
async function stamp(kind) {
  const s = $("#stamp");
  s.src = A(`stamp_${kind}_${state.lang}.png`);
  s.hidden = false;
  s.classList.remove("go");
  void s.offsetWidth;
  s.classList.add("go");
  const stage = $("#stage");
  stage.classList.remove("shake");
  void stage.offsetWidth;
  stage.classList.add("shake");
  await wait(1300);
  s.hidden = true;
}

/* ---------------- evidence art ---------------- */
// The note gets its handwriting in the player's language on top of the blank card.
// The plantation name, curved inside the stamp ring that prepare_assets.py found on the ball.
function stampLettering({ x, y, r }) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.classList.add("stamp-letters");
  const cx = x * 100, cy = y * 100, rr = r * 100 * 0.72; // just inside the inner ring
  const path = document.createElementNS(NS, "path");
  path.id = "stamp-arc-" + Math.random().toString(36).slice(2);
  path.setAttribute("d", `M ${cx - rr} ${cy} a ${rr} ${rr} 0 1 1 ${2 * rr} 0 a ${rr} ${rr} 0 1 1 ${-2 * rr} 0`);
  path.setAttribute("fill", "none");
  const text = document.createElementNS(NS, "text");
  text.setAttribute("font-size", (rr * 0.42).toFixed(2));
  text.setAttribute("textLength", (2 * Math.PI * rr * 0.94).toFixed(2));
  text.setAttribute("lengthAdjust", "spacingAndGlyphs");
  const tp = document.createElementNS(NS, "textPath");
  tp.setAttribute("href", "#" + path.id);
  tp.textContent = t(UI.ballStamp) + " ·";
  text.appendChild(tp);
  svg.append(path, text);
  return svg;
}

function evidenceArt(id, parent, big) {
  const wrap = el("div", "ev-art" + (big ? " big" : ""), parent);
  const img = el("img", "", wrap);
  img.src = A(EVIDENCE[id].img);
  img.alt = "";
  if (id === "note") el("div", "note-hand", wrap, "").textContent = t(UI.fatherNote);
  if (id === "ball" && typeof BALL_STAMP === "object" && BALL_STAMP) wrap.appendChild(stampLettering(BALL_STAMP));
  return wrap;
}

// Large view of one piece of evidence over the case file; any click closes it.
function zoomEvidence(id, parent) {
  const z = el("div", "ev-zoom", parent);
  evidenceArt(id, z, true).classList.add("huge");
  el("div", "hint", z, "").textContent = t(UI.clickToClose);
  z.onclick = (e) => {
    e.stopPropagation();
    z.remove();
  };
}

/* ---------------- case file ---------------- */
function openCaseFile(pickMode) {
  return new Promise((resolve) => {
    const m = $("#modal");
    m.hidden = false;
    m.innerHTML = "";
    const box = el("div", "casefile", m);
    const head = el("div", "", box);
    const h = el("h3", "", head);
    const hint = el("span", "hint", head);
    const grid = el("div", "ev-grid", box);
    const detail = el("div", "ev-detail", box);
    const actions = el("div", "actions", box);
    const presentBtn = pickMode ? el("button", "paper-btn", actions) : null;
    const closeBtn = el("button", "paper-btn", actions);
    let selected = null;

    const render = () => {
      h.textContent = t(UI.caseFile);
      hint.textContent = pickMode ? t(UI.pickEvidence) : "";
      closeBtn.textContent = t(UI.close);
      if (presentBtn) presentBtn.textContent = t(UI.present);
      grid.innerHTML = "";
      detail.innerHTML = "";
      state.evidence.forEach((id) => {
        const card = el("div", "ev" + (id === selected ? " sel" : ""), grid);
        const pic = el("img", "ev-thumb", card);
        pic.src = A(EVIDENCE[id].img);
        el("div", "name", card, "").textContent = t(EVIDENCE[id].name);
        card.onclick = () => {
          selected = id;
          render();
        };
      });
      if (!state.evidence.length) el("div", "ev-desc", detail, "").textContent = t(UI.noEvidence);
      else if (!selected) el("div", "ev-desc", detail, "").textContent = t(UI.clickAnItem);
      else {
        const art = evidenceArt(selected, detail, true);
        art.classList.add("zoomable");
        art.title = t(UI.enlarge);
        art.onclick = () => zoomEvidence(selected, box);
        const d = el("div", "ev-desc", detail);
        el("b", "", d, "").textContent = t(EVIDENCE[selected].name);
        el("p", "", d, "").textContent = t(EVIDENCE[selected].desc);
      }
      if (presentBtn) presentBtn.disabled = !selected;
    };
    const done = (val) => {
      m.hidden = true;
      m.innerHTML = "";
      state.modalRender = null;
      resolve(val);
    };
    closeBtn.onclick = () => done(null);
    if (presentBtn) presentBtn.onclick = () => selected && done(selected);
    state.modalRender = render;
    render();
  });
}
$("#btn-case").onclick = () => !state.inDialog && $("#modal").hidden && openCaseFile(false);

/* ---------------- hotspots, actors & walking ---------------- */
let walker = null;

// Coordinates are in uncropped-art space unless `stage` is set (then they are stage pixels).
function addHotspot({ x, y, w, h, onUse, walkTo, label = UI.examine, stage = false, once = false }) {
  const hs = el("div", "hotspot", $("#world"));
  const map = stage ? { x: (v) => v, y: (v) => v, k: 1 } : { x: artX, y: artY, k: BG_K };
  const left = Math.max(0, map.x(x));
  const right = Math.min(1920, map.x(x + w));
  Object.assign(hs.style, { left: left + "px", top: map.y(y) + "px", width: right - left + "px", height: h * map.k + "px" });
  if (walkTo != null && !stage) walkTo = artX(walkTo);
  const lab = el("div", "label", hs);
  const refresh = () => (lab.textContent = t(label));
  refresh();
  hs.onclick = async (e) => {
    e.stopPropagation();
    if (state.inDialog || !$("#modal").hidden || walker?.locked) return;
    if (walker && walkTo != null) await walker.goTo(walkTo);
    hs.classList.add("seen");
    await onUse();
  };
  hs.refresh = refresh;
  return hs;
}

// A piece of furniture cut out of the background (same size, drawn exactly over it) that stands on
// the floor at floorY (stage px). Sprites are sorted by their feet, so anyone whose feet are higher
// up the floor than floorY (further back in the room) is drawn behind it.
function addProp(file, floorY) {
  const p = el("img", "prop", $("#world"));
  p.src = A(file);
  p.alt = "";
  p.style.zIndex = Math.round(floorY);
  return p;
}

// A standing character drawn at `scale` of the common sprite scale, feet at baseY.
function addActor({ img, x, baseY, scale, flip = false, hidden = false }) {
  const a = el("img", "sprite actor", $("#world"));
  a.src = A(img);
  a.still = img;
  a.k = scale;
  a.markX = x; // not a.x: <img> already has a read-only x (its on-screen position)
  a.markY = baseY;
  a.walkPrefix = img.replace(/\.png$/, "_walk");
  a.alt = "";
  a.style.zIndex = Math.round(baseY); // depth: see addProp()
  a.hidden = hidden;
  const place = () => {
    if (a.walking) return; // showActor() positions the walk frames itself
    const h = a.naturalHeight * scale;
    const w = a.naturalWidth * scale;
    Object.assign(a.style, { height: h + "px", left: x - w / 2 + "px", top: baseY - h + "px", transform: `scaleX(${flip ? -1 : 1})` });
    a.box = { x: x - w / 2, y: baseY - h, w, h };
  };
  a.onload = place;
  if (a.complete) place();
  return a;
}
// Bring a character on. With a walk cycle they walk in from beyond the left edge of the stage (facing
// right: the doors are on the left in every scene), so they never pop into view on top of furniture,
// then stop on their standing sprite.
const showActor = (a) => {
  a.hidden = false;
  if (!ANIMS[a.walkPrefix] || !a.box) {
    a.classList.remove("enter");
    void a.offsetWidth;
    a.classList.add("enter");
    return;
  }
  const cx = a.box.x + a.box.w / 2; // keep the body centred whatever the frame's width
  const dist = cx + a.box.w; // start fully off-screen
  a.walking = true;
  a.style.left = -2 * a.box.w + "px";
  const t0 = performance.now();
  const dur = (dist / 340) * 1000; // 340 px/s, a brisk walk
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    if (k < 1) {
      a.src = A(frameFile(a.walkPrefix, (now - t0) / 1000, 9));
      a.style.left = cx - dist * (1 - k) - (a.naturalWidth * a.k) / 2 + "px";
      requestAnimationFrame(step);
    } else {
      a.walking = false;
      a.src = A(a.still); // onload re-centres the still sprite
    }
  };
  requestAnimationFrame(step);
};
const hideActor = (a) => (a.hidden = true);

// Office visitors open the door on the left and walk in through it. The open door is laid over the
// closed one; a second layer (frame + open door, minus the dark doorway) hides the visitor while they
// are still in the hallway. Once their feet cross the threshold they are drawn in front of it, step
// past the open door and walk to their spot; then the door swings shut behind them.
const OFFICE_DOOR = {
  path: [[150, 958], [205, 1030]], // standing in the hallway, then just inside the room
  threshold: (x) => 1000 - ((x - 83) * 50) / 141, // where the hallway floor meets the room's (stage y)
};
function enterThroughDoor(a) {
  if (!ANIMS[a.walkPrefix] || !a.box) return showActor(a);
  const open = addProp("fg_office_door_open.png", 2);
  const frame = addProp("fg_office_door_frame.png", 1000);
  const filter = $("#bg").style.filter; // the evening tint must cover the door too
  open.style.filter = frame.style.filter = filter;
  const pts = [...OFFICE_DOOR.path, [a.markX, a.markY]];
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = lens.reduce((s, l) => s + l, 0);
  const t0 = performance.now() + 350; // the door opens first, then they step through
  a.walking = true;
  a.hidden = true;
  const step = (now) => {
    if (!a.isConnected) return; // scene changed
    const t = Math.max(0, now - t0) / 1000;
    let d = Math.min(total, t * 300); // 300 px/s
    let i = 0;
    while (i < lens.length - 1 && d > lens[i]) d -= lens[i++];
    const f = lens[i] ? Math.min(1, d / lens[i]) : 1;
    const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f;
    const y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
    if (now < t0 || t * 300 < total) {
      a.hidden = now < t0;
      a.src = A(frameFile(a.walkPrefix, t, 9));
      const k = a.k * (1 + (y - a.markY) / 900); // a little smaller further back
      const h = a.naturalHeight * k;
      Object.assign(a.style, { height: h + "px", top: y - h + "px", left: x - (a.naturalWidth * k) / 2 + "px" });
      a.style.zIndex = y < OFFICE_DOOR.threshold(x) ? 999 : Math.round(y);
      requestAnimationFrame(step);
    } else {
      a.walking = false;
      a.style.zIndex = Math.round(a.markY);
      a.src = A(a.still); // onload puts the standing sprite back on its spot
      setTimeout(() => { open.remove(); frame.remove(); }, 450); // the door swings shut
    }
  };
  requestAnimationFrame(step);
}

// Click-to-talk hotspot over an actor (stage pixels).
function talkSpot(actor, onUse, walkTo) {
  const b = actor.box || { x: 0, y: 0, w: 0, h: 0 };
  return addHotspot({ x: b.x - 10, y: b.y, w: b.w + 20, h: b.h, onUse, walkTo, label: UI.talk, stage: true });
}
const whenPlaced = (a) => (a.box ? Promise.resolve() : new Promise((r) => a.addEventListener("load", () => r(), { once: true })));

function makeWalker({ x, baseY, height, minX, maxX }) {
  const img = el("img", "sprite", $("#world"));
  img.style.zIndex = Math.round(baseY);
  const W = { x, dir: 1, target: null, keys: { l: false, r: false }, pose: "idle", resolve: null, bobT: 0 };
  const scale = height / SPRITE_FULL;
  // Walk (10 fps) and run (14 fps) frames advance with distance covered (bobT).
  const frameSrc = () => {
    const f =
      (W.pose === "walk" && frameFile("dong_walk", W.bobT, 10)) ||
      (W.pose === "run" && frameFile("dong_run", W.bobT, 14));
    return A(f || `dong_${W.pose}.png`);
  };
  const place = () => {
    const src = frameSrc();
    if (!img.src.endsWith(src)) img.src = src;
    img.style.height = height + "px";
    // With a real walk cycle the legs do the work; the single pose gets a small bob instead.
    const bob = W.pose === "walk" && !ANIMS.dong_walk ? Math.abs(Math.sin(W.bobT * 9)) * -10 : 0;
    const flip = W.pose === "idle" ? 1 : W.dir;
    img.style.left = W.x - (img.naturalWidth * scale) / 2 + "px";
    img.style.top = baseY - height + bob + "px";
    img.style.transform = `scaleX(${flip})`;
  };
  img.onload = place;
  W.setPose = (p) => {
    W.pose = p;
    place();
  };
  W.goTo = (tx) =>
    new Promise((res) => {
      W.target = Math.max(minX, Math.min(maxX, tx));
      W.resolve = res;
    });
  let last = performance.now();
  const loop = (now) => {
    if (walker !== W) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    let v = 0;
    if (!state.inDialog && $("#modal").hidden && !W.locked) {
      if (W.keys.l) v = -1;
      if (W.keys.r) v = 1;
      if (v) W.target = null;
    }
    if (!v && W.target != null) {
      const d = W.target - W.x;
      if (Math.abs(d) < 8) {
        W.target = null;
        const r = W.resolve;
        W.resolve = null;
        if (r) r();
      } else v = Math.sign(d);
    }
    if (v) {
      W.dir = v;
      W.x = Math.max(minX, Math.min(maxX, W.x + v * (W.running ? 820 : 420) * dt));
      W.bobT += dt;
      const moving = W.running ? "run" : "walk";
      if (W.pose !== moving) W.pose = moving;
    } else if (W.pose === "walk" || W.pose === "run") {
      W.pose = "idle";
    }
    place();
    requestAnimationFrame(loop);
  };
  walker = W;
  requestAnimationFrame(loop);
  return W;
}
// Preload every animation frame so loops never flicker.
for (const [prefix, n] of Object.entries(ANIMS)) for (let i = 1; i <= n; i++) new Image().src = A(`${prefix}${i}.png`);
addEventListener("keydown", (e) => {
  if (!walker) return;
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") walker.keys.l = true;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") walker.keys.r = true;
});
addEventListener("keyup", (e) => {
  if (!walker) return;
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") walker.keys.l = false;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") walker.keys.r = false;
});

// Paper-button bar for scene choices ("go upstairs" etc.), top-right under the HUD.
function sceneButton(label, onClick) {
  const bar = el("div", "scene-btn");
  const b = el("button", "paper-btn", bar);
  b.textContent = t(label);
  b.onclick = () => !state.inDialog && onClick();
  b.refresh = () => (b.textContent = t(label));
  return b;
}

// Office: Đông and a curl of smoke from the ashtray.
const OFFICE_DESK_FLOOR = 1060; // where the desk's front legs meet the floor

function officeSet() {
  $("#bg").src = A("bg_office.jpg");
  $("#stage").classList.add("dialog-top");
  const smoke = el("img", "smoke", $("#world"));
  smoke.src = A("fx_smoke.png");
  addProp("fg_office_desk.png", OFFICE_DESK_FLOOR);
  // The smoke rises from the ashtray on the desk, so it sits just in front of the desk.
  Object.assign(smoke.style, { left: artX(1088) - 50 + "px", top: artY(724) - 235 + "px", zIndex: OFFICE_DESK_FLOOR + 1 });
  // Đông stands behind his desk, between the stack of papers and his chair; the desk hides his legs.
  // Height from the flat's depth rule: a little further back than the visitors at y 1045.
  const dong = el("img", "sprite", $("#world"));
  dong.src = A("dong_idle.png");
  const h = 490, feet = 965;
  dong.onload = () => (dong.style.left = 1300 - (dong.naturalWidth * h) / dong.naturalHeight / 2 + "px");
  Object.assign(dong.style, { height: h + "px", top: feet - h + "px", zIndex: feet });
  return dong;
}

/* ---------------- scenes ---------------- */
function titleScreen() {
  $("#bg").src = A("bg_title.jpg");
  $("#btn-case").hidden = true;
  state.evidence = [];
  state.flags = {};
  state.pressure = 0;
  const logo = el("div", "title-logo");
  const series = el("div", "series", logo);
  const h1 = el("h1", "", logo);
  const sub = el("p", "", logo);
  const menu = el("div", "title-menu");
  const start = el("button", "paper-btn", menu);
  const note = el("div", "demo-note");
  state.rerender = () => {
    series.textContent = t(UI.series);
    h1.textContent = t(UI.title);
    sub.textContent = t(UI.subtitle);
    start.textContent = t(UI.start);
    note.textContent = t(UI.demoNote);
  };
  state.rerender();
  start.onclick = () => fadeTo(chapterCard);
}

function chapterCard() {
  $("#bg").src = A("card_chapter.jpg");
  const box = el("div", "card-text");
  const k = el("div", "kicker", box);
  const h2 = el("h2", "", box);
  const hint = el("div", "hint", box);
  state.rerender = () => {
    k.textContent = t(UI.prologue);
    h2.textContent = t(UI.prologueTitle);
    hint.textContent = t(UI.clickToContinue);
  };
  state.rerender();
  const go = () => {
    removeEventListener("keydown", key);
    $("#scene-ui").onclick = null;
    $("#scene-ui").classList.remove("catch-all");
    fadeTo(office);
  };
  const key = (e) => (e.key === "Enter" || e.key === " ") && go();
  addEventListener("keydown", key);
  $("#scene-ui").classList.add("catch-all");
  $("#scene-ui").onclick = go;
}

async function office() {
  officeSet();
  $("#btn-case").hidden = false;
  const duval = addActor({ img: "npc_duval.png", x: 640, baseY: 1045, scale: 560 / SPRITE_FULL, hidden: true });
  state.lineHook = (line) => line.enter && line.who === "duval" && enterThroughDoor(duval);

  const examined = new Set(); // distinct objects looked at
  let knocked = false;
  const spots = [
    { key: "board", x: 570, y: 390, w: 360, h: 255 },
    { key: "phone", x: 975, y: 620, w: 95, h: 120 },
    { key: "window", x: 1560, y: 90, w: 280, h: 560 },
    { key: "hat", x: 390, y: 420, w: 150, h: 200 },
  ];
  const hs = spots.map((s) =>
    addHotspot({
      ...s,
      onUse: async () => {
        await say(SCRIPT.officeSpots[s.key]);
        examined.add(s.key);
        if (examined.size === spots.length && !knocked) { // she knocks once the player has looked at everything
          knocked = true;
          await say(SCRIPT.knock);
          fadeTo(street);
        }
      },
    })
  );
  state.rerender = () => hs.forEach((h) => h.refresh());
  await wait(500);
  await say(SCRIPT.officeIntro);
}

async function street() {
  $("#bg").src = A("bg_street.jpg");
  // Đông walks along the bottom of the screen here, so the dialogue box goes to the top.
  $("#stage").classList.add("dialog-top");
  const k = 340 / SPRITE_FULL; // street sprite scale (Đông is 340 px tall here)
  const cubi = addActor({ img: "npc_cubi.png", x: 500, baseY: 990, scale: k });
  const sang = addActor({ img: "npc_sang.png", x: 1720, baseY: 990, scale: k, flip: true });
  const W = makeWalker({ x: 260, baseY: 990, height: 340, minX: 120, maxX: 1800 });
  const ground = el("div", "ground", $("#world"));
  ground.style.height = "200px";
  ground.onclick = (e) => {
    if (state.inDialog || W.locked) return;
    const r = $("#stage").getBoundingClientRect();
    W.goTo(((e.clientX - r.left) / r.width) * 1920);
  };

  let upBtn = null;
  // The player sees and hears everything on the street, red herrings included, before Đông
  // suggests going up. Remembered in state.flags so a reload of the scene keeps it.
  const seen = (state.flags.streetSeen ||= new Set());
  const STREET_SPOTS = 7; // 5 things to examine + Cu Bi + Sang
  const ready = () => seen.size >= STREET_SPOTS && has("fur", "cubi");
  // Đông runs off along the street to Madame Duval's door, then the scene changes.
  const leaveForFlat = async () => {
    upBtn.parentElement.hidden = true;
    W.locked = true; // no clicks or keys can redirect him now, or the scene would never change
    W.running = true;
    await W.goTo(1800);
    fadeTo(flat);
  };
  const checkReady = async () => {
    if (upBtn || !ready()) return;
    await say(SCRIPT.readyUp);
    upBtn = sceneButton(UI.goUpstairs, leaveForFlat);
  };
  const examine = (key, pose) => async () => {
    seen.add(key);
    if (pose) W.setPose(pose);
    await say(SCRIPT.streetSpots[key]);
    W.setPose("idle");
    await checkReady();
  };
  const spots = [
    addHotspot({ x: 900, y: 90, w: 130, h: 780, walkTo: 1040, onUse: examine("pipe", "magnify") }),
    addHotspot({ x: 600, y: 690, w: 300, h: 200, walkTo: 750, onUse: examine("cafe") }),
    addHotspot({ x: 1370, y: 690, w: 170, h: 220, walkTo: 1300, onUse: examine("rickshaw") }),
    addHotspot({ x: 1180, y: 740, w: 160, h: 160, walkTo: 1150, onUse: examine("bicycle") }),
    addHotspot({ x: 80, y: 820, w: 420, h: 110, walkTo: 330, onUse: examine("pigeons", "crouch") }),
  ];
  await Promise.all([whenPlaced(cubi), whenPlaced(sang)]);
  spots.push(
    talkSpot(cubi, async () => {
      W.dir = -1;
      seen.add("cubi");
      await say(has("cubi") ? SCRIPT.cubiAgain : SCRIPT.cubiFirst);
      await checkReady();
    }, 640),
    talkSpot(sang, async () => {
      seen.add("sang");
      await say(has("sang") ? SCRIPT.sangAgain : SCRIPT.sangFirst);
      await checkReady();
    }, 1560)
  );
  state.rerender = () => {
    spots.forEach((s) => s.refresh());
    if (upBtn) upBtn.refresh();
  };
  if (ready()) upBtn = sceneButton(UI.goUpstairs, leaveForFlat);
  await wait(500);
  await say(SCRIPT.streetIntro);
}

// Staging in Madame Duval's flat (stage pixels). Actors are drawn in the order they are added,
// so add Đông last to keep him in front.
// Every character shares ONE scale that depends only on how far forward they stand (baseY), so
// their true heights show: Lemaire ≈ Đông, Sang a little shorter, Duval shorter even with her hat,
// Cu Bi a child. A man of Đông's height standing at baseY 1035 is 600 px tall here.
const flatActor = (img, x, baseY) => ({ img, x, baseY, scale: (600 / SPRITE_FULL) * (1 + (baseY - 1035) / 700) });
const FLAT = {
  // Duval by the lamp table, left of the cat basket (the basket stays visible: it's a clue).
  duval: flatActor("npc_duval.png", 560, 1035),
  // Đông in front of Duval and the balcony door: a touch further forward, hence ~2% larger.
  dong: flatActor("dong_idle.png", 1010, 1050),
  // Lemaire and Sang (never on stage together) stand left of the armchair, clear of it.
  lemaire: flatActor("npc_lemaire.png", 110, 1035),
  sang: flatActor("npc_sang.png", 110, 1035),
};

// Madame Duval's flat: search the room, then question her.
async function flat() {
  $("#bg").src = A("bg_duval.jpg");
  $("#stage").classList.add("dialog-top");
  const duval = addActor(FLAT.duval);
  const dong = addActor(FLAT.dong);
  dong.classList.add("still");

  let qBtn = null;
  // Same rule as the street: every spot in the room is looked at before Đông questions her.
  const looked = (state.flags.flatLooked ||= new Set());
  const FLAT_SPOTS = 5;
  const ready = () => looked.size >= FLAT_SPOTS && has("fish");
  const offerQuestion = () => {
    if (qBtn || !ready()) return;
    qBtn = sceneButton(UI.questionDuval, async () => {
      await say(SCRIPT.duvalReady);
      fadeTo(testimony);
    });
  };
  const look = (key) => async () => {
    looked.add(key);
    await say(SCRIPT.flatSpots[key]);
    offerQuestion();
  };
  const spots = [
    addHotspot({ x: 680, y: 720, w: 190, h: 190, onUse: look("basket") }),
    addHotspot({ x: 1150, y: 260, w: 180, h: 640, onUse: look("door") }),
    addHotspot({ x: 1390, y: 40, w: 150, h: 780, onUse: look("pipe") }),
    addHotspot({ x: 1560, y: 900, w: 340, h: 172, onUse: look("balcony") }), // the fish saucer
    addHotspot({ x: 290, y: 620, w: 300, h: 300, onUse: look("chair") }),
  ];
  await whenPlaced(duval);
  spots.push(talkSpot(duval, async () => {
    if (ready()) {
      await say(SCRIPT.duvalReady);
      fadeTo(testimony);
    } else await say(SCRIPT.duvalWait);
  }));
  state.rerender = () => {
    spots.forEach((s) => s.refresh());
    if (qBtn) qBtn.refresh();
  };
  offerQuestion();
  await wait(500);
  if (!state.flags.flatSeen) {
    state.flags.flatSeen = true;
    await say(SCRIPT.flatIntro);
  }
}

// Cross-examination: three statements contradict the evidence; one is a red herring.
async function testimony() {
  $("#bg").src = A("bg_duval.jpg");
  state.pressure = 0;
  const solved = new Set();
  const need = SCRIPT.statements.filter((s) => s.answer).length;
  let idx = 0;
  let busy = false;

  const head = el("div", "testimony-head");
  const gauge = el("div", "");
  gauge.id = "gauge";
  el("img", "", gauge).src = A("ui_gauge_empty.png");
  const gFull = el("img", "full", gauge);
  gFull.src = A("ui_gauge_full.png");
  const gLabel = el("div", "label", gauge);
  const setGauge = () => (gFull.style.clipPath = `inset(${100 - state.pressure * 25}% 0 0 0)`); // ink rises; 4 = full
  setGauge();

  const bar = el("div", "tm-bar");
  const prev = el("button", "paper-btn tm-arrow", bar, "◀");
  const pressBtn = el("button", "paper-btn", bar);
  const presentBtn = el("button", "paper-btn", bar);
  const next = el("button", "paper-btn tm-arrow", bar, "▶");
  const count = el("div", "tm-count");
  bar.hidden = true;

  const showStatement = () => {
    const s = SCRIPT.statements[idx];
    showLine({ who: "duval", vi: s.vi, en: s.en }, true);
    $("#next").classList.add("hide");
    count.textContent = `${idx + 1} / ${SCRIPT.statements.length}` + (solved.has(idx) ? "  " + t(UI.solved) : "");
    count.classList.toggle("done", solved.has(idx));
    bar.hidden = false;
  };
  state.rerender = () => {
    head.textContent = `${t(UI.testimony)}  ·  ${solved.size}/${need}`;
    gLabel.textContent = t(UI.pressure);
    pressBtn.textContent = t(UI.press);
    presentBtn.textContent = t(UI.present);
    if (!bar.hidden) showStatement();
  };
  state.rerender();

  const run = async (fn) => {
    if (busy) return;
    busy = true;
    bar.hidden = true;
    await fn();
    busy = false;
  };
  const step = (d) => run(async () => {
    idx = (idx + SCRIPT.statements.length + d) % SCRIPT.statements.length;
    showStatement();
  });
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
  pressBtn.onclick = () => run(async () => {
    await say(SCRIPT.statements[idx].press);
    showStatement();
  });
  presentBtn.onclick = () => run(async () => {
    const id = await openCaseFile(true);
    if (!id) return showStatement();
    const s = SCRIPT.statements[idx];
    await stamp("objection");
    if (s.answer === id && !solved.has(idx)) {
      await stamp("contradiction");
      await say(s.solve);
      solved.add(idx);
      state.rerender();
      if (solved.size === need) {
        await say(SCRIPT.allSolved);
        fadeTo(resolution);
        return;
      }
      idx = (idx + 1) % SCRIPT.statements.length;
      return showStatement();
    }
    state.pressure += 1;
    setGauge();
    await say(id === "sang" && s.answer === "cubi" ? SCRIPT.wrongSang : SCRIPT.wrong);
    if (state.pressure >= 4) {
      await say(SCRIPT.fail);
      state.pressure = 0;
      setGauge();
      idx = 0;
    }
    showStatement();
  });

  await wait(500);
  await say(SCRIPT.testimonyIntro);
  showStatement();
}

// Lemaire knocks with the cat: cutscene, the rubber ball, Sang cleared.
async function resolution() {
  $("#bg").src = A("bg_duval.jpg");
  $("#stage").classList.add("dialog-top");
  addActor(FLAT.duval);
  const lemaire = addActor({ ...FLAT.lemaire, hidden: true });
  const sang = addActor({ ...FLAT.sang, hidden: true });
  addActor(FLAT.dong).classList.add("still");
  state.lineHook = (line) => {
    if (line.who === "lemaire" && line.enter) showActor(lemaire);
    if (line.cg) {
      $("#cg").src = A("cg_cat_return.jpg");
      $("#cg").hidden = false;
      $("#stage").classList.replace("dialog-top", "dialog-cg");
    }
    if (line.exit) {
      $("#cg").hidden = true;
      $("#stage").classList.replace("dialog-cg", "dialog-top");
      hideActor(lemaire);
    }
    if (line.show === "sang") showActor(sang);
  };
  await wait(600);
  await say(SCRIPT.lemaire);
  fadeTo(evening);
}

// That evening: Cu Bi brings Father's note.
async function evening() {
  const dong = officeSet();
  void dong;
  $("#bg").style.filter = "sepia(.25) brightness(.85)";
  document.querySelectorAll("#world .prop").forEach((p) => (p.style.filter = $("#bg").style.filter)); // the desk too
  const cubi = addActor({ img: "npc_cubi.png", x: 640, baseY: 1045, scale: 560 / SPRITE_FULL, hidden: true });
  state.lineHook = (line) => line.enter && line.who === "cubi" && enterThroughDoor(cubi);
  await wait(600);
  await say(SCRIPT.evening);
  await showNote();
  await say(SCRIPT.afterNote);
  $("#bg").style.filter = "";
  fadeTo(theEnd);
}

// Full-screen look at the father's note, handwriting in the current language.
function showNote() {
  return new Promise((resolve) => {
    const m = $("#modal");
    m.hidden = false;
    m.innerHTML = "";
    const box = el("div", "note-view", m);
    const art = evidenceArt("note", box, true);
    art.classList.add("huge");
    const hint = el("div", "hint", box);
    state.modalRender = () => {
      art.querySelector(".note-hand").textContent = t(UI.fatherNote);
      hint.textContent = t(UI.clickToContinue);
    };
    state.modalRender();
    const close = () => {
      m.hidden = true;
      m.innerHTML = "";
      m.onclick = null;
      state.modalRender = null;
      removeEventListener("keydown", key);
      resolve();
    };
    const key = (e) => (e.key === "Enter" || e.key === " ") && close();
    setTimeout(() => {
      m.onclick = close;
      addEventListener("keydown", key);
    }, 400);
  });
}

function theEnd() {
  $("#bg").src = A("card_chapter.jpg");
  $("#btn-case").hidden = true;
  const box = el("div", "card-text");
  const kick = el("div", "kicker", box);
  const h2 = el("h2", "", box);
  const nxt = el("div", "hint", box);
  const menu = el("div", "title-menu");
  menu.style.bottom = "260px";
  const back = el("button", "paper-btn", menu);
  const bust = el("div", "end-bust");
  bust.style.backgroundImage = `url(${A("dong_bust.png")})`;
  state.rerender = () => {
    kick.textContent = t(UI.endKicker);
    h2.textContent = t(UI.toBeContinued);
    nxt.textContent = t(UI.nextChapter);
    back.textContent = t(UI.backToTitle);
  };
  state.rerender();
  back.onclick = () => fadeTo(titleScreen);
}

/* ---------------- boot ---------------- */
setLang(state.lang);
titleScreen();
