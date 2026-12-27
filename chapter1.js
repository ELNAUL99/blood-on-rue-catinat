// Chapter 1 — "Death in a Locked Room" (game-script-full.md §1.1–1.10). Loaded after game.js and
// reuses its helpers (say, addHotspot, openCaseFile, stamp, fadeTo …). Text is in strings_ch1.js.
//
// The Chapter 1 art is drawn full-bleed at 16:9 (no paper margin), so it fills the stage as it is
// and every coordinate here is a stage pixel (addHotspot with stage: true). Pictures that must be
// exact (watch, footprints, web, keyhole views …) are built by tools/build_ch1_v2.py.

const CH1_ART = {
  study: "bg_v_study.jpg",
  corridor: "bg_v_corridor.jpg",
  kitchen: "bg_v_kitchen.jpg",
  garden: "bg_v_garden.jpg",
  dining: "bg_v_dining.jpg",
  parlour: "bg_v_parlour.jpg",
  gate: "bg_v_gate.jpg",
  room: "bg_bot_room.jpg",
  desk: "bg_bot_desk.jpg",
  arrival: "cg_1_arrival.jpg",
  argument: "cg_1_argument.jpg",
};
const CH1_VIEWS = ["closeup_desk.jpg", "cu_floor.jpg", "cu_floor_splinter.png", "cu_floor_keyshadow.png", "cu_floor_key.png", "cu_hinge.jpg", "cu_latch.jpg", "cu_latch_shadow.png", "cu_latch_lever.png", "cu_latch_front.png", "cu_latch_lift.png", "cu_latch_palm.png", "prop_kitchen_pot.png", "prop_hall_lai.png", "cu_ledger.jpg", "cu_sidewindow.jpg", "cu_prints.jpg", "cu_well.jpg", "kh_empty.jpg", "kh_key.jpg"];

function setBg(file) {
  $("#bg").src = A(file);
}

// Rigged characters. Heights are relative to a man of Đông's height (MAN stage px at baseY 1040);
// further back (smaller baseY) is smaller, as in the Prologue's flat.
const MAN = 600;
const CH1_HEIGHT = { dong: 1, vasseur: 1.04, father: 0.97, khiem: 0.96, tu: 0.97, lai: 0.88, thimnam: 0.87 };
// `man` sets the scale of a room: how tall Đông is at baseY 1040 there (doors are ~1.2 men).
function ch1Actor(cid, x, { baseY = 1040, flip = false, hidden = false, face = "", pose = "", man = MAN } = {}) {
  const height = man * CH1_HEIGHT[cid] * (1 + (baseY - 1040) / 700);
  const r = addRigActor({ cid, x, baseY, height, flip, hidden, face, pose });
  r.classList.add("sprite");
  return r;
}

// A column of paper buttons, top right (travel between rooms, "reconstruct" …). An item is
// [label, onUse, done]: `done` marks a button that opens something to examine, as on a hotspot.
function sceneMenu(items) {
  const bar = el("div", "scene-btn");
  const btns = items.map(([label, fn, done]) => {
    const b = el("button", "paper-btn", bar);
    b.onclick = () => {
      if (state.inDialog || !$("#modal").hidden || $("#stage").classList.contains("busy")) return;
      fn();
    };
    b.refresh = () => (b.textContent = t(label) + (done?.() ? " ✓" : ""));
    b.refresh();
    return b;
  });
  bar.refresh = () => btns.forEach((b) => b.refresh());
  return bar;
}

// A dialogue choice: the options as paper buttons in the middle of the screen.
function choose(options) {
  return new Promise((resolve) => {
    state.inDialog = true;
    const menu = el("div", "choice-menu");
    const prev = state.rerender;
    const btns = options.map((o, i) => {
      const b = el("button", "paper-btn", menu);
      b.onclick = () => {
        menu.remove();
        state.rerender = prev;
        state.inDialog = false;
        resolve(i);
      };
      return b;
    });
    state.rerender = () => {
      btns.forEach((b, i) => (b.textContent = t(options[i])));
      if (prev) prev();
    };
    state.rerender();
  });
}

// What Đông says first: quiet lines inside his own dialogue box. It must not look like choose(), whose
// buttons mean a decision with consequences.
function opening(options) {
  return new Promise((resolve) => {
    state.inDialog = true;
    showLine({ who: "dong", face: "thinking", vi: "", en: "" }, true);
    $("#next").classList.add("hide");
    const list = el("div", "openings", $("#dialog"));
    const lines = options.map((o, i) => {
      const b = el("button", "", list);
      b.onclick = (e) => {
        e.stopPropagation();
        list.remove();
        state.rerender = prev;
        resolve(i);
      };
      return b;
    });
    const prev = state.rerender;
    state.rerender = () => {
      if (prev) prev();
      $("#next").classList.add("hide");
      lines.forEach((b, i) => (b.textContent = t(options[i])));
    };
    state.rerender();
  });
}

// A closer view laid over the room. `spots` are [key, x, y, w, h, onUse]; `buttons` are
// [label, onUse, shownWhen]; `layers` are [file, class] drawn over the picture. Resolves when the
// player steps back.
function closeUp({ img, layers = [], spots = [], buttons = [], seen = (state.flags.seen ||= new Set()), top = false, onOpen }) {
  return new Promise((resolve) => {
    const stage = $("#stage");
    const view = el("div", "closeup", $("#world"));
    el("img", "", view).src = A(img);
    for (const [file, cls] of layers) el("img", cls, view).src = A(file);
    const wasTop = stage.classList.contains("dialog-top");
    // The room spot that opened this view holds the stage "busy" until it closes; the view's own
    // spots and buttons must still answer.
    stage.classList.remove("busy");
    stage.classList.remove("dialog-top");
    stage.classList.add(top ? "dialog-top" : "dialog-cg"); // the dialogue box goes low, clear of the things, or high if they lie low
    const menus = [...document.querySelectorAll(".scene-btn")];
    menus.forEach((m) => (m.hidden = true));
    const free = () => !state.inDialog && $("#modal").hidden && !stage.classList.contains("busy");
    const things = spots.map(([key, x, y, w, h, onUse]) => {
      const s = addHotspot({ x, y, w, h, stage: true, done: () => seen.has(key), onUse: async () => {
        await onUse(view);
        seen.add(key);
        refresh();
      } });
      view.appendChild(s);
      return s;
    });
    const bar = el("div", "closeup-bar", view);
    const back = el("button", "paper-btn", bar);
    const extra = buttons.map(([label, onUse, when]) => {
      const b = el("button", "paper-btn", bar);
      b.onclick = async () => {
        if (!free()) return;
        stage.classList.add("busy");
        state.repeat = { lines: SCRIPT.investigated };
        try { await onUse(view); } finally { state.repeat = null; stage.classList.remove("busy"); }
        refresh();
      };
      return { b, label, when };
    });
    const outer = state.rerender;
    const refresh = () => {
      back.textContent = t(UI.stepBack);
      extra.forEach(({ b, label, when }) => {
        b.textContent = t(label);
        b.hidden = !!when && !when();
      });
      things.forEach((s) => s.refresh());
    };
    state.rerender = () => {
      outer?.();
      refresh();
    };
    refresh();
    back.onclick = () => {
      if (!free()) return;
      view.remove();
      state.rerender = outer;
      stage.classList.remove("dialog-cg");
      stage.classList.toggle("dialog-top", wasTop);
      menus.forEach((m) => (m.hidden = false));
      resolve();
    };
    onOpen?.(view);
  });
}

/* ---------------- 1.1 – 1.4 ---------------- */

function ch1Card() {
  $("#bg").src = A("card_chapter.jpg");
  $("#btn-case").hidden = true;
  // A fresh case file: the Prologue's clues belong to the cat case.
  state.evidence = [];
  state.flags = { board: state.flags.board, ...(state.flags.gaveBallBack && { gaveBallBack: true }) }; // Chapter 2 opens his desk drawer
  state.pressure = 0;
  for (const f of [...Object.values(CH1_ART), ...CH1_VIEWS]) new Image().src = A(f); // no blank frame on a cut
  const box = el("div", "card-text");
  const k = el("div", "kicker", box);
  const h2 = el("h2", "", box);
  const hint = el("div", "hint", box);
  state.rerender = () => {
    k.textContent = t(UI.chapter1);
    h2.textContent = t(UI.chapter1Title);
    hint.textContent = t(UI.clickToContinue);
  };
  state.rerender();
  const go = () => {
    removeEventListener("keydown", key);
    $("#scene-ui").onclick = null;
    $("#scene-ui").classList.remove("catch-all");
    fadeTo(ch1Arrival);
  };
  const key = (e) => (e.key === "Enter" || e.key === " ") && go();
  addEventListener("keydown", key);
  $("#scene-ui").classList.add("catch-all");
  $("#scene-ui").onclick = go;
}

// The study's wall calendar, by the side door: printed in the player's language.
const studyCalendar = (red = "#a03a28", ink = "#3b2418") => letters($("#world"), (L) => signText("1930", 1026, 565, 20, 1, red)
  + signText(L("THÁNG CHÍN", "SEPTEMBER"), 1026, 580, 11, 1, ink) + signText(L("năm Canh Ngọ", "Year of the Horse"), 1026, 595, 9, 1, ink));

// 1.1 — 19:40, the study: Vasseur bursts in, Đông kneeling by his father.
async function ch1Arrival() {
  setBg(CH1_ART.arrival);
  studyCalendar("#74291c", "#24160d"); // darker print: the room is lit by one lamp
  $("#stage").classList.add("dialog-top"); // the body and Đông kneeling by it are low in the picture
  // No rain overlay here: this is indoors (the rain shows through the window in the picture).
  await wait(900);
  await say(SCRIPT1.open);
  await wait(400);
  fadeTo(ch1Room);
}

// The Bót interrogation room: Đông sits at the left end of the table, facing Vasseur, who stands at
// the other end by the window. The room is drawn larger than the villa (its chair seats are ~185 px
// above the floor), so a man is ~700 px here; the table's top and front legs are drawn over Đông.
const ROOM_MAN = 700;
function ch1RoomCast() {
  setBg(CH1_ART.room);
  addProp("fg_bot_table.png", 1020);
  ch1Actor("dong", 770, { baseY: 990, pose: "seated", face: "sad", man: ROOM_MAN });
  ch1Actor("vasseur", 1500, { baseY: 1030, pose: "folded", man: ROOM_MAN });
}

// 1.2 — tutorial: nothing to present yet, so each accusation is pressed for its grounds.
async function ch1Room() {
  ch1RoomCast();
  await wait(500);
  await say(SCRIPT1.room);
  await say(SCRIPT1.roomHint);
  await pressThrough(SCRIPT1.accusations, UI.interrogation);
  fadeTo(ch1Dinner);
}

// Statements one at a time, each with only a Press button.
function pressThrough(statements, title) {
  return new Promise((resolve) => {
    const head = el("div", "testimony-head");
    const bar = el("div", "tm-bar");
    const pressBtn = el("button", "paper-btn", bar);
    let i = 0;
    const show = () => {
      lastSpeaker = null;
      turnForLine(statements[i]);
      showLine(statements[i], true);
      $("#next").classList.add("hide");
      bar.hidden = false;
    };
    const outer = state.rerender;
    state.rerender = () => {
      outer?.();
      head.textContent = `${t(title)}  ·  ${i + 1}/${statements.length}`;
      pressBtn.textContent = t(UI.press);
      if (!bar.hidden) show();
    };
    pressBtn.onclick = async () => {
      if (bar.hidden) return;
      bar.hidden = true;
      await say(statements[i].press);
      i += 1;
      if (i === statements.length) {
        head.remove();
        bar.remove();
        state.rerender = outer;
        return resolve();
      }
      state.rerender();
      show();
    };
    state.rerender();
    show();
  });
}

// 1.3 — flashback, 18:00: the dinner. Sepia. The player picks what Đông brings up first; the talk covers both and he walks out.
async function ch1Dinner() {
  const card = timeCard(SCRIPT1.dinnerCard);
  setBg(CH1_ART.dining);
  $("#bg").style.filter = "sepia(.45) brightness(.92)";
  // The portrait goes on the right: on the left it would cover Khiêm in the doorway.
  $("#stage").classList.add("dialog-top", "portrait-right");
  const tint = (a) => (a.style.filter = "sepia(.35)");
  // Everyone sits or stands on the side the argument picture has them (cg_1_argument), so nobody
  // swaps sides when the fight starts: Khiêm in the doorway, Lài bringing a dish to Father's side of
  // the table, Father in his chair at the left and Đông in the chair at the right, the one he jumps
  // up from. All of them stay turned to the table (rigs are drawn facing left; flip faces right).
  const dong = ch1Actor("dong", 1330, { baseY: 978, pose: "seated", man: 560 });
  const khiem = ch1Actor("khiem", 215, { baseY: 928, pose: "butler", flip: true });
  const lai = ch1Actor("lai", 715, { baseY: 885, pose: "dish", flip: true });
  [dong, khiem, lai].forEach((a) => (a.noTurn = true));
  const father = addProp("prop_dinner_father.png", 940);
  const table = addProp("prop_dinner_table.png", 985); // in front of Đông: he sits at it, not on it
  const cast = [khiem, lai, father, dong, table];
  [khiem, lai, dong].forEach(tint);
  [father, table].forEach((p) => (p.style.filter = $("#bg").style.filter)); // lit exactly like the room
  await card;
  await say(SCRIPT1.dinner);
  await say((await opening(SCRIPT1.dinnerOpenings)) === 0 ? SCRIPT1.dinnerLemaire : SCRIPT1.dinnerDetective);
  // Đông stands up: the argument as a full picture, the cane on the veranda behind them (script 1.3).
  cast.forEach((a) => (a.style.display = "none"));
  $("#stage").classList.replace("dialog-top", "dialog-cg");
  setBg(CH1_ART.argument);
  const bg = $("#bg");
  bg.style.animation = "none";
  void bg.offsetWidth;
  bg.style.animation = "cg .8s ease-out";
  await say(SCRIPT1.dinnerEnd);
  fadeTo(ch1AfterDinner);
}

// The walk-out and the return, as a short cutscene over still pictures. Each line shows whom it
// speaks of, where it puts them: Thím Năm in the kitchen doorway; Đông leaving by the gate; the river
// (there is no picture of it, so only the rain); Đông coming back to the gate.
async function ch1AfterDinner() {
  $("#stage").classList.add("dialog-cg");
  $("#bg").style.filter = "sepia(.45) brightness(.92)";
  const rain = el("div", "rain", $("#world"));
  rain.hidden = true;
  const shots = [
    ["thimnam", 690, { baseY: 708, pose: "cloth" }], // the doorway at the end of the corridor
    ["dong", 800, { baseY: 815, pose: "fists", face: "angry", man: 340 }],
    null,
    ["dong", 860, { baseY: 815, face: "surprised", man: 340, flip: true }],
  ];
  let who = null;
  state.lineHook = (line) => {
    const i = SCRIPT1.afterDinner.indexOf(line);
    who?.remove();
    who = shots[i] ? ch1Actor(...shots[i]) : null;
    if (who) who.style.filter = "sepia(.35)";
    $("#bg").style.filter = shots[i] ? "sepia(.45) brightness(.92)" : "brightness(.1)";
    if (line.bg) {
      setBg(line.bg);
      const bg = $("#bg");
      bg.style.animation = "none";
      void bg.offsetWidth;
      bg.style.animation = "cg .8s ease-out";
    }
    if (line.fx === "rain") rain.hidden = false;
  };
  await wait(300);
  await say(SCRIPT1.afterDinner);
  fadeTo(ch1RoomAfter);
}

async function ch1RoomAfter() {
  ch1RoomCast();
  await wait(500);
  await say(SCRIPT1.roomAfter);
  fadeTo(ch1Desk);
}

// The notices pinned up behind the front desk, and the slip on the counter: small, but printed.
const NOTICES = [
  [813, 512, 7.5, 0.5, ["AVIS", "AVIS"], [["Cấm ồn", "No noise"], ["sau 22:00", "after 22:00"], ["Bót Catinat", "Bót Catinat"]]],
  [845, 553, 6.5, 0.5, ["GIỜ TRỰC", "DUTY"], [["ngày 6–18", "day 6–18"], ["đêm 18–6", "night 18–6"], ["3 người", "3 men"]]],
  [913, 501, 6.5, 4, ["TÌM NGƯỜI", "MISSING"], [["báo tại bàn", "tell the desk"]]],
  [889, 517, 4.5, 1, ["", ""], [["gọi lại", "call back"], ["số 212", "No. 212"]]],
  [916, 563, 6.5, -2, ["GIẤY PHÉP", "PERMITS"], [["thứ Hai", "Mondays"]]],
];
const deskNotices = () => letters($("#world"), (L) => NOTICES.map(([x, y, size, rot, head, lines]) =>
  `<g transform="rotate(${rot} ${x} ${y})">` + (head[0] ? signText(L(...head), x, y - 7, size, 0, "#7a2a1e") : "") +
  lines.map((l, i) => signText(L(...l), x, y + i * 7, 5, 0, "#3b2c20")).join("") + "</g>").join("") +
  signText(L("Biên nhận", "Receipt"), 973, 668, 8, 0, "#3b2c20") + signText("Bót Catinat", 974, 675, 5, 0, "#3b2c20"));

// 1.4 — the front desk, next morning: Uncle Tư pays the bail and slips Đông the file.
async function ch1Desk() {
  const card = timeCard(SCRIPT1.deskCard);
  packFor("car");
  setBg(CH1_ART.desk);
  deskNotices();
  $("#btn-case").hidden = false;
  // Đông is here too: both men are talking to him.
  const tu = pictureActor("tu2", 640, { baseY: 1040, pose: "stand" });
  const dong = ch1Actor("dong", 1010, { baseY: 1045, pose: "folded", face: "sad" });
  const vasseur = ch1Actor("vasseur", 1450, { baseY: 1030, pose: "behind" });
  // "At the door, Uncle Tư slips Đông the file": the two have left the captain at the counter.
  state.lineHook = (line) => {
    if (!line.door) return;
    [tu, dong, vasseur].forEach((a) => a.remove());
    ch1Actor("tu", 400, { baseY: 1040, flip: true, pose: "papers" });
    ch1Actor("dong", 640, { baseY: 1045, pose: "pockets" });
  };
  await card;
  await say(SCRIPT1.desk);
  fadeTo(ch1Drive);
}

/* ---------------- 1.5: the study ---------------- */

const STUDY_MAN = 500; // the study's doors are ~600 px tall at the front
// The desk and floor things that can be made out from the middle of the room (tools/build_ch1_v2.py).
const addStudyProps = () => [["floor", 1], ["tea", 850], ["letter", 850]].forEach(([name, floorY]) => addProp(`prop_study_${name}.png`, floorY));
// Close view of the desk (closeup_desk.jpg, tools/build_desk_closeup.py).
const DESK_SPOTS = [
  ["tea", 90, 155, 520, 326],
  ["watch", 706, 118, 320, 440],
  ["letter", 1052, 207, 340, 406],
  ["ash", 1470, 128, 380, 344],
  ["drawer", 96, 820, 480, 232],
];
// The papers on the desk carry the same writing as their case-file pictures (documents.js), laid on
// with the transforms tools/build_desk_closeup.py prints for where it put each one.
const DESK_PAPERS = [
  ["letter", "matrix(0.5994 -0.0736 0.0736 0.5994 979.3 219.5)"],
  ["scrap", "matrix(0.3989 -0.0848 0.0848 0.3989 1485.9 181.7)"],
  ["envelope", "matrix(0.4672 0.0327 -0.0327 0.4672 182.3 728.9)"],
];

// Lays that writing over the desk view, under its hotspots, and rewrites it when the language changes.
function writeOnDesk(view) {
  const NS = "http://www.w3.org/2000/svg";
  const sheet = document.createElementNS(NS, "svg");
  sheet.setAttribute("viewBox", "0 0 1920 1080");
  sheet.classList.add("doc-writing", "desk-writing");
  view.querySelector("img").after(sheet);
  const write = () => sheet.replaceChildren(...DESK_PAPERS.map(([id, matrix]) => {
    const paper = document.createElementNS(NS, "g");
    paper.setAttribute("transform", matrix);
    paper.append(...documentWriting(id).childNodes);
    return paper;
  }));
  const before = state.rerender;
  state.rerender = () => {
    before();
    write();
  };
  write();
}

async function ch1Study() {
  setBg(CH1_ART.study);
  addStudyProps();
  studyCalendar();
  $("#stage").classList.add("dialog-top");
  $("#btn-case").hidden = false;
  ch1Actor("dong", 700, { baseY: 1045, man: STUDY_MAN, pose: "pockets" });
  ch1Actor("vasseur", 930, { baseY: 950, man: STUDY_MAN, pose: "behind" });
  const seen = (state.flags.seen ||= new Set());
  const thing = (key) => () => say(SCRIPT1.things[key]);
  const spot = (key, x, y, w, h) => [key, x, y, w, h, thing(key)];

  const desk = () => closeUp({ img: "closeup_desk.jpg", seen, spots: DESK_SPOTS.map((s) => spot(...s)), onOpen: (view) => {
    writeOnDesk(view);
    // the police tag on the watch's box
    letters(view, (L) => signText(L("TANG VẬT", "EVIDENCE"), 688, 604, 12, -10, "#3b2c20") + signText("SÛRETÉ", 697, 656, 11, -10, "#3b2c20"));
  } });
  const floor = () => closeUp({
    img: "cu_floor.jpg",
    seen,
    layers: [["cu_floor_splinter.png", ""], ["cu_floor_keyshadow.png", "keyshadow"], ["cu_floor_key.png", "key"]],
    spots: [
      spot("scratch", 240, 700, 700, 300),
      spot("splinter", 930, 262, 130, 90),
      // The splinter lies under the key and their spots overlap, so a click meant for the splinter
      // lands on the key. Lifting the key uncovers it: Đông examines it there and then.
      ["key", 1064, 212, 140, 115, async (view) => {
        await say(SCRIPT1.things.key);
        if (!state.flags.keyLifted) await liftKey(view);
        if (!seen.has("splinter")) {
          await say(SCRIPT1.things.splinter);
          seen.add("splinter");
        }
      }],
    ],
  });
  const door = () => closeUp({
    img: "cu_hinge.jpg",
    seen,
    spots: [
      ["hinge", 330, 420, 400, 420, async () => { await say(SCRIPT1.things.hinge); state.flags.hingeSeen = true; }],
      ["corner", 1260, 700, 520, 300, async () => { await say(SCRIPT1.things.corner); state.flags.cornerSeen = true; }],
    ],
    buttons: [[UI.tryLock, () => (has("studykey") ? keyholeScene() : say(SCRIPT1.noKeyYet))]], // offered from the first look at the door
  });
  const latch = () => closeUp({
    img: "cu_latch.jpg",
    layers: [["cu_latch_shadow.png", "lever"], ["cu_latch_lever.png", "lever"], ["cu_latch_front.png", ""]],
    seen,
    spots: [spot("latch", 780, 340, 420, 370)],
    buttons: [[UI.liftCatch, async (view) => {
      if (seen.has("latchTest")) return say(SCRIPT.investigated);
      await jarCatch(view);
      await say(SCRIPT1.things.latchTest);
      seen.add("latchTest");
    }, () => seen.has("latch")]],
  });

  // [x, y, w, h, label, open, examined]
  const all = (...keys) => keys.every((k) => seen.has(k));
  const ROOM = [
    [60, 300, 475, 620, UI.lookDoor, door, () => all("hinge", "corner") && !!state.flags.lockTested],
    [1115, 385, 230, 330, UI.examine, async () => { await say(SCRIPT1.things.sideDoor); seen.add("sideDoor"); state.flags.boltSeen = true; }, () => all("sideDoor")],
    [1612, 42, 284, 746, UI.lookWindow, latch, () => all("latch", "latchTest"), true], // the whole window; its name and ✓ go to the foot, clear of the HUD
    [90, 935, 470, 145, UI.lookFloor, floor, () => all("scratch", "splinter", "key")],
    [1045, 730, 585, 320, UI.lookDesk, desk, () => all("tea", "watch", "letter", "ash", "drawer")],
  ];
  const done = () => ROOM.every((r) => r[6]());
  let doneSaid = false;
  const spots = ROOM.map(([x, y, w, h, label, open, examined, low]) =>
    addHotspot({ x, y, w, h, stage: true, low, label, done: examined, notice: label === UI.examine, onUse: async () => { // the others open a closer view
      await open();
      await check();
    } })
  );
  // The way out is there from the start. Leaving early is allowed, but Vasseur seals the room for good
  // behind him, so Đông warns first; what he has not found by then he will not have at the questioning.
  const leave = async () => {
    if (!done()) {
      const begun = STUDY_KEYS.some((k) => seen.has(k));
      await say(begun ? SCRIPT1.studySomeLeft : SCRIPT1.studyNothingYet);
      if ((await choosePrologue([UI.keepLooking, UI.leaveAnyway])) === 0) return;
    }
    fadeTo(ch1Sealed);
  };
  const menu = sceneMenu([[UI.leaveStudy, leave]]);
  menu.classList.add("high"); // clear of the window
  const check = async () => {
    spots.forEach((s) => s.tick());
    if (doneSaid || !done()) return;
    doneSaid = true;
    await say(SCRIPT1.studyDone);
  };
  const signs = state.rerender;
  state.rerender = () => {
    signs?.();
    spots.forEach((s) => s.refresh());
    menu.refresh();
  };
  await wait(500);
  await say(SCRIPT1.studyIntro);
  await check(); // a study restored with everything already found
}

// The first reveal: the key comes up off the floor and the splinter is seen lying across the mark.
async function liftKey(view) {
  state.flags.keyLifted = true;
  view.classList.add("lifting");
  await wait(3200);
  view.classList.remove("lifting");
  await wait(1100);
}

// The catch really is lifted, stays up, and falls back into its hook when the frame is struck. The lever and its
// shadow turn about the pivot screw; the hook's stem is drawn in front of them (tools/build_latch_scene.py).
async function jarCatch(view) {
  view.classList.add("acting");
  const hand = (file, x, y) => {
    const h = el("img", "hand", view);
    h.src = A(file);
    h.style.left = x + "px";
    h.style.top = y + "px";
    return h;
  };
  const lift = hand("cu_latch_lift.png", 900, 528);
  const palm = hand("cu_latch_palm.png", 735, 735);
  await Promise.race([Promise.all([lift, palm].map((h) => h.decode().catch(() => {}))), wait(1500)]); // a hidden tab never decodes
  const T = 5200;
  const play = (node, frames) => node.animate(frames.map(([ms, f, easing = "ease-in-out"]) => ({ offset: ms / T, easing, ...f })), { duration: T, fill: "both" });
  const at = (x, y, deg = 0) => ({ transform: `translate(${x}px, ${y}px) rotate(${deg}deg)` });
  const turn = (deg) => ({ transform: `rotate(${deg}deg)` });
  play(lift, [[0, at(420, 620)], [800, at(0, 0)], [1050, at(0, 0)], [1900, at(-24, -77)], [2200, at(-24, -77)], [2800, at(420, 620)], [T, at(420, 620)]]);
  play(palm, [[0, at(60, 420)], [2850, at(60, 420), "ease-in"], [3200, at(0, 0), "ease-out"], [3750, at(0, 12)], [4350, at(60, 420)], [T, at(60, 420)]]);
  view.querySelectorAll("img.lever").forEach((l) =>
    play(l, [[0, turn(0)], [1050, turn(0)], [1900, turn(-32)], [2350, turn(-31)], [3230, turn(-31), "ease-in"], [3480, turn(0), "ease-out"], [3560, turn(-4), "ease-in"], [3640, turn(0), "ease-out"], [3690, turn(-1.2), "ease-in"], [3740, turn(0)], [T, turn(0)]]));
  play(view, [[0, { translate: "0 0" }], [3200, { translate: "0 0" }], [3250, { translate: "-10px -7px" }], [3310, { translate: "8px 4px" }], [3380, { translate: "-5px -2px" }], [3460, { translate: "3px 1px" }], [3540, { translate: "0 0" }], [T, { translate: "0 0" }]]);
  // dust shaken out of the joint between the two leaves
  for (let i = 0; i < 16; i++) {
    const mote = el("i", "mote", view);
    const x = 945 + ((i * 37) % 30) - 15;
    const y = 60 + i * 42;
    mote.style.cssText = `left:${x}px;top:${y}px`;
    const drift = ((i * 53) % 80) - 40;
    play(mote, [[0, { opacity: 0, ...at(0, 0) }], [3200, { opacity: 0, ...at(0, 0) }], [3300, { opacity: .85, ...at(drift / 3, 10) }, "ease-out"], [4700 - (i % 4) * 150, { opacity: 0, ...at(drift, 110 + (i % 5) * 22) }], [T, { opacity: 0, ...at(drift, 200) }]]);
  }
  await wait(T - 700); // the hand is gone and the dust has settled
  view.querySelectorAll("img.hand, .mote").forEach((n) => n.remove());
  view.getAnimations({ subtree: true }).forEach((a) => a.effect?.getTiming().duration === T && a.cancel());
  view.classList.remove("acting");
}

// The police seals. The bands are painted blank and lettered here in the player's language. One picture shows both
// of the study's doors: the broken main door on the hall, facing us, and the side door at the corridor's kitchen end.
const SEAL_INK = "#3a2a20";
const sealText = (words, at, size) => `<text transform="${at}" y="${size * 0.35}" font-size="${words.startsWith("M") ? size * 0.88 : size}" text-anchor="middle" font-family="Playfair Display, serif" font-weight="800" letter-spacing="1" style="fill:${SEAL_INK}">${words}</text>`;
const sealWords = (L) => L("MẬT THÁM — NIÊM PHONG", "SÛRETÉ — POLICE SEAL");
function hallSeals() {
  return letters($("#world"), (L) => sealText(sealWords(L), "matrix(.996 -.091 0 1 1400 485)", 17)
    + sealText(sealWords(L), "matrix(.997 .077 0 1 1399 751)", 17)
    + L("MẬT THÁM|NIÊM PHONG", "SÛRETÉ|POLICE SEAL").split("|").map((w, i) => sealText(w, `matrix(.56 -.237 0 1 861 ${506 + i * 10})`, 9)).join(""));
}
function parlourBg() {
  setBg(CH1_ART.parlour); // across the hall: the study's broken door, sealed
  letters($("#world"), (L) => sealText(sealWords(L), "matrix(.126 -.017 0 .38 193 561)", 19) + sealText(sealWords(L), "matrix(.126 -.009 0 .386 192 677)", 19));
}
async function ch1Sealed() {
  setBg(CH1_ART.corridor);
  hallSeals();
  await wait(900);
  await say(SCRIPT1.studySeal);
  if (state.flags.later) return backToLaterCase();
  // back from the bad ending, the household and the board are done: straight to the questioning
  fadeTo(state.flags.boardDone ? ch1Cross : ch1Corridor);
}

// The second: the view through the keyhole from the hall, first empty, then with the key. No words.
async function keyholeScene() {
  const box = el("div", "keyhole", $("#world"));
  el("img", "", box).src = A("kh_empty.jpg");
  const shut = el("img", "shut", box);
  shut.src = A("kh_key.jpg");
  $("#btn-case").hidden = true;
  await wait(2600);
  shut.classList.add("on");
  await wait(2400);
  box.remove();
  $("#btn-case").hidden = false;
  if (!state.flags.lockTested) toast(t(UI.savedViews) + t(EVIDENCE.studykey.name));
  state.flags.lockTested = true;
}

/* ---------------- 1.6 – 1.7: the household and the garden ---------------- */

const talkedTo = () => (state.flags.talked ||= new Set());
// Everything that can still be seen. The study is sealed by now: what was missed there stays missed.
const boardReady = () =>
  has("web", "footprints") &&
  ["khiem", "lai", "thimnam", "tu"].every((k) => talkedTo().has(k)) &&
  ["ledgerSeen", "wellSeen", "kitchenDoorSeen"].every((f) => state.flags[f]) &&
  (!has("letter") || !!state.flags.tuLetter);
const STUDY_KEYS = ["hinge", "corner", "sideDoor", "latch", "latchTest", "scratch", "splinter", "key", "tea", "watch", "letter", "ash", "drawer"];
// What this case needs from the study. Without it he cannot show Vasseur that it was someone else: prison.
const studyProof = () => has("window", "studykey", "scratch", "splinter") && !!state.flags.lockTested;
// What lies in the study for a later case: the letter in Chapter 2, the burnt scrap in 4, the tea tray in 5.
// Missing it does not lose this one. The gap goes along instead (flags.missed), and that case is lost by it.
const FOR_LATER = ["letter", "scrap", "tea"];
const carried = (ids) => ids.filter((id) => !state.flags.missed?.includes(id));
// what every later chapter's opening card keeps: the office corkboard and what is still missing from Chapter 1
const carriedOver = () => ({ board: state.flags.board, ...(state.flags.missed?.length && { missed: state.flags.missed, ch1: state.flags.ch1 }) });
// The second chance after a bad ending: the same questioning again or, when `needs` was missed in the
// study, the study first (ch1Sealed leads back from there).
function secondChance(cross, needs) {
  if (!needs || !state.flags.missed?.includes(needs) || has(needs)) return { retry: cross };
  return {
    retryLabel: UI.badRetryStudy,
    retry: function ch1StudyAgain() {
      const { ch1 } = state.flags;
      const later = { scene: cross.name, needs, evidence: state.evidence, flags: state.flags };
      state.evidence = [...ch1.evidence];
      state.flags = { ...ch1.flags, later };
      ch1Study();
    },
  };
}
function backToLaterCase() {
  const { later, ...flags } = state.flags;
  const missed = FOR_LATER.filter((id) => !has(id));
  const ch1 = { evidence: state.evidence, flags };
  state.evidence = has(later.needs) ? [...later.evidence, later.needs] : later.evidence;
  state.flags = { ...later.flags, missed, ch1 };
  if (has(later.needs)) pinUp(later.needs);
  fadeTo(window[later.scene]);
}

// The travel buttons of one of the four places, plus its own. Returns a check to run after each
// thing done there: once everything has been seen the reconstruction is offered.
function villaMenu(here, own, spots) {
  let menu = null;
  const build = () => {
    menu?.remove();
    const places = [["corridor", UI.toCorridor, ch1Corridor], ["kitchen", UI.toKitchen, ch1Kitchen], ["parlour", UI.toParlour, ch1Parlour], ["garden", UI.toGarden, ch1Garden]];
    const items = [...own, ...places.filter((p) => p[0] !== here).map((p) => [p[1], () => fadeTo(p[2])])];
    if (boardReady()) items.unshift([UI.reconstruct, () => fadeTo(ch1Board)]);
    menu = sceneMenu(items);
    if (here === "garden") menu.classList.add("low"); // the kitchen door is where the buttons usually hang
    if (here === "kitchen") menu.classList.add("high"); // and here the table with the account book, and Đông
  };
  build();
  const signs = state.rerender; // the seals' lettering
  state.rerender = () => {
    signs?.();
    spots.forEach((s) => s.refresh());
    menu.refresh();
  };
  return async () => {
    menu.refresh();
    if (!boardReady()) return;
    if (!state.flags.allSeenSaid) {
      state.flags.allSeenSaid = true;
      await say(SCRIPT1.allSeen);
    }
    build();
  };
}

// A hotspot whose action is followed by the place's "is that everything?" check. One with a label of its
// own opens a closer view.
const spotThen = (check, x, y, w, h, onUse, done, label = UI.examine) =>
  addHotspot({ x, y, w, h, stage: true, label, done, notice: label === UI.examine, onUse: async () => {
    await onUse();
    await check();
  } });

// 1.6 — the kitchen corridor, the same view: Khiêm by the tray table, and Đông by the study's sealed main door. The two women are in the kitchen.
async function ch1Corridor() {
  setBg(CH1_ART.corridor);
  hallSeals();
  addProp("prop_hall_lai.png", 690); // Lài at work, seen through the kitchen doorway
  const khiem = ch1Actor("khiem", 537, { baseY: 1025, pose: "butler", flip: true });
  ch1Actor("dong", 1195, { baseY: 1052, pose: "pockets" });
  await khiem.rig.ready;
  const talked = talkedTo();
  const seen = (state.flags.seen ||= new Set());
  let check = async () => {};
  const spots = [talkSpot(khiem, async () => {
    if (!talked.has("khiem")) {
      await say(SCRIPT1.khiem);
      await say([SCRIPT1.khiemRing[0]]);
      await showKeyRing();
      await say([SCRIPT1.khiemRing[1]]);
      talked.add("khiem");
    } else {
      await say(SCRIPT1.khiemAgain);
      await showKeyRing();
    }
    await check();
  }, undefined, () => talked.has("khiem"))];
  spots.push(spotThen(() => check(), 225, 645, 270, 350, async () => { // the tray table
    await say(SCRIPT1.table);
    seen.add("table");
  }, () => seen.has("table")));
  check = villaMenu("corridor", [], spots);
  await wait(500);
  await say(SCRIPT1.corridorIntro);
}

// 1.6 — the kitchen: Thím Năm at the stove, Lài picking over the greens, the household account book on the table.
async function ch1Kitchen() {
  setBg(CH1_ART.kitchen);
  const man = 730; // a smaller room than the hall: everybody is nearer
  const nam = pictureActor("thimnam2", 386, { baseY: 935, pose: "ladle", man, flip: true });
  addProp("prop_kitchen_pot.png", 940); // the front of the pot, over her ladle
  const lai = pictureActor("lai2", 735, { baseY: 1030, pose: "greens", man, flip: true });
  const dong = ch1Actor("dong", 1795, { baseY: 1050, pose: "pockets", man });
  await dong.rig.ready;
  const talked = talkedTo();
  let check = async () => {};
  const spots = [];
  const talk = (a, who, fn) => spots.push(talkSpot(a, async () => {
    await fn();
    await check();
  }, undefined, () => talked.has(who)));
  talk(lai, "lai", async () => {
    await say(talked.has("lai") ? SCRIPT1.laiAgain : SCRIPT1.lai);
    talked.add("lai");
    if (!state.flags.lampPressed && (await choose([UI.askLamp, UI.letHerBe])) === 0) {
      await say(SCRIPT1.laiLamp);
      state.flags.lampPressed = true;
    }
  });
  talk(nam, "thimnam", async () => {
    await say(talked.has("thimnam") ? SCRIPT1.thimnamAgain : SCRIPT1.thimnam);
    talked.add("thimnam");
  });
  spots.push(spotThen(() => check(), 1455, 662, 150, 72, showLedger, () => !!state.flags.ledgerSeen, UI.toLedger));
  check = villaMenu("kitchen", [], spots);
  await wait(500);
  await say(SCRIPT1.kitchenIntro);
}

// 1.6 — Uncle Tư has come by and waits in the parlour.
async function ch1Parlour() {
  parlourBg();
  const talked = talkedTo();
  const tu = pictureActor("tu2", 1250, { baseY: 1070, pose: "stand" }); // in front of the dining table, clear of the open French doors
  ch1Actor("dong", 740, { baseY: 1060, pose: "pockets" });
  await tu.rig.ready;
  let check = async () => {};
  const spots = [
    talkSpot(tu, async () => {
      const letterNow = has("letter") && !state.flags.tuLetter;
      if (!talked.has("tu")) await say(SCRIPT1.tu);
      else if (!letterNow) await say(SCRIPT1.tuAgain);
      if (letterNow) {
        state.flags.tuLetter = true; // he sees the blackmail letter in Đông's hand
        await say(SCRIPT1.tuLetter);
      }
      talked.add("tu");
      await check();
    }, undefined, () => talked.has("tu") && (!!state.flags.tuLetter || !has("letter"))), // no ✓ while there is a letter to show him
  ];
  check = villaMenu("parlour", [], spots);
  await wait(500);
  await say(SCRIPT1.parlourIntro);
}

// 1.7 — the back garden: the kitchen door, the study window with the footprints below it, the well.
async function ch1Garden() {
  setBg(CH1_ART.garden); // the unbroken web and the footprints are painted in the picture
  // Đông on the left, Vasseur on the right, as at the Bót, before the bare wall between the window and the kitchen: nothing to find is hidden.
  ch1Actor("dong", 1200, { baseY: 1055, pose: "pockets", man: 545 });
  const vasseur = ch1Actor("vasseur", 1420, { baseY: 1048, pose: "behind", man: 545 });
  await vasseur.rig.ready;
  let check = async () => {};
  const after = () => check();
  const look = (img, key, box, lines, flag) => () =>
    closeUp({
      img,
      spots: [[key, ...box, async () => {
        await say(lines);
        if (flag) state.flags[flag] = true;
      }]],
    });
  const seen = (state.flags.seen ||= new Set());
  const spots = [
    spotThen(after, 1626, 449, 190, 412, async () => {
      await say(SCRIPT1.kitchenDoor);
      state.flags.kitchenDoorSeen = true;
    }, () => !!state.flags.kitchenDoorSeen),
    spotThen(after, 818, 400, 190, 315, look("cu_sidewindow.jpg", "web", [918, 234, 380, 494], SCRIPT1.web), () => seen.has("web"), UI.lookWindow),
    spotThen(after, 830, 836, 156, 84, look("cu_prints.jpg", "prints", [760, 200, 400, 760], SCRIPT1.prints), () => seen.has("prints"), UI.lookPrints),
    spotThen(after, 330, 530, 290, 355, look("cu_well.jpg", "well", [600, 625, 440, 150], SCRIPT1.well, "wellSeen"), () => seen.has("well"), UI.lookWell),
    talkSpot(vasseur, async () => {
      await say(seen.has("vasseurGarden") ? SCRIPT.heard : SCRIPT1.vasseurGarden);
      seen.add("vasseurGarden");
    }, undefined, () => seen.has("vasseurGarden")),
  ];
  check = villaMenu("garden", [], spots);
  await wait(500);
  await say(SCRIPT1.gardenIntro);
}

// Khiêm's key ring: clockwise from the long round-bowed godown key, a square, an oval, a triangle and a
// round bow, and the domed brass stud of his belt facing us. Drawn here so the order is exact.
function showKeyRing() {
  return paperView("keyring-view", (box) => () => {
    box.querySelector("svg")?.remove();
    box.insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 900 640" width="900" height="640">${keyRingArt(["square", "oval", "triangle", "round"], (vi, en) => (state.lang === "vi" ? vi : en))}</svg>`); // sheets_ch3.js
  });
}

// The household account book on the kitchen table. The pages are lettered here; the stub keeps the
// right-hand end of a cut line of figures, with half of a looped 8 at the cut.
async function showLedger() {
  let turned = false;
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 1920 1080");
  svg.setAttribute("class", "doc-writing ledger-writing");
  const line = (n) => 215 + 35 * n - 7;
  const draw = () => {
    const L = (vi, en) => (state.lang === "vi" ? vi : en);
    const tx = (x, n, text, hand = "clerk", size = 26, extra = "") => `<text class="hand-${hand}" x="${x}" y="${line(n)}" font-size="${size}" ${extra}>${text}</text>`;
    const pencil = 'style="fill:#6d6a66"';
    const right = 'text-anchor="end"';
    // the stub: what is left of the cut leaf
    let s = `<clipPath id="cut"><rect x="830" y="0" width="125" height="1080"/></clipPath>
      <g clip-path="url(#cut)">${tx(830, 6, "8", "clerk", 34, 'text-anchor="middle"')}${tx(854, 6, "· 0$45", "clerk", 26)}${tx(848, 7, "1$10", "clerk", 24)}${tx(848, 8, "0$35", "clerk", 24)}</g>`;
    if (!turned) {
      s += tx(525, 2, L("Sổ chi tiêu trong nhà", "Household accounts"), "clerk", 30) + tx(525, 4, L("Tháng 9 – 1930", "September 1930"), "clerk", 26);
      s += tx(1180, 3, L("BIÊN NHẬN", "RECEIPT"), "print", 30) +
        tx(1095, 6, L("Đã nhận tiền mặt 3$00,", "Received in cash 3$00,")) +
        tx(1095, 7, L("tiền chợ tuần này còn dư.", "left over from the week's market.")) +
        tx(1300, 10, L("Người nhận,", "Received by,")) +
        sign("father_receipt_28aug", 1230, line(10) + 12, 250, 120); // his own hand, as on the leaf that was cut out
    } else {
      s += tx(525, 1, L("Tiền chợ — 15/9", "Market — 15/9"), "clerk", 28);
      [["Rau muống", "Water greens", "0$15"], ["Cá lóc", "Snakehead fish", "0$80"], ["Thịt ba rọi", "Pork belly", "0$65"], ["Nước đá", "Ice", "0$10"], ["Nước mắm", "Fish sauce", "0$30"]]
        .forEach(([vi, en, sum], i) => (s += tx(525, 3 + i * 2, L(vi, en)) + tx(800, 3 + i * 2, sum, "clerk", 26, right)));
      s += tx(525, 14, L("Cộng", "Total")) + tx(800, 14, "2$00", "clerk", 28, right) +
        `<path d="M730 ${line(14) + 9} H805 M730 ${line(14) + 16} H805" stroke="#2f2117" stroke-width="3" fill="none"/>`;
      s += tx(1095, 1, L("Đồ vải — Lài", "Linen — Lài"), "lam", 28);
      [["Khăn bàn, 3 tấm", "3 tablecloths", "4$50"], ["Khăn lau, 12 cái", "12 cloths", "2$40"], ["Giặt ủi", "Laundry", "3$00"]]
        .forEach(([vi, en, sum], i) => (s += tx(1095, 3 + i * 2, L(vi, en), "lam") + tx(1440, 3 + i * 2, sum, "lam", 26, right)));
      s += tx(1095, 10, L("Đồ kho — Khiêm", "Stores — Khiêm"), "loi", 28);
      [["Gạo, 50 ký", "Rice, 50 kg", "6$00"], ["Dầu lửa, 2 thùng", "Lamp oil, 2 tins", "7$20"], ["Củi", "Firewood", "4$00"]]
        .forEach(([vi, en, sum], i) => (s += tx(1095, 12 + i * 2, L(vi, en), "loi") + tx(1440, 12 + i * 2, sum, "loi", 26, right)));
      for (const n of [3, 5, 14]) s += tx(1456, n, "?", "father", 34, pencil) + `<ellipse cx="1410" cy="${line(n) - 9}" rx="46" ry="21" fill="none" stroke="#6d6a66" stroke-width="3"/>`;
      s += tx(1095, 18, L("Hạn thứ Hai phải bù cho đủ,", "Make good by Monday"), "father", 26, pencil) + tx(1095, 19, L("bằng không thì nghỉ.", "or leave."), "father", 26, pencil);
    }
    svg.innerHTML = s;
  };
  await closeUp({
    img: "cu_ledger.jpg",
    buttons: [[UI.turnLeaf, async () => {
      turned = !turned;
      draw();
      if (turned && !state.flags.ledgerSeen) {
        state.flags.ledgerSeen = true;
        await say(SCRIPT1.ledger);
      }
    }]],
    onOpen: (view) => {
      view.appendChild(svg);
      const prev = state.rerender;
      state.rerender = () => {
        prev();
        draw();
      };
      draw();
    },
  });
}

/* ---------------- 1.8: the evening board ---------------- */

async function ch1Board() {
  parlourBg();
  $("#stage").classList.add("dialog-top");
  ch1Actor("dong", 900, { baseY: 1060, pose: "folded" });
  ch1Actor("vasseur", 1450, { baseY: 1045, pose: "behind" });
  await wait(500);
  await say(SCRIPT1.boardIntro);
  await runBoard();
  await say(SCRIPT1.boardEnd);
  state.flags.boardDone = true;
  fadeTo(ch1Cross);
}

function runBoard() {
  return new Promise((resolve) => {
    const stage = $("#stage");
    stage.classList.replace("dialog-top", "dialog-cg");
    const root = el("div", "board", $("#world"));
    const X0 = 290, COL = 122, LANE = 60;
    const ROWS = { self: 190, seen: 468 };
    const at = (time) => BOARD_TIMES.indexOf(time);
    const placed = new Map(); // id -> card
    const turned = new Set();
    let sel = null, start = null, phase = "place";

    const box = (cls, x, y, w, h, text = "") => {
      const d = el("div", cls, root);
      Object.assign(d.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
      d.textContent = text;
      return d;
    };
    // cards in one row never cover each other: each takes the first lane that is free for its span
    const lanes = () => {
      const out = new Map();
      for (const row of Object.keys(ROWS)) {
        const ends = [];
        BOARD_CARDS.filter((c) => c.row === row && placed.has(c.id)).sort((a, b) => at(a.from) - at(b.from)).forEach((c) => {
          let lane = ends.findIndex((e) => e < at(c.from));
          if (lane < 0) lane = ends.length;
          ends[lane] = at(c.to || c.from);
          out.set(c.id, lane);
        });
      }
      return out;
    };
    const busy = () => state.inDialog || !$("#modal").hidden;

    const cell = async (row, i) => {
      if (busy() || phase !== "place" || !sel) return;
      const wrong = async () => {
        start = null;
        await say(sel.src); // the statement is opened again
        draw();
      };
      if (row !== sel.row) return wrong();
      if (start == null) {
        if (i !== at(sel.from)) return wrong();
        if (sel.to) start = i;
        else placed.set(sel.id, sel), (sel = null);
      } else {
        if (i !== at(sel.to)) return wrong();
        placed.set(sel.id, sel);
        sel = start = null;
      }
      if (placed.size === BOARD_CARDS.length) phase = "fall";
      draw();
    };
    const fall = async (i) => {
      if (busy() || phase !== "fall") return;
      if (BOARD_TIMES[i] !== "7:05") return say(SCRIPT1.boardFallWrong);
      phase = "turn";
      draw();
    };
    const finish = async () => {
      if (busy() || phase !== "turn") return;
      // only what somebody else saw at five past seven: the ice boy with the cook, the cook with the butler
      if (turned.size !== 2 || !turned.has("ice") || !turned.has("kitchen")) {
        turned.clear();
        await say(SCRIPT1.boardTurnWrong);
        return draw();
      }
      phase = "done";
      draw();
      await wait(1400);
      root.remove();
      state.rerender = outer;
      stage.classList.replace("dialog-cg", "dialog-top");
      resolve();
    };

    const draw = () => {
      root.innerHTML = "";
      root.classList.toggle("falling", phase === "fall");
      box("board-title", 0, 18, 1920, 50, t(UI.boardTitle));
      // while placing, one line under the title; then the three steps, spelt out under the board
      if (phase === "place") box("board-help", 0, 72, 1920, 36, t(!sel ? UI.boardPick : start == null ? UI.boardStart : UI.boardEnd));
      else if (phase !== "done") {
        const guide = box("board-guide", 260, 716, 1400, 132);
        [UI.boardPlaced, UI.boardFall, UI.boardTurn].forEach((step, i) => {
          const at = phase === "fall" ? 1 : 2;
          el("p", i < at ? "did" : i === at ? "now" : "", guide).textContent = (i < at ? "✓ " : "") + t(step);
        });
      }
      BOARD_TIMES.forEach((time, i) => {
        const h = box("board-time" + (phase === "fall" ? " live" : ""), X0 + i * COL + 2, 120, COL - 4, 52, time);
        h.onclick = () => fall(i);
      });
      for (const [row, y] of Object.entries(ROWS)) {
        const height = (row === "self" ? 4 : 3) * LANE + 12;
        box("board-label", 30, y, 250, height, t(row === "self" ? UI.rowSelf : UI.rowSeen));
        BOARD_TIMES.forEach((_, i) => {
          const c = box("board-cell" + (sel && start === i && row === sel.row ? " start" : ""), X0 + i * COL + 2, y, COL - 4, height);
          // choosing the time of the fall, the whole column counts, not only the time at its head
          c.onclick = () => (phase === "fall" ? fall(i) : cell(row, i));
        });
      }
      box("board-margin", 30, 664, 1860, 40, t(UI.boardMargin));
      const lane = lanes();
      for (const c of placed.values()) {
        const span = at(c.to || c.from) - at(c.from) + 1;
        const d = box(`board-card placed ${c.row}` + (turned.has(c.id) ? " turned" : ""), X0 + at(c.from) * COL + 3, ROWS[c.row] + 6 + lane.get(c.id) * LANE, span * COL - 6, LANE - 6, t(c.name));
        if (phase === "turn") {
          d.classList.add("live");
          if (at(c.from) <= at("7:05") && at("7:05") <= at(c.to || c.from)) d.classList.add("crossed"); // under the red line
          d.onclick = () => {
            if (busy()) return;
            turned.has(c.id) ? turned.delete(c.id) : turned.add(c.id);
            draw();
          };
        }
      }
      if (phase === "turn" || phase === "done") box("board-fall", X0 + at("7:05") * COL + COL / 2 - 3, 172, 6, 486);
      BOARD_CARDS.forEach((c, i) => {
        if (placed.has(c.id)) return;
        const d = box("board-card live" + (sel === c ? " sel" : ""), 80 + (i % 5) * 358, 726 + Math.floor(i / 5) * 104, 340, 88, t(c.name));
        d.onclick = () => {
          if (busy()) return;
          sel = c;
          start = null;
          draw();
        };
      });
      if (phase === "turn") {
        const b = el("button", "paper-btn board-done", root);
        b.textContent = t(UI.boardDone);
        b.onclick = finish;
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

/* ---------------- 1.9: cross-examination ---------------- */

// Four checkpoints in order (the third has a second half). Each wants one exact set of evidence.
// Every miss raises the gauge; four misses end it (ch1BadEnd). Hints come only from the Hint button.
async function ch1Cross() {
  parlourBg();
  // The two witnesses on the left (clear of the portrait), Đông questioning them, Vasseur behind
  // him on the right.
  ch1Actor("khiem", 540, { baseY: 1010, pose: "butler" });
  ch1Actor("lai", 790, { baseY: 1015, pose: "nervous" });
  ch1Actor("dong", 1140, { baseY: 1050, pose: "folded" });
  ch1Actor("vasseur", 1520, { baseY: 1030, pose: "folded" });
  state.pressure = 0;

  const head = el("div", "testimony-head");
  const gauge = el("div", "");
  gauge.id = "gauge";
  el("img", "", gauge).src = A("ui_gauge_empty.png");
  const full = el("img", "full", gauge);
  full.src = A("ui_gauge_full.png");
  const gLabel = el("div", "label", gauge);
  const setGauge = () => (full.style.clipPath = `inset(${100 - state.pressure * 25}% 0 0 0)`);
  setGauge();
  const bar = el("div", "tm-bar");
  const presentBtn = el("button", "paper-btn", bar);
  bar.hidden = true;
  let told = 0; // hints already given on this checkpoint
  const writeHint = hintButton(bar, async () => {
    bar.hidden = true;
    const [ask1, look, proof] = current.hints;
    const holds = has(...current.answer) && (!current.tested || state.flags.lockTested);
    await say(!holds ? SCRIPT1.hintNoProof : told ? proof : [...ask1, ...look]);
    told += 1;
    show();
  });

  let current = null, number = 0, ask = null, views = null;
  const show = () => {
    lastSpeaker = null;
    turnForLine(current);
    showLine(current, true);
    $("#next").classList.add("hide");
    bar.hidden = false;
  };
  const outer = state.rerender;
  state.rerender = () => {
    outer?.();
    head.textContent = `${t(UI.testimonyCh1)}  ·  ${number}/4`;
    gLabel.textContent = t(UI.pressure);
    presentBtn.textContent = t(UI.present);
    writeHint();
    if (!bar.hidden) show();
  };
  // a line may bring pictures with it (the two keyhole views)
  state.lineHook = (line) => {
    views?.remove();
    views = null;
    if (line.show) {
      views = el("div", "shown-views", $("#world"));
      line.show.forEach((f) => (el("img", "", views).src = A(f)));
    }
  };
  presentBtn.onclick = () => ask?.();

  head.hidden = true; // no empty counter while the guide is up
  gLabel.textContent = t(UI.pressure);
  await say(SCRIPT1.crossGuide); // how to answer, told once, like the walking hint in the Prologue
  head.hidden = false;
  for (const point of SCRIPT1.checkpoints) {
    current = point;
    if (!point.follow) number += 1;
    state.rerender();
    told = 0;
    await new Promise((done) => {
      ask = async () => {
        if (bar.hidden) return;
        bar.hidden = true;
        const ids = await openCaseFile(UI.pickMany, { multi: true });
        if (!ids) return show();
        await stamp("objection");
        const right = ids.length === point.answer.length && point.answer.every((a) => ids.includes(a));
        const untested = point.tested && !state.flags.lockTested;
        if (right && !untested) {
          await stamp("contradiction");
          await say(point.solve);
          views?.remove();
          return done();
        }
        await say(right ? SCRIPT1.lockUntested : point.wrong);
        state.pressure += 1;
        setGauge();
        if (state.pressure >= 4) {
          await say(SCRIPT1.fail);
          return fadeTo(ch1BadEnd);
        }
        show();
      };
      show();
    });
  }
  fadeTo(ch1Ending);
}

// Bad ending of Chapter 1: back in the interrogation room, the third night without sleep.
async function ch1BadEnd() {
  $("#btn-case").hidden = true;
  ch1RoomCast();
  const black = el("div", "blackout", $("#world"));
  black.style.zIndex = 5000; // over the actors, whose depth is their stage y
  state.lineHook = (line) => line.fx === "black" && black.classList.add("on");
  await wait(700);
  await say(knownLines(SCRIPT1.badEnd));
  fadeTo(ch1BadCard);
}
function ch1BadCard() {
  badEndCard({ bg: CH1_ART.room, cls: "bars", title: SCRIPT1.badTitle, line: SCRIPT1.badLine, ...(studyProof() ? { retry: ch1Cross } : { retry: ch1Study, retryLabel: UI.badRetryStudy }) });
}

/* ---------------- 1.10 ---------------- */

// The parlour, the study sealed across the hall: everyone goes about tidying up.
async function ch1Ending() {
  parlourBg();
  const nam = ch1Actor("thimnam", 520, { baseY: 1000, pose: "cloth", flip: true });
  const lai = ch1Actor("lai", 800, { baseY: 1040, pose: "nervous", flip: true });
  const dong = ch1Actor("dong", 1110, { baseY: 1060, pose: "folded" });
  ch1Actor("vasseur", 1380, { baseY: 1045, pose: "behind" });
  const khiem = ch1Actor("khiem", 1690, { baseY: 935, pose: "butler", flip: true }); // at the garden doors
  [nam, lai, khiem].forEach((a) => (a.noTurn = true));
  state.lineHook = (line) => line === SCRIPT1.ending[1] && dong.rig.setPose("envelope");
  await wait(700);
  await say(knownLines(SCRIPT1.ending));
  const missed = FOR_LATER.filter((id) => !has(id));
  if (missed.length) state.flags = { ...state.flags, missed, ch1: { evidence: [...state.evidence], flags: state.flags } };
  await wait(600);
  fadeTo(ch1End);
}

function ch1End() {
  $("#bg").src = A("card_chapter.jpg");
  $("#btn-case").hidden = true;
  const box = el("div", "card-text");
  const kick = el("div", "kicker", box);
  const h2 = el("h2", "", box);
  const nxt = el("div", "hint", box);
  const menu = el("div", "title-menu");
  menu.style.bottom = "260px";
  const on = el("button", "paper-btn", menu);
  const back = el("button", "paper-btn", menu);
  on.onclick = () => fadeTo(ch2Card);
  state.rerender = () => {
    on.textContent = t(UI.continueCh2);
    kick.textContent = t(UI.endCh1Kicker);
    h2.textContent = t(UI.toBeContinued);
    nxt.textContent = t(UI.nextChapter2);
    back.textContent = t(UI.backToTitle);
  };
  state.rerender();
  back.onclick = () => fadeTo(titleScreen);
}
