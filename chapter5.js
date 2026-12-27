// Chapter 5 — "The First Trial" (game-script-full.md §5.0–5.5). Text is in strings_ch5.js, the papers and
// exhibits in sheets_ch5.js; explore, startCard and endCard are Chapter 2's, tapForm is Chapter 4's.

const CH5_ART = ["bg_c5_cell.jpg", "bg_c5_court.jpg", "fg_c5_table.png", "fg_c5_bench.png", "fg_c5_pdesk.png", "fg_c5_rail.png", "cu_c5_table.jpg", "cu_c5_bundle.jpg", "cu_c5_cloth.jpg", "ev_c5photo.jpg", "ev_c5shoes.jpg", "cg_5_khiem.jpg", "cg_5_gallery.jpg", "cg_5_tie.jpg", "bg_c5_steps.jpg", "cg_5_cafe.jpg", "cg_5_dawn.jpg", "bg_c5_cell_night.jpg"];
// What the court file holds from the start: everything the police took and Miss Vân filed.
const CH5_FILE = ["statements", "autopsy", "watch", "studykey", "scratch", "splinter", "window", "web", "tea", "footprints", "c4print", "c4notebook", "c2ledger", "c4seo", "c2signed", "c2kitchen", "c3note", "c3map", "c3bachin", "c3tally", "c3manifest"];

function ch5Card() {
  const { print, gaveBallBack, lampPressed } = state.flags;
  state.evidence = carried(CH5_FILE);
  state.flags = {
    ch2: true, ch3: true, ch4: true, ch5: true, wellSeen: true, hingeSeen: true, cornerSeen: true, boltSeen: true, lockTested: true,
    talked: new Set(["khiem", "lai", "thimnam", "tu"]), seen: new Set(["Lman", "Llog"]), print: print || WHOLE, ...carriedOver(),
    ...(gaveBallBack && { gaveBallBack }), ...(lampPressed && { lampPressed }),
  };
  state.pressure = 0;
  preload(CH5_ART);
  startCard(UI.chapter5, UI.chapter5Title, ch5Cell);
}

/* ---------------- 5.0: Khám Lớn ---------------- */

async function ch5Cell() {
  $("#btn-case").hidden = true;
  setBg("bg_c5_cell.jpg");
  const dong = pictureActor("dong2", 1500, { baseY: 1000, pose: "cell", tall: 620 });
  dong.noTurn = true; // he sits on the bunk, turned to the door
  const tu = actor("tu2", 650, { baseY: 1000, pose: "carrier", man: 800, flip: true });
  await wait(700);
  await say(SCRIPT5.cellIn);
  await say(SCRIPT5.cellTu);
  tu.classList.add("fade-out");
  await wait(700);
  tu.remove();
  const van = pictureActor("van", 640, { baseY: 1000, pose: "court", man: 800, flip: true });
  van.classList.add("fade-in");
  await wait(700);
  await say(SCRIPT5.cellVan);
  if (state.flags.gaveBallBack) await say(SCRIPT5.cellBall);
  fadeTo(ch5Files);
}

/* ---------------- the courtroom ---------------- */

// How tall Đông is at a depth in this room, for pictureActor's `man`.
const courtMan = (y) => (1.68 * (167 + (y - 745) * 0.695)) / (1 + (y - 1040) / 700);
const inCourt = (cid, x, baseY, pose, opts = {}) => actor(cid, x, { baseY, pose, man: courtMan(baseY), ...opts });
// The room with the people who are always in it: Đông behind the defence table, Miss Vân beside him; the judge
// and the prosecutor at their desks once the court sits. Witnesses stand behind the rail.
function courtroom({ sitting = true } = {}) {
  setBg("bg_c5_court.jpg");
  $("#stage").classList.add("court"); // the portrait goes into the dialogue box, clear of the people
  letters($("#world"), (L) => `<g fill="none" stroke="#5b3a1e" stroke-width="3.2" stroke-linecap="round"><path d="M960 279 V311 M940 287 H980 M949 313 H971 M940 287 L932 302 M940 287 L948 302 M980 287 L972 302 M980 287 L988 302"/><path d="M930 302 q10 9 20 0 Z M970 302 q10 9 20 0 Z" fill="#5b3a1e"/></g>` + signText(L("CÔNG LÝ", "JUSTICE"), 960, 331, 14, 0, "#5b3a1e"));
  for (const [name, z] of [["bench", 610], ["pdesk", 620], ["table", 900], ["rail", 1000]]) {
    const f = el("img", "stage-prop", $("#world"));
    f.src = A(`fg_c5_${name}.png`);
    f.style.cssText = `position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none;z-index:${z}`;
  }
  const cast = {
    dong: inCourt("dong2", 262, 872, "table", { flip: true }),
    van: inCourt("van", 452, 792, "court", { flip: true }),
  };
  cast.dong.noTurn = cast.van.noTurn = true; // both face the court
  if (sitting) {
    cast.bertrand = pictureActor("bertrand", 958, { baseY: 508, pose: "listen", tall: 168 });
    cast.bertrand.noTurn = true;
    cast.girard = pictureActor("girard", 1297, { baseY: 712, pose: "paper", tall: 318, flip: true });
  }
  return cast;
}
const RAIL5 = { seo: "smug", lai2: "book", khiem2: "rail" };
const witness5 = (cid, x = 1610, baseY = 940) => (cid === "lai" || cid === "thimnam" ? inCourt(cid, x, baseY, cid === "lai" ? "nervous" : "cloth") : inCourt(cid, x, baseY, RAIL5[cid]));

// A line may turn a person's pose: what they do while they say it. Afterwards they stand as before.
const POSE5 = { dong: "table", bertrand: "listen", girard: "paper", seo: "smug", khiem: "rail" };
function courtLine(cast) {
  return (line) => {
    if (line.flag) state.flags[line.flag] = true;
    for (const [who, a] of Object.entries(cast)) {
      if (!POSE5[who] || a.hidden) continue;
      let pose = POSE5[who];
      if (who === "seo" && state.flags.seoShaken) pose = "shaken";
      if (who === "girard" && state.flags.girardTaken) pose = "taken";
      if (line.who === who) {
        if (line.pose) pose = line.pose;
        else if (who === "bertrand") pose = "rule";
        else if (who === "girard" && line.lie) pose = "point";
        if (who === "seo" && line.pose === "shaken") state.flags.seoShaken = true;
      }
      if (a.pose !== pose) a.rig.setPose(pose);
    }
  };
}
// One phase of the trial. The bad ending sends the player back to the phase it was lost in.
async function phase5(fn, cast, opts) {
  state.flags.trialPhase = fn.name;
  $("#btn-case").hidden = false;
  await Promise.all(Object.values(cast).map((a) => a.rig.ready));
  await wait(600);
  await crossExam({ guide: [], fail: SCRIPT5.fail, badEnd: ch5BadEnd, onLine: courtLine(cast), ...opts });
}

// Before the hearing: the clerk's table, with the papers laid out for both sides.
const TABLE5 = [
  // key, sheet, x, y, width on the table, tilt
  ["t_minute", "c5minute", 190, 150, 430, -3], ["t_inventory", "c5inventory", 700, 140, 500, 2], ["t_card", "c5card", 1330, 160, 310, -4],
  ["t_garden", "c5garden", 150, 610, 560, 2], ["t_return", "c5return", 790, 590, 440, -2], ["t_court", "c5court", 1290, 600, 480, 3],
];
async function ch5Files() {
  const card = firstTime("court") && timeCard(SCRIPT5.filesCard);
  $("#btn-case").hidden = false;
  const cast = courtroom({ sitting: false });
  await (card || wait(600));
  const place = explore({ low: true, keys: [...TABLE5.map(([k]) => k), "van5"], done: SCRIPT5.filesDone, exits: [[UI.openSession, () => fadeTo(ch5Seo)]] });
  place.spot(TABLE5.map(([k]) => k), 506, 505, 148, 96, () => closeUp({
    img: "cu_c5_table.jpg",
    onOpen: (view) => TABLE5.forEach(([, sheet, x, y, w, rot]) => {
      const box = el("div", "laid", view), s = SHEET[sheet];
      Object.assign(box.style, { left: x + "px", top: y + "px", width: w + "px", height: (w * s.h) / s.w + "px", rotate: rot + "deg" });
      const art = sheetArt(sheet, box);
      onLang(() => art.write(), art);
    }),
    spots: TABLE5.map(([key, sheet, x, y, w]) => [key, x, y, w, (w * SHEET[sheet].h) / SHEET[sheet].w, () => showSheets({ sheet })]),
  }), UI.lookClerkTable);
  place.talk(cast.van, "van5", (again) => say(again ? SCRIPT5.filesVanAgain : SCRIPT5.filesVan));
  if (!place.seen.has("filesIn")) await say(SCRIPT5.filesIn);
  place.seen.add("filesIn");
  state.inDialog = false;
  await place.check();
}

/* ---------------- 5.1: Sẹo ---------------- */

async function ch5Seo() {
  state.flags.trialOpen = true;
  delete state.flags.seoShaken;
  const cast = courtroom();
  cast.seo = witness5("seo");
  await phase5(ch5Seo, cast, { title: UI.testimonySeo, guide: SCRIPT5.seoGuide, points: POINTS5_SEO, done: ch5Lai });
}

/* ---------------- 5.2: Lài ---------------- */

async function ch5Lai() {
  state.flags.seoBroken = true;
  const cast = courtroom();
  cast.lai = witness5("lai");
  const book = witness5("lai2");
  book.hidden = true;
  await phase5(ch5Lai, cast, {
    title: UI.testimonyLai, points: POINTS5_LAI, done: ch5Quay,
    points: [{
      ...POINTS5_LAI[0],
      before: async () => {
        await say(SCRIPT5.laiIn);
        await freeForm(motiveForm);
        await say(SCRIPT5.motiveDone);
      },
      after: async () => {
        await freeForm(fitForm);
        await say(SCRIPT5.photoGive);
      },
    }],
    onLine: (line) => {
      courtLine(cast)(line);
      if (line.swap !== "book") return;
      cast.lai.hidden = true;
      book.hidden = false;
    },
  });
}

// A form that costs nothing: a wrong answer is explained and it opens again. It has to be answered.
async function freeForm(form) {
  for (;;) {
    state.inDialog = false;
    const res = await form();
    if (res === true) return;
    if (res) await say(res);
  }
}

// Who had a reason to go in that evening, and who had nobody beside them.
const MOTIVES5 = [["linen", UI.motiveLinen, "lai"], ["stores", UI.motiveStores, "khiem"], ["quarrel", UI.motiveQuarrel, "dong"], ["ice", UI.motiveIce, "thimnam"]];
function motiveForm() {
  const on = {};
  let sel = null;
  return workSheet(UI.motiveTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const view = el("div", "form-row", body);
    const box = el("div", "motive5-sheet", view);
    const cards = el("div", "form-col", view);
    const people = el("div", "form-row", body);
    const write = () => {
      guide.textContent = t(UI.motiveGuide);
      box.innerHTML = "";
      sheetArt("c5kitchen", box);
      cards.innerHTML = people.innerHTML = "";
      for (const [key, text] of MOTIVES5) {
        const b = el("button", "paper-btn small pick" + (sel === key ? " on" : ""), cards);
        b.dataset.key = key;
        b.textContent = t(text) + (on[key] ? `  →  ${t(NAMES[on[key]])}` : "");
        b.onclick = () => ((sel = key), write());
      }
      for (const who of ["lai", "khiem", "thimnam", "dong"]) {
        const b = el("button", "face5", people);
        b.dataset.key = who;
        el("img", "", b).src = A(who === "dong" ? "dong_neutral.png" : `portrait_${who}.jpg`);
        el("span", "", b).textContent = t(NAMES[who]);
        b.onclick = () => {
          if (!sel) return;
          on[sel] = who;
          sel = null;
          write();
        };
      }
    };
    return { write, check: () => (MOTIVES5.some(([k]) => !on[k]) ? null : MOTIVES5.every(([k, , who]) => on[k] === who) || WRONG5.motive) };
  });
}

// The doctor's tracing against the torn photograph: turned and turned over until the border runs on.
function fitForm() {
  let quarter = 1, over = true;
  return workSheet(UI.fitTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const pic = el("div", "form-pic fit5", body);
    const row = el("div", "form-boxes", body);
    const a = el("button", "paper-btn small", row), b = el("button", "paper-btn small", row);
    const write = () => {
      guide.textContent = t(UI.fitGuide);
      a.textContent = t(UI.turnQuarter);
      b.textContent = t(UI.turnOver);
      // the tracing turns about the middle of its own square, over the gap
      pic.innerHTML = `<svg class="doc-sheet" viewBox="0 0 720 720">${SHEET.c5photo.draw()}<g transform="translate(659 659) rotate(${quarter * 90}) scale(${over ? -1 : 1} 1) translate(-659 -659)"><rect x="598" y="598" width="122" height="122" fill="#dfe8ee" opacity=".3"/>${cornerPiece('fill="#dfe8ee" fill-opacity=".62" stroke="#2f4a6b" stroke-width="3"')}<path d="M700 604 V700 H604" fill="none" stroke="#2f4a6b" stroke-width="2.4" stroke-dasharray="6 4"/>${fibre5("#2f4a6b")}</g></svg>`;
    };
    a.onclick = () => ((quarter = (quarter + 1) % 4), write());
    b.onclick = () => ((over = !over), write());
    return { write, check: () => (!over && !quarter) || WRONG5.fit };
  });
}

/* ---------------- 5.2a: the quay ---------------- */

async function ch5Quay() {
  const cast = courtroom();
  // three witnesses, one light: nobody is singled out
  cast.khiem = witness5("khiem2", 1500, 838);
  cast.lai = witness5("lai", 1640, 890);
  cast.thimnam = witness5("thimnam", 1800, 950);
  await phase5(ch5Quay, cast, { title: UI.testimonyQuay, guide: SCRIPT5.quayIn, points: POINTS5_QUAY, done: ch5Ut });
}

// Whose set is it? The tracing may be turned over and round; what it is compared with lies beside it.
const NAMES5 = ["map", "thimnam", "khiem", "bayghe", "lyvan", "dong", "lai"]; // an order that says nothing
const REFS5 = [
  [UI.refBreakfast, (L) => [900, 640, `<rect width="900" height="640" fill="#d8c9a3"/>` + keyRingArt(["square", "oval", "triangle", "round"], L, "k5")]],
  [UI.refStevedore, (L) => [900, 640, SHEET.mapring.draw(L)]],
  [UI.refSkipper, (L) => [900, 760, SHEET.bayring.draw(L)]],
  [UI.refShed, (L) => { const s = SHEET[["shore22", "shore2315"].find((k) => SHEET[k].draw(L).includes("DOUANE")) || "shore22"]; return [s.w, s.h, s.draw(L)]; }],
  [UI.refInventory, (L) => [1200, 760, SHEET.c5inventory.draw(L)]],
  [UI.refReturn, (L) => [1240, 720, SHEET.c5return.draw(L)]],
];
const svg5 = ([w, h, art]) => `<svg class="doc-sheet" viewBox="0 0 ${w} ${h}">${art}</svg>`;
let spin5 = 0;
function ringForm() {
  let over = false, turn = 0, ref = 0, look = 0, who = null;
  const names = NAMES5.map((_, i) => NAMES5[(i + spin5) % NAMES5.length]);
  spin5 += 3; // another order each time it is opened
  const LOOKS = [COURT_VIEW, { flip: true, zoom: 3.4, x: 540, y: 60 }, { flip: true, zoom: 4.6, x: 706, y: 288 }];
  return workSheet(UI.ringTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const row = el("div", "form-row ring5", body);
    const col = () => el("div", "ring5-col", row);
    const [c1, c2, c3] = [col(), col(), col()];
    const parts = [c1, c2, c3].map((c) => ({ head: el("div", "ring5-head", c), pic: el("div", "ring5-pic", c), bar: el("div", "form-boxes ring5-bar", c) }));
    const people = el("div", "form-boxes ring5-names", body);
    const btn = (bar, text, fn, on, key) => {
      const b = el("button", "paper-btn small pick" + (on ? " on" : ""), bar);
      b.textContent = t(text);
      if (key) b.dataset.key = key;
      b.onclick = () => (fn(), write());
    };
    const write = () => {
      const L = (vi, en) => (state.lang === "vi" ? vi : en);
      guide.textContent = t(UI.ringGuide);
      parts[0].head.textContent = t(UI.ringPrint);
      parts[1].head.textContent = t(UI.ringTrace);
      parts[2].head.textContent = t(REFS5[ref][0]);
      parts[0].pic.innerHTML = svg5([1200, 800, courtPhoto(LOOKS[look])]);
      parts[1].pic.innerHTML = svg5([600, 560, `<rect width="600" height="560" fill="#eceadd"/><g transform="translate(300 270) rotate(${turn}) translate(-300 -270)">${ringTracing(over)}</g>`]);
      parts[2].pic.innerHTML = svg5(REFS5[ref][1](L));
      parts.forEach((p) => (p.bar.innerHTML = ""));
      people.innerHTML = "";
      btn(parts[0].bar, UI.ringShed, () => (look = look === 1 ? 0 : 1), look === 1);
      btn(parts[0].bar, UI.ringBelt, () => (look = look === 2 ? 0 : 2), look === 2);
      btn(parts[1].bar, UI.turnQuarter, () => (turn = (turn + 30) % 360));
      btn(parts[1].bar, UI.turnOver, () => (over = !over), over, "over");
      btn(parts[2].bar, { vi: "◀", en: "◀" }, () => (ref = (ref + REFS5.length - 1) % REFS5.length));
      btn(parts[2].bar, { vi: "▶", en: "▶" }, () => (ref = (ref + 1) % REFS5.length));
      for (const id of names) btn(people, NAMES[id], () => (who = id), who === id, id);
    };
    return {
      write,
      check() {
        if (!who) return null;
        if (who === "khiem") return over || WRONG5.unflipped;
        if (who === "bayghe") return over ? WRONG5.overflipped : WRONG5.bayghe;
        return WRONG5[who === "map" ? "map" : who + "Ring"];
      },
    };
  });
}

// Someone of the household answers again. Free, and only Lài has more to say.
async function recallForm() {
  const pick = await choose([NAMES.khiem, NAMES.lai, NAMES.thimnam, UI.stepBack]);
  const who = ["khiem", "lai", "thimnam"][pick];
  if (!who) return;
  await say(SCRIPT5.recall[who]);
  if (who === "lai") state.flags.lampPressed = true; // the same words as in Chapter 1, now in the file
}

async function ch5Ut() {
  state.flags.trialPhase = "ch5Garden";
  const cast = courtroom();
  cast.khiem = witness5("khiem2", 1610, 900);
  cast.ut = inCourt("ut", 1235, 935, "court");
  await wait(700);
  state.lineHook = (line) => {
    courtLine(cast)(line);
    document.querySelector(".shown-views")?.remove();
    if (line.show) {
      const views = el("div", "shown-views", $("#world"));
      line.show.forEach((v) => viewArt(v, views));
    }
  };
  await say(SCRIPT5.utIn);
  await say(SCRIPT5.ut);
  state.lineHook = null;
  state.flags.utTold = true;
  fadeTo(ch5Garden);
}

/* ---------------- 5.3: the desk and the garden ---------------- */

async function ch5Garden() {
  state.evidence = state.evidence.filter((id) => id !== "c5cloth" && id !== "c5shoes"); // a retry finds them again
  delete state.flags.crossesSeen;
  delete state.flags.shoesNamed;
  delete state.flags.girardTaken;
  const cast = courtroom();
  cast.khiem = witness5("khiem2", 1500, 838);
  cast.lai = witness5("lai", 1640, 890);
  cast.thimnam = witness5("thimnam", 1800, 950);
  stage5 = cast;
  await phase5(ch5Garden, cast, { title: UI.testimonyGarden, guide: SCRIPT5.gardenIn, points: POINTS5_GARDEN, done: ch5Confess });
}
let stage5 = null; // the people of the running phase, for what happens between two checkpoints

// What is missing: named by the player from what lies there and what the cook laid out.
const ITEMS5 = [["spoon", UI.itemSpoon], ["photo", UI.itemPhoto], ["tray", UI.itemTray], ["cloth", UI.itemCloth], ["pot", UI.itemPot], ["envelope", UI.itemEnvelope]];
function absentForm() {
  let pick = null;
  return workSheet(UI.absentTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const row = el("div", "form-row", body);
    const pic = el("div", "form-pic", row);
    el("img", "", pic).src = A("ev_tea.jpg");
    const col = el("div", "form-col checks", row);
    const write = () => {
      guide.textContent = t(UI.absentGuide);
      col.innerHTML = "";
      for (const [key, name] of ITEMS5) {
        const b = el("button", "check" + (pick === key ? " on" : ""), col);
        b.dataset.key = key;
        b.textContent = t(name);
        b.onclick = () => ((pick = key), write());
      }
    };
    return { write, check: () => (pick ? pick === "cloth" || WRONG5.desk : null) };
  });
}

function digForm() {
  let pick = "";
  return workSheet(UI.digTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const row = el("div", "form-row", body);
    const pic = el("div", "dig5", row);
    const well = el("div", "form-pic dig5-well", row);
    el("img", "", well).src = A("ev_well.jpg");
    const write = () => {
      guide.textContent = t(UI.digGuide);
      pic.innerHTML = svg5([1500, 920, gardenPlan5((vi, en) => (state.lang === "vi" ? vi : en), pick)]);
      for (const [key, [x, y, w, h]] of Object.entries(DIG5)) {
        const z = el("div", "leg4", pic), k = 1090 / 1500;
        z.dataset.key = key;
        Object.assign(z.style, { left: x * k + "px", top: y * k + "px", width: w * k + "px", height: h * k + "px" });
        z.onclick = () => ((pick = key), write());
      }
    };
    return { write, check: () => (pick ? pick === "well" || WRONG5.dig : null) };
  });
}

// The recess, the bundle on the clerk's table, and the shoes put beside the drawing.
async function ch5Bundle() {
  const cast = stage5;
  const black = el("div", "blackout cut", $("#world"));
  black.style.zIndex = 6100;
  document.querySelector(".testimony-head").hidden = true;
  await say(SCRIPT5.recess);
  const vasseur = inCourt("vasseur2", 1215, 925, "bundle");
  vasseur.noTurn = true; // he faces the bench and the table
  black.remove();
  document.querySelector(".testimony-head").hidden = false;
  await wait(500);
  await say(SCRIPT5.bundle);
  state.inDialog = false;
  // The view stays until the knot is undone and the corner turned.
  let open = false;
  while (!state.flags.crossesSeen) {
    await closeUp({
      img: open ? "cu_c5_cloth.jpg" : "cu_c5_bundle.jpg",
      onOpen: (view) => (view.querySelector("img").dataset.open = open ? 1 : ""),
      buttons: [
        [UI.untie, async (view) => {
          open = true;
          view.querySelector("img").src = A("cu_c5_cloth.jpg");
        }, () => !open],
        [UI.turnCorner, async (view) => {
          clothCorner(view);
          await wait(700);
          await say(SCRIPT5.crosses);
          state.flags.crossesSeen = true;
          state.inDialog = false;
          await showSheets({ sheet: "c5cloth" });
        }, () => open && !state.flags.crossesSeen],
      ],
    });
  }
  vasseur.classList.add("fade-out");
  await wait(500);
  vasseur.remove();
  await say(SCRIPT5.shoesIn);
  giveEvidence("c5shoes");
  state.inDialog = false;
  await showSheets({ sheet: "c5soles" });
  await say(SCRIPT5.exhibitsDone);
}

// Which pair fits: the right shoe of each is laid over the print at the same scale.
function heelForm() {
  let pair = null;
  return workSheet(UI.heelTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const row = el("div", "form-row", body);
    const pic = el("div", "form-pic tall", row);
    const col = el("div", "form-row", row);
    const write = () => {
      guide.textContent = t(UI.heelGuide);
      pic.innerHTML = svg5([420, 540, `<rect width="420" height="540" fill="#efe8d2" stroke="#8d7a58" stroke-width="3"/>` + print5(210, 36, 1.02) + (pair ? sole5(pair, 210, 36, 1.02, { fill: "#2b5fa833", stroke: "#2b5fa8", width: 4 }) : "")]);
      col.innerHTML = "";
      for (const k of ["A", "B", "C"]) {
        const b = el("button", "heel5" + (pair === k ? " on" : ""), col);
        b.dataset.key = k;
        b.innerHTML = `<svg viewBox="0 0 420 540">${ink("print", 210, 46, 38, `${t(UI.heelPair)} ${k}`, MID)}${sole5(k, 112, 70, 0.94)}${sole5(k, 308, 70, 0.94, { left: true })}</svg>`;
        b.onclick = () => ((pair = k), write());
      }
    };
    return { write, check: () => (pair ? pair === "C" || WRONG5["heel" + pair] : null) };
  });
}

// Who came back that way and could have left the key, and in what order things came to the floor.
const FLOOR5 = ["studykey", "scratch", "splinter"];
function accuseForm() {
  const order = [];
  let who = null;
  return workSheet(UI.accuseTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const row = el("div", "form-row", body);
    const pic = el("div", "form-pic floor5", row);
    el("img", "", pic).src = A("ev_splinter.jpg");
    const col = el("div", "form-col", row);
    const people = el("div", "form-boxes ring5-names", body);
    const write = () => {
      guide.textContent = t(UI.accuseGuide);
      col.innerHTML = people.innerHTML = "";
      for (const id of FLOOR5) {
        const b = el("button", "floor5-item" + (order.includes(id) ? " on" : ""), col);
        b.dataset.key = id;
        el("img", "", b).src = A(EVIDENCE[id].img);
        el("span", "", b).textContent = `${order.includes(id) ? order.indexOf(id) + 1 + ". " : ""}${t(EVIDENCE[id].name)}`;
        b.onclick = () => (!order.includes(id) && order.push(id), write());
      }
      const again = el("button", "paper-btn small", col);
      again.textContent = t(UI.accuseReset);
      again.onclick = () => ((order.length = 0), write());
      for (const id of NAMES5) {
        const b = el("button", "paper-btn small pick" + (who === id ? " on" : ""), people);
        b.dataset.key = id;
        b.textContent = t(NAMES[id]);
        b.onclick = () => ((who = id), write());
      }
    };
    return {
      write,
      check() {
        if (order.length < 3 || !who) return null;
        if (order.join() !== "scratch,splinter,studykey") return WRONG5.order;
        if (who !== "khiem") return WRONG5["accuse_" + who] || WRONG5.accuse_other;
        state.flags.shoesNamed = true; // the named pair goes into the file
        return true;
      },
    };
  });
}

// The confession: the rail, the others gone back to their places.
async function ch5Confess() {
  $("#btn-case").hidden = true;
  state.flags.shoesNamed = true;
  const cast = courtroom();
  cast.khiem = witness5("khiem2", 1610, 900);
  cast.khiem.rig.setPose("confess");
  POSE5.khiem = "confess";
  state.lineHook = courtLine(cast);
  await wait(700);
  await say(SCRIPT5.confess);
  const cg = el("img", "insert5", $("#world")); // his hands at Đông's tie, before dawn, a week ago
  cg.src = A("cg_5_tie.jpg");
  await wait(1500);
  cg.remove();
  POSE5.khiem = "rail";
  await say(SCRIPT5.confessUt);
  await say(SCRIPT5.whoSent);
  state.lineHook = null;
  fadeTo(ch5Obeyed);
}

/* ---------------- 5.4: the open question ---------------- */

async function cgScene(file, lines, next, hold = 900) {
  $("#btn-case").hidden = true;
  setBg(file);
  $("#stage").classList.add("dialog-cg");
  await wait(hold);
  await say(lines);
  await wait(300);
  fadeTo(next);
}
function ch5Obeyed() {
  return cgScene("cg_5_khiem.jpg", SCRIPT5.obeyed, ch5Gallery);
}
function ch5Gallery() {
  return cgScene("cg_5_gallery.jpg", SCRIPT5.gallery, ch5Paper, 1100);
}
async function ch5Paper() {
  $("#btn-case").hidden = true;
  const cast = courtroom();
  // taken out past the defence table, a guard behind him
  const khiem = inCourt("khiem2", 655, 800, "confess");
  khiem.noTurn = true;
  inCourt("constable", 815, 800, "ask").noTurn = true;
  cast.van.rig.setPose("court");
  await wait(700);
  await say(SCRIPT5.paper);
  fadeTo(ch5Steps);
}

/* ---------------- 5.5: that night ---------------- */

async function ch5Steps() {
  $("#btn-case").hidden = true;
  setBg("bg_c5_steps.jpg");
  const lemaire = actor("lemaire2", 1330, { baseY: 930, pose: "cane", man: 520 });
  const van = pictureActor("van", 560, { baseY: 890, pose: "court", man: 520, flip: true });
  const dong = actor("dong2", 800, { baseY: 925, pose: "free", man: 520, flip: true });
  await wait(900);
  await say(SCRIPT5.steps);
  await say(state.flags.gaveBallBack ? SCRIPT5.stepsGave : SCRIPT5.stepsKept);
  await say(SCRIPT5.stepsBye);
  lemaire.classList.add("fade-out");
  await wait(700);
  lemaire.remove();
  await say(SCRIPT5.stepsVan);
  fadeTo(ch5Cafe);
}
function ch5Cafe() {
  return cgScene("cg_5_cafe.jpg", SCRIPT5.cafe, ch5Night, 1100);
}
async function ch5Night() {
  $("#btn-case").hidden = true;
  setBg("bg_office_predawn.jpg");
  pinnedBoard("brightness(.5) saturate(.75)");
  const black = el("div", "blackout cut", $("#world"));
  await wait(700);
  await say(SCRIPT5.thatNight);
  black.remove();
  const vasseur = actor("vasseur", 760, { baseY: 1030, pose: "behind", flip: true });
  const dong = actor("dong2", 1240, { baseY: 1035, pose: "free" });
  await vasseur.rig.ready;
  await wait(900);
  await say(SCRIPT5.officeVasseur);
  fadeTo(ch5Dawn);
}
function ch5Dawn() {
  return cgScene("cg_5_dawn.jpg", SCRIPT5.last, ch5EndCard, 1600);
}
function ch5EndCard() {
  endCard({ kicker: UI.endCh5Kicker, line: UI.nextChapter6, next: null });
}

/* ---------------- the bad ending ---------------- */

async function ch5BadEnd() {
  $("#btn-case").hidden = true;
  const cast = courtroom();
  cast.van.noTurn = false; // she turns to him
  state.lineHook = courtLine(cast);
  await wait(700);
  await say(SCRIPT5.badCourt);
  state.lineHook = null;
  fadeTo(ch5BadCell);
}
async function ch5BadCell() {
  $("#btn-case").hidden = true;
  setBg("bg_c5_cell_night.jpg");
  $("#stage").classList.add("dialog-cg");
  await wait(1200);
  await say(SCRIPT5.badCell);
  await wait(600);
  const phase = { ch5Seo, ch5Lai, ch5Quay, ch5Garden }[state.flags.trialPhase] || ch5Seo;
  fadeTo(function ch5BadCard() {
    badEndCard({ bg: "bg_c5_cell_night.jpg", title: SCRIPT5.badTitle, line: SCRIPT5.badLine, ...secondChance(phase, phase === ch5Garden && "tea") });
  });
}
// The folded corner of the spread cloth, turned back to show what is sewn on it.
function clothCorner(view) {
  letters(view, () => `<path d="M1405 905 L1580 700 L1610 925 Z" fill="#e6dcc2" stroke="#2f2117" stroke-width="5" stroke-linejoin="round"/>${[0, 1, 2].map((i) => blueCross(1500 + i * 38, 880, 0.9)).join("")}`, 2);
}
