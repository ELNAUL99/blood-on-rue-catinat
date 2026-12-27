// On the way: short travel scenes between places, and the dark time cards for jumps in time.
// Rule and list: assets/v3/plan-travel.md. A travel scene plays the first time Đông goes to a really
// different place, never for rooms of one house, a way back, a chase or a retry. A click, Enter or
// Space skips the lot. Pictures: tools/build_travel.py.
Object.assign(UI, { skipTravel: { vi: "Bấm để bỏ qua", en: "Click to skip" } });

const TRAVEL_ART = {
  street: ["tr_p_street1.jpg", "tr_p_street2.jpg"],
  stairs: ["tr_p_stairs1.jpg", "tr_p_stairs2.jpg"],
  car: ["tr_road.jpg", "tr_car.webp", "tr_wheel1.webp", "tr_wheel2.webp"],
  tram: ["tr_cholon.jpg", "tr_tram.webp"],
};
// Called in the scene before, so the way is loaded when he sets out.
const packFor = (trip) => TRAVEL_ART[trip].forEach((f) => (new Image().src = A(f)));
// True the first time only (the flags are carried by a save point).
function firstTime(trip) {
  const been = (state.flags.travelled ||= new Set());
  return !been.has(trip) && !!been.add(trip);
}
const onSkip = (node, go) => {
  const key = (e) => {
    if (!node.isConnected) return removeEventListener("keydown", key);
    if ((e.key !== "Enter" && e.key !== " ") || e.repeat || !$("#modal").hidden) return;
    e.preventDefault();
    go();
  };
  addEventListener("keydown", key);
  node.addEventListener("click", go);
};

// "Later that afternoon": a dark card over the scene, which is already set behind it. Call it first
// in the scene and wait for it before the first line.
function timeCard({ time, place }) {
  const card = el("div", "time-card", $("#stage"));
  el("div", "time-card-time", card).textContent = t(time);
  if (place) el("div", "time-card-place", card).textContent = t(place);
  return new Promise((done) => {
    let over = false;
    const go = () => {
      if (over) return;
      over = true;
      card.classList.add("gone");
      setTimeout(() => (card.remove(), done()), 500);
    };
    onSkip(card, go);
    setTimeout(go, 2900);
  });
}

// The frame of every travel scene: black until its pictures are in, then `draw`, for `ms`, then `next`.
// With `lines` it lasts as long as the talk does.
async function travel(trip, { draw, ms, lines, next }) {
  const caseBtn = $("#btn-case"), wasHidden = caseBtn.hidden;
  caseBtn.hidden = true;
  const root = el("div", "travel", $("#world"));
  let over = false;
  const go = () => {
    if (over) return;
    over = true;
    caseBtn.hidden = wasHidden;
    fadeTo(next);
  };
  if (!lines) onSkip(root, go);
  await Promise.all(TRAVEL_ART[trip].map((f) => {
    const i = new Image();
    i.src = A(f);
    return i.decode().catch(() => {}); // a picture that fails must not hold him up
  }));
  if (over) return;
  const view = el("div", "travel-view", root);
  draw(view);
  if (lines) {
    root.addEventListener("click", () => advance && advance());
    await wait(1700);
    await say(lines);
    await wait(500);
    return go();
  }
  const hint = el("div", "travel-skip", root);
  state.rerender = () => (hint.textContent = t(UI.skipTravel));
  state.rerender();
  await wait(ms);
  if (root.isConnected) go();
}
// Two still pictures, each drifting a little, the second fading in over the first.
const stills = (files) => (view) => files.forEach((f, i) => {
  const pic = el("img", `travel-still drift${i + 1}`, view);
  pic.src = A(f);
  if (i) pic.style.animationDelay = `0s, ${i * 2.6}s`;
});
// A strip that rolls past without end: the picture, its mirror image, and the picture again.
function rolling(view, file, cls = "") {
  const roll = el("div", `rolling ${cls}`, view);
  for (let i = 0; i < 3; i++) el("img", i % 2 ? "mirrored" : "", roll).src = A(file);
}

// Prologue: out of the house door on to rue Catinat, a look up at No. 14 across the street.
const toStreet = () => travel("street", { draw: stills(TRAVEL_ART.street), ms: 5600, next: street });
// Prologue: up the stairs of No. 14, to Madame Duval's door.
const toFlat = () => travel("stairs", { draw: stills(TRAVEL_ART.stairs), ms: 5400, next: flat });
// Chapter 1: from the Bót to the villa. Uncle Tư drives, Đông sits beside him, Vasseur behind.
const ch1Drive = () => {
  $("#stage").classList.add("dialog-top", "riding");
  return travel("car", {
    draw: (view) => {
      rolling(view, "tr_road.jpg", "road");
      el("div", "car-shadow", view);
      const car = el("div", "car", view);
      el("img", "", car).src = A("tr_car.webp");
      [[206, 464.9], [1112.5, 464.9]].forEach(([x, y], i) => {
        const wheel = el("img", "car-wheel", car);
        wheel.src = A(`tr_wheel${i + 1}.webp`);
        Object.assign(wheel.style, { left: x - 95 + "px", top: y - 95 + "px" });
      });
    },
    lines: SCRIPT1.drive,
    next: ch1Study,
  });
};
// Chapter 2: the morning tram to Chợ Lớn.
const ch2Tram = () => travel("tram", {
  draw: (view) => {
    rolling(view, "tr_cholon.jpg", "cholon");
    el("img", "tram-car", view).src = A("tr_tram.webp");
  },
  ms: 5600,
  next: ch2Cafe,
});
// The tester menu looks scenes up on the window.
Object.assign(window, { toStreet, toFlat, ch1Drive, ch2Tram });
