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
  const FLAT_IN = [...STREET, "fur", "glass", "cubi", "night", "sang"];
  const FLAT_OUT = [...FLAT_IN, "fish", "ball"];
  const DESK = ["bail", "autopsy", "statements"];
  const STUDY = [...DESK, "watch", "letter", "tea", "scrap", "envelope", "scratch", "splinter", "studykey", "window"];
  const VILLA = [...STUDY, "web", "footprints"];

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
      ["street", "Street", STREET, none],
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
      ["ch1Study", "Study", DESK, none],
      ["ch1Corridor", "Kitchen corridor", STUDY, studyDone],
      ["ch1Parlour", "Parlour", STUDY, studyDone],
      ["ch1Garden", "Back garden", STUDY, studyDone],
      ["ch1Board", "Reconstruction board", VILLA, villaDone],
      ["ch1Cross", "Cross-examination", VILLA, villaDone],
      ["ch1BadEnd", "Bad ending", VILLA, villaDone],
      ["ch1Ending", "Ending", VILLA, villaDone],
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
