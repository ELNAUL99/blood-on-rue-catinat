// Chapter 3 — "Late Night at Bến Nghé" (game-script-full.md §3.1–3.8). Text is in strings_ch3.js, the
// papers in sheets_ch3.js; explore, openMap, startCard and endCard are Chapter 2's.

const CH3_ART = ["bg_c3_quay.jpg", "bg_c3_quay_gone.jpg", "bg_c3_quay_dawn.jpg", "bg_c3_quay_lamps.jpg", "bg_c3_hold.jpg", "bg_c3_hold_day.jpg", "bg_c3_riverroad.jpg", "bg_c3_khanhhoi.jpg", "bg_c3_customs.jpg", "bg_c3_hospital_ut.jpg", "cg_3_gangplank.jpg", "cu_c3_plate.jpg", "cu_c3_table.jpg", "cu_c3_counter.jpg", "prop_c3_barge.png", "prop_clock_2315.png", "prop_hold_sacks.png"];
const CH3_CARRIED = ["letter", "c2ledger", "c2bundle"];

function ch3Card() {
  state.evidence = carried(CH3_CARRIED);
  state.flags = { ch2: true, ch3: true, seen: new Set(), ...carriedOver(), ...(state.flags.gaveBallBack && { gaveBallBack: true }), ...(state.flags.lampPressed && { lampPressed: true }) };
  state.pressure = 0;
  preload(CH3_ART);
  startCard(UI.chapter3, UI.chapter3Title, ch3Office);
}

// What is painted on the quay: the customs shed's board, the hull plate and the berth board.
const hullPlate = () => signText("C.T.Đ. 3", 1299, 614, 22, 5, "#d9c9a4") + signText("CÔNG TY ĐÔNG", 1298, 631, 10.5, 5, "#d9c9a4");
function quayLetters({ plate = true, board = true } = {}) {
  return letters($("#world"), (L) => DOUANE + (plate ? hullPlate() : "") + (!board ? "" : `<path d="M500 372 L548 404 M596 372 L548 404" stroke="#2a1b10" stroke-width="4"/><svg x="462" y="400" width="176" height="129" viewBox="0 0 1040 760">${SHEET.board.draw(L)}</svg>`));
}

// Barge No. 3 under way: the cut-out with her plate lettered. Set its width; the rest follows.
function bargeProp(parent, cls) {
  const b = el("div", "barge " + cls, parent);
  b.innerHTML = `<svg viewBox="1070 420 730 346"><image href="${A("prop_c3_barge.png")}" x="1070" y="420" width="730" height="346"/>${hullPlate()}</svg>`;
  return b;
}

/* ---------------- 3.1: the office ---------------- */

async function ch3Office() {
  $("#btn-case").hidden = false;
  officeSet(false);
  const cubi = addActor({ img: "npc_cubi.png", ...OFFICE_VISITOR, scale: 0.96, pose: "paper" });
  await wait(600);
  await say(SCRIPT3.officeNote);
  await showSheets({ img: "ev_c3note.jpg", doc: "c3note" });
  await say(SCRIPT3.officeNoteAfter);
  cubi.remove();
  const ba = pictureActor("ba", 800, { baseY: 1045, pose: "paper", man: 790, flip: true });
  const merchant = pictureActor("merchant", 500, { baseY: 1050, pose: "worried", man: 790, flip: true });
  [ba, merchant].forEach((a) => a.classList.add("fade-in"));
  await wait(700);
  await say(SCRIPT3.officeBa);
  const menu = sceneMenu([[UI.openMap, () => openMap([["harbour", ch3Quay]])]]);
  onLang(() => menu.refresh(), $("#world"));
}

/* ---------------- 3.2: the quay at ten ---------------- */

async function ch3Quay() {
  const card = firstTime("quay") && timeCard(SCRIPT3.quayCard);
  setBg("bg_c3_quay.jpg");
  quayLetters();
  const night = "brightness(.92) saturate(.95)";
  const bachin = pictureActor("bachin", 760, { baseY: 915, pose: "pour", man: 640, dim: "brightness(.95)" });
  const map = pictureActor("map", 1560, { baseY: 960, pose: "tally", man: 640, dim: night });
  const dong = actor("dong", 1090, { baseY: 1010, pose: "pockets", man: 640, dim: night });
  await dong.rig.ready;
  const place = explore({
    keys: ["bachin", "map", "plate", "shed", "board"],
    done: SCRIPT3.quayDone,
    exits: [[UI.slipAboard, () => fadeTo(ch3Hold)]],
  });
  place.talk(bachin, "bachin", (again) => say(again ? SCRIPT3.bachinAgain : SCRIPT3.bachin));
  place.talk(map, "map", async (again) => {
    if (again) return say(SCRIPT3.mapAgain);
    await say(SCRIPT3.map);
    await say(SCRIPT3.mapTally);
    await showSheets({ sheet: "tallystick" }, { sheet: "chits" });
  });
  place.spot("board", 455, 395, 190, 140, async () => {
    await say(SCRIPT3.board);
    await showSheets({ sheet: "board" });
  }, UI.lookBoard);
  place.spot("shed", 1610, 215, 270, 320, async () => {
    await say(SCRIPT3.shed);
    await showSheets({ sheet: "shore22" });
  }, UI.lookShed);
  place.spot(["plate"], 1232, 570, 136, 90, () => closeUp({
    img: "cu_c3_plate.jpg",
    onOpen: (view) => letters(view, (L) => signText("C.T.Đ. 3", 965, 560, 150, 1.5, "#241d17") + signText(L("Công ty Đông", "Đông Company"), 963, 680, 72, 1.5, "#241d17"), 2),
    spots: [["plate", 515, 280, 900, 510, async () => {
      await say(SCRIPT3.plate);
      await showSheets({ sheet: "mapring" });
    }]],
  }), UI.lookPlate);
  await (card || wait(500));
  state.inDialog = false;
  await place.check();
}

/* ---------------- 3.3: the hold ---------------- */

function redSacks() {
  const s = el("img", "stage-prop", $("#world"));
  s.src = A("prop_hold_sacks.png");
  Object.assign(s.style, { left: "984px", top: "588px", width: "649px", zIndex: 3 });
}
async function ch3Hold() {
  setBg("bg_c3_hold.jpg");
  $("#stage").classList.add("dialog-top");
  redSacks();
  const dim = "brightness(.88)";
  const rescued = seenSet().has("holdIn");
  const ut = pictureActor("ut", 1230, { baseY: 960, pose: rescued ? "rescue" : "hurt", man: 700, dim });
  ut.noTurn = true; // the rescue picture holds them both
  const place = explore({ keys: ["manifest", "pass", "card", "hatch", "sacks", "cabin", "rice", "pocket"], exits: [[UI.carryUt, () => fadeTo(ch3Gangplank)]] });
  // on the table: the clipped manifest, the pass and, in the open drawer, the card
  const table = () => closeUp({
    img: "cu_c3_table.jpg",
    onOpen: (view) => letters(view, (L) => tableWriting(L), 2),
    spots: [
      ["manifest", 965, 300, 300, 310, async () => {
        await showSheets({ img: "ev_c3manifest.jpg", doc: "c3manifest" });
        await say(SCRIPT3.manifest);
      }],
      ["pass", 1290, 385, 270, 310, async () => {
        await showSheets({ img: "ev_c3pass.jpg", doc: "c3pass" });
        await say(SCRIPT3.pass);
      }],
      ["card", 965, 820, 250, 200, async () => {
        await showSheets({ sheet: "cipherfront" }, { sheet: "route" });
        await say(SCRIPT3.card);
      }],
    ],
  });
  place.spot(["manifest", "pass", "card"], 440, 570, 260, 310, table, UI.lookLantern);
  place.spot("hatch", 380, 50, 220, 260, async () => {
    await say(SCRIPT3.hatch);
    await showSheets({ sheet: "hatch22" });
  }, UI.lookHatch);
  place.spot("sacks", 1390, 600, 230, 270, async () => {
    await showSheets({ sheet: "row3" }, "ev_c3opium.jpg");
    await say(SCRIPT3.sacks);
  }, UI.lookSacks);
  place.spot("cabin", 1645, 360, 150, 500, () => say(SCRIPT3.cabin), UI.lookCabin);
  place.spot("rice", 700, 440, 240, 230, () => say(SCRIPT3.rice), UI.lookRice);
  place.talk(ut, "pocket", (again) => say(again ? SCRIPT.investigated : SCRIPT3.pocket), UI.lookPocket);
  await wait(500);
  if (!rescued) {
    state.lineHook = (line) => {
      if (line !== SCRIPT3.holdIn[1]) return;
      ut.rig.setPose("rescue");
    };
    await say(SCRIPT3.holdIn);
    place.seen.add("holdIn");
  }
  state.inDialog = false;
  await place.check();
}
// The same papers as in the case file, small, on the painted table.
const tableWriting = (L) => at3(0, 0, 0, ink("print", 1112, 384, 18, L("BẢN KÊ HÀNG", "CARGO MANIFEST"), MID) +
  [L("17/9 · Ghe số 3", "17/9 · Barge No. 3"), L("Công ty Đông", "Đông Company"), L("Gạo trắng 120 bao", "White rice 120 sacks"), "Bến Nghé → Vĩnh Long"].map((r, i) => ink("clerk", 1012, 420 + i * 33, 20, r)).join("") + baySign(1070, 566, 0.52)) +
  `<g transform="rotate(12 1420 540)">${ink("print", 1424, 452, 17, L("GIẤY KHÁM HÀNG", "INSPECTION PASS"), MID)}${ink("clerk", 1334, 492, 21, `17/9 · ${L("Số 3", "No. 3")}`)}${ink("clerk", 1334, 526, 21, L("Đã khám — 23:15", "Inspected — 23:15"))}${ink("clerk", 1334, 566, 21, "Renaud")}</g>` +
  `<g transform="translate(1455 615) rotate(4)">${ink("stamp", 0, 6, 20, "23:15", MID)}</g>` +
  // the card lies askew in the drawer: x runs along its top edge, y down its side, from the string hole
  `<g transform="matrix(.915 .402 -.577 .816 1125 878)">${cipherWords(L).map((r, i) => ink("print", 0, 33 + i * 18, i === 4 ? 10 : 15, r, MID)).join("")}</g>`;

/* ---------------- 3.4: the gangplank ---------------- */

async function ch3Gangplank() {
  setBg("cg_3_gangplank.jpg");
  $("#stage").classList.add("dialog-cg");
  await wait(1200);
  await say(SCRIPT3.gangplank);
  fadeTo(ch3Guard);
}
async function ch3Guard() {
  setBg("bg_c3_quay.jpg");
  quayLetters();
  const dim = "brightness(.92) saturate(.95)";
  const vasseur = actor("vasseur", 1430, { baseY: 1000, pose: "behind", man: 640, dim });
  pictureActor("fabre", 680, { baseY: 1000, pose: "lamp", man: 640, dim });
  const dong = actor("dong", 1050, { baseY: 1015, pose: "folded", man: 640, dim });
  await Promise.all([vasseur.rig.ready, dong.rig.ready]);
  await wait(500);
  await say(SCRIPT3.after);
  fadeTo(ch3CastOff);
}
// 23:15 by the lit clock. Barge No. 3 lets go and goes straight past the post. No caption.
async function ch3CastOff() {
  $("#btn-case").hidden = true;
  setBg("bg_c3_quay_gone.jpg");
  const clock = el("img", "stage-prop", $("#world"));
  clock.src = A("prop_clock_2315.png");
  Object.assign(clock.style, { left: "1760px", top: "319px", width: "86px" });
  quayLetters({ plate: false });
  bargeProp($("#world"), "castoff");
  const dong = actor("dong", 700, { baseY: 1015, pose: "pockets", man: 640, dim: "brightness(.88) saturate(.95)", flip: true });
  await dong.rig.ready;
  state.flags.castOff = true;
  await wait(7600);
  await say(SCRIPT3.tailIn);
  fadeTo(ch3Tail);
}

/* ---------------- 3.5: the tail ---------------- */

// The barge goes down the river, Đông along the bank. Hold to walk, let go to duck. Now and then the
// lamp aboard swings to the bank: whoever is moving then, or down where nothing hides him, is seen.
// Three times and the barge is lost. She left the quay to the left, so everything runs left: the
// shot (`flow`) is built facing right and mirrored whole, its lettering kept outside. COVER is in px of one picture; every other one is mirrored.
const TAIL = { tiles: 4, speed: 250, start: 150, end: 7250, dark: [2.2, 4.2], warn: 0.9, look: 1.5 };
const COVER = [[0, 250], [270, 600], [620, 1110], [1115, 1465], [1500, 1790]];
async function ch3Tail() {
  $("#btn-case").hidden = true;
  setBg("bg_c3_riverroad.jpg");
  const world = el("div", "chase tail", $("#world"));
  const flow = el("div", "tail-flow", world);
  const strips = Array.from({ length: TAIL.tiles }, (_, i) => {
    const s = el("img", "chase-bg", flow);
    s.src = A("bg_c3_riverroad.jpg");
    if (i % 2) s.style.scale = "-1 1";
    return s;
  });
  const posts = strips.map((b) => { // the lamp posts and the gate pillar again, in front of the barge
    const p = b.cloneNode();
    p.classList.add("tail-posts");
    flow.append(p);
    return p;
  });
  const barge = bargeProp(flow, "tail-barge");
  const beam = el("div", "tail-beam", flow);
  const H = 470, FLOOR = 985, walk = MOTION.walk;
  const man = el("canvas", "tail-man", flow);
  man.width = walk.fw;
  man.height = walk.fh;
  const w = (walk.fw * H) / walk.fh;
  Object.assign(man.style, { width: w + "px", height: H + "px", top: FLOOR - H + "px" });
  const ctx = man.getContext("2d");
  const [cw, ch] = POSE_SIZE.dong2_crouch, DH = H * POSE_TALL.dong2_crouch;
  const down = el("img", "tail-man", flow);
  down.src = A("pose/dong2_crouch.png");
  Object.assign(down.style, { height: DH + "px", width: (DH * cw) / ch + "px", top: FLOOR - DH + "px", transform: "scaleX(-1)" });
  const guide = el("div", "chase-guide", world), count = el("div", "chase-count", world), sign = el("div", "tail-sign", world);
  const pad = el("div", "chase-pad", world);
  const go = el("button", "paper-btn", pad);
  const covers = Array.from({ length: TAIL.tiles }, (_, i) => COVER.map(([a, b]) => (i % 2 ? [i * 1920 + 1920 - b, i * 1920 + 1920 - a] : [i * 1920 + a, i * 1920 + b]))).flat();
  const S = { x: TAIL.start, phase: 0, held: false, seen: 0, mode: "dark", left: 3.2, caught: false, over: false };
  const hidden = () => !S.held && covers.some(([a, b]) => S.x > a + 28 && S.x < b - 28);
  const write = () => {
    guide.textContent = t(UI.tailGuide);
    count.textContent = `${t(UI.tailSeen)}: ${S.seen}/3`;
    go.textContent = t(UI.tailGo);
    sign.textContent = (hidden() ? "◡ " : "◉ ") + t(hidden() ? UI.tailHidden : UI.tailOpen);
    sign.classList.toggle("open", !hidden());
  };
  state.rerender = write;
  const press = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "a") return;
    e.preventDefault();
    S.held = e.type === "keydown";
  };
  const let_go = () => (S.held = false);
  addEventListener("keydown", press);
  addEventListener("keyup", press);
  addEventListener("pointerup", let_go);
  addEventListener("blur", let_go);
  go.onpointerdown = () => (S.held = true);
  const stop = () => {
    removeEventListener("keydown", press);
    removeEventListener("keyup", press);
    removeEventListener("pointerup", let_go);
    removeEventListener("blur", let_go);
  };
  const end = async (won) => {
    S.over = true;
    stop();
    state.flags.tailWon = won;
    if (won) return fadeTo(ch3KhanhHoi);
    await say(SCRIPT3.tailLost);
    fadeTo(ch3Customs);
  };
  const draw = () => {
    const cam = Math.max(0, Math.min(TAIL.tiles * 1920 - 1920, S.x - 760));
    [strips, posts].forEach((row) => row.forEach((s, i) => (s.style.translate = `${i * 1920 - cam}px 0`)));
    const i = Math.floor(S.phase * walk.n) % walk.n;
    if (S.held && walk.frames[i]) {
      ctx.clearRect(0, 0, walk.fw, walk.fh);
      ctx.drawImage(walk.frames[i], 0, 0);
    }
    man.hidden = !S.held;
    down.hidden = S.held;
    man.style.left = S.x - cam - w / 2 + "px";
    down.style.left = S.x - cam - down.offsetWidth / 2 + "px";
    const bx = S.x - cam + 330 + Math.sin(S.x / 700) * 40;
    barge.style.left = bx + "px";
    barge.classList.toggle("warn", S.mode === "warn");
    const swing = S.mode === "look" ? Math.sin((1 - S.left / TAIL.look) * Math.PI * 2) * 170 : 0;
    beam.style.opacity = S.mode === "look" ? 1 : S.mode === "warn" ? 0.28 : 0;
    beam.style.left = S.x - cam + swing + "px";
    write();
  };
  let last = performance.now();
  const tick = (now) => {
    if (!world.isConnected) return stop();
    if (S.over) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (S.held) {
      S.x += TAIL.speed * dt;
      S.phase = (S.phase + (TAIL.speed * dt) / (walk.cycle * H)) % 1;
    }
    if ((S.left -= dt) <= 0) {
      S.mode = { dark: "warn", warn: "look", look: "dark" }[S.mode];
      S.left = S.mode === "dark" ? TAIL.dark[0] + Math.random() * (TAIL.dark[1] - TAIL.dark[0]) : TAIL[S.mode];
      S.caught = false;
    }
    if (S.mode === "look" && !S.caught && TAIL.look - S.left > 0.12 && !hidden()) {
      S.caught = true; // once per swing of the lamp
      S.seen += 1;
      const stage = $("#stage");
      stage.classList.remove("shake");
      void stage.offsetWidth;
      stage.classList.add("shake");
    }
    draw();
    if (S.seen === 3) return end(false);
    if (S.x >= TAIL.end) return end(true);
    requestAnimationFrame(tick);
  };
  write();
  draw();
  await wait(1200);
  state.inDialog = false;
  last = performance.now();
  requestAnimationFrame(tick);
}

// Followed all the way: half past midnight on the ocean quay.
async function ch3KhanhHoi() {
  $("#btn-case").hidden = false;
  setBg("bg_c3_khanhhoi.jpg");
  $("#stage").classList.add("dialog-top");
  letters($("#world"), khanhHoiSigns);
  const place = explore({ keys: ["crane3", "sign3", "load3"], exits: [[UI.backBenNghe, () => fadeTo(ch3Customs)]] });
  place.spot("crane3", 720, 290, 210, 160, () => say(SCRIPT3.khCrane), UI.lookCrane);
  place.spot("sign3", 1190, 720, 190, 130, () => say(SCRIPT3.khSign), UI.lookQuaySign);
  place.spot("load3", 1140, 180, 150, 260, async () => {
    await say(SCRIPT3.khLoad);
    await showSheets({ sheet: "loading" });
  }, UI.lookLoading);
  await wait(500);
  await say(SCRIPT3.khIn);
  await place.check();
}

/* ---------------- 3.6: the customs post ---------------- */

// The older leaves out of the rack, in no order: [key, sheets]
const LEAVES = [["Lman", "manifests"], ["Lstamp", "stamps"], ["Ldock", "dockets"], ["Lcarbon", "carbon"], ["Lledger", "spread"], ["Llog", "log"], ["Lcheck", "check"], ["Lland", "landing"]];
// Eight small sheets to pick from, over a shaded view; `onPick(key)` opens one.
function leafTable(view) {
  el("div", "view-shade", view);
  const title = el("div", "rack-title", view);
  const cards = LEAVES.map(([key, sheet], i) => {
    const card = el("div", "rack-card", view);
    Object.assign(card.style, { left: 110 + (i % 4) * 435 + "px", top: 172 + Math.floor(i / 4) * 385 + "px" });
    const art = sheetArt(sheet, card);
    const name = el("div", "rack-name", card);
    return () => {
      art.write();
      name.textContent = t(UI.leafNames[key]);
    };
  });
  const write = () => {
    title.textContent = t(UI.oldLeaves);
    cards.forEach((c) => c());
  };
  write();
  onLang(write, title);
}
async function ch3Customs() {
  const card = firstTime("customs") && timeCard(SCRIPT3.customsCard);
  $("#btn-case").hidden = false;
  setBg("bg_c3_customs.jpg");
  const fabre = pictureActor("fabre", 720, { baseY: 900, pose: "write", man: 760, flip: true });
  const front = el("img", "stage-prop customs-front", $("#world"));
  front.src = A("bg_c3_customs.jpg"); // the counter again, in front of him
  letters($("#world"), () => `<g transform="translate(961 215)" stroke="#2a2018" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M0 -35 V${i % 3 ? -31 : -27}" stroke-width="${i % 3 ? 2 : 3.4}" transform="rotate(${i * 30})"/>`).join("")}<path d="M0 5 V-17" stroke-width="4.4" transform="rotate(152.5)"/><path d="M0 6 V-27" stroke-width="2.8" transform="rotate(30)"/><circle r="2.6" fill="#2a2018"/></g>`); // five past five
  const dong = actor("dong", 1470, { baseY: 1045, pose: "pockets", man: 760 });
  await dong.rig.ready;
  const place = explore({
    keys: ["fabre", "duty", "leave", "crane", ...LEAVES.map((l) => l[0])],
    done: SCRIPT3.customsDone,
    exits: [[UI.workCipher, () => cipher()]],
  });
  const cipher = async () => {
    if ((await solveCipher()) !== true) return;
    state.flags.cipherSolved = true;
    await showSheets({ sheet: "route" });
    await say(SCRIPT3.cipherDone);
    fadeTo(ch3Count);
  };
  place.talk(fabre, "fabre", (again) => say(again ? SCRIPT.heard : SCRIPT3.fabre));
  place.spot(["duty", "leave", "crane"], 960, 560, 260, 110, () => closeUp({
    img: "cu_c3_counter.jpg",
    onOpen: (view) => letters(view, counterWriting, 2),
    spots: [
      ["duty", 100, 330, 650, 520, async () => {
        await showSheets({ sheet: "duty" });
        await say(SCRIPT3.duty);
      }],
      ["leave", 805, 370, 310, 440, async () => {
        await showSheets({ sheet: "leave" });
        await say(SCRIPT3.leave);
      }],
      ["crane", 1215, 420, 380, 440, async () => {
        await showSheets({ sheet: "crane" });
        await say(SCRIPT3.crane);
      }],
    ],
  }), UI.lookCounter3).style.zIndex = 5002;
  place.spot(LEAVES.map((l) => l[0]), 95, 210, 275, 370, () => closeUp({
    img: "cu_c3_counter.jpg",
    onOpen: leafTable,
    spots: LEAVES.map(([key, sheet], i) => [key, 110 + (i % 4) * 435, 172 + Math.floor(i / 4) * 385, 395, 350, () => showSheets({ sheet })]),
  }), UI.lookRack).style.zIndex = 5002;
  await (card || wait(500));
  if (!place.seen.has("customsIn")) await say(SCRIPT3.customsIn);
  place.seen.add("customsIn");
  state.inDialog = false;
  await place.check();
}
// The three open papers on the counter, small, along the lie of each sheet.
const counterWriting = (L) => at3(-6, 128, 440, [L("Trạm Bến Nghé", "Bến Nghé post"), "17/9 · 22:00–24:00", "Fabre", L("khám hàng:", "inspections:"), L("không có lượt nào", "none")].map((r, i) => ink("fabre", 0, i * 62, 27, r)).join("") +
    ink("fabre", 330, 6, 25, "16/9 · 22:00–24:00") + ink("fabre", 330, 68, 25, "Fabre") + ink("fabre", 330, 130, 25, L("khám hàng: 2 lượt", "inspections: 2"))) +
  ink("print", 960, 492, 24, L("NGHỈ PHÉP", "LEAVE"), MID) + ink("clerk", 850, 548, 30, "Renaud") + ink("clerk", 850, 594, 26, L("Đà Lạt", "Đà Lạt")) + ink("clerk", 850, 640, 26, L("15 – 20/9", "15–20 Sept")) +
  at3(5, 1262, 492, ink("print", 140, 0, 34, "K.H.", MID) + ["18/9, 0:30", "Jeanne-Marie", L("8 bao · số 3 đỏ", "8 sacks · red 3"), L("ghe C.T.Đ. 3", "barge C.T.Đ. 3"), "Comptoir du Mékong"].map((r, i) => ink("clerk", 0, 56 + i * 52, 26, r)).join(""));

// The cipher card. A wrong sheet costs nothing here: Đông says what does not fit and it stays as he
// left it. What has been written is kept in state.flags.draft.
async function solveCipher() {
  for (;;) {
    const res = await cipherForm();
    if (res === true || !res) return res;
    await say(res);
    state.inDialog = false;
  }
}
function cipherForm() {
  const draft = (state.flags.draft ||= { rec: {}, sum: {}, strike: "", gloss: {}, hints: 0 });
  return workSheet(UI.cipherTitle, (body) => {
    const L = (vi, en) => (state.lang === "vi" ? vi : en);
    const pick = (parent, cls, options, get, set) => {
      const s = el("select", "pick-list " + cls, parent);
      s.onkeydown = (e) => e.stopPropagation();
      s.onchange = () => {
        set(s.value);
        s.classList.toggle("set", !!s.value);
      };
      return () => {
        s.innerHTML = "";
        for (const [v, text] of [["", t(UI.choosePick)], ...options()]) s.add(new Option(text, v));
        s.value = get() || "";
        s.classList.toggle("set", !!s.value);
      };
    };
    const cols = el("div", "cipher-cols", body);
    const runs = el("div", "cipher-runs", cols), words = el("div", "cipher-words", cols);
    const heads = UI.routeHead.map(() => el("div", "cipher-head", runs));
    const receipts = () => RECEIPTS.map((r) => [r, r]);
    const rows = RUNS.map((r) => {
      const name = el("div", "cipher-run", runs);
      const rec = pick(runs, "", receipts, () => draft.rec[r.id], (v) => (draft.rec[r.id] = v));
      const box = numberBox(runs, 3, "$");
      const input = box.wrap.querySelector("input");
      input.value = draft.sum[r.id] ?? "";
      input.addEventListener("input", () => (draft.sum[r.id] = input.value));
      return () => {
        name.innerHTML = `<b>${L(...r.d)}</b> · C.T.Đ. ${r.hull} · ${L("chỗ", "berth")} ${r.berth}<br>${r.sacks} ${L("bao", "sacks")} → ${r.to}`;
        rec();
        box.write();
        box.wrap.querySelector("span").textContent = "$";
      };
    });
    const strikeName = el("div", "cipher-run", runs);
    const strike = pick(runs, "strike", receipts, () => draft.strike, (v) => (draft.strike = v));
    const glosses = Object.keys(GLOSS_KEY).map((k) => {
      const name = el("div", "cipher-entry", words);
      const list = pick(words, "wide", () => Object.entries(UI.glosses).map(([g, text]) => [g, t(text)]), () => draft.gloss[k], (v) => (draft.gloss[k] = v));
      return () => {
        name.textContent = t(UI.cipherEntries[k]);
        list();
      };
    });
    const tip = el("div", "work-guide cipher-tip", body);
    const bar = el("div", "cipher-records", body);
    const leaves = LEAVES.map(([key, sheet]) => {
      const b = el("button", "paper-btn small", bar);
      b.onclick = () => showSheets({ sheet });
      return () => (b.textContent = t(UI.leafNames[key]));
    });
    const hintBtn = el("button", "paper-btn small", bar);
    const writeTip = () => {
      hintBtn.textContent = `${t(UI.hint)} (${2 - draft.hints})`;
      hintBtn.disabled = draft.hints >= 2;
      const h = SCRIPT3.cipherHints;
      tip.textContent = [[], [h[0], h[1]], [h[2]]][draft.hints].map((lines) => t(lines[0]).replace(/^\(|\)$/g, "")).join(" ");
    };
    hintBtn.onclick = () => {
      draft.hints += 1;
      writeTip();
    };
    return {
      write() {
        heads.forEach((h, i) => (h.textContent = t(UI.routeHead[i])));
        rows.forEach((w) => w());
        strikeName.textContent = t(UI.strikeRow);
        strike();
        glosses.forEach((w) => w());
        leaves.forEach((w) => w());
        writeTip();
      },
      check() {
        if (RUNS.some((r) => !draft.rec[r.id]) || !draft.strike || Object.keys(GLOSS_KEY).some((k) => !draft.gloss[k])) return null;
        const recs = RUNS.map((r) => draft.rec[r.id]);
        if (new Set([...recs, draft.strike]).size < 6) return WRONG3.twice;
        if (WRONG3.strike[draft.strike]) return WRONG3.strike[draft.strike];
        if (draft.strike !== "S18") return WRONG3.strike.K07;
        if (RUNS.some((r) => draft.rec[r.id] !== r.receipt)) return WRONG3.receipt;
        const sum = (r) => (draft.sum[r.id] ? +draft.sum[r.id] : null);
        if (sum(RUNS[4]) === 100) return WRONG3.hundred;
        if (RUNS.some((r) => sum(r) !== r.sum)) return WRONG3.sums;
        const bad = Object.entries(GLOSS_KEY).filter(([k, v]) => draft.gloss[k] !== v).map(([k]) => draft.gloss[k]);
        if (!bad.length) return true;
        if (bad.includes("bnBerth")) return WRONG3.bnBerth;
        if (bad.includes("khShip")) return WRONG3.khShip;
        if (bad.includes("toTown")) return WRONG3.toTown;
        if (bad.some((g) => ["tBoard", "tPay", "tBack"].includes(g))) return WRONG3.time;
        return WRONG3.gloss;
      },
    };
  });
}

/* ---------------- 3.7: the barge comes back; Captain Bảy ---------------- */

async function ch3Count() {
  setBg("bg_c3_hold_day.jpg");
  const bay = pictureActor("bayghe", 1560, { baseY: 960, pose: "moustache", man: 700, flip: true });
  pictureActor("fabre", 1290, { baseY: 975, pose: "write", man: 700, flip: true });
  const dong = actor("dong", 990, { baseY: 1010, pose: "pockets", man: 700 });
  await dong.rig.ready;
  const place = explore({ keys: ["count", "belt"], exits: [[UI.toCross3, () => fadeTo(ch3Cross)]] });
  place.spot("count", 640, 380, 260, 330, async () => {
    if (state.flags.counted) return;
    for (;;) {
      const res = await countForm();
      if (!res) return false;
      if (res === true) break;
      await say(res);
      state.inDialog = false;
    }
    state.flags.counted = true;
    await say(SCRIPT3.countDone);
  }, UI.countSpot);
  place.talk(bay, "belt", async (again) => {
    if (again) return say(SCRIPT3.beltAgain);
    await say(SCRIPT3.belt);
    await showSheets({ sheet: "bayring" });
  });
  await wait(500);
  if (!place.seen.has("countIn")) await say(SCRIPT3.countIn);
  place.seen.add("countIn");
  state.inDialog = false;
  await place.check();
}
// Fourteen rows of eight unmarked sacks, seen from the hatch.
function countForm() {
  return workSheet(UI.countTitle, (body) => {
    const pic = el("div", "count-pic", body);
    let s = `<rect width="1300" height="700" fill="#4a3625"/>`;
    for (let i = 0; i < 14; i++) for (let j = 0; j < 8; j++) {
      const x = 40 + i * 88, y = 34 + j * 80, k = (i * 7 + j * 3) % 5;
      s += `<g transform="translate(${x} ${y}) rotate(${k - 2} 38 34)"><path d="M8 14 C2 30 2 50 10 62 C28 70 50 70 68 62 C76 48 76 28 68 14 C50 8 26 8 8 14 Z" fill="${["#cdae7c", "#c6a673", "#d2b484", "#c9aa78", "#c2a26e"][k]}" stroke="#3b2a1a" stroke-width="3"/><path d="M8 14 L0 6 M68 14 L76 6 M22 24 C34 28 46 28 56 24" stroke="#3b2a1a" stroke-width="3" fill="none"/></g>`;
    }
    pic.innerHTML = `<svg class="doc-sheet" viewBox="0 0 1300 700">${s}</svg>`;
    const n = numberBox(body, 3, UI.countLabel);
    return { write: () => n.write(), check: () => (n.value == null ? null : n.value === 112 || SCRIPT3.countWrong[0]) };
  });
}

function quayAtDawn() {
  setBg("bg_c3_quay_dawn.jpg");
  quayLetters();
  return {
    fabre: pictureActor("fabre", 770, { baseY: 1000, pose: "write", man: 680, flip: true }),
    dong: actor("dong", 1060, { baseY: 1020, pose: "folded", man: 680 }),
    bay: pictureActor("bayghe", 1480, { baseY: 1010, pose: "moustache", man: 680 }),
  };
}
async function ch3Cross() {
  const { dong } = quayAtDawn();
  await dong.rig.ready;
  await wait(500);
  await crossExam({ title: UI.testimonyCh3, guide: SCRIPT3.crossGuide, points: POINTS3, fail: SCRIPT3.fail, badEnd: ch3BadEnd, done: ch3LetGo });
}
function berthForm() {
  return workSheet(UI.berthTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const row = el("div", "form-row", body);
    const left = el("div", "form-pic berth", row), right = el("div", "form-pic berth", row);
    const boxes = el("div", "form-boxes", body);
    const nums = UI.berthDates.map((d) => numberBox(boxes, 2, d));
    return {
      write() {
        guide.textContent = t(UI.berthGuide);
        left.innerHTML = right.innerHTML = "";
        viewArt({ sheet: "manifests" }, left);
        viewArt({ sheet: "board" }, right);
        nums.forEach((n) => n.write());
      },
      check() {
        const [jul, aug, sep] = nums.map((n) => n.value);
        if (jul == null || aug == null || sep == null) return null;
        if (jul === 3 && aug === 4 && sep === 6) return true;
        if ([jul, aug, sep].includes(5)) return WRONG3.berth.hull4;
        if (aug === 6) return WRONG3.berth.aug;
        if (aug === 3) return WRONG3.berth.july;
        return WRONG3.berth.other;
      },
    };
  });
}
// Not enough to hold him on, yet: one cake under seal, and the receiver still to be found.
async function ch3LetGo() {
  const { bay } = quayAtDawn();
  bay.rig.setPose("caught");
  await wait(600);
  await say(SCRIPT3.letGoFirst);
  await say(SCRIPT3.letGo);
  fadeTo(ch3End);
}

// Bad ending: the barge goes, and he comes back to the quay alone.
async function ch3BadEnd() {
  quayAtDawn();
  await wait(700);
  await say(SCRIPT3.badDawn);
  fadeTo(ch3BadNight);
}
async function ch3BadNight() {
  $("#btn-case").hidden = true;
  setBg("bg_c3_quay_lamps.jpg");
  quayLetters({ plate: false, board: false });
  actor("dong", 1010, { baseY: 1000, pose: "pockets", man: 640, dim: "brightness(.9)", flip: true }).noTurn = true;
  const out = (cls) => { // a lamp dies: the same quay with it dark comes up over that side
    const d = el("img", "stage-prop lamp-out " + cls, $("#world"));
    d.src = A("bg_c3_quay_gone.jpg");
  };
  await wait(900);
  await say(SCRIPT3.badNight);
  await wait(900);
  out("far");
  await wait(1700);
  out("near");
  $("#bg").style.transition = "filter .5s";
  $("#bg").style.filter = "brightness(.62)"; // the ground by the stall loses its light too
  await wait(1700);
  await say(SCRIPT3.badCreak);
  const black = el("div", "blackout cut", $("#world"));
  black.style.zIndex = 7000;
  await wait(700);
  await say(SCRIPT3.badSplash);
  await wait(500);
  fadeTo(ch3BadCard);
}
function ch3BadCard() {
  badEndCard({ bg: "bg_c3_quay_gone.jpg", cls: "water", title: SCRIPT3.badTitle, line: SCRIPT3.badLine, retry: ch3Cross });
}

/* ---------------- 3.8 ---------------- */

async function ch3End() {
  const card = timeCard(SCRIPT3.hospitalCard);
  setBg("bg_c3_hospital_ut.jpg");
  const nurse = pictureActor("nurse", 470, { baseY: 1010, pose: "towel", man: 760, flip: true });
  const dong = actor("dong", 760, { baseY: 1030, pose: "pockets", man: 760, flip: true });
  await dong.rig.ready;
  await card;
  await say(SCRIPT3.hospital);
  nurse.remove();
  dong.noTurn = true;
  dong.faceToward?.(1300);
  await wait(900);
  await say(SCRIPT3.hospitalLast);
  await wait(500);
  fadeTo(ch3EndCard);
}
function ch3EndCard() {
  endCard({ kicker: UI.endCh3Kicker, line: UI.nextChapter4, on: UI.continueCh4, next: typeof ch4Card === "function" ? ch4Card : null });
}
