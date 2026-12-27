// Đông Tóc Đỏ — web demo: the Prologue, "Madame Duval's Cat" (Chapter 1 is in chapter1.js). Plain JS, no build step.
// ASSET_VERSION (assets/anim.js) busts the browser cache whenever prepare_assets.py re-exports art.
const A = (f) => `assets/${f}` + (typeof ASSET_VERSION === "number" ? `?v=${ASSET_VERSION}` : "");
const $ = (s) => document.querySelector(s);

// The v3 Prologue art is full-bleed (tools/export_prologue.py only resizes it to 1920x1080), so
// BG_CROP is 0 and art coordinates are stage pixels. (The old paper-margin art was cropped by 0.045.)
const BG_CROP = 0;
const BG_K = 1 / (1 - 2 * BG_CROP);
const artX = (v) => (v - BG_CROP * 1920) * BG_K;
const artY = (v) => (v - BG_CROP * 1080) * BG_K;

// Sprites are exported on a common scale where Đông is 760 px tall (see prepare_assets.py).
const SPRITE_FULL = 760;
// ANIM comes from assets/anim.js: frame counts of motion loops (npc_cubi_walk, npc_duval_walk …),
// files prefix1.png … prefixN.png. Only motion is animated; a missing loop falls back to the still sprite.
const ANIMS = typeof ANIM === "object" && ANIM ? ANIM : {};
const frameFile = (prefix, t, fps) => (ANIMS[prefix] ? `${prefix}${1 + (Math.floor(Math.max(0, t) * fps) % ANIMS[prefix])}.png` : null);

const state = {
  lang: (() => { try { return localStorage.getItem("dtd-lang") || "vi"; } catch { return "vi"; } })(), // storage can be blocked when embedded
  evidence: [],
  flags: {},
  pressure: 0,
  // While a conversation is on screen the stage carries .talking: hotspots and the pavement stop
  // reacting (no hover outline, no label, no click) so nothing looks clickable under the dialogue.
  _inDialog: false,
  get inDialog() { return this._inDialog; },
  set inDialog(v) { this._inDialog = v; document.getElementById("stage")?.classList.toggle("talking", v); },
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
  faceEachOther();
  $("#fade").classList.remove("on");
}
function clearScene() {
  $("#world").innerHTML = "";
  $("#scene-ui").innerHTML = "";
  $("#stage").classList.remove("dialog-top", "dialog-cg", "dialog-side", "portrait-right", "court", "busy", "riding");
  $("#cg").hidden = true;
  $("#bg").style.filter = "";
  state.rerender = null;
  state.lineHook = null;
  walker = null;
  lastSpeaker = null;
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
  pinUp(id);
  toast(t(UI.newEvidence) + t(EVIDENCE[id].name));
}
// The corkboard in the office keeps the finds of every case, oldest first (flags.board, which each
// chapter's opening card carries on), so a card stays where it was pinned. Not the bloodstained ball, which he hides, nor whole police files.
const BOARD_SIZE = 48, OFF_BOARD = ["ball", "bail", "statements", "autopsy"];
function pinUp(id) {
  if (OFF_BOARD.includes(id)) return;
  const board = state.flags.board || [];
  if (!board.includes(id)) state.flags.board = [...board, id].slice(-BOARD_SIZE);
}
// Evidence that leaves the bag (P7: the ball handed to Lemaire).
function takeEvidence(id) {
  if (!state.evidence.includes(id)) return;
  state.evidence = state.evidence.filter((e) => e !== id);
  toast(t(UI.lostEvidence) + t(EVIDENCE[id].name));
}
const has = (...ids) => ids.every((id) => state.evidence.includes(id));

/* ---------------- who looks at whom ---------------- */
// Rigs are drawn turned to the left; left alone, everyone would face left whoever they talk to.
// At the start of a scene each character turns to Đông (Đông to the nearest person); during a
// conversation the listeners look at the speaker and the speaker at whoever they answer: the
// person who spoke before them, else Đông. A line can name its listener with `to: "<cid>"`.
let lastSpeaker = null;
// On the street Đông is the walking figure, not a standing rig: he counts where he is now.
const castOnStage = () => {
  const cast = [...document.querySelectorAll("#world .rig.actor")].filter((a) => !a.hidden && !a.noTurn && a.faceToward);
  if (walker) cast.push({ who: "dong", walking: true, markX: walker.x, faceToward: (x) => walker.face(x) });
  return cast;
};
function faceEachOther() {
  const cast = castOnStage();
  const dong = cast.find((a) => a.who === "dong");
  const nearest = (a) => cast.filter((b) => b !== a).sort((p, q) => Math.abs(p.markX - a.markX) - Math.abs(q.markX - a.markX))[0];
  for (const a of cast) {
    if (a.walking) continue; // the player left him facing the way he walked
    const to = a === dong || !dong ? nearest(a) : dong;
    if (to) a.faceToward(to.markX);
  }
}
function turnForLine(line) {
  if (!line.who || line.who === "narr" || /^\s*[(（]/.test(t(line))) return; // narration and unspoken thoughts
  const cast = castOnStage();
  const by = (who) => who && cast.find((a) => a.who === who);
  const sp = by(line.who);
  if (!sp) return;
  const to = by(line.to) || (lastSpeaker !== line.who && by(lastSpeaker)) || (line.who !== "dong" && by("dong"));
  if (to) sp.faceToward(to.markX);
  for (const a of cast) if (a !== sp) a.faceToward(sp.markX);
  lastSpeaker = line.who;
}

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
    default: {
      // Chapter 1 cast: one bust per rig head (portrait_<cid>[_<head layer>].jpg, tools/make_portraits.py)
      const map = typeof RIG_FACES === "object" && RIG_FACES[line.who];
      if (!map) return null;
      const layer = face && face in map ? map[face] : "";
      return `portrait_${line.who}${layer ? "_" + layer : ""}.jpg`;
    }
  }
}

// Every line fits inside the frame: a long one gets smaller letters (42 px down to 34), and if that is
// not enough the box itself grows, away from the edge of the screen it is fixed to.
function fitText(full) {
  const box = $("#dialog");
  const txt = $("#text");
  box.style.height = txt.style.fontSize = "";
  txt.textContent = full;
  const cs = getComputedStyle(box);
  const room = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  let size = parseFloat(getComputedStyle(txt).fontSize);
  while (txt.offsetHeight > room && size > 34) txt.style.fontSize = (size -= 2) + "px";
  if (txt.offsetHeight > room) box.style.height = box.offsetHeight + txt.offsetHeight - room + "px";
}

function showLine(line, instant) {
  dialogLine = line;
  const box = $("#dialog");
  const txt = $("#text");
  const port = $("#portrait");
  box.hidden = false;
  const isNarr = line.who === "narr" || line.who === "sfx";
  $("#nametag").textContent = isNarr ? "" : t(NAMES[line.who]);
  txt.className = isNarr || line.who === "future" ? "narr" : ""; // Đông looking back years later: told, not spoken

  const pic = portraitFor(line);
  port.hidden = !pic;
  if (pic) port.style.backgroundImage = `url(${A(pic)})`;

  const full = t(line);
  clearInterval(typing);
  fitText(full);
  if (typeof rigSpeak === "function") rigSpeak(line.who, line.face, !instant);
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
      if (typeof rigSpeak === "function") rigSpeak(line.who, undefined, false);
      $("#next").classList.remove("hide");
    }
  }, 24);
}

// A line may carry `hold` (ms of silence before its text appears) or be a bare `pause` (a picture
// shown with no dialogue for that long, then the next line follows by itself).
function say(lines) {
  if (state.quiet) return Promise.resolve(); // a spot looked at again: see addHotspot()
  // No line is played twice: a person or a button gone back to says something new, or Đông says that he
  // has been over it (once a click). A `hint` line, which tells the player what is missing, may repeat.
  const told = (state.flags.told ||= new Set());
  if (state.repeat && lines.every((l) => told.has(l) && !l.hint)) {
    if (state.repeat.said) return Promise.resolve();
    state.repeat.said = true;
    lines = state.repeat.lines;
  }
  lines.forEach((l) => told.add(l));
  return new Promise((resolve) => {
    state.inDialog = true;
    lastSpeaker = null; // a new conversation
    let i = 0;
    let held = false;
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
      const show = () => {
        held = false;
        turnForLine(line);
        showLine(line);
        if (line.give) giveEvidence(line.give);
        if (line.take) takeEvidence(line.take);
      };
      if (line.pause || line.hold) {
        held = true;
        $("#dialog").hidden = true;
        $("#portrait").hidden = true;
        setTimeout(line.pause ? () => { held = false; step(); } : show, line.pause || line.hold);
      } else show();
    };
    advance = () => (held ? null : typing ? showLine(dialogLine, true) : step());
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

// Short lettering laid on the art at a spot given in fractions of its width ({ x, y, size, w, rot }).
function artLettering(spot, text, cls) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.classList.add("stamp-letters", cls);
  const tx = document.createElementNS(NS, "text");
  const cx = spot.x * 100, cy = spot.y * 100;
  Object.entries({ x: cx, y: cy, "text-anchor": "middle", "dominant-baseline": "central", "font-size": spot.size }).forEach(([k, v]) => tx.setAttribute(k, v));
  if (spot.w) { tx.setAttribute("textLength", spot.w); tx.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
  if (spot.rot) tx.setAttribute("transform", `rotate(${spot.rot} ${cx} ${cy})`);
  tx.textContent = text;
  svg.appendChild(tx);
  return svg;
}

function evidenceArt(id, parent, big) {
  const wrap = el("div", "ev-art" + (big ? " big" : ""), parent);
  if (EVIDENCE[id].sheet) { // a paper drawn in sheets*.js, not painted
    sheetArt(EVIDENCE[id].sheet, wrap);
    return wrap;
  }
  const img = el("img", "", wrap);
  img.src = A(EVIDENCE[id].img);
  img.alt = "";
  const writing = documentWriting(id); // documents.js: the handwriting on letters and forms
  if (writing) wrap.appendChild(writing);
  if (id === "ball" && typeof BALL_STAMP === "object" && BALL_STAMP) {
    wrap.appendChild(stampLettering(BALL_STAMP)).classList.add("ball");
    // one digit in each pressed box, then the lot date on the line below
    if (typeof BALL_NUMBERS === "object")
      [...t(UI.ballNumbers)].forEach((digit, i) => {
        const [x, y] = BALL_NUMBERS.boxes[i];
        wrap.appendChild(artLettering({ x, y, size: BALL_NUMBERS.size, rot: BALL_NUMBERS.rot }, digit, "ball"));
      });
    if (typeof BALL_DATE === "object") wrap.appendChild(artLettering(BALL_DATE, t(UI.ballDate), "ball"));
  }
  if (id === "photo" && typeof PHOTO_BELL === "object") wrap.appendChild(artLettering(PHOTO_BELL, t(UI.bellLetter), "bell"));
  return wrap;
}

// Large view of one piece of evidence (or of one of its extra pictures) over the case file; any click
// closes it.
function zoomEvidence(id, parent, picture) {
  const z = el("div", "ev-zoom", parent);
  const sheet = !picture && EVIDENCE[id].sheet;
  if (picture || sheet) viewArt(picture || { sheet }, z).classList.add("ev-view-large");
  else evidenceArt(id, z, true).classList.add("huge");
  el("div", "hint", z, "").textContent = t(UI.clickToClose);
  z.onclick = (e) => {
    e.stopPropagation();
    z.remove();
  };
}

// The police statement file, page by page (STATEMENT_FILE in strings_ch1.js). Interviews appear once
// they have been held.
function readFile(parent) {
  const sheet = el("div", "file-sheet", parent);
  const pages = el("div", "file-pages", sheet);
  for (const part of STATEMENT_FILE) {
    if (part.who && !state.flags.talked?.has(part.who)) continue;
    if (part.flag && !state.flags[part.flag]) continue;
    const sec = el("section", "", pages);
    if (part.who) el("img", "", sec).src = A(`portrait_${part.who}.jpg`);
    el("h4", "", sec).textContent = t(part.h);
    part.p.filter((p) => !p.flag || state.flags[p.flag]).forEach((p) => (el("p", "", sec).textContent = t(p)));
  }
  const close = el("button", "paper-btn", sheet);
  close.textContent = t(UI.close);
  close.onclick = () => sheet.remove();
}

/* ---------------- case file ---------------- */
// pickMode: false (just look), true (present one) or a UI string to ask instead. With `multi`, any
// number of pieces can be picked and the answer is an array.
function openCaseFile(pickMode, { multi = false } = {}) {
  return new Promise((resolve) => {
    const m = $("#modal");
    m.hidden = false;
    m.innerHTML = "";
    const box = el("div", "casefile", m);
    const head = el("div", "", box);
    const h = el("h3", "", head);
    const hint = el("span", "hint", head);
    const grid = el("div", "ev-grid", box);
    // description and buttons share one row, so a long description never runs under the buttons
    const row = el("div", "ev-row", box);
    const detail = el("div", "ev-detail", row);
    const actions = el("div", "actions", row);
    const presentBtn = pickMode ? el("button", "paper-btn", actions) : null;
    const closeBtn = el("button", "paper-btn", actions);
    let selected = null; // the piece being looked at
    const picked = new Set(); // multi: the pieces that will be presented

    const render = () => {
      h.textContent = t(UI.caseFile);
      // several pieces: name what is ticked, so nothing goes in unnoticed
      hint.textContent = multi && picked.size
        ? `${t(UI.picked)}: ${[...picked].map((id) => t(EVIDENCE[id].name)).join(", ")}`
        : pickMode ? t(pickMode === true ? UI.pickEvidence : pickMode) : "";
      closeBtn.textContent = t(UI.close);
      if (presentBtn) presentBtn.textContent = t(UI.present);
      const scrolled = grid.scrollTop; // picking a card further down must not jump back up
      grid.innerHTML = "";
      detail.innerHTML = "";
      state.evidence.forEach((id) => {
        const card = el("div", "ev" + (id === selected ? " sel" : "") + (picked.has(id) ? " picked" : ""), grid);
        if (EVIDENCE[id].sheet) sheetArt(EVIDENCE[id].sheet, el("div", "ev-thumb", card));
        else el("img", "ev-thumb", card).src = A(EVIDENCE[id].img);
        el("div", "name", card, "").textContent = t(EVIDENCE[id].name);
        card.onclick = () => {
          // multi: a click ticks a piece, the next click on it unticks it
          if (multi) picked.has(id) ? picked.delete(id) : picked.add(id);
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
        const views = EVIDENCE[selected].views?.() || [];
        if (views.length) {
          const col = el("div", "ev-views", detail);
          views.forEach((f) => {
            const v = viewArt(f, col); // sheets.js: a picture, a written picture or a drawn sheet
            v.title = t(UI.enlarge);
            v.onclick = () => zoomEvidence(selected, box, f);
          });
        }
        const d = el("div", "ev-desc", detail);
        el("b", "", d, "").textContent = t(EVIDENCE[selected].name);
        el("p", "", d, "").textContent = t(EVIDENCE[selected].desc);
        if (EVIDENCE[selected].read) {
          const b = el("button", "paper-btn ev-read", d);
          b.textContent = t(UI.readFile);
          b.onclick = () => readFile(box);
        }
      }
      grid.scrollTop = scrolled;
      if (presentBtn) presentBtn.disabled = multi ? !picked.size : !selected;
    };
    const done = (val) => {
      m.hidden = true;
      m.innerHTML = "";
      state.modalRender = null;
      resolve(val);
    };
    closeBtn.onclick = () => done(null);
    if (presentBtn) presentBtn.onclick = () => {
      if (multi ? picked.size : selected) done(multi ? [...picked] : selected);
    };
    state.modalRender = render;
    render();
  });
}
$("#btn-case").onclick = () => !state.inDialog && $("#modal").hidden && openCaseFile(false);

/* ---------------- hotspots, actors & walking ---------------- */
let walker = null;

// Coordinates are in uncropped-art space unless `stage` is set (then they are stage pixels).
// `done` says whether there is nothing new left at this spot. It draws the ✓, so it must read the
// case's flags, not the element: a scene is rebuilt every time the player comes back to it. Without
// it the spot counts as done once used (scenes that are never revisited). On a done spot Đông only says
// he has been over it: the action runs again without its lines, so papers can still be reopened.
// `notice` is off for people (they have their own second answer) and for spots that open another view
// (the things in that view answer for themselves).
function addHotspot({ x, y, w, h, onUse, walkTo, label = UI.examine, stage = false, low = false, done, notice = true }) {
  const hs = el("div", low ? "hotspot low" : "hotspot", $("#world"));
  const map = stage ? { x: (v) => v, y: (v) => v, k: 1 } : { x: artX, y: artY, k: BG_K };
  const left = Math.max(0, map.x(x));
  const right = Math.min(1920, map.x(x + w));
  Object.assign(hs.style, { left: left + "px", top: map.y(y) + "px", width: right - left + "px", height: h * map.k + "px" });
  if (walkTo != null && !stage) walkTo = artX(walkTo);
  const lab = el("div", "label", hs);
  let used = false;
  const isDone = done || (() => used);
  const tick = () => hs.classList.toggle("seen", !!isDone());
  const refresh = () => {
    lab.textContent = t(label);
    tick();
  };
  refresh();
  hs.onclick = async (e) => {
    e.stopPropagation();
    if (state.inDialog || !$("#modal").hidden || walker?.locked || $("#stage").classList.contains("busy")) return;
    // Busy from the click until the action ends (walking over, gaps between lines) so a second
    // spot can't be clicked in between.
    $("#stage").classList.add("busy");
    try {
      if (walker && walkTo != null) await walker.goTo(walkTo);
      const been = isDone();
      const again = notice && been;
      if (again) await say(SCRIPT.investigated);
      state.quiet = again;
      state.repeat = been ? { lines: label === UI.talk ? SCRIPT.heard : SCRIPT.investigated } : null;
      used = true;
      const action = onUse();
      tick(); // what the action marks before its first line shows at once
      await action;
      tick();
    } finally {
      state.quiet = false;
      state.repeat = null;
      $("#stage").classList.remove("busy");
    }
  };
  hs.refresh = refresh;
  hs.tick = tick;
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
// Characters with a cut-out rig (rig.js) replace their old flat sprite here, at the same height.
const RIG_OF = { "npc_duval.png": ["duval", 720], "npc_cubi.png": ["cubi", 560], "npc_sang.png": ["sang", 730], "npc_lemaire.png": ["lemaire", 760], "dong_idle.png": ["dong", 760] };
function addActor({ img, x, baseY, scale, flip = false, hidden = false, pose = "", face = "", rig = "" }) {
  if (RIG_OF[img] && typeof addRigActor === "function") {
    const [base, h] = RIG_OF[img];
    const cid = rig || base; // rig: another drawing of the same person (lemaire_r: Lemaire facing right)
    // The old flat NPC sprites faced right; every rig drawing faces left. Keep who-faces-whom.
    const r = addRigActor({ cid, x, baseY, height: h * scale, flip: cid === "dong" ? flip : !flip, hidden, pose, face });
    r.classList.add("sprite");
    return r;
  }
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
  if (a.rig || !ANIMS[a.walkPrefix] || !a.box) {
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
  if (a.rig || !ANIMS[a.walkPrefix] || !a.box) return showActor(a);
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
function talkSpot(actor, onUse, walkTo, done, label = UI.talk) {
  const b = actor.box || { x: 0, y: 0, w: 0, h: 0 };
  return addHotspot({ x: b.x - 10, y: b.y, w: b.w + 20, h: b.h, onUse, walkTo, label, stage: true, done, notice: false });
}
// Rigged actors are placed once their rig.json has loaded; flat sprites once their image has.
const whenPlaced = (a) => (a.box ? Promise.resolve() : a.rig ? a.rig.ready : new Promise((r) => a.addEventListener("load", () => r(), { once: true })));

// Đông moving about a street scene, side view. Three ways of drawing him, one shown at a time:
//   idle            his cut-out rig, hands in pockets: breathes, blinks, talks (rig.js)
//   walk / run      a loop baked from a posed skeleton (tools/build_dong_motion.py), drawn on a canvas.
//                   It advances by the ground covered, not by time, so a planted shoe never slides
//   crouch, magnify single drawings
const MOTION = {};
if (typeof DONG_MOTION === "object") for (const k of Object.keys(DONG_MOTION)) {
  // Unpack every frame while the title and office are on screen: unpacking the sheet at his first
  // step froze the game for a second.
  const m = (MOTION[k] = { ...DONG_MOTION[k], frames: [] });
  const sheet = new Image();
  sheet.src = A(`dong_${k}.webp`);
  sheet.decode().then(async () => {
    for (let i = 0; i < m.n; i++) m.frames[i] = await createImageBitmap(sheet, (i % m.cols) * m.fw, Math.floor(i / m.cols) * m.fh, m.fw, m.fh);
  }).catch((e) => console.warn("motion sheet", k, e));
}
const PASSING = 0.29; // loop position (and + 0.5) where the legs pass each other: he starts and stops there
function makeWalker({ x, baseY, height, minX, maxX }) {
  const z = Math.round(baseY);
  const still = el("img", "sprite", $("#world"));
  const cv = el("canvas", "sprite", $("#world"));
  const idle = addRigActor({ cid: "dong", x, baseY, height: height * 0.988, pose: "pockets" });
  idle.noTurn = true; // the walker turns him itself (W.dir)
  idle.classList.add("sprite");
  still.alt = "";
  for (const n of [still, cv]) { n.style.zIndex = z; n.hidden = true; }
  const ctx = cv.getContext("2d");
  const W = { x, dir: 1, target: null, keys: { l: false, r: false }, pose: "idle", resolve: null, v: 0, phase: PASSING, stretch: 1 };
  const speedOf = () => (W.running ? 820 : 320) * (height / 340); // stage px a second
  const nodeOf = () => (W.pose === "idle" ? idle : W.pose === "walk" || W.pose === "run" ? cv : still);
  let shown = idle;
  const place = () => {
    const n = nodeOf();
    if (n !== shown) {
      // The new drawing goes in at once and the old one fades out over it, so the change of pose reads
      // as a movement and he never turns see-through.
      const old = shown;
      shown = n;
      n.hidden = false;
      n.getAnimations().forEach((a) => a.cancel());
      n.style.zIndex = z;
      old.style.zIndex = z + 1;
      const f = old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: "ease-out" });
      f.onfinish = () => { if (shown !== old) old.hidden = true; old.style.zIndex = z; };
    }
    if (n === idle) {
      idle.style.left = W.x - (idle.box ? idle.box.w / 2 : 0) + "px";
      idle.style.transform = `scaleX(${-W.dir})`; // the rig is drawn facing left
    } else if (n === cv) {
      const m = MOTION[W.pose];
      if (cv.width !== m.fw || cv.height !== m.fh) { cv.width = m.fw; cv.height = m.fh; cv.frame = -1; }
      const i = Math.floor(W.phase * m.n) % m.n;
      const key = W.pose + i;
      if (cv.frame !== key && m.frames[i]) {
        ctx.clearRect(0, 0, m.fw, m.fh);
        ctx.drawImage(m.frames[i], 0, 0);
        cv.frame = key;
      }
      const w = (m.fw * height) / m.fh;
      Object.assign(cv.style, { width: w + "px", height: height + "px", left: W.x - w / 2 + "px", top: baseY - height + "px", transform: `scaleX(${W.dir})` });
    } else {
      const src = A(`dong_${W.pose}.png`);
      if (!still.src.endsWith(src)) still.src = src;
      const w = (still.naturalWidth * height) / SPRITE_FULL;
      Object.assign(still.style, { height: height + "px", left: W.x - w / 2 + "px", top: baseY - height + "px", transform: `scaleX(${W.dir})` });
    }
  };
  still.onload = place;
  idle.rig.ready.then(place);
  W.face = (tx) => {
    if (W.pose === "walk" || W.pose === "run" || Math.abs(tx - W.x) < 2) return;
    W.dir = tx < W.x ? -1 : 1;
    place();
  };
  W.setRunning = (run) => {
    if (!!W.running === run) return;
    W.running = run;
    if (W.target != null) plan(); // a different stride length: fit the steps again
  };
  W.setPose = (p) => {
    W.pose = p;
    W.v = 0;
    place();
  };
  // Fit the steps to the distance: lengthen or shorten the stride a little so that he arrives with his
  // feet together instead of freezing in mid-stride.
  const plan = () => {
    const cyc = MOTION[W.running ? "run" : "walk"].cycle * height;
    const d = Math.abs(W.target - W.x) / cyc;
    let first = (PASSING - W.phase + 1) % 0.5; // loop left until the legs next pass
    if (first < 0.02) first += 0.5;
    const n = Math.max(0, Math.round((d - first) / 0.5));
    W.stretch = d > 0.02 ? d / (first + n * 0.5) : 1;
  };
  const go = (tx) => {
    W.target = tx;
    plan();
  };
  // offstage: let him leave the picture instead of stopping at the edge of the street
  W.goTo = (tx, { offstage = false } = {}) =>
    new Promise((res) => {
      go(offstage ? tx : Math.max(minX, Math.min(maxX, tx)));
      W.resolve = res;
    });
  const arrive = () => {
    W.target = null;
    W.v = 0;
    W.stretch = 1;
    if (!W.locked) W.running = false; // the next walk starts at a walk
    const r = W.resolve;
    W.resolve = null;
    if (r) r();
  };
  let last = performance.now();
  const loop = (now) => {
    if (walker !== W) return;
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const top = speedOf();
    const accel = top * 4.5; // up to speed in about a quarter of a second
    let dir = 0;
    if (!state.inDialog && $("#modal").hidden && !W.locked) {
      if (W.keys.l) dir = -1;
      if (W.keys.r) dir = 1;
      if ((dir < 0 && W.x <= minX) || (dir > 0 && W.x >= maxX)) dir = 0;
    }
    if (dir) {
      W.target = null;
      W.stretch = 1;
      W.held = true;
    } else if (W.held) {
      // Key let go: finish the step he is on.
      W.held = false;
      if (W.v > 0) {
        const cyc = MOTION[W.running ? "run" : "walk"].cycle * height;
        let rest = ((PASSING - W.phase + 1) % 0.5) * cyc;
        if (rest < (W.v * W.v) / (2 * accel)) rest += cyc / 2;
        go(Math.max(minX, Math.min(maxX, W.x + W.dir * rest)));
      }
    }
    let limit = top;
    if (!dir && W.target != null) {
      const d = W.target - W.x;
      if (Math.abs(d) < 1.5) arrive();
      else {
        dir = Math.sign(d);
        limit = Math.min(top, Math.max(top * 0.12, Math.sqrt(2 * accel * Math.abs(d)))); // ease into the stop
      }
    }
    if (dir) {
      if (dir !== W.dir) W.v = 0;
      W.dir = dir;
      W.v = Math.min(limit, W.v + accel * dt);
      let step = W.v * dt;
      if (W.target != null) step = Math.min(step, Math.abs(W.target - W.x));
      W.x += dir * step;
      if (W.target == null) W.x = Math.max(minX, Math.min(maxX, W.x));
      const moving = W.running ? "run" : "walk";
      if (W.pose !== moving) {
        if (W.pose !== "walk" && W.pose !== "run") { W.phase = PASSING; if (W.target != null) plan(); }
        W.pose = moving;
      }
      W.phase = (W.phase + step / (MOTION[moving].cycle * height * W.stretch)) % 1;
    } else {
      W.v = 0;
      if (W.pose === "walk" || W.pose === "run") { W.pose = "idle"; W.phase = PASSING; }
    }
    place();
  };
  walker = W;
  place();
  requestAnimationFrame(loop);
  return W;
}
// Preload every animation frame so loops never flicker.
for (const [prefix, n] of Object.entries(ANIMS)) for (let i = 1; i <= n; i++) new Image().src = A(`${prefix}${i}.png`);
addEventListener("keydown", (e) => {
  if (!walker) return;
  const l = e.key === "ArrowLeft" || e.key === "a" || e.key === "A";
  const r = e.key === "ArrowRight" || e.key === "d" || e.key === "D";
  if ((l || r) && !walker.locked) walker.setRunning(false);
  if (l) walker.keys.l = true;
  if (r) walker.keys.r = true;
});
addEventListener("keyup", (e) => {
  if (!walker) return;
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") walker.keys.l = false;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") walker.keys.r = false;
});

// Running: double-click (or double-tap), or press and hold. It applies to wherever the click sends
// him; held on the pavement, the pointer also leads him: he runs after it until it is let go.
const RUN_DOUBLE_MS = 350, RUN_HOLD_MS = 300;
let lastPress = { at: -Infinity, x: 0, y: 0 };
let press = null; // the pointer being held down
const stageX = (e) => {
  const r = $("#stage").getBoundingClientRect();
  return ((e.clientX - r.left) / r.width) * 1920;
};
const canSteer = () => walker && !walker.locked && !state.inDialog && $("#modal").hidden;
const endPress = () => {
  if (press) clearTimeout(press.timer);
  press = null;
};
// Capture phase, so it runs before the click that sets his destination.
$("#stage").addEventListener("pointerdown", (e) => {
  endPress();
  if (!canSteer() || e.button !== 0) return;
  const W = walker;
  const now = performance.now();
  const twice = now - lastPress.at < RUN_DOUBLE_MS && Math.hypot(e.clientX - lastPress.x, e.clientY - lastPress.y) < 60;
  lastPress = { at: now, x: e.clientX, y: e.clientY };
  const ground = e.target.classList.contains("ground");
  if (twice) W.setRunning(true);
  else if (ground || W.target == null) W.setRunning(false);
  const p = (press = { x: stageX(e), ground, held: false });
  p.timer = setTimeout(() => {
    if (press !== p || walker !== W || !canSteer()) return;
    p.held = true;
    W.setRunning(true);
    if (p.ground) W.goTo(p.x);
  }, RUN_HOLD_MS);
}, true);
addEventListener("pointermove", (e) => {
  if (!press) return;
  press.x = stageX(e);
  if (press.held && press.ground && canSteer()) {
    walker.setRunning(true);
    walker.goTo(press.x);
  }
});
addEventListener("pointerup", endPress);
addEventListener("pointercancel", endPress);
// A long press must not open the browser's picture menu on the street.
$("#stage").addEventListener("contextmenu", (e) => walker && e.preventDefault());

// Paper-button bar for scene choices ("go upstairs" etc.), top-right under the HUD.
function sceneButton(label, onClick) {
  const bar = el("div", "scene-btn");
  const b = el("button", "paper-btn", bar);
  b.textContent = t(label);
  b.onclick = () => !state.inDialog && onClick();
  b.refresh = () => (b.textContent = t(label));
  return b;
}

// Office (v3 art, bible bg.office): door on the left, coat stand with the hat, corkboard, filing cabinet,
// desk with phone and lamp, window on the right. The desk and the client chair are cut-out layers
// (assets/v3/layers) standing on the floor at the y below; anyone with feet higher up is behind them.
const OFFICE_DESK_FLOOR = 993; // where the desk's front legs meet the floor
const OFFICE_CHAIR_FLOOR = 1050; // the client chair's front legs
// Sizes: the coat stand (≈1.9 m) is 536 px tall at y 864 and the door (≈2.1 m) 936 px at y 1029, so
// a 1.78 m man is ≈495 px behind the desk and ≈780 px by the door; Madame Duval, shorter, ≈720.
const OFFICE_VISITOR = { x: 690, baseY: 1045 };

// What he has pinned on the corkboard, the same board in all three pictures of the room. Every other
// place is filled first, scattered over the whole board, then the gaps between.
const BOARD_COLS = 8, BOARD_ROWS = 6;
const BOARD_SLOTS = [0, 1].flatMap((pass) => Array.from({ length: BOARD_SIZE }, (_, i) => [BOARD_COLS - 1 - (i % BOARD_COLS), Math.floor(i / BOARD_COLS)])
  .filter(([col, row]) => (col + row) % 2 !== pass).map((_, i, all) => all[(i * 7 + 1) % all.length]));
const EVENING_LIGHT = "brightness(.8) sepia(.25) saturate(.9)";
function pinnedBoard(light = "") {
  const board = el("div", "corkboard", $("#world"));
  board.style.filter = light;
  const draw = () => {
    board.innerHTML = "";
    const pins = (state.flags.board || []).filter((id) => EVIDENCE[id]).map((id, i) => {
      const [col, row] = BOARD_SLOTS[i];
      const u = (col + 0.5) / BOARD_COLS, v = (row + 0.5) / BOARD_ROWS;
      const x = 415 * u + ((i * 37) % 9) - 4;
      // the frame narrows a little to the right
      const y = 8 + 13 * u + v * (262 - 20 * u) + ((i * 23) % 5) - 2;
      const card = el("div", "pinned", board);
      Object.assign(card.style, { left: x + "px", top: y + "px", rotate: ((i * 47) % 11) - 5 + "deg" });
      evidenceArt(id, card);
      return [x, y - 17];
    });
    // a red thread through the latest finds, left to right so that it never crosses itself
    if (pins.length > 2) el("svg", "", board).outerHTML = `<svg class="thread" viewBox="0 0 415 274"><polyline points="${pins.slice(-4).sort((a, b) => a[0] - b[0]).map((p) => p.join()).join(" ")}"/></svg>`;
    pins.forEach(([x, y]) => Object.assign(el("i", "pin", board).style, { left: x + "px", top: y + "px" }));
    // no blank cards: the board is shown once every picture on it is there
    const waiting = [...board.querySelectorAll("img")].filter((img) => !img.complete);
    let left = waiting.length;
    const shown = () => (board.style.visibility = left > 0 ? "hidden" : "");
    waiting.forEach((img) => (img.onload = img.onerror = () => { left -= 1; shown(); }));
    shown();
  };
  draw();
  const before = state.rerender;
  state.rerender = () => {
    before?.();
    draw();
  };
}

function officeSet(evening) {
  $("#bg").src = A(evening ? "bg_office_evening.jpg" : "bg_office.jpg");
  pinnedBoard(evening && EVENING_LIGHT);
  // Dialogue at the bottom: life-size visitors by the door have their heads where a top box would be.
  const smoke = el("img", "smoke", $("#world"));
  smoke.src = A("fx_smoke.png");
  const desk = addProp("fg_office_desk.png", OFFICE_DESK_FLOOR);
  const chair = addProp("fg_office_chair.png", OFFICE_CHAIR_FLOOR);
  // the cut-outs come from the morning picture: dim them to the evening light
  if (evening) desk.style.filter = chair.style.filter = EVENING_LIGHT;
  // The smoke rises from the ashtray on the desk, so it sits just in front of the desk.
  Object.assign(smoke.style, { left: 1021 - 50 + "px", top: 693 - 235 + "px", zIndex: OFFICE_DESK_FLOOR + 1 });
  // Đông stands behind his desk, between the ashtray and the telephone; the desk hides his legs.
  // A quiet day in his own office: cigarette in one hand, the other in his pocket.
  const dong = addActor({ img: "dong_idle.png", x: 1150, baseY: 875, scale: 495 / 760, pose: "smoke" });
  if (evening) dong.style.filter = "brightness(.85) sepia(.15)";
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
  const tag = el("div", "tagline", logo);
  const menu = el("div", "title-menu");
  const start = el("button", "paper-btn", menu);
  const note = el("div", "demo-note");
  state.rerender = () => {
    series.textContent = t(UI.series);
    h1.textContent = t(UI.title);
    sub.textContent = t(UI.subtitle);
    tag.textContent = t(UI.tagline);
    start.textContent = t(UI.start);
    note.textContent = t(UI.demoNote);
  };
  state.rerender();
  start.onclick = () => fadeTo(coldOpen);
}

// Rain, a white flash and a fade to black, laid over a cutscene picture shown as the background.
function nightFx() {
  const rain = el("div", "rain", $("#world"));
  const black = el("div", "blackout", $("#world"));
  const flash = el("div", "flash", $("#world"));
  return {
    rain,
    black,
    // a line's bg / fx (see SCRIPT.coldOpen)
    hook(line) {
      if (line.bg) {
        const bg = $("#bg");
        bg.src = A(line.bg);
        bg.style.animation = "none";
        void bg.offsetWidth;
        bg.style.animation = "cg .8s ease-out";
        black.classList.remove("on");
        // "side": a narrow box on the right, clear of what the picture is about (the cat)
        $("#stage").classList.toggle("dialog-side", line.box === "side");
      }
      if (line.fx === "crash") {
        flash.classList.remove("go");
        void flash.offsetWidth;
        flash.classList.add("go");
        const stage = $("#stage");
        stage.classList.remove("shake");
        void stage.offsetWidth;
        stage.classList.add("shake");
      }
      if (line.fx === "black") black.classList.add("on");
    },
  };
}

// Cold open: 3 a.m. the night before, seen from Madame Duval's balcony. Nobody is named; the player
// meets every piece of it again in daylight (the boarded window, the ball, the bell, the cat's blue eyes).
async function coldOpen() {
  $("#btn-case").hidden = true;
  $("#bg").src = A("cg_night_street.jpg");
  $("#stage").classList.add("dialog-cg");
  for (const l of SCRIPT.coldOpen) if (l.bg) new Image().src = A(l.bg); // no blank frame on a cut
  const fx = nightFx();
  state.lineHook = (line) => fx.hook(line);
  await wait(900);
  await say(SCRIPT.coldOpen);
  await wait(700);
  fadeTo(chapterCard);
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
  packFor("street");
  officeSet();
  $("#btn-case").hidden = false;
  const duval = addActor({ img: "npc_duval.png", ...OFFICE_VISITOR, scale: 1, hidden: true, pose: "fret" }); // cat missing: wringing her handkerchief
  state.lineHook = (line) => line.enter && line.who === "duval" && enterThroughDoor(duval);

  const examined = new Set(); // distinct objects looked at
  let knocked = false;
  const spots = [
    { key: "board", x: 590, y: 283, w: 440, h: 303 },
    { key: "phone", x: 1215, y: 560, w: 95, h: 135 },
    { key: "window", x: 1370, y: 60, w: 450, h: 650 },
    { key: "hat", x: 380, y: 320, w: 175, h: 230 },
  ];
  const hs = spots.map((s) =>
    addHotspot({
      ...s,
      onUse: async () => {
        await say(SCRIPT.officeSpots[s.key]);
        examined.add(s.key);
        // She knocks only once the player has looked at every object in the room.
        if (examined.size === spots.length && !knocked) {
          knocked = true;
          await say(SCRIPT.knock);
          fadeTo(toStreet);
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
  // Life-size on the near pavement (baseY 1040): the bicycle's 0.7 m wheels are ~100 px and the gas lamp
  // ~520 px, about 150 px a metre, so Đông is 270 px tall here. No. 14 (with the drainpipe) is across the street.
  const STREET_Y = 1040, DONG_H = 270;
  const k = DONG_H / SPRITE_FULL;
  // Cu Bi in the café corner on the left; Sang at the right end of the short street.
  const cubi = addActor({ img: "npc_cubi.png", x: 250, baseY: STREET_Y, scale: k, pose: "squat" }); // waiting for customers in his corner
  const sang = addActor({ img: "npc_sang.png", x: 1740, baseY: STREET_Y, scale: k, flip: true, pose: "nervous" }); // accused of theft: hands knotted
  const W = makeWalker({ x: 480, baseY: STREET_Y, height: DONG_H, minX: 120, maxX: 1820 });
  const ground = el("div", "ground", $("#world"));
  ground.style.height = "200px";
  ground.onclick = (e) => {
    if (state.inDialog || W.locked) return;
    const r = $("#stage").getBoundingClientRect();
    W.goTo(((e.clientX - r.left) / r.width) * 1920);
  };

  addProp("prop_street_shards.png", 900); // most of Lemaire's fish plate, below the balconies' pipe end
  let upBtn = null;
  // The way up is offered from the start. Before every spot is examined and both witnesses heard, Đông
  // says something is left and the player may skip it; once all is done he says so and it goes straight up.
  const seen = (state.flags.streetSeen ||= new Set());
  const STREET_SPOTS = ["tuft", "pane", "cafe", "rickshaw", "bicycle", "swept", "glass", "plate", "cubi", "sang"];
  const ready = () => STREET_SPOTS.every((k) => seen.has(k)) && has("cubi", "night", "sang");
  let readySaid = ready();
  packFor("stairs");
  // Đông runs off along the street to Madame Duval's door, then the scene changes.
  const leaveForFlat = async () => {
    upBtn.parentElement.hidden = true;
    W.locked = true; // no clicks or keys can redirect him now, or the scene would never change
    W.running = true;
    await W.goTo(2120, { offstage: true }); // right out of the picture
    fadeTo(has("fish", "ball") ? testimony : firstTime("stairs") ? toFlat : flat); // back from the bad ending, the flat and balcony are done
  };
  const checkReady = async () => {
    if (readySaid || !ready()) return;
    readySaid = true;
    await say(SCRIPT.readyUp);
  };
  const goUp = async () => {
    if (W.locked || $("#stage").classList.contains("busy")) return; // on his way to a spot
    if (ready()) return leaveForFlat();
    W.goTo(W.x); // he stops where he is
    await say(seen.size ? SCRIPT.streetSomeLeft : SCRIPT.streetNothingYet);
    // A skip has its price: without Cu Bi's word Madame Duval's claims stand, and the case ends badly (streetProof).
    if ((await choosePrologue([UI.keepLooking, UI.skipStreet])) === 1) leaveForFlat();
  };
  const examine = (key, pose) => async () => {
    seen.add(key);
    if (pose) W.setPose(pose);
    await say(SCRIPT.streetSpots[key]);
    W.setPose("idle");
    await checkReady();
  };
  // The shoe shine: while Đông asks, Cu Bi brushes; when Cu Bi answers, he stops and looks up.
  const SHINE = ["cg_shine_work1.jpg", "cg_shine_work2.jpg", "cg_shine_talk.jpg", "cg_shine_scared.jpg"];
  for (const f of SHINE) new Image().src = A(f);
  let shine = null;
  const stage = $("#stage");
  state.lineHook = (line) => {
    if (line.shine) {
      shine = el("div", "shine", $("#world"));
      for (const f of SHINE) el("img", "", shine).src = A(f);
      stage.classList.remove("dialog-top");
      stage.classList.add("dialog-shine");
    }
    if (line.shineEnd && shine) {
      shine.remove();
      shine = null;
      stage.classList.remove("dialog-shine");
      stage.classList.add("dialog-top");
    }
    if (shine) shine.className = "shine " + (line.who !== "cubi" ? "working" : line.face === "scared" ? "scared" : "talking");
  };
  // The pigeons: Đông crosses to the kerb and crouches, then a closer view shows what was swept to the drain.
  new Image().src = A("cu_p_pigeons.jpg");
  const lookGutter = async () => {
    W.setPose("crouch");
    if (!seen.has("swept") && !seen.has("glass")) await say(SCRIPT.streetSpots.pigeons);
    await closeUp({
      img: "cu_p_pigeons.jpg", top: true, // the glass lies low in the picture
      seen,
      spots: [
        ["swept", 205, 555, 600, 215, () => say(SCRIPT.streetSpots.swept)],
        ["glass", 810, 610, 740, 345, () => say(SCRIPT.streetSpots.glass)],
      ],
    });
    W.setPose("idle");
    await checkReady();
  };
  // The drainpipe: from its foot Đông looks up along it. Something is caught beside Madame Duval's
  // balcony, too high to make out: he gets to it from the balcony itself (see balcony()).
  new Image().src = A("cu_p_pipe_up.jpg");
  const lookUp = async () => {
    W.setPose("magnify");
    if (!seen.has("tuft") && !seen.has("pane")) await say(SCRIPT.streetSpots.pipe);
    await closeUp({
      img: "cu_p_pipe_up.jpg",
      seen,
      spots: [
        ["tuft", 1085, 505, 230, 170, () => say(SCRIPT.streetSpots.tuft)],
        ["pane", 600, 160, 355, 130, () => say(SCRIPT.streetSpots.pane)],
      ],
    });
    W.setPose("idle");
    await checkReady();
  };
  const spots = [
    addHotspot({ x: 1405, y: 140, w: 90, h: 740, walkTo: 1450, onUse: lookUp, label: UI.lookUp, done: () => seen.has("tuft") && seen.has("pane"), notice: false }), // No. 14's drainpipe
    addHotspot({ x: 4, y: 650, w: 328, h: 416, walkTo: 330, onUse: examine("cafe"), done: () => seen.has("cafe") }), // the rolled mat, the table and its chairs
    addHotspot({ x: 355, y: 780, w: 236, h: 180, walkTo: 560, onUse: examine("rickshaw"), done: () => seen.has("rickshaw") }),
    addHotspot({ x: 584, y: 852, w: 240, h: 184, walkTo: 700, onUse: examine("bicycle"), done: () => seen.has("bicycle") }),
    addHotspot({ x: 870, y: 835, w: 375, h: 95, walkTo: 1010, onUse: lookGutter, label: UI.lookGutter, done: () => seen.has("swept") && seen.has("glass"), notice: false }), // pigeons and drain at the gutter
    addHotspot({ x: 1290, y: 925, w: 175, h: 85, walkTo: 1225, onUse: examine("plate", "crouch"), done: () => seen.has("plate") }), // the smashed fish plate, under the balconies
  ];
  await Promise.all([whenPlaced(cubi), whenPlaced(sang)]);
  spots.push(
    talkSpot(cubi, async () => {
      W.dir = -1;
      seen.add("cubi");
      await say(has("cubi") ? SCRIPT.cubiAgain : SCRIPT.cubiFirst);
      await checkReady();
    }, 380, () => seen.has("cubi")),
    talkSpot(sang, async () => {
      seen.add("sang");
      await say(has("sang") ? SCRIPT.sangAgain : SCRIPT.sangFirst);
      await checkReady();
    }, 1620, () => seen.has("sang"))
  );
  state.rerender = () => {
    spots.forEach((s) => s.refresh());
    upBtn?.refresh();
  };
  upBtn = sceneButton(UI.goUpstairs, goUp);
  upBtn.parentElement.classList.add("high"); // over the awning: it is there all the time and must not cover the house
  await wait(500);
  await say(SCRIPT.streetIntro);
}

// Staging in Madame Duval's flat (stage pixels). Actors are drawn in the order they are added,
// so add Đông last to keep him in front.
// Every character shares ONE scale that depends only on how far forward they stand (baseY), so
// their true heights show: Lemaire ≈ Đông, Sang a little shorter, Duval shorter even with her hat.
// Measured on the v3 salon: the kitchen door's leaf (≈2.1 m) is 379 px at y 707 (180 px/m) and the
// front door (≈2.3 m) 936 px at y 1021 (≈400 px/m); a 1.78 m man is 1.78 × that many px a metre.
const flatPxPerM = (baseY) => 180 + (baseY - 707) * 0.7;
const flatActor = (img, x, baseY) => ({ img, x, baseY, scale: (1.78 * flatPxPerM(baseY)) / SPRITE_FULL });
const FLAT = {
  // Duval in the middle of the room on the rug; the cat basket on her left stays visible (a clue).
  duval: flatActor("npc_duval.png", 1045, 930),
  // Đông by the plant, left of the French doors to the balcony.
  dong: flatActor("dong_idle.png", 1285, 960),
  // Lemaire stands on the threshold of the open front door on the left (landing and stairs behind
  // him, the armchair to his right, untouched). Sang stands in the open kitchen doorway at the back,
  // behind the end of the chaise longue, which the fg layer draws over his legs.
  lemaire: flatActor("npc_lemaire.png", 206, 905),
  sang: flatActor("npc_sang.png", 852, 706),
};

// Every spot in the flat and on its balcony. "Question Mme Duval" appears only once all are examined.
const FLAT_SPOTS = ["basket", "chair", "door", "pipe", "plate", "ball"];
const flatLooked = () => (state.flags.flatLooked ||= new Set());
const flatReady = () => FLAT_SPOTS.every((k) => flatLooked().has(k)) && has("fur", "fish", "ball");

// Madame Duval's flat: search the room (the balcony is its own scene through the ajar door), then question her.
async function flat() {
  $("#bg").src = A("bg_duval.jpg");
  const duval = addActor({ ...FLAT.duval, pose: "fret" });
  const dong = addActor({ ...FLAT.dong, pose: "pockets" }); // looking the room over
  dong.classList.add("still");

  let qBtn = null;
  const looked = flatLooked();
  const ready = flatReady;
  const offerQuestion = () => {
    spots.forEach((s) => s.tick()); // the last find also takes the ✓ off Duval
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
  // The ajar balcony door: Đông notes the gap the first time, then steps out onto the balcony.
  const goOut = async () => {
    if (!looked.has("door")) {
      looked.add("door");
      await say(SCRIPT.flatSpots.door);
    }
    fadeTo(balcony);
  };
  const seenIt = (...keys) => () => keys.every((k) => looked.has(k));
  const spots = [
    addHotspot({ x: 540, y: 785, w: 210, h: 120, onUse: look("basket"), done: seenIt("basket") }),
    // the French doors, ajar: ticked once nothing is left to find outside
    addHotspot({ x: 1385, y: 200, w: 330, h: 760, onUse: goOut, label: UI.toBalcony, done: seenIt("door", "pipe", "plate", "ball"), notice: false }),
    addHotspot({ x: 310, y: 565, w: 280, h: 315, onUse: look("chair"), done: seenIt("chair") }),
  ];
  await whenPlaced(duval);
  spots.push(talkSpot(duval, async () => {
    looked.add("duval");
    if (ready()) {
      await say(SCRIPT.duvalReady);
      fadeTo(testimony);
    } else await say(SCRIPT.duvalWait);
  }, undefined, () => looked.has("duval") && !ready())); // the ✓ goes once she can be questioned
  state.rerender = () => {
    spots.forEach((s) => s.refresh());
    if (qBtn) qBtn.refresh();
  };
  offerQuestion();
  await wait(500);
  if (!state.flags.flatSeen) {
    state.flags.flatSeen = true;
    await say(SCRIPT.flatIntro);
  } else state.inDialog = false; // back from the balcony: no opening line, so free the clicks here
}

// Madame Duval's balcony (bg p_duval_balcony): the drainpipe just past the far end, a piece
// of the fish plate and the fish head at that end and the wet ball against the railing. The two props are cut-out layers
// (assets/v3/layers) that disappear once Đông has picked them up.
// Scale from the end railing (≈1 m, waist-high): ≈184 px a metre at y 800 (by the piece of plate), ≈311 at y 1000.
const balconyPxPerM = (baseY) => 184 + (baseY - 800) * 0.636;
async function balcony() {
  $("#bg").src = A("bg_duval_balcony.jpg");
  const looked = flatLooked();
  // The piece of plate (with the fish head) and the ball are two separate finds, each with its own
  // cut-out, hotspot and lines. What Đông makes of the two together comes once he has both.
  const finds = [
    { key: "plate", prop: "prop_balcony_shard.png", depth: 805, area: { x: 885, y: 740, w: 105, h: 90 } }, // at the pipe end
    { key: "ball", prop: "prop_balcony_ball.png", depth: 960, area: { x: 1205, y: 885, w: 105, h: 105 } }, // against the railing
  ].filter((f) => !looked.has(f.key));
  finds.forEach((f) => (f.cutout = addProp(f.prop, f.depth)));
  const DONG_Y = 960;
  addActor({ img: "dong_idle.png", x: 760, baseY: DONG_Y, scale: (1.78 * balconyPxPerM(DONG_Y)) / SPRITE_FULL, pose: "pockets" }).classList.add("still");
  const look = (key) => async () => {
    looked.add(key);
    await say(SCRIPT.flatSpots[key]);
  };
  const pickUp = (f) => async () => {
    await look(f.key)();
    f.cutout.remove();
    f.spot.remove();
    if (looked.has("plate") && looked.has("ball")) await say(SCRIPT.flatSpots.plateAndBall);
  };
  // The pipe: a closer view, where the thing he saw from the street turns out to be cat fur.
  new Image().src = A("cu_p_pipe.jpg");
  const lookPipe = async () => {
    if (!looked.has("pipe")) await say(SCRIPT.flatSpots.pipe);
    await closeUp({ img: "cu_p_pipe.jpg", seen: looked, spots: [["pipe", 900, 420, 215, 290, () => say(SCRIPT.flatSpots.fur)]] });
  };
  const spots = [
    addHotspot({ x: 835, y: 320, w: 90, h: 400, onUse: lookPipe, label: UI.lookCloser, done: () => looked.has("pipe"), notice: false }), // No. 14's drainpipe, just past the end railing
    ...finds.map((f) => (f.spot = addHotspot({ ...f.area, onUse: pickUp(f) }))),
  ];
  const back = sceneButton(UI.backInside, () => fadeTo(flat));
  state.rerender = () => {
    spots.forEach((s) => s.refresh());
    back.refresh();
  };
  await wait(400);
  state.inDialog = false; // no opening line out here, so free the clicks (see clearScene)
}

// The Hint button of a cross-examination: two hints for the whole scene, whatever they are spent on.
// `tell` gives one hint. Returns the function that (re)writes the label.
const HINTS = 2;
function hintButton(bar, tell) {
  const b = el("button", "paper-btn", bar);
  let left = HINTS;
  const write = () => {
    b.textContent = `${t(UI.hint)} (${left})`;
    b.disabled = !left;
  };
  b.onclick = () => {
    if (!left || bar.hidden) return;
    left -= 1;
    write();
    tell();
  };
  write();
  return write;
}

// Leaves out the lines about something Đông never learned (the street and the study can be left early).
const knownLines = (lines) => lines.filter((line) => !line.when || line.when());

// The last card of a bad ending: play that cross-examination again from its start, or give up.
// `cls` dresses the picture behind it.
function badEndCard({ bg, cls = "", title, line, retry, retryLabel = UI.badRetry }) {
  $("#bg").src = A(bg);
  $("#btn-case").hidden = true;
  el("div", `bad-shade ${cls}`, $("#world"));
  const box = el("div", "card-text bad");
  const kick = el("div", "kicker", box);
  const h2 = el("h2", "", box);
  const p = el("div", "hint", box);
  const menu = el("div", "title-menu bad");
  const again = el("button", "paper-btn", menu);
  const back = el("button", "paper-btn", menu);
  state.rerender = () => {
    kick.textContent = t(UI.badKicker);
    h2.textContent = t(title);
    p.textContent = t(line);
    again.textContent = t(retryLabel);
    back.textContent = t(UI.backToTitle);
  };
  state.rerender();
  again.onclick = () => {
    $("#btn-case").hidden = false;
    fadeTo(retry);
  };
  back.onclick = () => fadeTo(titleScreen);
}

// Bad ending of the Prologue: thrown out by Madame Duval, and the whole street has heard by evening.
async function badEndPrologue() {
  $("#btn-case").hidden = true;
  officeSet(true);
  const cubi = addActor({ img: "npc_cubi.png", ...OFFICE_VISITOR, scale: 0.96, hidden: true, pose: "paper" }); // on his paper round
  state.lineHook = (line) => line.enter && line.who === "cubi" && enterThroughDoor(cubi);
  await wait(600);
  await say(knownLines(SCRIPT.badEnd));
  fadeTo(badCardPrologue);
}
function badCardPrologue() {
  pinnedBoard(EVENING_LIGHT);
  // Without them the questioning cannot be won: the second chance starts down in the street.
  const canWin = streetProof();
  badEndCard({ bg: "bg_office_evening.jpg", title: UI.badTitle, line: UI.badLine, retry: canWin ? testimony : street, retryLabel: canWin ? UI.badRetry : UI.badRetryStreet });
}

// What this case needs. The other clues of the street may be missed: he still wins, only knowing less.
const streetProof = () => has("cubi", "fish");

// Cross-examination: three statements contradict the evidence; one is a red herring.
async function testimony() {
  $("#bg").src = A("bg_duval.jpg");
  addActor({ ...FLAT.duval, pose: "indignant" }); // offended at being questioned
  addActor({ ...FLAT.dong, pose: "folded" }).classList.add("still"); // cool and guarded
  state.pressure = 0;
  const solved = new Set();
  const need = SCRIPT.statements.filter((s) => s.solve).length;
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
  // A hint is about the first claim still standing, and turns to it. The second one names the proof.
  const told = new Map();
  const writeHint = hintButton(bar, () => run(async () => {
    idx = SCRIPT.statements.findIndex((s, i) => s.solve && !solved.has(i));
    const { hints } = SCRIPT.statements[idx];
    const n = told.get(idx) || 0;
    told.set(idx, n + 1);
    const proof = Object.keys(SCRIPT.statements[idx].solve).some((id) => has(id));
    await say([proof ? hints[Math.min(n, hints.length - 1)] : SCRIPT.hintNoProof]);
    showStatement();
  }));
  const next = el("button", "paper-btn tm-arrow", bar, "▶");
  const count = el("div", "tm-count");
  bar.hidden = true;

  const showStatement = () => {
    const s = SCRIPT.statements[idx];
    lastSpeaker = null;
    turnForLine({ who: "duval", vi: s.vi, en: s.en }); // the room turns to her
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
    writeHint();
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
    if (s.solve && s.solve[id] && !solved.has(idx)) {
      await stamp("contradiction");
      await say(knownLines(s.solve[id]));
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
    await say(SCRIPT[(s.wrong && s.wrong[id]) || "wrong"]);
    if (state.pressure >= 4) {
      await say(SCRIPT.fail);
      fadeTo(badEndPrologue);
      return;
    }
    showStatement();
  });

  await wait(500);
  await say(SCRIPT.testimonyIntro);
  showStatement();
}

// The player's answer: paper buttons in the middle of the screen; resolves with the chosen index.
function choosePrologue(labels) {
  return new Promise((resolve) => {
    state.inDialog = true; // nothing else is clickable meanwhile
    const bar = el("div", "choice-bar");
    const btns = labels.map((label, i) => {
      const b = el("button", "paper-btn", bar);
      b.onclick = () => {
        bar.remove();
        state.rerender = prev;
        state.inDialog = false;
        resolve(i);
      };
      return [b, label];
    });
    const prev = state.rerender;
    state.rerender = () => {
      if (prev) prev();
      btns.forEach(([b, label]) => (b.textContent = t(label)));
    };
    state.rerender();
  });
}

// Lemaire knocks with the cat: cutscene, the ball question and the player's choice, Sang cleared.
async function resolution() {
  $("#bg").src = A("bg_duval.jpg");
  $("#stage").classList.add("portrait-right"); // Lemaire stands in the front door on the left
  const duval = addActor({ ...FLAT.duval, pose: "fret" });
  const lemaire = addActor({ ...FLAT.lemaire, hidden: true, pose: "cat", rig: "lemaire_r" }); // arrives carrying Bijou, facing into the room
  const sang = addActor({ ...FLAT.sang, hidden: true, pose: "nervous" });
  addActor({ ...FLAT.dong, pose: "folded" }).classList.add("still"); // cool and guarded
  // Door patches sit under everyone (z 1); the chaise end sits over anyone at the kitchen door.
  const openDoor = (file) => { const d = addProp(file, 1); d.classList.add("fade-in"); return d; };
  addProp("fg_duval_chaise.png", 814);
  state.lineHook = (line) => {
    if (line.who === "lemaire" && line.enter) { openDoor("fg_duval_front_door_open.png"); showActor(lemaire); }
    if (line.cg) {
      $("#cg").src = A("cg_cat_return.jpg");
      $("#cg").hidden = false;
      $("#stage").classList.add("dialog-cg");
    }
    if (line.exitCg) { // back to the room: Bijou is in Duval's arms now, Lemaire still standing there
      duval.rig?.setPose("cat");
      lemaire.rig?.setPose("behind");
      $("#cg").hidden = true;
      $("#stage").classList.remove("dialog-cg");
    }
    if (line.exit) {
      $("#cg").hidden = true;
      $("#stage").classList.remove("dialog-cg");
      hideActor(lemaire);
    }
    if (line.show === "sang") { openDoor("fg_duval_kitchen_door_open.png"); showActor(sang); }
  };
  await wait(600);
  await say(SCRIPT.lemaire);
  // A flash of the ball in Đông's mind (it stays in his pocket; Lemaire sees nothing).
  await paperView("note-view", (box) => {
    const art = evidenceArt("ball", box, true);
    art.classList.add("huge");
    return () => {};
  });
  const pick = await choosePrologue([UI.choiceKeep, UI.choiceGive]);
  if (pick === 1) state.flags.gaveBallBack = true; // gave_ball_back: the ball leaves the bag
  await say(pick === 1 ? SCRIPT.giveBall : SCRIPT.keepBall);
  const ball = pick === 1 ? "given" : "kept";
  await say(SCRIPT.lemaireAfter.filter((l) => !l.when || l.when === ball));
  fadeTo(evening);
}

// That evening: the silent newspaper, who could silence it, then Father's note.
async function evening() {
  const card = timeCard(SCRIPT.eveningCard);
  officeSet(true);
  // Cu Bi is a child (≈1.25 m): ≈540 px by the door, his rig drawn 560 px at scale 1.
  const cubi = addActor({ img: "npc_cubi.png", ...OFFICE_VISITOR, scale: 0.96, hidden: true, pose: "paper" }); // delivering the evening paper
  state.lineHook = (line) => line.enter && line.who === "cubi" && enterThroughDoor(cubi);
  await card;
  await say(SCRIPT.evening);
  await showPaper();
  giveEvidence("paper");
  await say(SCRIPT.afterPaper);
  // Which flat needs investigating? Lemaire's words always; the ball too if Đông kept it.
  // No penalty here: wrong answers (or closing the file) just get a nudge and the question again.
  const right = state.flags.gaveBallBack ? ["words"] : ["words", "ball"];
  for (;;) {
    const id = await openCaseFile(UI.deducePrompt);
    if (right.includes(id)) break;
    await say(SCRIPT.deduceWrong);
  }
  await stamp("objection");
  if (state.flags.gaveBallBack) await say(SCRIPT.deduceGaveBall);
  await say(SCRIPT.deduceRight);
  await say(SCRIPT.beforeNote);
  await showNote();
  await say(SCRIPT.afterNote);
  $("#bg").style.filter = "";
  fadeTo(epilogue);
}

// Đông, years later, over black; then the same evening at the post office: Father's other letter.
async function epilogue() {
  $("#btn-case").hidden = true;
  $("#bg").src = A("cg_postoffice.jpg");
  $("#stage").classList.add("dialog-cg");
  const fx = nightFx();
  fx.rain.remove(); // indoors
  fx.black.classList.add("on");
  await wait(700);
  await say(SCRIPT.future);
  fx.black.classList.remove("on");
  await wait(1000);
  await say(SCRIPT.stinger);
  await wait(400);
  fadeTo(theEnd);
}

// A full-screen paper (note, newspaper) over the scene; a click or Enter closes it.
// build(box) lays it out and returns the function that (re)writes its text in the current language.
function paperView(cls, build) {
  return new Promise((resolve) => {
    const m = $("#modal");
    m.hidden = false;
    m.innerHTML = "";
    const box = el("div", cls, m);
    const write = build(box);
    const hint = el("div", "hint", box);
    state.modalRender = () => {
      write();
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

// Father's note, handwriting in the current language.
const showNote = () =>
  paperView("note-view", (box) => {
    const art = evidenceArt("note", box, true);
    art.classList.add("huge");
    return () => art.querySelector(".doc-writing").replaceWith(documentWriting("note"));
  });

// The evening paper: every headline but the one that matters. Body text is drawn as grey rules.
const showPaper = (paper = PAPER) =>
  paperView("note-view", (box) => {
    const sheet = el("div", "newspaper", box);
    const mast = el("div", "np-mast", sheet);
    const date = el("div", "np-date", sheet);
    const lead = el("h2", "np-lead", sheet);
    const cols = el("div", "np-cols", sheet);
    const heads = paper.items.map(() => {
      const item = el("div", "np-item", cols);
      const h = el("h4", "", item);
      el("p", "", item);
      return h;
    });
    return () => {
      mast.textContent = t(paper.masthead);
      date.textContent = t(paper.date);
      lead.textContent = t(paper.lead);
      heads.forEach((h, i) => (h.textContent = t(paper.items[i])));
    };
  });

function theEnd() {
  $("#bg").src = A("card_chapter.jpg");
  $("#btn-case").hidden = true;
  const box = el("div", "card-text");
  const kick = el("div", "kicker", box);
  const h2 = el("h2", "", box);
  const nxt = el("div", "hint", box);
  const menu = el("div", "title-menu");
  menu.style.bottom = "260px";
  const on = typeof ch1Card === "function" ? el("button", "paper-btn", menu) : null;
  const back = el("button", "paper-btn", menu);
  const bust = el("div", "end-bust");
  bust.style.backgroundImage = `url(${A("dong_bust.png")})`;
  state.rerender = () => {
    kick.textContent = t(UI.endKicker);
    h2.textContent = t(UI.toBeContinued);
    nxt.textContent = t(UI.nextChapter);
    back.textContent = t(UI.backToTitle);
    if (on) on.textContent = t(UI.continueCh1);
  };
  state.rerender();
  back.onclick = () => fadeTo(titleScreen);
  if (on) on.onclick = () => fadeTo(ch1Card);
}

/* ---------------- boot ---------------- */
// After every script has loaded (chapter1.js comes after this file and adds the Chapter 1 buttons).
addEventListener("DOMContentLoaded", () => {
  setLang(state.lang);
  titleScreen();
});
