// Cut-out ("paper doll") characters for the demo. Each rig is a set of PNG layers made by
// tools/build_rig.py from one approved Gemini drawing plus edits of it, so every layer lines up:
//   body, arm_l, arm_r, head            the character at rest
//   eyes_closed, mouth_ah               small patches laid over the base head (blink, talking)
//   head_<face>                         whole-head swaps for expressions
//   arm_l_point                         optional pointing arm
// rig.json gives each layer's position (x, y, w, h) on a common canvas and the pivots for the
// shoulders and neck. The same files and pivots go into Unity later (skeletal 2D, one bone per layer).
//
// Motion is kept small on purpose: these are drawings, and big rotations show the joins.
// Arm swing stays under 4 degrees (the dark armhole under a sleeve shows past ~8).

const RIG_FACES = {
  // script face name -> head layer ("" = the base head, which can blink and talk)
  dong: { neutral: "", smile: "", thinking: "thinking", surprised: "surprised", angry: "angry", sad: "sad" },
  cubi: { grin: "grin", proud: "grin", scared: "scared", surprised: "scared", crying: "crying", whisper: "" },
  lemaire: { charm: "", polite: "", smirk: "", cold: "cold", irritated: "irritated" },
  duval: { worried: "", joy: "joy", happy: "joy", puzzled: "puzzled", confused: "puzzled", indignant: "indignant", angry: "indignant" },
  sang: { nervous: "", scared: "scared" },
  vasseur: { neutral: "", stern: "", skeptical: "skeptical", doubt: "skeptical", irritated: "irritated", angry: "irritated" },
  father: { neutral: "", stern: "stern", angry: "stern", humor: "humor", smile: "humor", dry: "humor" },
  khiem: { neutral: "", calm: "", polite: "", sorrow: "sorrow", sad: "sorrow", lowered: "sorrow", broken: "sorrow", tense: "tense", composed: "tense", guarded: "tense" },
  tu: { neutral: "", gruff: "", scowl: "scowl", angry: "scowl", stern: "scowl", concerned: "concerned", worried: "concerned", sad: "concerned" },
  thimnam: { neutral: "", calm: "", smile: "smile", warm: "smile", tender: "smile", humor: "smile", worried: "worried", concerned: "worried", sad: "worried", afraid: "worried" },
  lai: { neutral: "", shy: "", crying: "crying", sad: "crying", tearful: "crying", frightened: "frightened", scared: "frightened", shocked: "frightened" },
};

// A scene pose can bring its own default face (used when a line asks for the base face):
// Madame Duval holding Bijou again is happy, whatever her base drawing looks like.
const POSE_FACE = { duval: { cat: "joy" } };

const REST = 6; // degrees the arms hang in from the drawn A-pose
// No scene pose drawn yet: let the arms hang almost straight down instead of the open A-pose.
const REST_FOR = { tu: 21 };
const rigCache = {};
function loadRig(cid) {
  if (!rigCache[cid]) rigCache[cid] = fetch(A(`rig/${cid}/rig.json`)).then((r) => r.json());
  return rigCache[cid];
}

// A rigged character standing with feet at (x, baseY), `height` stage px from hair to shoes.
// Returns the container element, with the same fields addActor() sets (markX, markY, box), plus
// .rig = { setFace(name), talk(on), point(on) }.
// Never mirror these: a one-sided detail is a fixed design/script fact (Lemaire's monocle is on his
// RIGHT eye; Father's watch is in his LEFT waistcoat pocket). They face the way they were drawn;
// a right-facing pose needs its own drawing.
const NO_MIRROR = new Set(["lemaire", "father"]);

function addRigActor({ cid, x, baseY, height, flip = false, hidden = false, face = "", pose = "" }) {
  if (NO_MIRROR.has(cid.replace(/_r$/, ""))) flip = false;
  const root = el("div", "rig actor", $("#world"));
  root.markX = x;
  root.markY = baseY;
  root.hidden = hidden;
  root.style.zIndex = Math.round(baseY);
  root.cid = cid;
  root.who = cid.replace(/_r$/, ""); // lemaire_r: Lemaire drawn facing right (NO_MIRROR)
  const st = { face: "", want: face, pose: "", talking: false, pointing: false, blinkAt: performance.now() + 1200 + Math.random() * 3000, blinkUntil: 0, phase: Math.random() * 10, hx: 0, hy: 0 };
  const rest = REST_FOR[cid] || REST;
  const L = {};
  const ready = loadRig(cid).then((info) => {
    const [fx0, fy0, fx1, fy1] = info.figure;
    const k = height / (fy1 - fy0);
    const W = (fx1 - fx0) * k;
    root.k = k;
    Object.assign(root.style, { width: W + "px", height: height + "px", left: x - W / 2 + "px", top: baseY - height + "px", transform: flip ? "scaleX(-1)" : "" });
    root.box = { x: x - W / 2, y: baseY - height, w: W, h: height };
    // Each layer sits in the container at its canvas position, shifted so the figure box is at 0,0.
    const add = (name, parent) => {
      const d = info.layers[name];
      if (!d) return null;
      const im = el("img", "rig-layer", parent);
      im.src = A(`rig/${cid}/${name}.png`);
      im.alt = "";
      Object.assign(im.style, { left: (d.x - fx0) * k + "px", top: (d.y - fy0) * k + "px", width: d.w * k + "px", height: d.h * k + "px" });
      L[name] = im;
      return im;
    };
    const pivotOf = (name) => {
      const p = info.layers[name].pivot;
      return `${(p[0] - fx0) * k}px ${(p[1] - fy0) * k}px`;
    };
    // Draw order: body, arms over the body's finished armholes, head (with its patches) on top.
    add("body", root);
    for (const arm of ["arm_l", "arm_r", "arm_l_point"]) {
      const a = add(arm, root);
      if (a) {
        // rotate about the shoulder: wrap in a full-size box whose origin is the pivot
        const g = el("div", "rig-joint", root);
        g.style.transformOrigin = pivotOf(arm);
        g.appendChild(a);
        L[arm + "_j"] = g;
      }
    }
    if (L.arm_l_point_j) L.arm_l_point_j.hidden = true;
    // Scene poses: one whole-figure layer each (body and arms in one drawing), hidden until used.
    for (const name of Object.keys(info.layers)) if (name.startsWith("pose_")) { add(name, root); L[name].hidden = true; L[name].off = info.layers[name].head_offset || [0, 0]; }
    const head = el("div", "rig-joint", root);
    head.style.transformOrigin = pivotOf("head");
    L.head_j = head;
    add("head", head);
    for (const name of Object.keys(info.layers)) if (name.startsWith("head_")) { add(name, head); L[name].hidden = true; }
    add("eyes_closed", head);
    add("mouth_ah", head);
    for (const p of ["eyes_closed", "mouth_ah"]) if (L[p]) L[p].hidden = true;
    // What a pose holds in front of long hair (Lài's tureen over her plait) goes over the head.
    for (const name of Object.keys(info.layers)) if (name.startsWith("front_")) { add(name, root); L[name].hidden = true; }
    rig.setPose(pose);
  });

  const rig = {
    ready,
    setFace(name) {
      st.want = name;
      const map = RIG_FACES[root.who] || {};
      let want = name && name in map ? map[name] : "";
      if (!want && st.pose) want = (POSE_FACE[root.who] || {})[st.pose] || "";
      st.face = L["head_" + want] ? want : "";
      if (!L.head) return;
      L.head.hidden = !!st.face;
      for (const n of Object.keys(L)) if (n.startsWith("head_") && n !== "head_j") L[n].hidden = n !== "head_" + st.face;
    },
    talk(on) { st.talking = on; },
    // Switch to a scene pose ("" = the rigging stance with jointed arms). Unknown names are ignored.
    setPose(name) {
      if (!L.head) { st.pose = name; return; }
      if (name && !L["pose_" + name]) { console.warn("no pose", cid, name); name = ""; }
      st.pose = name;
      const posed = !!name;
      if (L.body) L.body.hidden = posed;
      for (const j of ["arm_l_j", "arm_r_j"]) if (L[j]) L[j].hidden = posed;
      if (L.arm_l_point_j) L.arm_l_point_j.hidden = posed || !st.pointing;
      for (const n of Object.keys(L)) if (n.startsWith("pose_")) L[n].hidden = n !== "pose_" + name;
        else if (n.startsWith("front_")) L[n].hidden = n !== "front_" + name;
      const off = posed ? L["pose_" + name].off : [0, 0];
      st.hx = off[0] * (root.k || 1); st.hy = off[1] * (root.k || 1);
      rig.setFace(st.want);
    },
    point(on) {
      st.pointing = on;
      if (L.arm_l_point_j && !st.pose) { L.arm_l_point_j.hidden = !on; L.arm_l_j.hidden = on; }
    },
  };
  root.rig = rig;
  // Every rig is drawn turned toward the LEFT of the picture. Turn to look at a stage x.
  root.faceToward = (tx) => {
    if (root.noTurn || NO_MIRROR.has(root.who) || tx == null || Math.abs(tx - root.markX) < 2) return;
    flip = cid.endsWith("_r") ? tx < root.markX : tx > root.markX;
    root.style.transform = flip ? "scaleX(-1)" : "";
  };

  const tick = (now) => {
    if (!root.isConnected) return;
    requestAnimationFrame(tick);
    if (!L.head_j || root.hidden) return;
    const s = now / 1000 + st.phase;
    // Breathing: the whole figure rises a hair and the head follows a beat later.
    const breath = Math.sin(s * 1.6);
    const talkNod = st.talking ? Math.sin(s * 11) * 0.6 : 0;
    L.head_j.style.transform = `translate(${st.hx}px, ${st.hy}px) rotate(${Math.sin(s * 0.7) * 1.2 + talkNod}deg) translateY(${-1.2 * Math.sin(s * 1.6 - 0.5)}px)`;
    // The drawings are in an A-pose (arms clear of the body for cutting); at rest the arms hang
    // REST degrees closer in. Inward is safe: the arm covers the body's armhole.
    if (L.arm_l_j) L.arm_l_j.style.transform = `rotate(${-rest + Math.sin(s * 1.6) * 1.2}deg)`;
    if (L.arm_r_j) L.arm_r_j.style.transform = `rotate(${rest - Math.sin(s * 1.6 + 0.4) * 1.2}deg)`;
    root.style.translate = `0 ${-breath * 0.8}px`;
    // Blink every 2.5–6 s, for 130 ms. Patches only fit the base head.
    if (now > st.blinkAt) { st.blinkUntil = now + 130; st.blinkAt = now + 2500 + Math.random() * 3500; }
    const base = !st.face;
    if (L.eyes_closed) L.eyes_closed.hidden = !(base && now < st.blinkUntil);
    // Talking: the mouth opens and shuts in an uneven rhythm while the line is typing.
    if (L.mouth_ah) L.mouth_ah.hidden = !(base && st.talking && Math.sin(s * 17) + Math.sin(s * 7.3) > 0.4);
  };
  requestAnimationFrame(tick);
  return root;
}

// Which rigged actor is speaking: game.js calls this from showLine() and when typing ends.
let rigSpeaker = null;
function rigSpeak(who, face, on) {
  const actors = [...document.querySelectorAll(".rig.actor")];
  for (const a of actors) {
    if (a.who === who) {
      if (face !== undefined) a.rig.setFace(face);
      a.rig.talk(on);
    } else if (on) a.rig.talk(false);
  }
  rigSpeaker = on ? who : null;
}
