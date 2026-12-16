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
  duval: { worried: "", joy: "joy", happy: "joy" },
  sang: { nervous: "", scared: "scared" },
  vasseur: { neutral: "", stern: "", skeptical: "skeptical", doubt: "skeptical", irritated: "irritated", angry: "irritated" },
  father: { neutral: "", stern: "stern", angry: "stern", humor: "humor", smile: "humor", dry: "humor" },
  khiem: { neutral: "", calm: "", polite: "", sorrow: "sorrow", sad: "sorrow", lowered: "sorrow", broken: "sorrow", tense: "tense", composed: "tense", guarded: "tense" },
  tu: { neutral: "", gruff: "", scowl: "scowl", angry: "scowl", stern: "scowl", concerned: "concerned", worried: "concerned", sad: "concerned" },
  thimnam: { neutral: "", calm: "", smile: "smile", warm: "smile", tender: "smile", humor: "smile", worried: "worried", concerned: "worried", sad: "worried", afraid: "worried" },
  lai: { neutral: "", shy: "", crying: "crying", sad: "crying", tearful: "crying", frightened: "frightened", scared: "frightened", shocked: "frightened" },
};

const REST = 6; // degrees the arms hang in from the drawn A-pose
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

function addRigActor({ cid, x, baseY, height, flip = false, hidden = false, face = "" }) {
  if (NO_MIRROR.has(cid)) flip = false;
  const root = el("div", "rig actor", $("#world"));
  root.markX = x;
  root.markY = baseY;
  root.hidden = hidden;
  root.style.zIndex = Math.round(baseY);
  root.cid = cid;
  const st = { face: "", talking: false, pointing: false, blinkAt: 0, blinkUntil: 0, phase: Math.random() * 10 };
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
    const head = el("div", "rig-joint", root);
    head.style.transformOrigin = pivotOf("head");
    L.head_j = head;
    add("head", head);
    for (const name of Object.keys(info.layers)) if (name.startsWith("head_")) { add(name, head); L[name].hidden = true; }
    add("eyes_closed", head);
    add("mouth_ah", head);
    for (const p of ["eyes_closed", "mouth_ah"]) if (L[p]) L[p].hidden = true;
    rig.setFace(face);
  });

  const rig = {
    ready,
    setFace(name) {
      const map = RIG_FACES[cid] || {};
      const want = name && name in map ? map[name] : "";
      st.face = L["head_" + want] ? want : "";
      if (!L.head) return;
      L.head.hidden = !!st.face;
      for (const n of Object.keys(L)) if (n.startsWith("head_") && n !== "head_j") L[n].hidden = n !== "head_" + st.face;
    },
    talk(on) { st.talking = on; },
    point(on) {
      st.pointing = on;
      if (L.arm_l_point_j) { L.arm_l_point_j.hidden = !on; L.arm_l_j.hidden = on; }
    },
  };
  root.rig = rig;

  const tick = (now) => {
    if (!root.isConnected) return;
    requestAnimationFrame(tick);
    if (!L.head_j || root.hidden) return;
    const s = now / 1000 + st.phase;
    // Breathing: the whole figure rises a hair and the head follows a beat later.
    const breath = Math.sin(s * 1.6);
    const talkNod = st.talking ? Math.sin(s * 11) * 0.6 : 0;
    L.head_j.style.transform = `rotate(${Math.sin(s * 0.7) * 1.2 + talkNod}deg) translateY(${-1.2 * Math.sin(s * 1.6 - 0.5)}px)`;
    // The drawings are in an A-pose (arms clear of the body for cutting); at rest the arms hang
    // REST degrees closer in. Inward is safe: the arm covers the body's armhole.
    if (L.arm_l_j) L.arm_l_j.style.transform = `rotate(${-REST + Math.sin(s * 1.6) * 1.2}deg)`;
    if (L.arm_r_j) L.arm_r_j.style.transform = `rotate(${REST - Math.sin(s * 1.6 + 0.4) * 1.2}deg)`;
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
    if (a.cid === who) {
      if (face !== undefined) a.rig.setFace(face);
      a.rig.talk(on);
    } else if (on) a.rig.talk(false);
  }
  rigSpeaker = on ? who : null;
}
