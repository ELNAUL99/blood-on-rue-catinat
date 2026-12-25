// The cast from Chapter 2 on. People who appear for a scene or two are whole-figure pictures, one per
// pose (assets/pose/<cid>_<pose>.png, tools/export_ch23.py), not cut-out rigs. They answer to the same
// calls as a rig, so dialogue, facing and the talk spots treat everybody alike.

// Height against Đông's; "tu2", "khiem2" and "dong2" are extra pictures of people who also have a rig.
Object.assign(CH1_HEIGHT, {
  cubi: 0.72, lemaire: 1.02,
  ba: 0.88, lyvan: 0.97, hoa: 0.95, ut: 0.89, constable: 1.03, bayghe: 1, map: 0.96, fabre: 1.03, bachin: 0.87, merchant: 0.95, nurse: 0.9,
  nguyen: 0.98, hanh: 0.89, thai: 0.93, van: 0.92, seo: 0.97, bertrand: 1, girard: 1.04,
});
// Pictures that are not of someone standing: their height against the same person on their feet.
const POSE_TALL = { lai2_greens: 0.74, hoa_sit: 0.78, ut_sit: 0.6, tu2_coffee: 0.79, dong2_ledger: 0.79, dong2_crouch: 0.66, ut_run: 0.94, ut_hurt: 0.27, ut_rescue: 0.55, dong2_asleep: 0.29, nguyen_hurt: 0.8, ut_court: 0.82, dong2_cell: 0.78, dong2_table: 0.96 };
for (const who of ["ba", "lyvan", "hoa", "ut", "constable", "bayghe", "map", "fabre", "bachin", "merchant", "nurse", "nguyen", "hanh", "thai", "van", "seo", "bertrand", "girard"]) RIG_FACES[who] = { neutral: "" };

function pictureActor(cid, x, { baseY = 1040, flip = false, hidden = false, pose, man = MAN, dim = "", tall = 0 } = {}) {
  const root = el("div", "rig actor sprite", $("#world"));
  const pic = el("img", "flat-pose", root);
  pic.alt = "";
  const who = cid.replace(/\d$/, "");
  Object.assign(root, { cid, who, markX: x, markY: baseY, hidden });
  root.style.zIndex = Math.round(baseY);
  if (dim) root.style.filter = dim;
  let talking = false;
  const phase = Math.random() * 10;
  const turn = () => (root.style.transform = flip ? "scaleX(-1)" : ""); // every pose is drawn facing left
  const setPose = (name) => {
    const size = POSE_SIZE[`${cid}_${name}`];
    if (!size) return console.warn("no pose", cid, name);
    const h = tall || man * CH1_HEIGHT[who] * (POSE_TALL[`${cid}_${name}`] || 1) * (1 + (baseY - 1040) / 700);
    const w = (h * size[0]) / size[1];
    pic.src = A(`pose/${cid}_${name}.png`);
    root.pose = name;
    root.box = { x: x - w / 2, y: baseY - h, w, h };
    Object.assign(root.style, { width: w + "px", height: h + "px", left: root.box.x + "px", top: root.box.y + "px" });
  };
  root.rig = { ready: Promise.resolve(), setPose, setFace() {}, point() {}, talk: (on) => (talking = on) };
  root.faceToward = (tx) => {
    if (root.noTurn || tx == null || Math.abs(tx - x) < 2) return;
    flip = tx > x;
    turn();
  };
  turn();
  setPose(pose);
  // One drawing, no joints: he breathes by rising a hair from the feet, a little quicker as he speaks.
  const tick = (now) => {
    if (!root.isConnected) return;
    requestAnimationFrame(tick);
    const s = now / 1000 + phase;
    const talk = talking ? Math.sin(s * 9) * 0.0022 : 0;
    pic.style.transform = `scale(${1 - Math.sin(s * 1.6) * 0.0012}, ${1 + Math.sin(s * 1.6) * 0.0032 + talk})`;
  };
  requestAnimationFrame(tick);
  return root;
}
// Rig or picture, whichever this person has.
function actor(cid, x, opts = {}) {
  if (Object.keys(POSE_SIZE).some((k) => k.startsWith(cid + "_"))) return pictureActor(cid, x, opts);
  const a = ch1Actor(cid, x, opts);
  if (opts.dim) a.style.filter = opts.dim;
  return a;
}

// Something laid on the table of a close view: its cut-out picture with the writing it carries, `size`
// px across (the pictures are square), turned by `rot` degrees.
function lay(view, file, x, y, size, { rot = 0, doc = "", cls = "" } = {}) {
  const box = el("div", "laid " + cls, view);
  Object.assign(box.style, { left: x + "px", top: y + "px", width: size + "px", height: size + "px", rotate: rot + "deg" });
  el("img", "", box).src = A(file);
  const write = () => {
    box.querySelector("svg")?.remove();
    const w = doc && documentWriting(doc);
    if (w) box.appendChild(w);
  };
  write();
  onLang(write, box);
  return box;
}
// Run `write` again whenever the language changes, for as long as `node` is on the page.
function onLang(write, node) {
  const before = state.rerender;
  state.rerender = () => {
    before?.();
    if (node.isConnected) write();
  };
}
