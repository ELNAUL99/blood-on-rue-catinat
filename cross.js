// Cross-examination for Chapters 2 and 3 (Chapter 1 has its own, simpler one). At each checkpoint the
// witnesses make a few statements, one of them false. The player finds it, shows the exact evidence and
// then, at some checkpoints, answers on paper. Every miss fills the ink bottle; the fourth ends it.
//
// point = {
//   lines: [statement, …]     a statement with `lie: true` is the one to break; the others are true
//   answer: [ids]             the evidence that breaks it
//   then: [{ ask, answer } | { ask, form }]   further steps; form() resolves true, null (put away) or
//                             the lines that say why that answer is wrong
//   solve, wrong, hints       as in Chapter 1
// }
async function crossExam({ title, guide, points, fail, badEnd, done }) {
  state.pressure = 0;
  const head = el("div", "testimony-head");
  const gauge = el("div", "");
  gauge.id = "gauge";
  el("img", "", gauge).src = A("ui_gauge_empty.png");
  const full = el("img", "full", gauge);
  full.src = A("ui_gauge_full.png");
  const gLabel = el("div", "label", gauge);
  const setGauge = () => (full.style.clipPath = `inset(${100 - state.pressure * 25}% 0 0 0)`);
  setGauge();
  const bar = el("div", "tm-bar");
  bar.hidden = true;
  const button = (cls = "") => el("button", "paper-btn " + cls, bar);
  const prev = button("tm-arrow");
  const presentBtn = button();
  let point = null, number = 0, at = 0, step = 0, told = 0, resolvePoint = null, views = null;
  const steps = () => [{ answer: point.answer }, ...(point.then || [])];
  // Once the lie is broken the witness has nothing more to say: the later steps hold on Đông's question.
  const current = () => (step ? steps()[step].ask : point.lines[at]);
  const show = () => {
    lastSpeaker = null;
    turnForLine(current());
    showLine(current(), true);
    $("#next").classList.add("hide");
    prev.hidden = next.hidden = !!step || point.lines.length < 2;
    presentBtn.textContent = t(steps()[step].form ? UI.answerPaper : UI.present);
    bar.hidden = false;
  };
  const writeHint = hintButton(bar, async () => {
    bar.hidden = true;
    const [first, second, third] = point.hints;
    await say(told ? third : [...first, ...second]);
    told += 1;
    show();
  });
  const next = button("tm-arrow");
  prev.textContent = "◀";
  next.textContent = "▶";
  const move = (by) => {
    at = (at + by + point.lines.length) % point.lines.length;
    show();
  };
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);

  const outer = state.rerender;
  state.rerender = () => {
    outer?.();
    head.textContent = `${t(title)}  ·  ${number}/${points.length}`;
    gLabel.textContent = t(UI.pressure);
    writeHint();
    if (!bar.hidden) show();
  };
  state.lineHook = (line) => { // a line may bring pictures with it
    views?.remove();
    views = null;
    if (line.show) {
      views = el("div", "shown-views", $("#world"));
      line.show.forEach((v) => viewArt(v, views));
    }
  };

  const miss = async (lines) => {
    await say(lines);
    state.pressure += 1;
    setGauge();
    if (state.pressure < 4) return show();
    await say(fail);
    fadeTo(badEnd);
  };
  const passed = async () => {
    const s = steps()[step];
    if (s.say) await say(s.say);
    step += 1;
    if (step < steps().length) return show();
    await stamp("contradiction");
    if (point.reveal) await point.reveal();
    await say(point.solve);
    views?.remove();
    resolvePoint();
  };
  presentBtn.onclick = async () => {
    if (bar.hidden) return;
    bar.hidden = true;
    const s = steps()[step];
    if (s.form) {
      state.inDialog = false;
      $("#dialog").hidden = $("#portrait").hidden = true;
      const res = await s.form();
      state.inDialog = true;
      if (res === true) return passed();
      return res ? miss(res) : show();
    }
    const ids = await openCaseFile(UI.pickMany, { multi: true });
    if (!ids) return show();
    await stamp("objection");
    if (!step && !point.lines[at].lie) return miss(point.trueLine || UI.trueLine);
    // Everything that bears on the rest of this lie. All of it may be laid down at once; some of it is a
    // sound start and costs nothing.
    const later = steps().slice(step + 1).filter((o) => o.answer);
    const bears = [s, ...later].flatMap((o) => o.answer);
    if (!ids.every((id) => bears.includes(id))) return miss(s.wrong || point.wrong);
    if (!s.answer.every((id) => ids.includes(id))) {
      await say(UI.partLine);
      return show();
    }
    if (bears.every((id) => ids.includes(id))) step += later.length;
    return passed();
  };

  head.hidden = true;
  gLabel.textContent = t(UI.pressure);
  await say(guide);
  head.hidden = false;
  for (point of points) {
    number += 1;
    at = step = told = 0;
    state.rerender();
    if (point.before) await say(point.before);
    await new Promise((r) => {
      resolvePoint = r;
      show();
    });
  }
  fadeTo(done);
}

// A sheet to work on, over the scene: build(root) lays it out and returns { write, check }. `write`
// puts the words in (again when the language changes); `check` gives true, or the lines saying what is
// wrong, or null when something is still blank. Resolves like crossExam's form().
function workSheet(title, build) {
  return new Promise((resolve) => {
    const root = el("div", "work", $("#world"));
    const head = el("div", "work-title", root);
    const body = el("div", "work-body", root);
    const bar = el("div", "work-bar", root);
    const back = el("button", "paper-btn", bar);
    const ok = el("button", "paper-btn", bar);
    const part = build(body);
    const write = () => {
      head.textContent = t(title);
      back.textContent = t(UI.stepBack);
      ok.textContent = t(UI.answerDone);
      part.write?.();
    };
    write();
    const outer = state.rerender;
    state.rerender = () => {
      outer?.();
      write();
    };
    const close = (v) => {
      root.remove();
      state.rerender = outer;
      resolve(v);
    };
    back.onclick = () => close(null);
    ok.onclick = () => {
      const res = part.check();
      if (res == null) return toast(t(UI.stillBlank));
      close(res);
    };
  });
}
// A box for a number written by hand. Keys typed into it must not reach the game.
function numberBox(parent, digits, label = "") {
  const wrap = el("label", "num", parent);
  const tag = el("span", "", wrap);
  const box = el("input", "", wrap);
  box.type = "text";
  box.inputMode = "numeric";
  box.autocomplete = "off";
  box.maxLength = digits;
  box.style.width = digits * 28 + 30 + "px";
  box.onkeydown = (e) => e.stopPropagation();
  box.oninput = () => (box.value = box.value.replace(/\D/g, ""));
  return { wrap, write: () => (tag.textContent = t(label)), get value() { return box.value === "" ? null : +box.value; } };
}
