// Tester tools, on only when the address has ?test (players never see them). Jump to the start of
// any scene with the case file as it would be there, or save the current point and come back to it.
// Every jump reloads the page, so nothing from the scene being left can run on into the new one;
// reloading (F5) after a jump restarts that scene.
(() => {
  const params = new URLSearchParams(location.search);
  if (!params.has("test")) return;
  const SAVE = "dtd-test-point";

  // What the case file holds on reaching each part (the `give`s of the scripts before it).
  const STREET = ["photo"];
  const FLAT_IN = [...STREET, "glass", "cubi", "night", "sang"];
  const FLAT_OUT = [...FLAT_IN, "fur", "fish", "ball"];
  const DESK = ["bail", "autopsy", "statements"];
  const STUDY = [...DESK, "watch", "letter", "tea", "scrap", "envelope", "scratch", "splinter", "studykey", "window"];
  const VILLA = [...STUDY, "web", "footprints"];

  const CH2_CAFE = ["letter", "c2ledger", "c2wrapper"];
  const CH2_SHOP = [...CH2_CAFE, "c2receipt", "c2custbook", "c2envelope"];
  const CH2_CATCH = [...CH2_SHOP, "c2scrap"];
  const CH2_KITCHEN = [...CH2_CATCH, "c2bundle", "c2signed"];
  const CH2_CROSS = [...CH2_KITCHEN, "c2kitchen", "c2ticket"];
  const ch2 = () => ({ ch2: true, seen: new Set() });

  const CH3_IN = ["letter", "c2ledger", "c2bundle", "c3note"];
  const CH3_HOLD = [...CH3_IN, "c3bachin", "c3map", "c3tally"];
  const CH3_PLANK = [...CH3_HOLD, "c3scarf", "c3manifest", "c3pass", "c3cipher", "c3opium"];
  const CH3_CROSS = [...CH3_PLANK, "c3crane"];
  const ch3 = (more = {}, ...seen) => () => ({ ch2: true, ch3: true, seen: new Set(seen), ...more });
  const ch3Read = ["duty", "leave", "crane", "fabre", "customsIn", "Lman", "Lstamp", "Ldock", "Lcarbon", "Lledger", "Llog", "Lcheck", "Lland"];

  const CH4_NEWS = ["paper", "scrap", "c4archive", "c4notebook"];
  const CH4_WRECK = [...CH4_NEWS, "c4galley", "c4proof"];
  const CH4_SWITCH = [...CH4_WRECK, "c4hanh", "c4log"];
  const CH4_PRINT = [...CH4_SWITCH, "c4print"];
  const CH4_CROSS = [...CH4_PRINT, "watch", "statements", "autopsy"];
  const print = { print: { flip: false, zoom: 1, x: 0, y: 0 } };
  const ch4 = (more = {}, ...seen) => () => ({ ch2: true, ch3: true, ch4: true, wellSeen: true, talked: new Set(["khiem", "lai", "thimnam", "tu"]), seen: new Set(seen), ...more });

  const CH5_LATE = { trialOpen: true, seoBroken: true, ringSolved: true, lampPressed: true, utTold: true };
  const ch5 = (more = {}) => () => ({ ...ch4(print)(), ch5: true, hingeSeen: true, cornerSeen: true, boltSeen: true, lockTested: true, ...more });

  const none = () => ({});
  const studyDone = () => ({
    seen: new Set(["tea", "watch", "letter", "ash", "drawer", "scratch", "splinter", "key", "hinge", "corner", "sideDoor", "latch", "latchTest"]),
    lockTested: true, keyLifted: true, hingeSeen: true, cornerSeen: true, boltSeen: true,
  });
  const villaDone = () => {
    const flags = studyDone();
    ["table", "prints", "well", "web", "vasseurGarden"].forEach((k) => flags.seen.add(k));
    return { ...flags, talked: new Set(["khiem", "lai", "thimnam", "tu"]), tuLetter: true, ledgerSeen: true, wellSeen: true, kitchenDoorSeen: true, allSeenSaid: true };
  };

  // [scene function, menu name, evidence, flags]
  const SCENES = {
    Prologue: [
      ["titleScreen", "Title screen", [], none],
      ["coldOpen", "Cold open", [], none],
      ["office", "Office", [], none],
      ["toStreet", "Way: to the street", STREET, none],
      ["street", "Street", STREET, none],
      ["toFlat", "Way: up the stairs", FLAT_IN, none],
      ["flat", "Duval's flat", FLAT_IN, none],
      ["balcony", "Balcony", FLAT_IN, () => ({ flatLooked: new Set(["door"]), flatSeen: true })],
      ["testimony", "Cross-examination", FLAT_OUT, none],
      ["badEndPrologue", "Bad ending", FLAT_OUT, none],
      ["resolution", "Lemaire returns the cat", FLAT_OUT, none],
      ["evening", "That evening", [...FLAT_OUT, "words"], none],
      ["epilogue", "Epilogue", [...FLAT_OUT, "words", "paper", "note"], none],
    ],
    "Chapter 1": [
      ["ch1Card", "Chapter card", [], none],
      ["ch1Arrival", "Arrival", [], none],
      ["ch1Room", "Interrogation", [], none],
      ["ch1Dinner", "Dinner flashback", [], none],
      ["ch1AfterDinner", "After dinner", [], none],
      ["ch1RoomAfter", "Interrogation, after", [], none],
      ["ch1Desk", "Front desk, bail", [], none],
      ["ch1Drive", "Way: the drive to the villa", DESK, none],
      ["ch1Study", "Study", DESK, none],
      ["ch1Sealed", "The study is sealed", STUDY, studyDone],
      ["ch1Corridor", "Kitchen corridor", STUDY, studyDone],
      ["ch1Kitchen", "Kitchen", STUDY, studyDone],
      ["ch1Parlour", "Parlour", STUDY, studyDone],
      ["ch1Garden", "Back garden", STUDY, studyDone],
      ["ch1Board", "Reconstruction board", VILLA, villaDone],
      ["ch1Cross", "Cross-examination", VILLA, villaDone],
      ["ch1BadEnd", "Bad ending", VILLA, villaDone],
      ["ch1Ending", "Ending", VILLA, villaDone],
    ],
    "Chapter 2": [
      ["ch2Card", "Chapter card", [], none],
      ["ch2Dawn", "Before dawn, ball kept", ["letter"], ch2],
      ["ch2Office", "Office", ["letter"], ch2],
      ["ch2Tram", "Way: the tram to Chợ Lớn", ["letter"], ch2],
      ["ch2Cafe", "Auntie Ba's café", ["letter"], ch2],
      ["ch2Shop", "Vạn Lợi paper shop", CH2_CAFE, ch2],
      ["ch2Alley", "Back alley", CH2_SHOP, ch2],
      ["ch2Chase", "Chase", CH2_CATCH, ch2],
      ["ch2Catch", "Caught", CH2_CATCH, ch2],
      ["ch2Kitchen", "Kitchen book", CH2_KITCHEN, ch2],
      ["ch2Corner", "Rickshaw puller", [...CH2_KITCHEN, "c2kitchen"], ch2],
      ["ch2Cross", "Cross-examination", CH2_CROSS, ch2],
      ["ch2BadEnd", "Bad ending", CH2_CROSS, ch2],
      ["ch2End", "Ending", CH2_CROSS, ch2],
    ],
    "Chapter 3": [
      ["ch3Card", "Chapter card", [], none],
      ["ch3Office", "Office", CH3_IN.slice(0, 3), ch3()],
      ["ch3Quay", "Bến Nghé at ten", CH3_IN, ch3()],
      ["ch3Hold", "Hold of barge No. 3", CH3_HOLD, ch3()],
      ["ch3Gangplank", "Gangplank", CH3_PLANK, ch3()],
      ["ch3CastOff", "Cast-off", CH3_PLANK, ch3()],
      ["ch3Tail", "Tailing the barge", CH3_PLANK, ch3({ castOff: true })],
      ["ch3KhanhHoi", "Khánh Hội", CH3_PLANK, ch3({ castOff: true, tailWon: true })],
      ["ch3Customs", "Customs post", CH3_PLANK, ch3({ castOff: true, tailWon: true })],
      ["ch3Count", "Barge returns", CH3_CROSS, ch3({ castOff: true, tailWon: true, cipherSolved: true }, ...ch3Read)],
      ["ch3Cross", "Cross-examination", CH3_CROSS, ch3({ castOff: true, tailWon: true, cipherSolved: true, counted: true }, ...ch3Read, "belt")],
      ["ch3BadEnd", "Bad ending", CH3_CROSS, ch3({ castOff: true, cipherSolved: true, counted: true }, ...ch3Read, "belt")],
      ["ch3End", "Ending", CH3_CROSS, ch3({ castOff: true, cipherSolved: true, counted: true }, ...ch3Read, "belt")],
    ],
    "Chapter 4": [
      ["ch4Card", "Chapter card", [], none],
      ["ch4News", "Newsroom", ["paper", "scrap"], ch4()],
      ["ch4Phone", "Two calls", CH4_NEWS, ch4()],
      ["ch4Intruder", "Break-in", CH4_NEWS, ch4()],
      ["ch4Wrecked", "After the break-in", CH4_NEWS, ch4()],
      ["ch4Switchboard", "Switchboard room", CH4_WRECK, ch4()],
      ["ch4Darkroom", "Darkroom", CH4_SWITCH, ch4()],
      ["ch4Desk", "Vasseur brings the watch", CH4_PRINT, ch4(print)],
      ["ch4Cross", "Cross-examination", CH4_CROSS, ch4(print)],
      ["ch4BadEnd", "Bad ending", CH4_CROSS, ch4(print)],
      ["ch4Order", "The order", CH4_CROSS, ch4(print)],
      ["ch4Van", "Ending", [...CH4_CROSS, "c4seo"], ch4(print)],
    ],
    "Chapter 5": [
      ["ch5Card", "Chapter card", [], none],
      ["ch5Cell", "Cell, morning", CH5_FILE, ch5()],
      ["ch5Files", "Courtroom, the papers", CH5_FILE, ch5()],
      ["ch5Seo", "Phase 1: Sẹo", CH5_FILE, ch5({ trialOpen: true })],
      ["ch5Lai", "Phase 2: Lài", CH5_FILE, ch5({ trialOpen: true })],
      ["ch5Quay", "Phase 3: the quay", [...CH5_FILE, "c5photo"], ch5({ trialOpen: true, seoBroken: true })],
      ["ch5Ut", "Út", [...CH5_FILE, "c5photo"], ch5({ trialOpen: true, seoBroken: true, ringSolved: true })],
      ["ch5Garden", "Phase 4: desk and garden", [...CH5_FILE, "c5photo"], ch5(CH5_LATE)],
      ["ch5BadEnd", "Bad ending", CH5_FILE, ch5(CH5_LATE)],
      ["ch5Confess", "Confession", [...CH5_FILE, "c5photo", "c5cloth", "c5shoes"], ch5(CH5_LATE)],
      ["ch5Obeyed", "“I obeyed”", CH5_FILE, ch5(CH5_LATE)],
      ["ch5Paper", "The folded paper", CH5_FILE, ch5(CH5_LATE)],
      ["ch5Steps", "Courthouse steps, ball kept", CH5_FILE, ch5(CH5_LATE)],
      ["ch5Cafe", "Café, that evening", CH5_FILE, ch5(CH5_LATE)],
      ["ch5Night", "That night", CH5_FILE, ch5(CH5_LATE)],
    ],
  };
  const all = Object.values(SCENES).flat();
  const nameOf = (id) => all.find((s) => s[0] === id)?.[1] || id;

  // Flags hold Sets, which JSON drops.
  const pack = (key, v) => (v instanceof Set ? { set: [...v] } : v);
  const unpack = (key, v) => (v && Array.isArray(v.set) ? new Set(v.set) : v);
  const saved = () => {
    try { return JSON.parse(localStorage.getItem(SAVE), unpack); } catch { return null; }
  };

  let current = "titleScreen";
  const fade = window.fadeTo;
  window.fadeTo = (fn) => {
    current = fn.name;
    return fade(fn);
  };

  const jump = (query) => location.assign(`${location.pathname}?test${query}`);
  function start(id, evidence, flags) {
    if (id === "titleScreen" || typeof window[id] !== "function") return;
    state.evidence = [...evidence];
    state.flags = flags;
    state.pressure = 0;
    if (!flags.board) { // what earlier cases left on the office corkboard, then this one's finds
      const at = Object.values(SCENES).findIndex((g) => g.some((s) => s[0] === id));
      [FLAT_OUT, VILLA, CH2_CROSS, CH3_CROSS, CH4_CROSS].slice(0, at).flat().concat(evidence).forEach(pinUp);
    }
    $("#btn-case").hidden = !evidence.length;
    fadeTo(window[id]);
  }

  // The menu sits on the page, outside the game's stage.
  const make = (tag, css, parent, text = "") => {
    const e = document.createElement(tag);
    e.style.cssText = css;
    e.textContent = text;
    parent.appendChild(e);
    return e;
  };
  const BTN = "font:14px sans-serif;padding:6px 10px;border:1px solid #7a6a50;border-radius:6px;background:#f1e6cc;color:#2b1d14;cursor:pointer;text-align:left";
  const root = make("div", "position:fixed;left:8px;bottom:8px;z-index:999999;font:14px sans-serif", document.body);
  const panel = make("div", "display:none;flex-direction:column;gap:6px;max-height:80vh;overflow:auto;width:230px;margin-bottom:6px;padding:10px;background:#2b1d14ee;border-radius:10px", root);
  const toggle = make("button", BTN + ";opacity:.8", root, "Test ▲");
  const show = (open) => (panel.style.display = open ? "flex" : "none");
  toggle.onclick = () => {
    toggle.blur(); // Enter and Space belong to the dialogue
    show(panel.style.display === "none");
  };
  addEventListener("keydown", (e) => e.key === "`" && toggle.onclick());

  const button = (text, onClick) => {
    const b = make("button", BTN, panel, text);
    b.onclick = () => {
      b.blur();
      onClick(b);
    };
    return b;
  };
  let load = null;
  const loadText = () => {
    const point = saved();
    load.textContent = point ? `Load saved point (${nameOf(point.scene)})` : "Load saved point (none yet)";
    load.disabled = !point;
  };
  button("Save this point", (b) => {
    localStorage.setItem(SAVE, JSON.stringify({ scene: current, evidence: state.evidence, flags: state.flags }, pack));
    b.textContent = `Saved: ${nameOf(current)}`;
    loadText();
  });
  load = button("", () => jump("&load"));
  loadText();
  for (const [group, scenes] of Object.entries(SCENES)) {
    make("div", "color:#f1e6cc;font-weight:700;margin-top:6px", panel, group);
    for (const [id, name] of scenes) button(name, () => jump(`&scene=${id}`));
  }

  addEventListener("DOMContentLoaded", () => {
    const point = params.has("load") && saved();
    const entry = all.find((s) => s[0] === params.get("scene"));
    if (point) start(point.scene, point.evidence, point.flags);
    else if (entry) start(entry[0], entry[2], entry[3]());
  });
})();
