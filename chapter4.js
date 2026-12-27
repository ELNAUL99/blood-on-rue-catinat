// Chapter 4 — "The Sound of the Press" (game-script-full.md §4.1–4.6). Text is in strings_ch4.js, the
// papers and photographs in sheets_ch4.js; explore, startCard and endCard are Chapter 2's.

const CH4_ART = ["bg_c4_newsroom.jpg", "bg_c4_newsroom_wrecked.jpg", "bg_c4_switchboard.jpg", "bg_c4_darkroom.jpg", "cu_c4_ledge.jpg", "cu_c4_editordesk.jpg", "cg_4_telephone.jpg", "cg_4_intruder.jpg", "photo_c4bennghe.jpg", "photo_c4parade.jpg"];
const CH4_CARRIED = ["paper", "scrap"];
const ROOM4 = 640; // how tall Đông is at baseY 1040 in the newsroom

function ch4Card() {
  state.evidence = carried(CH4_CARRIED);
  // Chapter 1's file comes back in this chapter, with the interviews that were held for it
  state.flags = { ch2: true, ch3: true, ch4: true, wellSeen: true, talked: new Set(["khiem", "lai", "thimnam", "tu"]), seen: new Set(), ...carriedOver(), ...(state.flags.gaveBallBack && { gaveBallBack: true }), ...(state.flags.lampPressed && { lampPressed: true }) };
  state.pressure = 0;
  preload(CH4_ART);
  startCard(UI.chapter4, UI.chapter4Title, ch4News);
}

// The newsroom: the hour on the clock, and the editor's desk again in front of whoever stands behind it.
function newsroom(hour, minute, { wrecked = false } = {}) {
  const file = wrecked ? "bg_c4_newsroom_wrecked.jpg" : "bg_c4_newsroom.jpg";
  setBg(file);
  letters($("#world"), () => clock4(1190, 205, 44, hour, minute));
  const front = el("img", "stage-prop desk4-front", $("#world"));
  front.src = A(file);
}
const thai4 = (pose) => pictureActor("thai", 1570, { baseY: 900, pose, man: ROOM4 });
// Miss Hạnh comes to the door of the switchboard room.
const hanhAtDoor = (opts = {}) => pictureActor("hanh", 1775, { baseY: 905, pose: "firm", man: ROOM4, ...opts });

/* ---------------- 4.1: the newsroom ---------------- */

async function ch4News() {
  $("#btn-case").hidden = false;
  newsroom(16, 20);
  const nguyen = pictureActor("nguyen", 730, { baseY: 1000, pose: "notes", man: ROOM4, flip: true });
  const thai = thai4("desk");
  const dong = actor("dong", 1040, { baseY: 1020, pose: "pockets", man: ROOM4 });
  await dong.rig.ready;
  const place = explore({
    low: true,
    keys: ["nguyen4", "thai4", "archive4", "notebook4", "press4"],
    done: SCRIPT4.newsDone,
    exits: [[UI.toPhone, () => fadeTo(ch4Phone)]],
  });
  place.talk(nguyen, "nguyen4", (again) => say(again ? SCRIPT4.nguyenAgain : SCRIPT4.nguyen));
  place.talk(thai, "thai4", (again) => say(again ? SCRIPT4.thaiAgain : SCRIPT4.thai));
  place.spot("archive4", 0, 500, 218, 440, async () => {
    await showSheets({ sheet: "c4archive" });
    await say(SCRIPT4.archive);
  }, UI.lookArchive);
  place.spot("notebook4", 200, 732, 175, 68, async () => {
    await showSheets({ sheet: "c4notebook" });
    await say(SCRIPT4.notebook);
  }, UI.lookNotebook);
  place.spot("press4", 770, 290, 420, 285, () => say(SCRIPT4.press), UI.lookPress);
  await wait(500);
  if (!place.seen.has("newsIn")) await say(SCRIPT4.newsIn);
  place.seen.add("newsIn");
  state.inDialog = false;
  await place.check();
}

// Two calls from the same telephone, told the same way.
async function ch4Phone() {
  $("#btn-case").hidden = true;
  setBg("cg_4_telephone.jpg");
  $("#stage").classList.add("dialog-cg");
  await wait(1000);
  await say(SCRIPT4.callBot);
  const black = el("div", "blackout cut", $("#world"));
  await wait(900);
  black.remove();
  await wait(600);
  await say(SCRIPT4.callHome);
  fadeTo(ch4Intruder);
}

/* ---------------- 4.2: the break-in ---------------- */

async function ch4Intruder() {
  $("#btn-case").hidden = true;
  setBg("cg_4_intruder.jpg");
  $("#stage").classList.add("dialog-cg");
  await wait(1000);
  await say(SCRIPT4.intruder);
  fadeTo(ch4Wrecked);
}
async function ch4Wrecked() {
  $("#btn-case").hidden = false;
  newsroom(20, 5, { wrecked: true });
  const nguyen = pictureActor("nguyen", 850, { baseY: 1030, pose: "hurt", man: ROOM4, flip: true });
  const hanh = pictureActor("hanh", 1480, { baseY: 1045, pose: "proofs", man: ROOM4 });
  const dong = actor("dong", 1170, { baseY: 1020, pose: "pockets", man: ROOM4 });
  await dong.rig.ready;
  const compare = async () => {
    if (!(await comparePages())) return;
    state.flags.pagesCompared = true;
    fadeTo(ch4Switchboard);
  };
  const place = explore({ low: true, keys: ["nguyenHurt", "hanhProofs", "searched"], done: SCRIPT4.wreckedDone, exits: [[UI.comparePages, compare]] });
  place.talk(nguyen, "nguyenHurt", (again) => say(again ? SCRIPT4.nguyenHurtAgain : SCRIPT4.nguyenHurt));
  place.talk(hanh, "hanhProofs", async (again) => {
    if (again) return say(SCRIPT4.hanhProofsAgain);
    await say(SCRIPT4.hanhProofs.slice(0, 1));
    await showSheets({ sheet: "c4galley" });
    await say(SCRIPT4.hanhProofs.slice(1));
    await showSheets({ sheet: "c4proof" });
  });
  place.spot("searched", 112, 660, 420, 200, () => say(SCRIPT4.searched), UI.lookDesk4);
  await wait(500);
  if (!place.seen.has("wreckedIn")) await say(SCRIPT4.wreckedIn);
  place.seen.add("wreckedIn");
  state.inDialog = false;
  await place.check();
}

// Page two as it was printed and as it was first set, side by side or one over the other. Nobody says
// what to look for. Both have to have been laid over each other before it can be put away.
function comparePages() {
  let over = false, tried = false;
  return workSheet(UI.compareTitle, (body) => {
    const pair = el("div", "pages4", body);
    const panes = [["c4page", UI.comparePrinted], ["c4proof", UI.compareProof]].map(([sheet, name]) => {
      const pane = el("div", "page4", pair);
      const label = el("div", "page4-name", pane);
      const art = sheetArt(sheet, pane);
      return { pane, write: () => (art.write(), (label.textContent = t(name))) };
    });
    const row = el("div", "form-boxes", body);
    const flip = el("button", "paper-btn small", row);
    const fade = el("label", "num", row);
    const tag = el("span", "", fade);
    const range = el("input", "fader4", fade);
    Object.assign(range, { type: "range", min: 0, max: 100, value: 50 });
    const set = () => {
      pair.classList.toggle("over", over);
      fade.style.visibility = over ? "" : "hidden";
      panes[1].pane.style.opacity = over ? range.value / 100 : 1;
      flip.textContent = t(over ? UI.sideBySide : UI.overlay);
      tag.textContent = t(UI.overlayFade);
    };
    range.onkeydown = (e) => e.stopPropagation();
    range.oninput = set;
    flip.onclick = () => {
      over = !over;
      tried = true;
      set();
    };
    return { write: () => (panes.forEach((p) => p.write()), set()), check: () => tried || null };
  });
}

/* ---------------- 4.3: the switchboard ---------------- */

async function ch4Switchboard() {
  $("#btn-case").hidden = false;
  setBg("bg_c4_switchboard.jpg");
  letters($("#world"), (L) => `<g transform="rotate(1.6 665 252)"><rect x="586" y="230" width="162" height="44" fill="#d8c9a3" stroke="#5a4326" stroke-width="2"/></g>` + signText(L("SÀI GÒN", "SAIGON"), 667, 260, 27, 1.6, "#5a4326") + signText(L("Sông Sài Gòn", "Saigon River"), 838, 356, 17, -58, "#4d6a6d") + signText(L("Chợ", "Market"), 700, 330, 15, 0, "#5a4326"));
  const hanh = pictureActor("hanh", 1745, { baseY: 1015, pose: "headset", man: 720 });
  const dong = actor("dong", 1000, { baseY: 1035, pose: "pockets", man: 720 });
  await dong.rig.ready;
  const place = explore({ low: true, keys: ["hanhLog", "planWall", "plan4", "log4", "pace4"], done: async () => say(SCRIPT4.switchDone), exits: [[UI.toDarkroom, () => fadeTo(ch4Darkroom)]] });
  place.talk(hanh, "hanhLog", async (again) => {
    if (again) return say(SCRIPT4.hanhLogAgain);
    await say(SCRIPT4.hanhLog);
    await say(SCRIPT4.hanhVoices);
  });
  place.spot("planWall", 538, 186, 410, 370, () => say(SCRIPT4.planWall), UI.lookPlan4);
  place.spot(["plan4", "log4", "pace4"], 1085, 575, 380, 150, () => closeUp({
    img: "cu_c4_ledge.jpg",
    onOpen: (view) => letters(view, ledgeWriting, 2),
    spots: [
      ["plan4", 150, 385, 405, 485, () => showSheets({ sheet: "c4plan" })],
      ["log4", 578, 385, 768, 455, async () => {
        await showSheets({ sheet: "c4log" });
        await say(SCRIPT4.logRead);
      }],
      ["pace4", 1366, 508, 362, 264, () => showSheets({ sheet: "c4pace" })],
    ],
  }), UI.lookLedge);
  await wait(500);
  state.inDialog = false; // no opening line in here, so free the clicks
  await place.check();
}

/* ---------------- 4.4: the darkroom ---------------- */

async function ch4Darkroom() {
  $("#btn-case").hidden = false;
  setBg("bg_c4_darkroom.jpg");
  letters($("#world"), () => clock4(1524, 226, 44, 20, 40, 0.52));
  const nguyen = pictureActor("nguyen", 1330, { baseY: 970, pose: "plate", man: 720 });
  const dong = actor("dong", 730, { baseY: 1025, pose: "pockets", man: 720, flip: true });
  await dong.rig.ready;
  const place = explore({ keys: ["line4", "trays4", "print4"], exits: [[UI.toDesk4, () => fadeTo(ch4Desk)]] });
  place.spot("line4", 860, 318, 300, 110, () => say(SCRIPT4.darkLine), UI.lookLine);
  place.spot("trays4", 880, 490, 330, 90, () => say(SCRIPT4.darkTrays), UI.lookTrays);
  place.spot("print4", 200, 165, 290, 490, async () => {
    if (state.flags.print) return;
    const print = await makePrint();
    if (!print) return false;
    state.flags.print = print;
    await showSheets({ sheet: "c4print" });
    await say(SCRIPT4.darkDone);
  }, UI.useEnlarger);
  place.talk(nguyen, "nguyen31", () => say(SCRIPT4.darkAgain));
  await wait(500);
  if (!place.seen.has("darkIn")) await say(SCRIPT4.darkIn);
  place.seen.add("darkIn");
  state.inDialog = false;
  await place.check();
}

// Plate 31, start to finish: lay the glass in the carrier either way up, frame and expose, then three
// baths by the clock (six seconds of the card to one of ours). A spoiled sheet costs nothing but
// another try. Resolves with the print as it was made, or null when the player steps back.
const BATHS = [
  { name: "darkStop", from: 45, to: 80 }, // seconds in the developer before the lift
  { name: "darkFix", from: 8, to: Infinity },
  { name: "darkLift", from: 80, to: Infinity },
];
const BATH_SPEED = 6;
function makePrint() {
  return new Promise((resolve) => {
    const root = el("div", "work dark4", $("#world"));
    const head = el("div", "work-title", root);
    const guide = el("div", "work-guide", root);
    const body = el("div", "work-body", root);
    const frame = el("div", "print4", body);
    const bar = el("div", "work-bar", root);
    const p = { flip: false, zoom: 1, x: 0, y: 0 };
    let stage = "glass", bath = 0, secs = 0, fault = "", timer = 0;
    const L = (vi, en) => (state.lang === "vi" ? vi : en);
    const clamp = () => {
      p.x = Math.max(0, Math.min(1200 - 1200 / p.zoom, p.x));
      p.y = Math.max(0, Math.min(800 - 800 / p.zoom, p.y));
    };
    const close = (res) => {
      clearInterval(timer);
      root.remove();
      state.rerender = outer;
      resolve(res);
    };
    const paint = () => (frame.innerHTML = `<svg class="doc-sheet" viewBox="0 0 1200 800">${printPhoto(stage === "glass" ? { ...WHOLE, flip: p.flip } : p)}</svg>`);
    // How far the picture has come up, and how it is spoiled, as the paper shows it.
    const look = () => {
      const pic = frame.firstElementChild;
      if (!pic) return;
      frame.className = "print4 " + (stage === "glass" || stage === "light" ? "negative" : stage === "blank" ? "blank" : stage === "done" ? "lit " + fault : "");
      if (stage === "bath" && bath === 0) {
        const k = secs / 60;
        pic.style.opacity = Math.min(1, k * 1.05);
        pic.style.filter = k > 1.25 ? `brightness(${Math.max(0.12, 1 - (k - 1.25) * 1.1)})` : "";
      }
    };
    const clock = () => (guide.textContent = stage === "bath" ? `${Math.floor(secs)} ${t(UI.darkSeconds)}` : stage === "done" ? t(UI[fault ? { pale: "darkPale", black: "darkBlack", fog: "darkFog", fade: "darkFade" }[fault] : "darkGood"]) : stage === "light" ? t(UI.darkDrag) : "");
    const button = (label, fn) => {
      const b = el("button", "paper-btn", bar);
      b.textContent = t(label);
      b.onclick = fn;
      return b;
    };
    const go = (to) => {
      stage = to;
      if (to === "glass" || to === "light" || to === "blank") paint();
      draw();
    };
    const soak = () => {
      stage = "bath";
      secs = 0;
      let last = performance.now();
      clearInterval(timer);
      timer = setInterval(() => {
        const now = performance.now();
        secs += ((now - last) / 1000) * BATH_SPEED;
        last = now;
        clock();
        look();
      }, 60);
      draw();
    };
    const lift = () => {
      const { from, to } = BATHS[bath];
      if (!fault && secs < from) fault = ["pale", "fog", "fade"][bath];
      if (!fault && secs > to) fault = "black";
      if (bath < 2) return (bath += 1), soak();
      clearInterval(timer);
      go("done");
    };
    const draw = () => {
      bar.innerHTML = "";
      head.textContent = t(UI.darkTitle);
      card.textContent = t(UI.darkCard);
      clock();
      look();
      if (stage === "glass") {
        button(UI.stepBack, () => close(null));
        button(UI.darkTurn, () => ((p.flip = !p.flip), go("glass")));
        button(UI.darkSet, () => (Object.assign(p, { zoom: 1, x: 0, y: 0 }), go("light")));
      } else if (stage === "light") {
        button(UI.darkOut, () => go("glass"));
        const size = el("label", "num", bar);
        el("span", "", size).textContent = t(UI.darkSize);
        const range = el("input", "fader4", size);
        Object.assign(range, { type: "range", min: 100, max: 300, value: p.zoom * 100 });
        range.onkeydown = (e) => e.stopPropagation();
        range.oninput = () => {
          const cx = p.x + 600 / p.zoom, cy = p.y + 400 / p.zoom;
          p.zoom = range.value / 100;
          p.x = cx - 600 / p.zoom;
          p.y = cy - 400 / p.zoom;
          clamp();
          paint();
        };
        button(UI.darkExpose, () => go("blank"));
      } else if (stage === "blank") {
        button(UI.darkIn, () => ((bath = 0), (fault = ""), soak()));
      } else if (stage === "bath") {
        button(UI[BATHS[bath].name], lift);
      } else {
        button(UI.darkAgain, () => ((fault = ""), go("glass")));
        if (!fault) button(UI.darkKeep, () => close({ ...p }));
      }
    };
    const card = el("div", "dark4-card", root);
    frame.onpointerdown = (e) => {
      if (stage !== "light") return;
      frame.setPointerCapture(e.pointerId);
      let [x, y] = [e.clientX, e.clientY];
      const k = 1200 / frame.getBoundingClientRect().width;
      frame.onpointermove = (m) => {
        p.x -= ((m.clientX - x) * k) / p.zoom;
        p.y -= ((m.clientY - y) * k) / p.zoom;
        [x, y] = [m.clientX, m.clientY];
        clamp();
        paint();
      };
      frame.onpointerup = frame.onpointercancel = () => (frame.onpointermove = null);
    };
    const outer = state.rerender;
    state.rerender = () => {
      outer?.();
      draw();
    };
    go("glass");
  });
}

// The watch in its box and the study file, as in the closer view, small, on the editor's desk.
function deskThings4() {
  for (const [cls, x, y] of [["box", 1340, 650], ["file", 1584, 706]]) {
    const thing = el("div", `on-desk4 ${cls}`, $("#world"));
    thing.style.cssText = `left:${x}px;top:${y}px;background-image:url(${A("cu_c4_editordesk.jpg")})`;
    if (cls === "box") lay(thing, "ev_watch.jpg", 372 - 233, 220 - 62, 260, { rot: -14, cls: "watch4" });
  }
}

// Vasseur brings the watch and the study file.
async function ch4Desk() {
  $("#btn-case").hidden = false;
  newsroom(21, 5, { wrecked: true });
  const vasseur = actor("vasseur", 960, { baseY: 1015, pose: "behind", man: ROOM4 });
  const dong = actor("dong", 1240, { baseY: 1025, pose: "pockets", man: ROOM4 });
  const hanh = hanhAtDoor();
  await Promise.all([vasseur.rig.ready, dong.rig.ready]);
  const place = explore({ low: true, keys: ["watchBox4", "studyFile4", "hanhWait"], exits: [[UI.toCross4, () => fadeTo(ch4Cross)]] });
  deskThings4();
  place.spot(["watchBox4", "studyFile4"], 1385, 575, 390, 185, () => closeUp({
    img: "cu_c4_editordesk.jpg",
    onOpen: (view) => {
      lay(view, "ev_watch.jpg", 372, 220, 260, { rot: -14, cls: "watch4" });
      letters(view, deskWriting4, 2);
    },
    spots: [
      ["watchBox4", 230, 60, 460, 480, async () => {
        await showSheets("ev_watch.jpg");
        await say(SCRIPT4.deskWatch);
      }],
      ["studyFile4", 475, 545, 720, 365, async () => {
        await showSheets({ sheet: "c4statements" }, { sheet: "c4autopsy" });
        await say(SCRIPT4.deskFile);
      }],
    ],
  }), UI.lookWatchBox);
  place.talk(vasseur, "vasseur4", () => say(SCRIPT4.vasseurAgain));
  place.talk(hanh, "hanhWait", () => say(SCRIPT4.hanhWait));
  await wait(500);
  if (!place.seen.has("vasseurIn")) await say(SCRIPT4.vasseurIn);
  place.seen.add("vasseurIn");
  state.inDialog = false;
  await place.check();
}

/* ---------------- 4.5: Mr Thái ---------------- */

async function ch4Cross() {
  $("#btn-case").hidden = false;
  newsroom(21, 25, { wrecked: true });
  const vasseur = actor("vasseur", 800, { baseY: 1000, pose: "behind", man: ROOM4, flip: true });
  const dong = actor("dong", 1130, { baseY: 1025, pose: "folded", man: ROOM4, flip: true });
  thai4("glasses");
  deskThings4();
  const hanh = hanhAtDoor({ hidden: true });
  await Promise.all([vasseur.rig.ready, dong.rig.ready]);
  await wait(500);
  if (!seenSet().has("thaiAsked")) await say(SCRIPT4.deskDone);
  seenSet().add("thaiAsked");
  await crossExam({
    title: UI.testimonyCh4, guide: SCRIPT4.crossGuide, points: POINTS4, fail: SCRIPT4.fail, badEnd: ch4BadEnd, done: ch4Order,
    onLine: (line) => { // she comes to the door when she has something to say
      if (line.who === "hanh" || line.to === "hanh") hanh.hidden = false;
    },
  });
}

// Point at the lines that say so. `right` is a list of groups: one line out of each will do. `spare` are
// lines that belong to the matter and are no mistake. Too few costs nothing; a wrong one is a miss.
async function tapForm(sheets, right, spare, wrong) {
  const rings = new Set();
  let page = 0;
  for (;;) {
    const res = await workSheet(UI.tapTitle, (body) => {
      const guide = el("div", "work-guide", body);
      const row = el("div", "form-row tap4", body);
      const back = el("button", "paper-btn small", row);
      const holder = el("div", "tap4-sheet", row);
      const on = el("button", "paper-btn small", row);
      const show = () => {
        holder.innerHTML = "";
        const sheet = sheets[page], { w, h, zones } = SHEET[sheet];
        const k = Math.min(1360 / w, 690 / h);
        Object.assign(holder.style, { width: w * k + "px", height: h * k + "px" });
        sheetArt(sheet, holder);
        for (const [key, x, y, zw, zh] of zones()) {
          const z = el("div", "zone4" + (rings.has(key) ? " on" : ""), holder);
          z.dataset.key = key;
          Object.assign(z.style, { left: x * k + "px", top: y * k + "px", width: zw * k + "px", height: zh * k + "px" });
          z.onclick = () => {
            rings.has(key) ? rings.delete(key) : rings.add(key);
            z.classList.toggle("on", rings.has(key));
          };
        }
        back.textContent = t(UI.tapPrev);
        on.textContent = t(UI.tapNext);
        back.style.visibility = page ? "" : "hidden";
        on.style.visibility = page < sheets.length - 1 ? "" : "hidden";
      };
      back.onclick = () => ((page -= 1), show());
      on.onclick = () => ((page += 1), show());
      return {
        write: () => ((guide.textContent = t(UI.tapGuide)), show()),
        check() {
          if (!rings.size) return null;
          const fine4 = [...right.flat(), ...spare];
          if ([...rings].some((r) => !fine4.includes(r))) return wrong;
          return right.every((g) => g.some((r) => rings.has(r))) || "part";
        },
      };
    });
    if (res !== "part") return res;
    await say(UI.partLine);
    state.inDialog = false;
  }
}

// The watch again. First a pencil mark on the original, then a straightedge from the centre; the loose
// hand is only ever moved on a working copy. Nothing says where to look, and a wrong try is free.
const WATCH4 = { cx: 355, cy: 410, tip: [318, 495] };
async function watchForm() {
  let mark = null, ruled4 = false, hand = null;
  const { cx, cy, tip } = WATCH4;
  const at = (e, node) => {
    const r = node.getBoundingClientRect();
    return [((e.clientX - r.left) * 720) / r.width, ((e.clientY - r.top) * 720) / r.height];
  };
  const pencil = () => (mark ? `<path d="M${mark[0] - 10} ${mark[1] - 10} L${mark[0] + 10} ${mark[1] + 10} M${mark[0] + 10} ${mark[1] - 10} L${mark[0] - 10} ${mark[1] + 10}" stroke="#2b5fa8" stroke-width="4.5" stroke-linecap="round"/>` : "");
  const edge = () => {
    if (!ruled4) return "";
    const d = Math.hypot(tip[0] - cx, tip[1] - cy), k = 205 / d;
    return `<path d="M${cx} ${cy} L${cx + (tip[0] - cx) * k} ${cy + (tip[1] - cy) * k}" stroke="#2b5fa8" stroke-width="4" stroke-linecap="round"/>`;
  };
  const copy = () => `<rect width="720" height="720" fill="#efe4c8"/><circle cx="${cx}" cy="${cy}" r="196" fill="#faf3df" stroke="#3b2a1a" stroke-width="7"/><path d="M${cx - 16} 204 V170 H${cx + 16} V204" fill="none" stroke="#3b2a1a" stroke-width="7"/><circle cx="${cx}" cy="138" r="32" fill="none" stroke="#3b2a1a" stroke-width="7"/>` +
    Array.from({ length: 60 }, (_, i) => `<path d="M${cx} ${cy - 176} V${cy - (i % 5 ? 166 : 140)}" stroke="#3b2a1a" stroke-width="${i % 5 ? 2 : 6}" transform="rotate(${i * 6} ${cx} ${cy})"/>`).join("") +
    `<path d="M${cx} ${cy + 14} V${cy - 92}" stroke="#23180f" stroke-width="12" stroke-linecap="round" transform="rotate(205 ${cx} ${cy})"/>` +
    (hand == null ? "" : `<path d="M${cx} ${cy + 20} V${cy - 150}" stroke="#23180f" stroke-width="7" stroke-linecap="round" transform="rotate(${hand * 6} ${cx} ${cy})"/>`) + `<circle cx="${cx}" cy="${cy}" r="11" fill="#8f8a80" stroke="#23180f" stroke-width="3"/>`;
  for (;;) {
    const res = await workSheet(UI.examineAgain, (body) => {
      const guide = el("div", "work-guide", body);
      const row = el("div", "form-row", body);
      const left = el("div", "form-pic watch-form", row), right = el("div", "form-pic watch-form", row);
      const rule = el("button", "paper-btn small", body);
      const good = () => mark && Math.hypot(mark[0] - tip[0], mark[1] - tip[1]) < 24;
      const write = () => {
        left.innerHTML = `<svg class="doc-sheet" viewBox="0 0 720 720"><image href="${A("ev_watch.jpg")}" width="720" height="720"/>${pencil()}${edge()}</svg>`;
        right.innerHTML = `<svg class="doc-sheet" viewBox="0 0 720 720">${copy()}</svg>`;
        right.hidden = !ruled4;
        rule.hidden = !mark || ruled4;
        rule.textContent = t(UI.watchRule);
        guide.textContent = t(ruled4 ? UI.watchCopy : UI.watchMark);
      };
      left.onclick = (e) => {
        if (ruled4) return;
        mark = at(e, left);
        write();
      };
      rule.onclick = () => {
        if (!good()) return toast(t(UI.watchNothing));
        ruled4 = true;
        write();
      };
      right.onclick = (e) => {
        const [x, y] = at(e, right);
        hand = (Math.round(((Math.atan2(x - cx, cy - y) * 180) / Math.PI + 360) / 6)) % 60;
        write();
      };
      return { write, check: () => (hand == null ? null : Math.abs(hand - 50) <= 1 || "off") };
    });
    if (res !== "off") return res;
    await say(WRONG4.hands);
    state.inDialog = false;
  }
}

// The evening board as it was left in Chapter 1, with the fall now at ten to seven: who has nobody to
// vouch for them then, which way in stood open, and where the paper's three times go. A mistake costs
// nothing: the account it goes against is read back.
const PINS4 = [["order", "7:00", UI.pinOrder], ["call", "7:10", UI.pinCall], ["cut", "7:20", UI.pinCut]];
const WHO4 = [["khiem", UI.whoButler], ["lai", UI.whoMaid], ["thimnam", UI.whoCook], ["dong", UI.whoDong]];
function boardForm4() {
  return new Promise((resolve) => {
    const stage = $("#stage");
    const root = el("div", "board", $("#world"));
    const X0 = 290, COL = 122, LANE = 60, ROWS = { self: 176, seen: 440 }, PINS_Y = 652;
    const at = (time) => BOARD_TIMES.indexOf(time);
    let phase = "fall", fallAt = "7:05", sel = null;
    const who = new Set(), pinned = new Set();
    stage.classList.add("dialog-cg");
    const box = (cls, x, y, w, h, text = "") => {
      const d = el("div", cls, root);
      Object.assign(d.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
      d.textContent = text;
      return d;
    };
    const busy = () => state.inDialog || !$("#modal").hidden;
    const lanes = new Map();
    for (const row of Object.keys(ROWS)) {
      const ends = [];
      BOARD_CARDS.filter((c) => c.row === row).sort((a, b) => at(a.from) - at(b.from)).forEach((c) => {
        let lane = ends.findIndex((e) => e < at(c.from));
        if (lane < 0) lane = ends.length;
        ends[lane] = at(c.to || c.from);
        lanes.set(c.id, lane);
      });
    }
    const wrong = async (lines) => {
      await say(lines);
      state.inDialog = false;
      draw();
    };
    const close = (res) => {
      root.remove();
      state.rerender = outer;
      stage.classList.remove("dialog-cg");
      resolve(res);
    };
    const column = async (time) => {
      if (busy()) return;
      if (phase === "fall") {
        if (time !== "6:50") return wrong(BOARD4_SRC.fall);
        fallAt = time;
        phase = "who";
        return draw();
      }
      if (phase !== "pins" || !sel) return;
      const pin = sel;
      sel = null;
      if (pin[1] !== time) return wrong(BOARD4_SRC[pin[0]]);
      pinned.add(pin[0]);
      draw();
      if (pinned.size < PINS4.length) return;
      phase = "done";
      await wait(1400);
      close(true);
    };
    const doneWho = () => {
      if (busy()) return;
      if (who.size !== 3 || who.has("thimnam")) {
        who.clear();
        return wrong(BOARD4_SRC.who);
      }
      phase = "way";
      draw();
    };
    const openWay = async () => {
      if (busy()) return;
      const res = await wayForm();
      if (res == null) return;
      if (res !== true) return wrong(BOARD4_SRC.way);
      phase = "pins";
      draw();
    };
    const draw = () => {
      root.innerHTML = "";
      root.classList.toggle("falling", phase === "fall" || phase === "pins");
      box("board-title", 0, 14, 1920, 48, t(UI.board4Title));
      const step = { fall: UI.board4Fall, who: UI.board4Who, way: UI.board4Way, pins: UI.board4Pins }[phase];
      if (step) box("board-help", 0, 62, 1920, 40, t(step));
      const live = phase === "fall" || (phase === "pins" && sel);
      BOARD_TIMES.forEach((time, i) => {
        box("board-time" + (live ? " live" : ""), X0 + i * COL + 2, 112, COL - 4, 52, time).onclick = () => column(time);
      });
      for (const [row, y, h] of [["self", ROWS.self, 4 * LANE + 12], ["seen", ROWS.seen, 3 * LANE + 12], ["pins", PINS_Y, LANE + 10]]) {
        box("board-label", 30, y, 250, h, t({ self: UI.rowSelf, seen: UI.rowSeen, pins: UI.rowPins }[row]));
        BOARD_TIMES.forEach((time, i) => (box("board-cell", X0 + i * COL + 2, y, COL - 4, h).onclick = () => column(time)));
      }
      for (const c of BOARD_CARDS) {
        const span = at(c.to || c.from) - at(c.from) + 1;
        const d = box(`board-card placed ${c.row}`, X0 + at(c.from) * COL + 3, ROWS[c.row] + 6 + lanes.get(c.id) * LANE, span * COL - 6, LANE - 6, t(c.name));
        d.style.pointerEvents = "none";
      }
      box("board-fall", X0 + at(fallAt) * COL + COL / 2 - 3, 164, 6, 560);
      PINS4.forEach((p, i) => {
        if (pinned.has(p[0])) return box("board-card placed pin4", X0 + at(p[1]) * COL + 3, PINS_Y + 5, COL - 6, LANE, t(p[2]));
        if (phase !== "pins") return;
        box("board-card live" + (sel === p ? " sel" : ""), 330 + i * 430, 760, 400, 88, t(p[2])).onclick = () => {
          if (busy()) return;
          sel = p;
          draw();
        };
      });
      if (phase === "who") WHO4.forEach(([id, name], i) => {
        box("board-card live" + (who.has(id) ? " placed turned who4" : ""), 330 + i * 320, 760, 300, 88, t(name)).onclick = () => {
          if (busy()) return;
          who.has(id) ? who.delete(id) : who.add(id);
          draw();
        };
      });
      if (phase === "done") return;
      const bar = box("board4-bar", 0, 880, 1920, 70);
      const back = el("button", "paper-btn", bar);
      back.textContent = t(UI.stepBack);
      back.onclick = () => !busy() && close(null);
      if (phase === "who" || phase === "way") {
        const b = el("button", "paper-btn", bar);
        b.textContent = t(phase === "who" ? UI.boardDone : UI.openPlan);
        b.onclick = phase === "who" ? doneWho : openWay;
      }
    };
    const outer = state.rerender;
    state.rerender = () => {
      outer?.();
      draw();
    };
    draw();
  });
}

// The ground floor of the villa, and the four ways into the study and the kitchen, measured from the room pictures.
// The garden is at the top, so left and right are the other way round from bg_v_garden.jpg.
// The study's main door is half a door from the corner of the kitchen corridor (bg_v_corridor.jpg, bg_v_study.jpg), its
// side door near the kitchen end. The parlour's arch looks slantwise across the hall at that main door (bg_v_parlour.jpg)
// and the dining room's at the maids' plank door (bg_v_dining.jpg). The corridor's left wall has no door and runs on a
// little way into the hall. The front door and the stairs are in the entrance hall (bg_v_gate.jpg).
const WAYS4 = { main: [664, 405, 0], side: [610, 277, 90], window: [765, 235, 0], kitchen: [517, 90, 0] };
function wayPlan(L, on) {
  const room = (x, y, w, h, name, size = 26, ty = y + h / 2 + size / 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f6eeda" stroke="#4a3622" stroke-width="9"/>${ink("print", x + w / 2, ty, size, name, MID)}`;
  const door = ([x, y, r], key) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-29" y="-11" width="58" height="22" fill="${on.has(key) ? "#2b5fa8" : "#d9b98a"}" stroke="#4a3622" stroke-width="4"/></g>`;
  const gap = (x, y, w, fill = "#e3d2a8") => `<rect x="${x}" y="${y - 8}" width="${w}" height="16" fill="${fill}"/>`;
  const steps = Array.from({ length: 9 }, (_, i) => `M${852 + i * 16} 548 V617`).join(" ");
  return `<rect width="1400" height="720" fill="#ecdfc0"/><rect x="14" y="14" width="1372" height="692" fill="none" stroke="#6d5534" stroke-width="5"/>
    ${ink("print", 235, 130, 26, L("VƯỜN SAU", "BACK GARDEN"), MID)}
    <path d="M517 80 V50 H1382" fill="none" stroke="#b4694a" stroke-width="34" opacity=".55"/>${ink("body", 1000, 98, 22, L("lối lát gạch", "brick path"))}
    <rect x="490" y="235" width="120" height="170" fill="#e3d2a8" stroke="#4a3622" stroke-width="6"/><rect x="230" y="405" width="770" height="80" fill="#e3d2a8" stroke="#4a3622" stroke-width="6"/>
    ${room(230, 235, 260, 85, L("PHÒNG ĐỂ ĐỒ ĂN", "PANTRY"), 22)}${room(230, 320, 260, 85, L("PHÒNG NGƯỜI LÀM", "MAIDS' ROOM"), 22)}
    ${room(610, 235, 390, 170, L("PHÒNG LÀM VIỆC", "STUDY"), 28, 352)}${room(440, 90, 275, 145, L("BẾP", "KITCHEN"), 28, 190)}
    ${room(230, 485, 215, 140, L("PHÒNG ĂN", "DINING ROOM"), 22)}${room(445, 485, 212, 140, L("PHÒNG KHÁCH", "PARLOUR"), 22)}${room(657, 485, 343, 140, L("CẦU THANG", "STAIRS"), 26, 530)}
    <path d="M846 548 H995 M846 548 V620 ${steps}" fill="none" stroke="#4a3622" stroke-width="4"/>
    <rect x="230" y="625" width="770" height="50" fill="#d8c79d" stroke="#4a3622" stroke-width="5"/>${ink("body", 615, 658, 22, L("hiên", "veranda"), MID)}
    ${gap(497, 405, 106)}${gap(534, 235, 66)}${gap(446, 235, 38, "#f6eeda")}${gap(428, 405, 50)}${gap(362, 485, 62)}${gap(574, 485, 62)}${gap(700, 485, 70)}${gap(280, 625, 70, "#d8c79d")}${gap(495, 625, 70, "#d8c79d")}${gap(700, 625, 70, "#d8c79d")}
    <path d="M490 400 V442" stroke="#4a3622" stroke-width="9"/>
    <g transform="translate(558 322) rotate(-90)">${ink("body", 0, 0, 21, L("hành lang bếp", "kitchen corridor"), MID)}</g>${ink("print", 850, 454, 26, L("SẢNH", "HALL"), MID)}
    ${Object.entries(WAYS4).map(([k, w]) => door(w, k)).join("")}
    ${ink("body", 664, 446, 22, L("cửa chính", "main door"), MID)}${ink("body", 630, 285, 22, L("cửa ngách", "side door"))}${ink("body", 765, 274, 22, L("cửa sổ", "window"), MID)}${ink("body", 517, 128, 22, L("cửa bếp", "kitchen door"), MID)}`;
}
function wayForm() {
  const on = new Set();
  return workSheet(UI.board4WayTitle, (body) => {
    const pic = el("div", "way4", body);
    const write = () => {
      pic.innerHTML = `<svg class="doc-sheet" viewBox="0 0 1400 720">${wayPlan((vi, en) => (state.lang === "vi" ? vi : en), on)}</svg>`;
      for (const [key, [x, y, r]] of Object.entries(WAYS4)) {
        const z = el("div", "leg4", pic), [w, h] = r ? [70, 150] : [170, 90];
        z.dataset.key = key;
        Object.assign(z.style, { left: x - w / 2 + "px", top: y - (r ? h / 2 : 30) + "px", width: w + "px", height: h + "px" });
        z.onclick = () => ((on.has(key) ? on.delete(key) : on.add(key)), write());
      }
    };
    return { write, check: () => (!on.size ? null : (on.size === 1 && on.has("kitchen")) || "wrong") };
  });
}

// From the kitchen to the telephone: trace the way, then count back from the logged connection.
const LEG_BOX = { brick: [288, 505, 84, 130], canal: [340, 690, 880, 90], front: [288, 262, 84, 165], market: [340, 112, 880, 76] };
function routeForm() {
  const on = new Set();
  return workSheet(UI.routeTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const row = el("div", "form-row route4", body);
    const pic = el("div", "route4-plan", row);
    const side = el("div", "form-col", row);
    const pace = el("div", "route4-pace", side);
    const start = el("div", "route4-ask", side);
    const hours = el("div", "form-boxes", side);
    const h = numberBox(hours, 2), m = numberBox(hours, 2, UI.hourMark);
    const after = el("div", "route4-ask", side);
    const gap = numberBox(el("div", "form-boxes", side), 2);
    const unit = el("span", "", gap.wrap);
    const write = () => {
      const L = (vi, en) => (state.lang === "vi" ? vi : en);
      guide.textContent = t(UI.routeGuide);
      pic.innerHTML = `<svg class="doc-sheet" viewBox="0 0 1400 860">${plan4(L, [...on])}</svg>`;
      for (const [key, [x, y, w, hh]] of Object.entries(LEG_BOX)) {
        const z = el("div", "leg4", pic), k = 1080 / 1400;
        z.dataset.key = key;
        Object.assign(z.style, { left: x * k + "px", top: y * k + "px", width: w * k + "px", height: hh * k + "px" });
        z.onclick = () => ((on.has(key) ? on.delete(key) : on.add(key)), write());
      }
      pace.innerHTML = "";
      sheetArt("c4pace", pace);
      start.textContent = t(UI.routeStart);
      after.textContent = t(UI.routeAfter);
      [h, m, gap].forEach((n) => n.write());
      unit.textContent = t(UI.minutes);
    };
    return {
      write,
      check() {
        if (!on.size || h.value == null || m.value == null || gap.value == null) return null;
        const legs = [...on].sort().join("+");
        if (legs === "front+market") return WRONG4.market;
        if (legs === "canal") return WRONG4.gate;
        if (legs !== "brick+canal") return WRONG4.way;
        const hour = h.value === 19 ? 7 : h.value;
        const time = `${hour}:${String(m.value).padStart(2, "0")}`;
        if (time === "7:05") return WRONG4.gate; // three hundred metres only
        if (time === "6:54" || time === "7:14") return WRONG4.base;
        if (time !== "7:04") return WRONG4.count;
        return gap.value === 14 || WRONG4.after;
      },
    };
  });
}

// Bad ending: the telephone, and what is in the next morning's paper.
async function ch4BadEnd() {
  $("#btn-case").hidden = true;
  newsroom(21, 40, { wrecked: true });
  const thai = thai4("glasses");
  const nguyen = pictureActor("nguyen", 800, { baseY: 1030, pose: "hurt", man: ROOM4, flip: true });
  const dong = actor("dong", 1130, { baseY: 1025, pose: "folded", man: ROOM4, flip: true });
  await dong.rig.ready;
  await wait(700);
  await say(SCRIPT4.badPhone);
  thai.rig.setPose("receiver");
  await wait(700);
  await say(SCRIPT4.badThai.slice(0, 2));
  thai.rig.setPose("glasses");
  await wait(400);
  await say(SCRIPT4.badThai.slice(2));
  await wait(500);
  await say(SCRIPT4.badTip);
  await say(SCRIPT4.badNguyen);
  await showSheets({ sheet: "c4verdict" });
  fadeTo(ch4BadCard);
}
function ch4BadCard() {
  badEndCard({ bg: "bg_c4_newsroom_wrecked.jpg", title: SCRIPT4.badTitle, line: SCRIPT4.badLine, ...secondChance(ch4Cross, "scrap") });
}

/* ---------------- 4.6 ---------------- */

async function ch4Order() {
  $("#btn-case").hidden = true;
  newsroom(21, 50, { wrecked: true });
  const vasseur = actor("vasseur", 930, { baseY: 1010, pose: "behind", man: ROOM4, flip: true });
  const constable = pictureActor("constable", 690, { baseY: 1000, pose: "ask", man: ROOM4, flip: true });
  const dong = actor("dong", 1240, { baseY: 1025, pose: "pockets", man: ROOM4 });
  dong.noTurn = true;
  await Promise.all([vasseur.rig.ready, dong.rig.ready]);
  await wait(700);
  await say(SCRIPT4.orderIn);
  await say(SCRIPT4.arrest);
  await showSheets({ sheet: "c4seo" });
  fadeTo(ch4Van);
}
async function ch4Van() {
  $("#btn-case").hidden = true;
  newsroom(22, 5, { wrecked: true });
  const van = pictureActor("van", 860, { baseY: 1015, pose: "greet", man: ROOM4, flip: true });
  van.classList.add("fade-in");
  const dong = actor("dong", 1200, { baseY: 1025, pose: "pockets", man: ROOM4 });
  await dong.rig.ready;
  await wait(900);
  await say(SCRIPT4.van);
  van.remove();
  await wait(500);
  const views = el("div", "shown-views print-last", $("#world")); // the print he made
  viewArt({ sheet: "c4print" }, views);
  await say(SCRIPT4.last);
  await wait(400);
  fadeTo(ch4EndCard);
}
function ch4EndCard() {
  endCard({ kicker: UI.endCh4Kicker, line: UI.toChapter5, on: UI.continueCh5, next: ch5Card });
}
