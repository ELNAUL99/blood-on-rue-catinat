// Chapter 1 — "Death in a Locked Room" (game-script-full.md §1.1–1.10). Loaded after game.js and
// reuses its helpers (say, addHotspot, openCaseFile, stamp, fadeTo …). Text is in strings_ch1.js.
//
// The Chapter 1 art is drawn full-bleed at 16:9 (no paper margin), so it fills the stage as it is
// and every coordinate here is a stage pixel (addHotspot with stage: true).

const CH1_ART = {
  study: "bg_v_study.jpg",
  studyNight: "bg_v_study_night.jpg",
  corridor: "bg_v_corridor.jpg",
  garden: "bg_v_garden.jpg",
  dining: "bg_v_dining.jpg",
  parlour: "bg_v_parlour.jpg",
  gate: "bg_v_gate.jpg",
  room: "bg_bot_room.jpg",
  desk: "bg_bot_desk.jpg",
  arrival: "cg_1_arrival.jpg",
  argument: "cg_1_argument.jpg",
};
// Pictures still being drawn fall back to the nearest one we have (with a tint), so the chapter
// always plays.
const CH1_FALLBACK = {
  "bg_v_study_night.jpg": ["bg_v_study.jpg", "brightness(.5) sepia(.35)"],
  "bg_v_parlour.jpg": ["bg_v_dining.jpg", ""],
  "cg_1_arrival.jpg": ["bg_v_study_night.jpg", ""],
  "cg_1_argument.jpg": ["bg_v_dining.jpg", ""],
};
function setBg(file) {
  const bg = $("#bg");
  bg.onerror = () => {
    const [next, filter] = CH1_FALLBACK[bg.dataset.want] || ["card_chapter.jpg", ""];
    if (bg.dataset.want === "card_chapter.jpg") return (bg.onerror = null);
    bg.dataset.want = next;
    if (filter) bg.style.filter = filter;
    bg.src = A(next);
  };
  bg.dataset.want = file;
  bg.src = A(file);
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

// A column of paper buttons, top right (travel between rooms, "reconstruct" …).
function sceneMenu(items) {
  const bar = el("div", "scene-btn");
  const btns = items.map(([label, fn]) => {
    const b = el("button", "paper-btn", bar);
    b.onclick = () => !state.inDialog && $("#modal").hidden && fn();
    b.refresh = () => (b.textContent = t(label));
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

// Cross-examination, as in the Prologue's testimony(): step through statements, Press or Present.
// A statement is solved by presenting any id in its `answer`, or (tutorial) by pressing when
// `pressSolves` is set. Four wrong presentations fill the gauge and restart from the first statement.
function crossExam({ title, statements, intro, wrong, fail, presentEmpty }) {
  return new Promise(async (resolve) => {
    state.pressure = 0;
    const solved = new Set();
    const need = statements.filter((s) => s.answer || s.pressSolves).length;
    let idx = 0;
    let busy = false;

    const head = el("div", "testimony-head");
    const gauge = el("div", "");
    gauge.id = "gauge";
    el("img", "", gauge).src = A("ui_gauge_empty.png");
    const gFull = el("img", "full", gauge);
    gFull.src = A("ui_gauge_full.png");
    const gLabel = el("div", "label", gauge);
    const setGauge = () => (gFull.style.clipPath = `inset(${100 - state.pressure * 25}% 0 0 0)`);
    setGauge();
    const bar = el("div", "tm-bar");
    const prevBtn = el("button", "paper-btn tm-arrow", bar, "◀");
    const pressBtn = el("button", "paper-btn", bar);
    const presentBtn = el("button", "paper-btn", bar);
    const nextBtn = el("button", "paper-btn tm-arrow", bar, "▶");
    const count = el("div", "tm-count");
    if (statements.length < 2) prevBtn.hidden = nextBtn.hidden = true;
    bar.hidden = true;

    const show = () => {
      const s = statements[idx];
      lastSpeaker = null;
      turnForLine(s); // the others look at whoever is testifying
      showLine({ who: s.who, face: s.face, vi: s.vi, en: s.en }, true);
      $("#next").classList.add("hide");
      count.textContent = `${idx + 1} / ${statements.length}` + (solved.has(idx) ? "  " + t(UI.solved) : "");
      count.classList.toggle("done", solved.has(idx));
      bar.hidden = false;
    };
    const outer = state.rerender;
    state.rerender = () => {
      if (outer) outer();
      head.textContent = `${t(title)}  ·  ${solved.size}/${need}`;
      gLabel.textContent = t(UI.pressure);
      pressBtn.textContent = t(UI.press);
      presentBtn.textContent = t(UI.present);
      if (!bar.hidden) show();
    };
    state.rerender();

    const finish = () => {
      [head, gauge, bar, count].forEach((n) => n.remove());
      state.rerender = outer;
      resolve();
    };
    const solve = async (s) => {
      if (!s.pressSolves) await stamp("contradiction");
      await say(s.solve);
      solved.add(idx);
      state.rerender();
      if (solved.size === need) return finish();
      do idx = (idx + 1) % statements.length; while (solved.has(idx) && solved.size < statements.length);
      show();
    };
    const run = async (fn) => {
      if (busy) return;
      busy = true;
      bar.hidden = true;
      await fn();
      busy = false;
    };
    const step = (d) => run(async () => {
      idx = (idx + statements.length + d) % statements.length;
      show();
    });
    prevBtn.onclick = () => step(-1);
    nextBtn.onclick = () => step(1);
    pressBtn.onclick = () => run(async () => {
      const s = statements[idx];
      await say(s.press);
      if (s.pressSolves && !solved.has(idx)) return solve(s);
      show();
    });
    presentBtn.onclick = () => run(async () => {
      if (presentEmpty && !state.evidence.length) {
        await say(presentEmpty);
        state.pressure += 1;
        setGauge();
        return show();
      }
      const id = await openCaseFile(true);
      if (!id) return show();
      const s = statements[idx];
      await stamp("objection");
      if (s.answer && s.answer.includes(id) && !solved.has(idx)) return solve(s);
      state.pressure += 1;
      setGauge();
      await say(wrong);
      if (state.pressure >= 4) {
        await say(fail);
        state.pressure = 0;
        setGauge();
        idx = 0;
      }
      show();
    });

    if (intro) await say(intro);
    show();
  });
}

/* ---------------- scenes ---------------- */

function ch1Card() {
  $("#bg").src = A("card_chapter.jpg");
  $("#btn-case").hidden = true;
  // A fresh case file: the Prologue's clues belong to the cat case.
  state.evidence = [];
  state.flags = {};
  state.pressure = 0;
  for (const f of Object.values(CH1_ART)) new Image().src = A(f); // no blank frame on a cut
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

// 1.1 — 19:40, the study: Vasseur bursts in, Đông kneeling by his father.
async function ch1Arrival() {
  setBg(CH1_ART.arrival);
  $("#stage").classList.add("dialog-cg");
  // No rain overlay here: this is indoors (the rain shows through the window in the picture).
  await wait(900);
  await say(SCRIPT1.open);
  await wait(400);
  fadeTo(ch1Room);
}

// 1.2 — the interrogation room. Tutorial: no evidence yet, so the right move is Press.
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

async function ch1Room() {
  ch1RoomCast();
  await wait(500);
  await say(SCRIPT1.room);
  await crossExam({
    title: UI.interrogation,
    statements: [{ ...SCRIPT1.room[1], pressSolves: true, press: SCRIPT1.roomPress, solve: [] }],
    intro: SCRIPT1.roomHint,
    wrong: SCRIPT1.roomPresent,
    fail: SCRIPT1.fail,
    presentEmpty: SCRIPT1.roomPresent,
  });
  fadeTo(ch1Dinner);
}

// 1.3 — flashback, 18:00: the dinner. Sepia, the one choice, and Đông walks out either way.
async function ch1Dinner() {
  setBg(CH1_ART.dining);
  $("#bg").style.filter = "sepia(.45) brightness(.92)";
  $("#stage").classList.add("dialog-top");
  const tint = (a) => (a.style.filter = "sepia(.35)");
  const cast = [
    ch1Actor("khiem", 250, { baseY: 1000, pose: "butler" }),
    ch1Actor("lai", 560, { baseY: 1010, pose: "dish" }), // serving
    // Father is never mirrored (watch in his LEFT pocket) and is drawn facing left, so Đông stands
    // on his left, facing him.
    ch1Actor("dong", 1020, { baseY: 1045, pose: "fists" }), // standing up to his father
    ch1Actor("father", 1500, { baseY: 1030, pose: "behind" }), // the patriarch lecturing his son
  ];
  cast.forEach(tint);
  await wait(600);
  await say(SCRIPT1.dinner);
  const pick = await choose(SCRIPT1.dinnerChoices);
  await say(pick === 0 ? SCRIPT1.dinnerA : SCRIPT1.dinnerB);
  state.flags.dinnerChoice = pick;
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

// The walk-out and the return, as a short cutscene over still pictures.
async function ch1AfterDinner() {
  $("#stage").classList.add("dialog-cg");
  $("#bg").style.filter = "sepia(.45) brightness(.92)";
  const rain = el("div", "rain", $("#world"));
  rain.hidden = true;
  state.lineHook = (line) => {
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

// 1.4 — the front desk, next morning: Uncle Tư pays the bail and slips Đông the file.
async function ch1Desk() {
  setBg(CH1_ART.desk);
  $("#stage").classList.add("dialog-top");
  $("#btn-case").hidden = false;
  // Đông is here too: both men are talking to him.
  ch1Actor("tu", 640, { baseY: 1040 });
  ch1Actor("dong", 1010, { baseY: 1045, pose: "folded", face: "sad" });
  ch1Actor("vasseur", 1450, { baseY: 1030, pose: "behind" });
  await wait(600);
  await say(SCRIPT1.desk);
  fadeTo(ch1Study);
}

// 1.5 — the study, the morning after. Six things to find; then the corridor and the garden.
const STUDY_SPOTS = [
  // [key, x, y, w, h] in stage px on bg_v_study.jpg; the desk and floor items are the
  // prop_study_* layers (tools/build_study_props.py), so each box sits on its own object
  ["door", 214, 343, 280, 600],
  ["key2", 386, 930, 200, 124],
  ["sideDoor", 1114, 386, 230, 370],
  ["window", 1543, 86, 370, 360], // the room buttons sit over the lower half
  ["tea", 1034, 746, 74, 66],
  ["ash", 1108, 746, 96, 58],
  ["watch", 1210, 746, 84, 62],
  ["letter", 1340, 746, 122, 58],
  ["drawer", 1300, 804, 180, 54],
];
// What lies in the room for the eye to find. The desk things sit behind anyone walking in front of
// the desk; the key lies out on the floor.
const STUDY_PROPS = { tea: 850, ash: 850, watch: 850, letter: 850, envelope: 860, key: 1040 };
const addStudyProps = () => Object.entries(STUDY_PROPS).forEach(([name, floorY]) => addProp(`prop_study_${name}.png`, floorY));
const STUDY_MAN = 500; // the study's doors are ~600 px tall at the front
const studyReady = () => has("watch", "letter", "key2", "tea", "scrap", "envelope", "footprints") && ["khiem", "lai", "thimnam"].every((k) => state.flags.talked?.has(k));

async function ch1Study() {
  setBg(CH1_ART.study);
  addStudyProps();
  $("#stage").classList.add("dialog-top");
  $("#btn-case").hidden = false;
  ch1Actor("dong", 790, { baseY: 1050, man: STUDY_MAN, pose: "pockets" });
  const spots = STUDY_SPOTS.map(([key, x, y, w, h]) =>
    addHotspot({ x, y, w, h, stage: true, onUse: async () => {
      await say(SCRIPT1.studySpots[key]);
      await checkReady();
    } })
  );
  let menu = null;
  let reconOffered = false;
  const buildMenu = () => {
    if (menu) menu.remove();
    const items = [[UI.toCorridor, () => fadeTo(ch1Corridor)], [UI.toParlour, () => fadeTo(ch1Parlour)], [UI.toGarden, () => fadeTo(ch1Garden)]];
    if (studyReady()) items.unshift([UI.reconstruct, () => fadeTo(ch1Recon)]);
    menu = sceneMenu(items);
  };
  const checkReady = async () => {
    if (studyReady() && !reconOffered) {
      reconOffered = true;
      await say(SCRIPT1.studyReady);
      buildMenu();
    }
  };
  buildMenu();
  state.rerender = () => {
    spots.forEach((s) => s.refresh());
    menu.refresh();
  };
  await wait(500);
  if (!state.flags.studyIntro) {
    state.flags.studyIntro = true;
    await say(SCRIPT1.studyIntro);
  } else if (studyReady()) {
    reconOffered = true;
    await say(SCRIPT1.studyReady);
  } else await say(SCRIPT1.studyMore);
}

// 1.6 — the kitchen corridor: Khiêm, Lài, Thím Năm; Uncle Tư comes by.
async function ch1Corridor() {
  setBg(CH1_ART.corridor);
  $("#stage").classList.add("dialog-top");
  const talked = (state.flags.talked ||= new Set());
  // Spread down the corridor's depth, clear of both walls, the study's side door and the tray table:
  // Khiêm at the front, Lài halfway, Thím Năm by the kitchen door at the far end.
  const khiem = ch1Actor("khiem", 760, { baseY: 1045, pose: "butler" });
  const lai = ch1Actor("lai", 1090, { baseY: 880, pose: "nervous" });
  const nam = ch1Actor("thimnam", 1190, { baseY: 715, pose: "cloth" });
  await Promise.all([khiem, lai, nam].map((a) => a.rig.ready));
  const talk = (a, key) =>
    talkSpot(a, async () => {
      await say(talked.has(key) ? SCRIPT1[key + "Again"] : SCRIPT1[key]);
      talked.add(key);
    });
  const spots = [
    talk(khiem, "khiem"),
    talk(lai, "lai"),
    talk(nam, "thimnam"),
    addHotspot({ x: 1400, y: 620, w: 310, h: 370, stage: true, onUse: () => say(SCRIPT1.table) }), // the tray table, right wall (legs too: the room buttons cover its top)
  ];
  const menu = sceneMenu([[UI.toStudy, () => fadeTo(ch1Study)], [UI.toParlour, () => fadeTo(ch1Parlour)], [UI.toGarden, () => fadeTo(ch1Garden)]]);
  state.rerender = () => {
    spots.forEach((s) => s.refresh());
    menu.refresh();
  };
  await wait(500);
  await say(SCRIPT1.corridorIntro);
}

// 1.7 — the back garden: the footprints under the eaves, the well.
// 1.6 — Uncle Tư has come by and waits in the parlour (script: "by phone or visit").
async function ch1Parlour() {
  setBg(CH1_ART.parlour);
  $("#stage").classList.add("dialog-top");
  const talked = (state.flags.talked ||= new Set());
  const tu = ch1Actor("tu", 1250, { baseY: 1070 }); // in front of the dining table, clear of the open French doors
  await tu.rig.ready;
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
    }),
  ];
  const menu = sceneMenu([[UI.toStudy, () => fadeTo(ch1Study)], [UI.toCorridor, () => fadeTo(ch1Corridor)], [UI.toGarden, () => fadeTo(ch1Garden)]]);
  state.rerender = () => {
    spots.forEach((s) => s.refresh());
    menu.refresh();
  };
  await wait(500);
  await say(SCRIPT1.parlourIntro);
}

async function ch1Garden() {
  setBg(CH1_ART.garden);
  addProp("prop_garden_prints.png", 870); // under the kitchen eaves
  $("#stage").classList.add("dialog-top");
  const vasseur = ch1Actor("vasseur", 800, { baseY: 1040, pose: "behind" }); // between the path and the well, clear of the room buttons
  await vasseur.rig.ready;
  const spots = [
    addHotspot({ x: 224, y: 866, w: 342, h: 208, stage: true, onUse: () => say(SCRIPT1.prints) }), // below the kitchen doorstep
    addHotspot({ x: 960, y: 390, w: 410, h: 490, stage: true, onUse: () => say(SCRIPT1.well) }),
    talkSpot(vasseur, () => say(SCRIPT1.vasseurGarden)),
  ];
  const menu = sceneMenu([[UI.toStudy, () => fadeTo(ch1Study)], [UI.toCorridor, () => fadeTo(ch1Corridor)], [UI.toParlour, () => fadeTo(ch1Parlour)]]);
  state.rerender = () => {
    spots.forEach((s) => s.refresh());
    menu.refresh();
  };
  await wait(500);
  await say(SCRIPT1.gardenIntro);
}

// 1.8 — reconstruction in the study: three questions, answered from the case file. No penalty.
async function ch1Recon() {
  setBg(CH1_ART.study);
  addStudyProps();
  $("#stage").classList.add("dialog-top");
  ch1Actor("dong", 790, { baseY: 1050, man: STUDY_MAN, pose: "pockets" });
  await wait(500);
  await say(SCRIPT1.reconIntro);
  const steps = [[UI.recon1, ["watch"], SCRIPT1.recon1], [UI.recon2, ["tea"], SCRIPT1.recon2], [UI.recon3, ["key2"], SCRIPT1.recon3]];
  for (const [prompt, answers, after] of steps) {
    for (;;) {
      const id = await openCaseFile(prompt);
      if (answers.includes(id)) break;
      await say(SCRIPT1.reconWrong);
    }
    await stamp("objection");
    await say(after);
  }
  await say(SCRIPT1.reconDone);
  fadeTo(ch1Cross);
}

// 1.9 — the parlour: four statements, four contradictions.
async function ch1Cross() {
  setBg(CH1_ART.parlour);
  ch1Actor("khiem", 330, { baseY: 1010, pose: "butler" });
  ch1Actor("lai", 640, { baseY: 1015, pose: "nervous" });
  ch1Actor("vasseur", 1450, { baseY: 1040, pose: "folded" });
  await wait(500);
  await crossExam({
    title: UI.testimonyCh1,
    statements: SCRIPT1.statements,
    intro: SCRIPT1.crossIntro,
    wrong: SCRIPT1.wrong,
    fail: SCRIPT1.fail,
  });
  await say(SCRIPT1.allSolved);
  await say(SCRIPT1.ending);
  fadeTo(ch1Envelope);
}

// 1.10 — that evening, alone in the study with the empty envelope.
async function ch1Envelope() {
  setBg(CH1_ART.studyNight);
  $("#stage").classList.add("dialog-top");
  $("#btn-case").hidden = true;
  const d = ch1Actor("dong", 1300, { baseY: 1050, face: "sad", man: STUDY_MAN, pose: "pockets" });
  $("#bg").addEventListener("load", () => (d.style.filter = $("#bg").style.filter ? "brightness(.6) sepia(.3)" : ""), { once: true });
  await wait(700);
  await say(SCRIPT1.endingStudy);
  await wait(500);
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
  const back = el("button", "paper-btn", menu);
  state.rerender = () => {
    kick.textContent = t(UI.endCh1Kicker);
    h2.textContent = t(UI.toBeContinued);
    nxt.textContent = t(UI.nextChapter2);
    back.textContent = t(UI.backToTitle);
  };
  state.rerender();
  back.onclick = () => fadeTo(titleScreen);
}
