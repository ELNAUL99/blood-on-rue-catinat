// Chapter 2 — "Trouble in Chợ Lớn" (game-script-full.md §2.0–2.8). Text is in strings_ch2.js, the drawn
// papers in sheets.js, the cast in cast.js, the cross-examination engine in cross.js.

const CH2_ART = ["bg_office_predawn.jpg", "bg_c2_cafe.jpg", "bg_c2_papershop.jpg", "bg_c2_alley.jpg", "bg_c2_chase.jpg", "cg_2_catch.jpg", "bg_c2_corner.jpg", "bg_c2_papershop_night.jpg", "bg_c2_cafe_closing.jpg", "cu_c2_cafetable.jpg", "cu_c2_shopcounter.jpg", "cu_c2_cloak.jpg", "cu_c2_hatch.jpg", "chase_ut_run.png"];

/* ---------------- shared by Chapters 2 and 3 ---------------- */

const seenSet = () => (state.flags.seen ||= new Set());
const preload = (files) => files.forEach((f) => (new Image().src = A(f)));

// A title card: click or press a key to go on.
function startCard(kicker, title, next) {
  $("#bg").src = A("card_chapter.jpg");
  $("#btn-case").hidden = true;
  const box = el("div", "card-text");
  const k = el("div", "kicker", box);
  const h2 = el("h2", "", box);
  const hintLine = el("div", "hint", box);
  state.rerender = () => {
    k.textContent = t(kicker);
    h2.textContent = t(title);
    hintLine.textContent = t(UI.clickToContinue);
  };
  state.rerender();
  const ui = $("#scene-ui");
  const go = () => {
    removeEventListener("keydown", key);
    ui.onclick = null;
    ui.classList.remove("catch-all");
    fadeTo(next);
  };
  const key = (e) => (e.key === "Enter" || e.key === " ") && go();
  addEventListener("keydown", key);
  ui.classList.add("catch-all");
  ui.onclick = go;
}
// The card that closes a chapter: on to the next one (when there is one), or back to the title.
function endCard({ kicker, line, on, next }) {
  $("#bg").src = A("card_chapter.jpg");
  $("#btn-case").hidden = true;
  const box = el("div", "card-text");
  const kick = el("div", "kicker", box);
  const h2 = el("h2", "", box);
  const nxt = el("div", "hint", box);
  const menu = el("div", "title-menu");
  menu.style.bottom = "260px";
  const onBtn = next && el("button", "paper-btn", menu);
  const back = el("button", "paper-btn", menu);
  state.rerender = () => {
    if (onBtn) onBtn.textContent = t(on);
    kick.textContent = t(kicker);
    h2.textContent = t(UI.toBeContinued);
    nxt.textContent = t(line);
    back.textContent = t(UI.backToTitle);
  };
  state.rerender();
  if (onBtn) onBtn.onclick = () => fadeTo(next);
  back.onclick = () => fadeTo(titleScreen);
}

// A place to look round: `keys` is everything there is to find in it. The way out appears only when all
// of it has been seen. What has been seen is kept in state.flags, so the ticks survive leaving.
function explore({ keys, done, exits, low = false }) {
  const spots = [];
  let menu = null;
  const seen = seenSet();
  const all = (...k) => k.every((x) => seen.has(x));
  const check = async () => {
    spots.forEach((s) => s.tick());
    menu?.refresh();
    if (menu || !all(...keys)) return;
    if (done && !seen.has("done:" + keys[0])) {
      seen.add("done:" + keys[0]);
      if (typeof done === "function") await done();
      else await say(done);
    }
    menu = sceneMenu(exits);
    if (low) menu.classList.add("low");
  };
  const signs = state.rerender; // the scene's painted lettering
  state.rerender = () => {
    signs?.();
    spots.forEach((s) => s.refresh());
    menu?.refresh();
  };
  // key: one key, or the list of keys the spot's closer view holds. onUse returning false leaves it open.
  const spot = (key, x, y, w, h, onUse, label = UI.examine) => {
    const own = [].concat(key);
    const s = addHotspot({ x, y, w, h, stage: true, label, done: () => all(...own), notice: !Array.isArray(key), onUse: async () => {
      const res = await onUse();
      if (res !== false && !Array.isArray(key)) seen.add(key);
      await check();
    } });
    spots.push(s);
    return s;
  };
  const talk = (a, key, onUse, label = UI.talk) => {
    const s = talkSpot(a, async () => {
      await onUse(seen.has(key));
      seen.add(key);
      await check();
    }, undefined, () => seen.has(key), label);
    s.style.zIndex = 5001; // a person in front of a thing is the one clicked
    spots.push(s);
    return s;
  };
  return { spot, talk, check, seen, all };
}

// A few words painted on a sign in the scene.
const signText = (text, x, y, size, rot, fill) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" transform="rotate(${rot} ${x} ${y})" font-family="Playfair Display, serif" font-weight="800" style="fill:${fill}">${text}</text>`;
// The wall calendar in Lý Vạn's shop: too small to read from the door, but printed.
const shopCalendar = () => letters($("#world"), (L) => signText("1930", 1106, 304, 26, 0, "#a03a28") + [0, 1, 2, 3].map((i) => signText(L("Ngày sóc", "New moon"), 1102, 322 + i * 14, 11, 0, "#3b2418")).join(""));

// The street map. `open` lists the places there is a reason to go to: [[key, scene function], …].
const MAP_PLACES = { office: [1010, 250, "mapOffice"], home: [1190, 400, "mapHome"], harbour: [1160, 640, "mapHarbour"], cafe: [420, 520, "mapCafe"], shop: [300, 340, "mapShop"] };
function openMap(open) {
  const root = el("div", "work", $("#world"));
  const head = el("div", "work-title", root);
  const body = el("div", "work-body", root);
  const guide = el("div", "work-guide", root);
  const sheet = el("div", "map-sheet", body);
  const blocks = [];
  for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) blocks.push(`<rect x="${880 + i * 72}" y="${150 + j * 78}" width="58" height="62"/>`);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) blocks.push(`<rect x="${150 + i * 64 + j * 7}" y="${250 + j * 66}" width="50" height="50"/>`);
  sheet.innerHTML = `<svg viewBox="0 0 1500 800"><rect width="1500" height="800" fill="#ead9b4"/><rect x="16" y="16" width="1468" height="768" fill="none" stroke="#6d5534" stroke-width="6"/>
    <path d="M1440 20 C1380 160 1470 300 1400 420 C1340 520 1240 560 1180 600 C900 720 560 640 40 740" fill="none" stroke="#8fb0ae" stroke-width="58"/>
    <path d="M1440 20 C1380 160 1470 300 1400 420 C1340 520 1240 560 1180 600 C900 720 560 640 40 740" fill="none" stroke="#a9c6c2" stroke-width="44"/>
    <g fill="#d3bd8f" stroke="#a78c5c" stroke-width="2">${blocks.join("")}</g>
    <path d="M560 470 C660 450 760 440 880 390" fill="none" stroke="#8a6a3f" stroke-width="16"/><path d="M560 470 C660 450 760 440 880 390" fill="none" stroke="#ead9b4" stroke-width="10" stroke-dasharray="18 10"/></svg>`;
  const pins = Object.entries(MAP_PLACES).map(([key, [x, y, label]]) => {
    const to = open.find((o) => o[0] === key);
    const pin = el("button", "map-pin" + (to ? " open" : ""), sheet);
    pin.style.left = x + "px";
    pin.style.top = y + "px";
    pin.onclick = () => (to ? fadeTo(to[1]) : toast(t(UI.mapStay)));
    return { pin, label };
  });
  const outer = state.rerender;
  state.rerender = () => {
    outer?.();
    head.textContent = t(UI.mapTitle);
    guide.textContent = t(UI.mapGuide);
    pins.forEach(({ pin, label }) => (pin.textContent = t(UI[label])));
  };
  state.rerender();
}

/* ---------------- 2.0 – 2.1: the office ---------------- */

function ch2Card() {
  // A new case: of Chapter 1's file Đông carries the blackmail letter, which this chapter is about.
  state.evidence = carried(["letter"]);
  state.flags = { ch2: true, seen: new Set(), ...carriedOver(), ...(state.flags.gaveBallBack && { gaveBallBack: true }), ...(state.flags.lampPressed && { lampPressed: true }) };
  state.pressure = 0;
  preload(CH2_ART);
  startCard(UI.chapter2, UI.chapter2Title, ch2Dawn);
}

const PREDAWN = "brightness(.62) saturate(.8)";
// 2.0 — before dawn: he has fallen asleep at his desk. Khiêm comes with the tiffin carrier.
async function ch2Dawn() {
  $("#bg").src = A("bg_office_predawn.jpg");
  pinnedBoard("brightness(.5) saturate(.75)");
  addProp("fg_office_desk_predawn.png", OFFICE_DESK_FLOOR);
  addProp("fg_office_chair_predawn.png", OFFICE_CHAIR_FLOOR);
  const asleep = pictureActor("dong2", 1150, { baseY: 716, pose: "asleep", tall: 150, dim: PREDAWN });
  asleep.style.zIndex = OFFICE_DESK_FLOOR + 2; // his arms are on the desk top
  asleep.noTurn = true;
  const dong = addActor({ img: "dong_idle.png", x: 1150, baseY: 875, scale: 495 / 760, pose: "pockets" });
  dong.hidden = true;
  dong.style.filter = PREDAWN;
  const khiem = pictureActor("khiem2", 830, { baseY: 1045, pose: "camen", man: 790, flip: true, hidden: true, dim: PREDAWN });
  state.lineHook = (line) => {
    if (line === SCRIPT2.dawnDoor[0]) {
      asleep.remove();
      dong.hidden = khiem.hidden = false;
      khiem.classList.add("fade-in");
    }
    if (line === SCRIPT2.dawnGone[0]) khiem.hidden = true;
  };
  await wait(700);
  await say(SCRIPT2.dawnSleep);
  await say([...SCRIPT2.dawnDoor, ...SCRIPT2.dawnMeal, ...SCRIPT2.dawnGone]);
  if (state.flags.gaveBallBack) return fadeTo(ch2Office);
  // He kept Bijou's ball: it is locked in the desk drawer.
  const seen = seenSet();
  let menu = null;
  const drawer = async () => {
    await closeUp({ img: "cu_p_drawer.jpg", seen, spots: [["drawer", 830, 450, 260, 225, () => say(SCRIPT2.drawer)]] });
    if (!seen.has("drawer")) return;
    menu.remove();
    menu = sceneMenu([[UI.toOffice, () => fadeTo(ch2Office)]]);
  };
  menu = sceneMenu([[UI.openDrawer, drawer]]);
  onLang(() => menu.refresh(), $("#world"));
}

// 2.1 — Cu Bi with the evening paper of the 15th.
async function ch2Office() {
  packFor("tram");
  $("#btn-case").hidden = false;
  officeSet(false);
  addActor({ img: "npc_cubi.png", ...OFFICE_VISITOR, scale: 0.96, pose: "paper" });
  await wait(600);
  await say(SCRIPT2.office);
  await showPaper(PAPER2);
  await say(knownLines(SCRIPT2.officeAfter));
  const menu = sceneMenu([[UI.openMap, () => openMap([["cafe", ch2Tram]])]]);
  onLang(() => menu.refresh(), $("#world"));
}

/* ---------------- 2.2: Auntie Ba's café ---------------- */

// the two shops across the street, seen through the café's open front
function streetSigns(first, second) {
  letters($("#world"), (L) => signText(L("TIỆM THUỐC BẮC", "HERBALIST"), 873, 420, 14, 1.5, first) + signText(L("TIỆM VẢI", "CLOTH SHOP"), 1070, 421, 17, -1, second));
}
async function ch2Cafe() {
  setBg("bg_c2_cafe.jpg");
  streetSigns("#4a3420", "#f3e3c8");
  const ba = pictureActor("ba", 700, { baseY: 960, pose: "cup", flip: true });
  const dong = ch1Actor("dong", 990, { baseY: 1030, pose: "pockets" });
  await dong.rig.ready;
  const place = explore({
    keys: ["ba", "ledger", "wrapper", "marks", "clock", "street"],
    done: async () => {
      const tu = pictureActor("tu2", 1500, { baseY: 1030, pose: "coffee" });
      tu.classList.add("fade-in");
      await say(SCRIPT2.tuCoffee);
    },
    exits: [[UI.openMap, () => openMap([["shop", ch2Shop]])]],
  });
  if (place.seen.has("done:ba")) pictureActor("tu2", 1500, { baseY: 1030, pose: "coffee" });
  const { seen } = place;
  const table = () => closeUp({
    img: "cu_c2_cafetable.jpg",
    seen,
    onOpen: (view) => {
      lay(view, "cut_c2wrapper.png", 960, 210, 640, { doc: "c2wrapper", rot: 4 });
      lay(view, "cut_c2ledger.png", 500, 240, 560, { doc: "c2ledger", rot: -6 });
    },
    spots: [
      ["ledger", 545, 310, 440, 420, async () => {
        await say(SCRIPT2.ledger.slice(0, 1));
        await showSheets({ sheet: "spread" });
        await say(SCRIPT2.ledger.slice(1));
        await showSheets({ sheet: "closings" });
        await say(SCRIPT2.ledgerClosings);
      }],
      ["wrapper", 1030, 250, 480, 560, async () => {
        await say(SCRIPT2.wrapper);
        await showSheets({ sheet: "slip" });
      }],
    ],
    buttons: [[UI.compareMarks, async () => {
      if (!seen.has("photoSaid")) await say(SCRIPT2.policePhoto);
      seen.add("photoSaid");
      if (seen.has("marks")) return say(SCRIPT.investigated);
    if (!(await compareMarks())) return;
      await say(SCRIPT2.marksMatch);
      seen.add("marks");
    }, () => seen.has("wrapper")]],
  });
  const layTable = () => {
    if (place.tableOut) return;
    place.tableOut = true;
    // the opened parcel, lying on the front table
    for (const [file, x, y, w, z] of [["cut_c2wrapper.png", 1262, 668, 190, 6], ["cut_c2ledger.png", 1262, 672, 150, 7]]) {
      const p = el("img", "on-table", $("#world"));
      p.src = A(file);
      Object.assign(p.style, { left: x + "px", top: y + "px", width: w + "px", zIndex: z });
    }
    place.spot(["ledger", "wrapper", "marks"], 1215, 655, 280, 120, table, UI.lookTable);
  };
  place.talk(ba, "ba", async (again) => {
    if (again) return say(SCRIPT2.baAgain);
    await say(has("letter") ? SCRIPT2.baLetter : SCRIPT2.baNoLetter);
    ba.rig.setPose("parcel");
    await say(SCRIPT2.baParcel);
    ba.rig.setPose("smile");
    layTable();
  });
  place.spot("clock", 175, 145, 125, 155, async () => {
    if (!seen.has("ba")) {
      await say(SCRIPT2.clockEarly);
      return false;
    }
    await say(SCRIPT2.clock);
  }, UI.lookClock);
  place.spot("street", 610, 280, 520, 310, async () => {
    await say(SCRIPT2.cafeStreet);
    await showSheets({ sheet: "cafefront" });
  }, UI.lookStreet);
  if (seen.has("ba")) layTable();
  await wait(500);
  if (!seen.has("cafeIn")) await say(SCRIPT2.cafeIntro);
  seen.add("cafeIn");
  state.inDialog = false;
  await place.check();
}

// The police photograph of the threat's flap beside the parcel wrapper: find the same embossed corner
// on both. Resolves true when found, false when put away.
function compareMarks() {
  return new Promise((resolve) => {
    const root = el("div", "work", $("#world"));
    const head = el("div", "work-title", root);
    const body = el("div", "work-body compare", root);
    const guide = el("div", "work-guide", root);
    const bar = el("div", "work-bar", root);
    const back = el("button", "paper-btn", bar);
    const found = [false, false];
    const finish = (v) => {
      root.remove();
      state.rerender = outer;
      resolve(v);
    };
    // [view, centres of the matching corner ornament, picture px]
    const panes = [[{ sheet: "flap" }, [[205, 622], [562, 580], [330, 88], [163, 262], [478, 215]]], [{ img: "ev_c2wrapper.jpg", doc: "c2wrapper" }, [[562, 565]]]].map(([view, marks], i) => {
      const pane = el("div", "compare-pane", body);
      const slot = el("div", "", pane);
      pane.onclick = (e) => {
        if (found[i]) return;
        const r = pane.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 720, y = ((e.clientY - r.top) / r.height) * 720;
        const hit = marks.find(([mx, my]) => Math.hypot(mx - x, my - y) < 68);
        if (!hit) return toast(t(UI.notThere));
        found[i] = true;
        const ring = el("div", "ring", pane);
        ring.style.left = (hit[0] / 720) * 100 + "%";
        ring.style.top = (hit[1] / 720) * 100 + "%";
        if (found.every(Boolean)) setTimeout(() => finish(true), 900);
      };
      return () => {
        slot.innerHTML = "";
        viewArt(view, slot);
      };
    });
    const outer = state.rerender;
    state.rerender = () => {
      outer?.();
      head.textContent = t(UI.compareMarks);
      guide.textContent = t(UI.compareGuide);
      back.textContent = t(UI.stepBack);
      panes.forEach((w) => w());
    };
    state.rerender();
    back.onclick = () => finish(false);
  });
}

/* ---------------- 2.3: Vạn Lợi ---------------- */

async function ch2Shop() {
  setBg("bg_c2_papershop.jpg");
  shopCalendar();
  const lyvan = pictureActor("lyvan", 1130, { baseY: 890, pose: "greet", flip: true });
  const dong = ch1Actor("dong", 1420, { baseY: 1035, pose: "pockets" });
  await dong.rig.ready;
  const place = explore({
    keys: ["lyvan", "receipt", "custbook", "covers", "c2env", "almanac", "cloak", "hatch"],
    done: SCRIPT2.shopDone,
    exits: [[UI.waitNight, () => fadeTo(ch2Alley)]],
  });
  const { seen } = place;
  const counter = () => closeUp({
    img: "cu_c2_shopcounter.jpg",
    seen,
    onOpen: (view) => {
      lay(view, "cut_c2custbook.png", 570, 270, 620, { doc: "c2custbook", rot: -2 });
      lay(view, "cut_c2envelope.png", 1190, 330, 430, { rot: 8 });
    },
    spots: [
      ["receipt", 385, 225, 200, 250, async () => {
        await showSheets({ img: "ev_c2receipt.jpg", doc: "c2receipt" });
        await say(SCRIPT2.shopReceipt);
      }],
      ["custbook", 612, 370, 540, 420, () => say(SCRIPT2.shopBook)],
      ["c2env", 1262, 350, 300, 390, async () => {
        await say(SCRIPT2.shopEnvelope);
        await showSheets({ sheet: "flap" });
        await say(SCRIPT2.shopFlap);
      }],
    ],
    buttons: [[UI.readCovers, async () => {
      await showSheets({ sheet: "bookrule" }, { sheet: "rounds" });
      seen.add("covers");
    }, () => seen.has("custbook")]],
  });
  place.talk(lyvan, "lyvan", async (again) => {
    lyvan.rig.setPose("sleeves");
    await say(again ? SCRIPT2.lyvanAgain : SCRIPT2.shopIntro);
  });
  place.spot(["receipt", "custbook", "covers", "c2env"], 230, 400, 790, 330, counter, UI.lookCounter);
  place.spot("almanac", 1056, 222, 116, 168, async () => {
    await showSheets({ sheet: "almanac" });
    await say(SCRIPT2.almanac);
  }, UI.lookAlmanac);
  place.spot(["hatch"], 1345, 200, 205, 290, () => closeUp({ img: "cu_c2_hatch.jpg", seen, spots: [["hatch", 910, 460, 310, 250, () => say(SCRIPT2.hatch)]] }), UI.lookHatch);
  place.spot(["cloak"], 1555, 262, 110, 335, () => closeUp({ img: "cu_c2_cloak.jpg", seen, spots: [["cloak", 550, 440, 290, 440, () => say(SCRIPT2.cloak)]] }), UI.lookCloak);
  await wait(500);
  state.inDialog = false;
  await place.check();
}

/* ---------------- 2.4: the alley, the chase, the catch ---------------- */

async function ch2Alley() {
  const card = firstTime("alley") && timeCard(SCRIPT2.alleyCard);
  setBg("bg_c2_alley.jpg");
  $("#stage").classList.add("dialog-top");
  el("div", "rain", $("#world"));
  const dong = ch1Actor("dong", 425, { baseY: 1036, pose: "folded" });
  dong.style.filter = "brightness(.9)";
  await dong.rig.ready;
  // the torn silk, on the bars at the end nearest the door
  const silk = el("img", "on-bars", $("#world"));
  silk.src = A("cut_c2scrap.png");
  silk.hidden = has("c2scrap");
  const place = explore({
    keys: ["bars", "stand", "backdoor"],
    done: async () => {
      const ut = pictureActor("ut", 1330, { baseY: 860, pose: "bundle", hidden: true, dim: "brightness(.92)" });
      state.lineHook = (line) => {
        if (line !== SCRIPT2.alleyUt[1]) return;
        ut.hidden = false;
        ut.classList.add("fade-in");
      };
      await say(SCRIPT2.alleyUt);
      fadeTo(ch2Chase);
    },
    exits: [],
  });
  place.spot("bars", 790, 440, 110, 200, async () => {
    await showSheets("ev_c2scrap.jpg");
    silk.hidden = true;
    await say(SCRIPT2.alleyScrap);
  }, UI.lookBars);
  place.spot("stand", 55, 500, 155, 220, () => say(SCRIPT2.alleyStand), UI.lookStand);
  place.spot("backdoor", 1150, 300, 250, 460, () => say(SCRIPT2.alleyDoor), UI.lookBackDoor);
  await (card || wait(500));
  state.inDialog = false;
  await place.check();
}

// The chase: Đông runs on the spot and the alley comes to him. Jump what is low, sidestep a rickshaw.
// Three stumbles and Út is gone; the player starts again, with help if wanted.
const CHASE = {
  fence: { file: "chase_fence.png", w: 300, h: 165, inset: 90, clear: 95 },
  crates: { file: "chase_crates.png", w: 160, h: 180, inset: 25, clear: 110 },
  basket: { file: "chase_basket.png", w: 185, h: 136, inset: 40, clear: 75 },
  rickshaw: { file: "chase_rickshaw.png", w: 480, h: 308, inset: 120, side: true },
};
// what comes, and how far after the one before (px)
const CHASE_RUN = [["basket", 1700], ["fence", 1250], ["crates", 1300], ["rickshaw", 1500], ["basket", 1450], ["fence", 1150], ["rickshaw", 1500], ["crates", 1400], ["basket", 1100], ["fence", 1150], ["rickshaw", 1450], ["crates", 1350], ["fence", 1100], ["basket", 1100]];
async function ch2Chase() {
  $("#btn-case").hidden = true;
  setBg("bg_c2_chase.jpg");
  const world = el("div", "chase", $("#world"));
  const strips = [0, 1, 2].map((i) => {
    const s = el("img", "chase-bg", world);
    s.src = A("bg_c2_chase.jpg");
    if (i % 2) s.style.scale = "-1 1"; // every other one mirrored, so the joins match
    return s;
  });
  el("div", "rain", world);
  const FLOOR = 940, H = 440, X = 430, run = MOTION.run;
  const man = el("canvas", "chase-man", world);
  man.width = run.fw;
  man.height = run.fh;
  const w = (run.fw * H) / run.fh;
  Object.assign(man.style, { width: w + "px", height: H + "px", left: X - w / 2 + "px" });
  const ctx = man.getContext("2d");
  const UT_H = 372, ut = el("div", "chase-ut", world);
  Object.assign(ut.style, { width: (270 * UT_H) / 386 + "px", height: UT_H + "px", backgroundImage: `url(${A("chase_ut_run.png")})` });
  const guide = el("div", "chase-guide", world);
  const count = el("div", "chase-count", world);
  const pad = el("div", "chase-pad", world);
  const jumpBtn = el("button", "paper-btn", pad), sideBtn = el("button", "paper-btn", pad);
  let assist = false, S = null;
  const reset = () => {
    S?.things.forEach((o) => o.node.remove());
    let x = X;
    S = { dist: 0, phase: 0, jump: -1, side: -1, hurt: 0, falls: 0, over: false };
    S.things = CHASE_RUN.map(([kind, gap]) => {
      const c = CHASE[kind];
      const node = el("img", "chase-thing", world);
      node.src = A(c.file);
      Object.assign(node.style, { width: c.w + "px", height: c.h + "px", top: FLOOR - c.h + (c.side ? -6 : 8) + "px" });
      return { ...c, node, x: (x += gap), hit: false };
    });
    S.end = x + 1100;
  };
  const write = () => {
    guide.textContent = t(UI.chaseGuide);
    jumpBtn.textContent = t(UI.jump);
    sideBtn.textContent = t(UI.dodge);
    count.textContent = `${t(UI.chaseStumbles)}: ${S.falls}/3` + (assist ? ` · ${t(UI.chaseAssist)}` : "");
  };
  state.rerender = write;
  const JUMP = 0.82, SIDE = 0.95;
  const jump = () => S.jump < 0 && S.side < 0 && (S.jump = 0);
  const side = () => S.jump < 0 && S.side < 0 && (S.side = 0);
  const key = (e) => {
    if (S.over || !world.isConnected) return;
    if (e.key === " " || e.key === "ArrowUp" || e.key === "w") jump();
    else if (e.key === "ArrowDown" || e.key === "s") side();
    else return;
    e.preventDefault();
  };
  const press = (e) => !S.over && !e.target.closest("button") && jump();
  const stop = () => {
    removeEventListener("keydown", key);
    world.removeEventListener("pointerdown", press);
  };
  addEventListener("keydown", key);
  world.addEventListener("pointerdown", press);
  jumpBtn.onpointerdown = () => !S.over && jump();
  sideBtn.onpointerdown = () => !S.over && side();
  const lost = () => {
    S.over = true;
    const box = el("div", "chase-lost", world);
    const p = el("p", "", box);
    const again = el("button", "paper-btn", box), easy = el("button", "paper-btn", box);
    const w2 = () => {
      write();
      p.textContent = t(UI.chaseLost);
      again.textContent = t(UI.chaseAgain);
      easy.textContent = t(UI.chaseAssist);
    };
    state.rerender = w2;
    w2();
    const restart = (help) => {
      assist = help;
      box.remove();
      reset();
      state.rerender = write;
      write();
      last = performance.now();
      requestAnimationFrame(tick);
    };
    again.onclick = () => restart(assist);
    easy.onclick = () => restart(true);
  };
  const draw = () => {
    strips.forEach((s, i) => (s.style.translate = `${((((i * 1920 - S.dist * 0.92) % 5760) + 5760) % 5760) - 1920}px 0`));
    const i = Math.floor(S.phase * run.n) % run.n;
    if (run.frames[i]) {
      ctx.clearRect(0, 0, run.fw, run.fh);
      ctx.drawImage(run.frames[i], 0, 0);
    }
    const air = S.jump < 0 ? 0 : 4 * 250 * (S.jump / JUMP) * (1 - S.jump / JUMP);
    const near = S.side < 0 ? 0 : Math.sin(Math.PI * Math.min(1, S.side / SIDE)) * 86;
    man.style.top = FLOOR - H - air + near + "px";
    man.style.zIndex = near > 20 ? 9 : 5;
    man.style.opacity = S.hurt > 0 && Math.floor(S.hurt * 12) % 2 ? 0.45 : 1;
    // Út draws away at a stumble and is reeled in towards the end
    const lead = 1330 + S.falls * 90 - 420 * Math.max(0, S.dist / S.end - 0.55) + Math.sin(S.dist / 500) * 24;
    const f = Math.floor(S.dist / 118) % 6;
    Object.assign(ut.style, { left: lead + "px", top: FLOOR - UT_H - 6 + "px", backgroundPosition: `${(f / 5) * 100}% 0` });
    S.things.forEach((o) => {
      const sx = o.x - S.dist;
      o.node.hidden = sx > 2100 || sx < -700;
      o.node.style.left = sx - o.w / 2 + "px";
    });
    return { air, near };
  };
  let last = performance.now();
  const tick = async (now) => {
    if (!world.isConnected) return stop();
    if (S.over) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const v = (assist ? 560 : 760) * (S.hurt > 0 ? 0.55 : 1);
    S.dist += v * dt;
    S.phase = (S.phase + (v * dt) / (run.cycle * H)) % 1;
    S.hurt = Math.max(0, S.hurt - dt);
    if (S.jump >= 0 && (S.jump += dt) >= JUMP) S.jump = -1;
    if (S.side >= 0 && (S.side += dt) >= SIDE) S.side = -1;
    const { air, near } = draw();
    for (const o of S.things) {
      const half = o.w / 2 - o.inset + (assist ? 0 : 20);
      if (o.hit || Math.abs(o.x - S.dist - X) > half) continue;
      if (o.side ? near > 30 : air > o.clear) continue;
      o.hit = true;
      if (assist) continue; // with help on, he brushes past
      S.falls += 1;
      S.hurt = 0.8;
      write();
      $("#stage").classList.remove("shake");
      void $("#stage").offsetWidth;
      $("#stage").classList.add("shake");
      if (S.falls === 3) return lost();
    }
    if (S.dist + X > S.end) {
      S.over = true;
      stop();
      return fadeTo(ch2Catch);
    }
    requestAnimationFrame(tick);
  };
  reset();
  write();
  draw();
  await wait(900);
  for (let i = 0; i < 50 && !run.frames[0]; i++) await wait(100); // his frames may still be unpacking
  last = performance.now();
  requestAnimationFrame(tick);
}

// The first reveal: caught in the rain, and what was in the bundle.
async function ch2Catch() {
  setBg("cg_2_catch.jpg");
  $("#btn-case").hidden = false;
  $("#stage").classList.add("dialog-cg");
  el("div", "rain", $("#world"));
  const bg = $("#bg");
  bg.style.animation = "none";
  void bg.offsetWidth;
  bg.style.animation = "cg 1.6s ease-out";
  await wait(1500);
  await say(SCRIPT2.catch);
  await showSheets({ img: "ev_c2bundle.jpg", doc: "c2bundle" });
  await say(SCRIPT2.bundle);
  await showSheets({ sheet: "clip" }, { sheet: "trials" });
  await say(SCRIPT2.bundleTrials);
  await showSheets({ img: "ev_c2signed.jpg", doc: "c2signed" });
  await say(SCRIPT2.signed);
  await showSheets({ sheet: "signedback" });
  await say(SCRIPT2.signedBack);
  fadeTo(ch2Kitchen);
}

/* ---------------- 2.5: the kitchen book; 2.6: the rickshaw puller ---------------- */

async function ch2Kitchen() {
  const card = firstTime("kitchen") && timeCard(SCRIPT2.kitchenCard);
  const NIGHT = "brightness(.86) sepia(.12)"; // lamplight
  setBg("bg_v_kitchen_night.jpg");
  const nam = actor("thimnam", 760, { baseY: 985, pose: "cloth", flip: true, dim: NIGHT, man: 730 });
  const dong = actor("dong", 1795, { baseY: 1050, pose: "pockets", dim: NIGHT, man: 730 });
  await Promise.all([nam.rig.ready, dong.rig.ready]);
  const PAGES = ["page21", "page28", "page30", "hand", "checkleaf"];
  const { seen } = { seen: seenSet() };
  const X = 210, Y = 130; // where the leaves lie in the view
  const book = () => closeUp({
    img: "cu_ledger.jpg",
    seen,
    onOpen: (view) => {
      const shade = el("div", "view-shade", view);
      const art = sheetArt("kitchen", shade);
      Object.assign(art.style, { position: "absolute", left: X + "px", top: Y + "px", width: "1500px", height: "820px" });
      onLang(art.write, art);
    },
    spots: [
      ...[21, 28, 30].map((d, i) => [`page${d}`, X + 10 + i * 450, Y + 10, 420, 446, () => say(SCRIPT2.kitchenLeaf[d])]),
      ["hand", X + 10, Y + 500, 700, 290, () => say(SCRIPT2.kitchenHand)],
      ["checkleaf", X + 740, Y + 500, 730, 290, () => say(SCRIPT2.kitchenCheck)],
    ],
  });
  const place = explore({ keys: ["nam", ...PAGES], done: SCRIPT2.kitchenDone, exits: [[UI.toCorner, () => fadeTo(ch2Corner)]] });
  let bookSpot = null;
  const layBook = () => (bookSpot ||= place.spot(PAGES, 1455, 662, 150, 72, book, UI.kitchenBook)); // on the kitchen table
  place.talk(nam, "nam", async (again) => {
    if (again) return say(SCRIPT.heard);
    await say(SCRIPT2.kitchenNam);
    layBook();
  });
  if (seen.has("nam")) layBook();
  await (card || wait(500));
  state.inDialog = false;
  await place.check();
}

async function ch2Corner() {
  setBg("bg_c2_corner.jpg");
  letters($("#world"), () => signText("VẠN LỢI", 1121, 486, 25, -2, "#cda968"));
  el("div", "rain", $("#world"));
  const hoa = pictureActor("hoa", 890, { baseY: 985, pose: "tell", flip: true, dim: "brightness(.92)" });
  const dong = actor("dong", 1285, { baseY: 1020, pose: "pockets", dim: "brightness(.9)" });
  await dong.rig.ready;
  const place = explore({ keys: ["hoa", "stand2", "litHatch"], exits: [[UI.toCounter, () => fadeTo(ch2Cross)]] });
  place.talk(hoa, "hoa", async (again) => {
    if (again) return say(SCRIPT2.hoaAgain);
    await say(SCRIPT2.hoa.slice(0, 2));
    hoa.rig.setPose("ticket");
    await showSheets({ img: "ev_c2ticket.jpg", doc: "c2ticket" });
    await say(SCRIPT2.hoa.slice(2));
    hoa.rig.setPose("tell");
    await say(SCRIPT2.hoaDock);
    await say(SCRIPT2.hoaAgain);
  });
  place.spot("stand2", 50, 540, 670, 440, () => say(SCRIPT2.alleyStand), UI.lookStand);
  place.spot("litHatch", 1370, 480, 120, 170, () => say(SCRIPT2.litHatch), UI.lookLitHatch);
  await wait(500);
  await say(SCRIPT2.cornerIntro);
  await place.check();
}

/* ---------------- 2.7: cross-examination ---------------- */

function shopAtNight() {
  setBg("bg_c2_papershop_night.jpg");
  shopCalendar();
  const dim = "brightness(.88)";
  return {
    ut: pictureActor("ut", 700, { baseY: 1055, pose: "caught", flip: true, dim }),
    lyvan: pictureActor("lyvan", 1010, { baseY: 1000, pose: "sleeves", flip: true, dim }),
    dim,
  };
}
async function ch2Cross() {
  const { lyvan, ut, dim } = shopAtNight();
  actor("dong", 1370, { baseY: 1040, pose: "folded", dim });
  pictureActor("hoa", 1660, { baseY: 1025, pose: "ticket", dim });
  lyvan.rig.setPose("accuse");
  await wait(500);
  await crossExam({
    title: UI.testimonyCh2,
    guide: SCRIPT2.crossGuide,
    points: POINTS2,
    fail: SCRIPT2.fail,
    badEnd: ch2BadEnd,
    done: ch2LetGo,
  });
}
// Two witnesses crack and Lý Vạn shuts the book.
async function ch2LetGo() {
  const { lyvan, dim } = shopAtNight();
  lyvan.rig.setPose("book");
  actor("dong", 1370, { baseY: 1040, pose: "pockets", dim });
  await wait(600);
  await say(SCRIPT2.letGo);
  fadeTo(ch2End);
}

// What is wrong with an answer; the four puzzles on paper that go with the checkpoints.
function dateForm() {
  return workSheet(UI.dateTitle, (body) => {
    const row = el("div", "form-row", body);
    const left = el("div", "form-col", row), right = el("div", "form-pic tall", row);
    const pic = el("div", "form-pic", left);
    const boxes = el("div", "form-boxes", left);
    const d = numberBox(boxes, 2, UI.day), m = numberBox(boxes, 2, UI.month), y = numberBox(boxes, 4, UI.year);
    return {
      write() {
        pic.innerHTML = right.innerHTML = "";
        viewArt({ img: "ev_c2ticket.jpg", doc: "c2ticket" }, pic);
        viewArt({ sheet: "almanac" }, right);
        [d, m, y].forEach((b) => b.write());
      },
      check() {
        if ([d, m, y].some((b) => b.value == null)) return null;
        if (y.value === 1930 && d.value === 14 && m.value === 9) return true;
        return (y.value === 1930 && WRONG2.date[`${d.value}/${m.value}`]) || WRONG2.date.other;
      },
    };
  });
}
function doorForm() {
  return workSheet(UI.doorTitle, (body) => {
    const row = el("div", "form-row", body);
    const left = el("div", "form-col", row), right = el("div", "form-pic wide", row);
    const slip = el("div", "form-pic slip", left);
    const boxes = el("div", "form-boxes", left);
    const n = numberBox(boxes, 3, UI.houseNumber);
    let street = "";
    const btns = [["canton", "rue de Canton"], ["paris", "rue de Paris"]].map(([key, name]) => {
      const b = el("button", "paper-btn pick", boxes, name);
      b.onclick = () => {
        street = key;
        btns.forEach((o) => o.classList.toggle("on", o === b));
      };
      return b;
    });
    return {
      write() {
        slip.innerHTML = right.innerHTML = "";
        viewArt({ sheet: "slip" }, slip);
        viewArt({ sheet: "rounds" }, right);
        n.write();
      },
      check() {
        if (n.value == null || !street) return null;
        if (street === "canton" && n.value === 26) return true;
        return WRONG2.door[street + n.value] || WRONG2.door[n.value] || WRONG2.door.other;
      },
    };
  });
}
function sumForm() {
  return workSheet(UI.sumTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const row = el("div", "form-row leaves", body);
    let chosen = 0;
    const pages = [21, 28, 30].map((day) => {
      const col = el("div", "form-col", row);
      const leaf = el("button", "leaf", col);
      const boxes = el("div", "form-boxes", col);
      const d = numberBox(boxes, 2, "$"), c = numberBox(boxes, 2, "xu");
      leaf.onclick = () => {
        chosen = day;
        pages.forEach((p) => p.leaf.classList.toggle("on", p.day === day));
        draw();
      };
      return { day, leaf, d, c };
    });
    const loose = el("div", "loose", body);
    const L = (vi, en) => (state.lang === "vi" ? vi : en);
    // the loose piece is offered up a finger's breadth below the cut of the page chosen
    const draw = () => {
      pages.forEach((p) => (p.leaf.innerHTML = `<svg class="doc-sheet" viewBox="0 0 430 590">${marketPage(p.day, L, { model: p.day === chosen ? 14 : null })}</svg>`));
      loose.innerHTML = `<svg class="doc-sheet" viewBox="0 0 430 140" ${chosen ? 'opacity=".25"' : ""}>${modelBack(0, 0, 420, 130, 150, -45, 90)}</svg>`;
    };
    return {
      write() {
        guide.textContent = t(UI.sumGuide);
        pages.forEach((p) => [p.d, p.c].forEach((b) => b.write()));
        pages.forEach((p) => (p.c.wrap.querySelector("span").textContent = "¢"));
        draw();
      },
      check() {
        if (!chosen || pages.some((p) => p.d.value == null || p.c.value == null)) return null;
        if (pages.some((p) => `${p.d.value}$${String(p.c.value).padStart(2, "0")}` !== MARKET[p.day].total)) return WRONG2.sum;
        return chosen === 28 || WRONG2[`leaf${chosen}`];
      },
    };
  });
}
function custodyForm() {
  return workSheet(UI.custodyTitle, (body) => {
    const guide = el("div", "work-guide", body);
    const row = el("div", "form-row", body);
    const pic = el("div", "form-pic wide", row);
    const list = el("div", "form-col checks", row);
    const picks = UI.custody.map(() => {
      const b = el("button", "check", list);
      b.onclick = () => b.classList.toggle("on");
      return b;
    });
    return {
      write() {
        guide.textContent = t(UI.custodyGuide);
        pic.innerHTML = `<svg class="doc-sheet" viewBox="0 0 740 860">${checkLeaf((vi, en) => (state.lang === "vi" ? vi : en))}<g transform="translate(0 330)">${SHEET.clip.draw((vi, en) => (state.lang === "vi" ? vi : en))}</g></svg>`;
        picks.forEach((b, i) => (b.textContent = t(UI.custody[i])));
      },
      check() {
        const on = picks.map((b) => b.classList.contains("on"));
        if (!on.some(Boolean)) return null;
        if (on[0]) return WRONG2.before;
        if (on[3]) return WRONG2.shop;
        return (on[1] && on[2]) || WRONG2.half;
      },
    };
  });
}
// The second reveal: the loose piece slides up under the cut of 28 August and the figures close.
async function modelReveal() {
  const root = el("div", "work reveal", $("#world"));
  $("#dialog").hidden = $("#portrait").hidden = true;
  root.innerHTML = `<svg class="doc-sheet" viewBox="0 0 430 600">${marketPage(28, (vi, en) => (state.lang === "vi" ? vi : en), { model: 0 })}</svg>`;
  await wait(3600);
  root.remove();
}

// Bad ending: a man out on bail with a bundle of opium in his arms.
async function ch2BadEnd() {
  $("#btn-case").hidden = true;
  const { lyvan, dim } = shopAtNight();
  lyvan.rig.setPose("accuse");
  pictureActor("dong2", 1330, { baseY: 1040, pose: "bundle", dim });
  const officer = pictureActor("constable", 1640, { baseY: 1050, pose: "ask", dim, hidden: true });
  let art = null;
  state.lineHook = (line) => {
    art?.remove();
    art = null;
    if (line === SCRIPT2.badEnd[0]) {
      officer.hidden = false;
      officer.classList.add("fade-in");
    }
    if (line.art) {
      art = el("div", "shown-views", $("#world"));
      viewArt({ img: "ev_c2bundle.jpg", doc: "c2bundle" }, art);
    }
  };
  await wait(700);
  await say(SCRIPT2.badEnd);
  fadeTo(ch2BadCard);
}
function ch2BadCard() {
  badEndCard({ bg: "bg_c2_papershop_night.jpg", cls: "bars", title: SCRIPT2.badTitle, line: SCRIPT2.badLine, ...secondChance(ch2Cross, "letter") });
}

/* ---------------- 2.8 ---------------- */

async function ch2End() {
  setBg("bg_c2_cafe_closing.jpg");
  $("#stage").classList.add("dialog-top"); // the ledger on the table stays in view
  streetSigns("#b3a183", "#b3a183");
  pictureActor("ba", 700, { baseY: 950, pose: "smile", flip: true, dim: "brightness(.72)" }).noTurn = true;
  pictureActor("dong2", 1130, { baseY: 1010, pose: "ledger", flip: true, dim: "brightness(.85)" }).noTurn = true;
  await wait(700);
  await say(SCRIPT2.ending);
  await showSheets({ sheet: "spread" });
  await say(SCRIPT2.endingLast);
  await wait(500);
  fadeTo(ch2EndCard);
}
function ch2EndCard() {
  endCard({ kicker: UI.endCh2Kicker, line: UI.nextChapter3, on: UI.continueCh3, next: typeof ch3Card === "function" ? ch3Card : null });
}
