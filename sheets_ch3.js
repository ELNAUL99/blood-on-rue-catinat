// The papers of Chapter 3, drawn like those in sheets.js, and the lettering that goes on painted
// scenes (signs, plates, slips lying about), so that nothing meant to carry words is left blank.

const SEA = { ink: "#23303f", red: "#a03a28", stamp: "#6a4a8c", white: "#efe9da" };
const at3 = (r, x, y, body) => `<g transform="translate(${x} ${y}) rotate(${r})">${body}</g>`;

// Lettering laid over a scene or a close view, in stage pixels: build(L) gives the SVG markup.
function letters(parent, build, z = 1) {
  const box = el("div", "letters", parent);
  box.style.zIndex = z;
  const write = () => (box.innerHTML = `<svg class="doc-sheet" viewBox="0 0 1920 1080">${build((vi, en) => (state.lang === "vi" ? vi : en))}</svg>`);
  write();
  onLang(write, box);
  return box;
}

// Rows of a table: cols = [[x, anchor], …]; every cell a string.
const table3 = (rows, cols, y0, gap, size, hand) =>
  rows.map((r, i) => r.map((c, j) => ink(hand, cols[j][0], y0 + i * gap, size, c, cols[j][1] ? `text-anchor="${cols[j][1]}"` : "")).join("")).join("");
const heads3 = (names, cols, y, size = 25) => names.map((n, j) => ink("print", cols[j][0], y, size, n, cols[j][1] ? `text-anchor="${cols[j][1]}"` : "")).join("");
const rule3 = (x, y, w, c = "#8d7a58") => `<path d="M${x} ${y} H${x + w}" stroke="${c}" stroke-width="2.5"/>`;

// Captain Bảy's signature: the same strokes on the oil chit and on the manifest.
const baySign = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${ink("bay", 0, 0, 40, "Bảy Ghe")}<path d="M-8 16 C40 4 96 24 150 8 C176 0 168 -22 150 -10 C132 4 150 30 196 14" fill="none" stroke="#1f2b45" stroke-width="3.4" stroke-linecap="round"/></g>`;
// The mark in the bearer's space on every pay slip: a cross, no name.
const cross3 = (x, y) => `<path d="M${x - 11} ${y - 11} L${x + 11} ${y + 9} M${x + 11} ${y - 12} L${x - 10} ${y + 11}" stroke="#23303f" stroke-width="4" stroke-linecap="round"/>`;
// The round "Inspected" stamp with its hour.
const stamp3 = (x, y, r, L, hour, name = "") => `<g transform="translate(${x} ${y}) rotate(-8)" style="--s:${SEA.stamp}"><circle r="${r}" fill="none" stroke="${SEA.stamp}" stroke-width="5"/><circle r="${r - 8}" fill="none" stroke="${SEA.stamp}" stroke-width="2"/>` +
  `${ink("stamp", 0, -r * 0.24, r * L(0.32, 0.25), L("ĐÃ KHÁM", "INSPECTED"), MID)}${ink("stamp", 0, r * 0.22, r * 0.46, hour, MID)}${name ? ink("stamp", 0, r * 0.62, r * 0.28, name, MID) : ""}</g>`;

/* ---------- the routes, in one place: every leaf below is written from these ---------- */
const RUNS = [
  // the declarations, in the order they are filed
  { id: "r1", d: ["8/7", "8 July"], berth: 3, hull: 3, sacks: 108, to: "Vĩnh Long", receipt: "K07", sum: 116 },
  { id: "r2", d: ["15/7", "15 July"], berth: 3, hull: 4, sacks: 108, to: "Cần Thơ", receipt: "S11", sum: 85 },
  { id: "r3", d: ["6/8", "6 Aug"], berth: 6, hull: 3, sacks: 120, to: "Cần Thơ", receipt: "S15", sum: 124 },
  { id: "r4", d: ["15/8", "15 Aug"], berth: 4, hull: 3, sacks: 120, to: "Vĩnh Long", receipt: "K12", sum: 100 },
  { id: "r5", d: ["15/8", "15 Aug"], berth: 5, hull: 4, sacks: 110, to: "Cần Thơ", receipt: "S16", sum: null },
];
const RECEIPTS = ["K07", "K12", "S11", "S15", "S16", "S18"];

// A company key ring worn on the belt, its stud facing us: `order` is the four short bows, clockwise
// after the long godown key. Every key has its bone tag, and a bow always means the same door on all
// the company's rings, so only the lie of the ring tells one ring from another.
const KEY_TAGS = { long: ["KHO", "GODOWN"], square: ["CỔNG", "GATE"], oval: ["SÂN", "YARD"], triangle: ["CÂN", "SCALES"], round: ["XE", "CARTS"] };
// where the four short keys' tags hang, in order: centre, tilt, side of the hole, start and bend of the thread
const TAG_AT = [
  [706, 472, 6, -1, "M545 394 Q610 410"], [558, 588, -4, -1, "M450 420 Q500 490"],
  [360, 590, 5, -1, "M355 394 Q300 490"], [208, 474, -6, 1, "M285 325 Q290 410"],
];
function keyRingArt(order, L, w = "") {
  const INK = "#2f2117";
  const key = (angle, bow, long) => {
    const len = long ? 330 : 200;
    const x = 450 + 150 * Math.sin((angle * Math.PI) / 180), y = 230 - 150 * Math.cos((angle * Math.PI) / 180);
    const head = {
      round: `<circle cx="0" cy="40" r="${long ? 40 : 30}"/>`, square: `<rect x="-28" y="14" width="56" height="56" rx="4"/>`,
      oval: `<ellipse cx="0" cy="42" rx="21" ry="34"/>`, triangle: `<path d="M0 8 L34 70 L-34 70 Z"/>`,
    }[bow];
    const bit = long ? `M0 ${len - 8} h36 v-18 h-14 v-14 h14 v-20 h-36 Z` : `M0 ${len - 6} h28 v-14 h-12 v-10 h12 v-12 h-28 Z`;
    return `<g transform="translate(${x} ${y}) rotate(${angle + 180})" fill="none" stroke="${INK}" stroke-width="${long ? 17 : 15}" stroke-linejoin="round"><g>${head}<path d="M0 ${long ? 80 : 72} V${len}"/><path d="${bit}"/></g>
      <g stroke="#c49a46" stroke-width="${long ? 9 : 7}">${head}<path d="M0 ${long ? 80 : 72} V${len}"/><path d="${bit}" fill="#c49a46"/></g></g>`;
  };
  const boneTag = (x, y, rot, side, thread, width, size, text) => {
    const a = (rot * Math.PI) / 180, hx = side * (width / 2 - 17), to = `${thread} ${x + hx * Math.cos(a)} ${y + hx * Math.sin(a)}`;
    return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-width / 2}" y="-25" width="${width}" height="50" rx="10" fill="#efe6cf" stroke="${INK}" stroke-width="4"/><circle cx="${hx}" cy="0" r="8" fill="${INK}"/>
      <text x="${-side * 13}" y="${size * 0.34}" text-anchor="middle" font-size="${size}" font-family="EB Garamond, serif" font-weight="700" fill="${INK}">${text}</text></g>
      <path d="${to}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="${to}" fill="none" stroke="#d9c79c" stroke-width="3.5" stroke-linecap="round"/>`;
  };
  return `<defs><radialGradient id="stud${w}" cx=".38" cy=".32"><stop offset="0" stop-color="#fbe9ad"/><stop offset=".55" stop-color="#b98b35"/><stop offset="1" stop-color="#5c4018"/></radialGradient></defs>
    <rect x="150" y="30" width="600" height="86" fill="#5a3b25" stroke="${INK}" stroke-width="6"/>
    <path d="M160 46 H740 M160 100 H740" stroke="#c9a77c" stroke-width="3" stroke-dasharray="12 10" fill="none"/>
    <circle cx="450" cy="230" r="150" fill="none" stroke="${INK}" stroke-width="22"/><circle cx="450" cy="230" r="150" fill="none" stroke="#b98b35" stroke-width="12"/>
    ${key(120, "round", true)}${order.map((bow, i) => key(150 + i * 30, bow)).join("")}
    <circle cx="450" cy="76" r="34" fill="url(#stud${w})" stroke="${INK}" stroke-width="5"/>
    ${boneTag(735, 207, -8, -1, "M614 325 Q664 290", 178, L(...KEY_TAGS.long).length > 4 ? 28 : 34, L(...KEY_TAGS.long))}
    ${order.map((bow, k) => {
      const [x, y, rot, side, d] = TAG_AT[k], text = L(...KEY_TAGS[bow]);
      return boneTag(x, y, rot, side, d, 124, text.length > 5 ? 21 : 25, text);
    }).join("")}`;
}

// A piece of a painted scene as a view: the picture cropped to x, y, w, h, with extra markup in the
// scene's own coordinates.
const cropView = (file, x, y, w, h, extra = "") => `<svg x="0" y="0" width="1200" height="${(1200 * h) / w}" viewBox="${x} ${y} ${w} ${h}"><image href="${A(file)}" width="1920" height="1080"/>${extra}</svg><rect x="4" y="4" width="1192" height="${(1200 * h) / w - 8}" fill="none" stroke="#efe6cf" stroke-width="14"/>`;
const DOUANE = `<text x="1722" y="325" text-anchor="middle" font-size="19" letter-spacing="1" font-family="Playfair Display, serif" font-weight="800" style="fill:#efe0b8;opacity:.92">DOUANE</text>`;

const lineBox = (x, y, w, h, size, hand, text) => `<foreignObject x="${x}" y="${y}" width="${w}" height="${h}"><div class="sheet-text hand-${hand}" style="font-size:${size}px" xmlns="http://www.w3.org/1999/xhtml">${text}</div></foreignObject>`;

Object.assign(SHEET, {
  /* the quay */
  plate: {
    w: 1100, h: 560,
    draw: (L) => `<rect width="1100" height="560" fill="#3a2a20"/><path d="M0 110 H1100 M0 250 H1100 M0 400 H1100" stroke="#241913" stroke-width="8"/><rect x="90" y="70" width="920" height="420" rx="16" fill="#7f8284" stroke="#3b3d40" stroke-width="10"/><rect x="118" y="98" width="864" height="364" rx="8" fill="none" stroke="#5b5e61" stroke-width="4"/>` +
      [[130, 110], [970, 110], [130, 450], [970, 450], [550, 110], [550, 450]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#a7a9aa" stroke="#3b3d40" stroke-width="5"/>`).join("") +
      ink("print", 550, 290, 130, "C.T.Đ. 3", MID) + ink("print", 550, 390, 62, L("Công ty Đông", "Đông Company"), MID),
  },
  mapring: { w: 900, h: 640, draw: (L) => `<rect width="900" height="640" fill="#8b7a62"/>` + keyRingArt(["square", "triangle", "oval", "round"], L, "m") },
  bayring: {
    w: 900, h: 760, // the belt, the hem of the black tunic above it and the open cabin door beside
    draw: (L) => `<rect width="900" height="760" fill="#7a6a55"/><rect x="760" y="0" width="140" height="760" fill="#2a1d15"/><path d="M752 0 V760" stroke="#1c130d" stroke-width="16"/><path d="M790 90 H890 V250 H790 Z" fill="none" stroke="#3b2a1e" stroke-width="8"/>` +
      `<path d="M60 0 H730 L742 120 C560 156 260 156 48 120 Z" fill="#191817"/><path d="M400 0 L392 140" stroke="#000" stroke-width="5"/><g transform="translate(0 100)">${keyRingArt(["round", "triangle", "oval", "square"], L, "b")}</g>`,
  },
  board: {
    w: 1040, h: 760,
    draw(L) {
      const rows = L(
        ["Lãnh công chuyến theo mục ghi trong sổ ghe chạy.", "Vòng chìa của hãng phải để nguyên đinh tán.", "Nút đồng quay ra, mặt phẳng áp vô thắt lưng.", "Thẻ xương cùng một kiểu."],
        ["Trip wages against entry in the sailing book.", "Company rings to remain riveted.", "Bring brass stud out, flat back to belt.", "Bone tags all of one pattern."]);
      return `<rect width="1030" height="750" rx="10" fill="#1f3a34" stroke="#5b4028" stroke-width="22"/>` + ink("chalk", 515, 118, 70, "Bến Nghé", MID) + ink("chalk", 515, 186, 40, L("đêm nay", "tonight"), MID) +
        `<path d="M80 218 H950" stroke="#e9e4d4" stroke-width="3" opacity=".7"/>` + ink("chalk", 515, 320, 84, L("chỗ đậu 6 · 3", "berth 6 · 3"), MID) + `<path d="M80 366 H950" stroke="#e9e4d4" stroke-width="3" opacity=".7"/>` +
        rows.map((r, i) => ink("chalk", 515, 440 + i * 76, 37, r, MID)).join("");
    },
  },
  shore22: { w: 1200, h: 675, draw: () => cropView("bg_c3_quay.jpg", 1120, 160, 800, 450, DOUANE) },
  shore2315: {
    w: 1200, h: 675, // cast off: the barge goes straight past the lit post
    draw: () => cropView("bg_c3_quay_gone.jpg", 1120, 160, 800, 450, `<image href="${A("prop_clock_2315.png")}" x="1760" y="319" width="86" height="86"/>${DOUANE}<image href="${A("prop_c3_barge.png")}" x="1262" y="410" width="330" height="156"/>`),
  },
  hatch22: {
    w: 1200, h: 760, // the pass in his hand in the hold, and the quay clock over the coaming
    draw(L) {
      return `<rect width="1200" height="760" fill="#2b1f17"/>${[90, 210, 330, 450, 570, 690].map((y) => `<path d="M0 ${y} H1200" stroke="#17100b" stroke-width="7"/>`).join("")}` +
        `<svg x="60" y="60" width="620" height="520" viewBox="1590 200 330 277"><image href="${A("bg_c3_quay.jpg")}" width="1920" height="1080"/>${DOUANE}</svg><rect x="48" y="48" width="644" height="544" fill="none" stroke="#5c4128" stroke-width="26"/>` +
        `<svg x="610" y="150" width="590" height="610" viewBox="120 70 480 580">${`<image href="${A("cut_c3pass.png")}" width="720" height="720"/>`}${passWriting(L)}</svg>`;
    },
  },
  chits: {
    w: 1240, h: 560,
    draw: (L) => at3(-3, 30, 50, leafPaper(0, 0, 560, 420, PAPER_CREAM) + `<circle cx="280" cy="34" r="13" fill="#5b4a35"/>` + ruled(40, 60, 480, 330, 74) +
        ink("print", 280, 100, 34, L("PHIẾU XUỐNG HÀNG", "LOADING CHIT"), MID) + ink("clerk", 60, 180, 40, "17/9 · B.N.3") + ink("clerk", 60, 254, 36, L("Bến Nghé, chỗ đậu số 6", "Bến Nghé, berth 6")) + ink("clerk", 60, 328, 36, L("đã xuống ghe 120 bao", "120 aboard"))) +
      at3(2, 640, 40, leafPaper(0, 0, 570, 440, "#e8dfc6") + `<circle cx="285" cy="34" r="13" fill="#5b4a35"/>` + ruled(40, 60, 490, 350, 74) +
        ink("print", 285, 100, 34, L("PHIẾU DẦU ĐÈN", "LAMP OIL"), MID) + ink("clerk", 60, 180, 40, "17/9 · 21:35") + ink("clerk", 60, 254, 34, L("đích thân nhận dầu đèn", "lamp oil received in person,")) + ink("clerk", 60, 328, 34, L("tại buồng tài công", "skipper's cabin")) + baySign(290, 396)),
  },
  tallystick: {
    w: 1500, h: 520, // plain cuts and red ones; every tenth is cut longer
    draw(L) {
      let s = `<path d="M20 150 L46 110 H1454 L1480 150 V350 L1454 390 H46 L20 350 Z" fill="#c9a45f" stroke="#3b2a16" stroke-width="6"/><path d="M40 250 H1460" stroke="#a07f42" stroke-width="5"/><path d="M40 200 H1460 M40 306 H1460" stroke="#b8934f" stroke-width="3"/><circle cx="1430" cy="250" r="17" fill="#3b2a16"/>`;
      const cut = (x, top, len, c) => `<path d="M${x - 5} ${top ? 110 : 390} L${x} ${top ? 110 + len : 390 - len} L${x + 5} ${top ? 110 : 390} Z" fill="${c}"/>`;
      for (let i = 0; i < 112; i++) {
        const top = i < 60, n = top ? i : i - 60;
        s += cut(80 + n * 21, top, (i + 1) % 10 ? 52 : 92, "#33220f");
      }
      for (let i = 0; i < 8; i++) s += cut(1208 + i * 23, false, 62, "#b3261a");
      return s + (state.flags.counted ? `<path d="M1430 262 V420" stroke="#7a6238" stroke-width="7"/>${leafPaper(1130, 410, 360, 96, PAPER_CREAM)}${ink("dong", 1310, 470, 34, L("về bến: 112, không dấu", "landed: 112, unmarked"), MID)}` : "");
    },
  },
  log: {
    w: 1420, h: 860, // the bound barge log kept with the tally
    draw(L) {
      const cols = [[80, "middle"], [200, "middle"], [410, "middle"], [610, "middle"], [840, "middle"], [1050, "middle"], [1290, "middle"]];
      const back = state.flags.counted ? [L("18/9 · 05:30", "18 Sept 05:30"), "112"] : [L("dự về 18/9 05:30", "due 18 Sept 05:30"), "—"];
      const rows = [
        ["3", ["6/8", "6 Aug"], "21:20", "22:50", ["7/8 04:40", "7 Aug 04:40"], "112"], ["3", ["8/7", "8 July"], "21:25", "23:10", ["9/7 05:20", "9 July 05:20"], "102"],
        ["3", ["15/8", "15 Aug"], "21:32", "23:20", ["16/8 05:10", "16 Aug 05:10"], "112"], ["4", ["15/8", "15 Aug"], "21:10", "23:00", ["16/8 04:45", "16 Aug 04:45"], "104"],
        ["4", ["15/7", "15 July"], "21:15", "23:05", ["16/7 05:00", "16 July 05:00"], "102"], ["3", ["17/9", "17 Sept"], "21:33", "23:15", back[0], back[1]],
      ].map(([h, d, pay, off, b, n]) => [h, L(...d), pay, "", off, typeof b === "string" ? b : L(...b), n]);
      const names = [L("Ghe", "Hull"), L("Đêm", "Night"), L("Giao tiền công", "Pay delivered"), L("Người đem", "Bearer"), L("Nhổ neo", "Cast off"), L("Về bến", "Back"), L("Bao không dấu", "Plain aboard")];
      return leafPaper(0, 0, 1410, 850, PAPER_CREAM) + ink("print", 705, 62, 40, L("SỔ GHE — CÔNG TY ĐÔNG", "BARGE LOG — ĐÔNG COMPANY"), MID) + ink("clerk", 705, 112, 32, L("Về Bến Nghé · chỉ còn bao không dấu", "Back at Bến Nghé · plain only"), MID) +
        rule3(30, 140, 1350) + heads3(names, cols, 184) + rule3(30, 206, 1350) + table3(rows, cols, 270, 82, 32, "clerk") + rows.map((_, i) => cross3(610, 260 + i * 82) + rule3(30, 292 + i * 82, 1350, "#c9b88f")).join("") +
        lineBox(60, 764, 1290, 70, 28, "print3", L("Người đem tiền lên ghe ký ở miệng hầm. Không chạy chuyến, không có công.", "Bearer aboard signs at hatch. No voyage, no pay."));
    },
  },
  /* the manifest and what is filed with it */
  manifests: {
    w: 1420, h: 800,
    draw(L) {
      const cols = [[60], [420, "middle"], [660, "middle"], [900, "middle"], [1060]];
      const rows = RUNS.map((r) => [L(...r.d) + "/1930".slice(0, state.lang === "vi" ? 5 : 0), String(r.berth), String(r.hull), String(r.sacks), r.to]);
      return leafPaper(0, 0, 1410, 790, "#efe7d2") + ink("print", 705, 64, 40, L("TỜ KHAI HÀNG — CÔNG TY ĐÔNG", "CARGO DECLARATIONS — ĐÔNG COMPANY"), MID) + ink("clerk", 705, 114, 31, L("ký tại Bến Nghé · toàn gạo trắng", "signed at Bến Nghé · all white rice"), MID) + rule3(30, 144, 1350) +
        heads3([L("Ngày nhổ neo", "Sailing date"), L("Chỗ đậu", "Berth"), L("Số ghe C.T.Đ.", "Hull C.T.Đ."), L("Số bao", "Sacks"), L("Nơi đến", "Destination")], cols, 192, 29) + rule3(30, 214, 1350) +
        table3(rows, cols, 290, 92, 40, "clerk") + rows.map((_, i) => rule3(30, 316 + i * 92, 1350, "#c9b88f")).join("") + ink("clerk", 60, 764, 26, L("thay mặt Công ty Đông", "for the Đông Company"));
    },
  },
  carbon: {
    w: 1100, h: 700,
    draw(L) {
      const rows = L(["Ghi chuyến theo đêm nhổ neo.", "Mỗi ghe một lô có dấu.", "Giao trọn ở bến đầu trước rạng sáng.", "Đem về đủ bao không dấu.", "Mỗi lô một biên nhận."],
        ["Runs entered by night of sailing.", "One marked lot per boat.", "Deliver whole at first stop before dawn.", "Bring back all plain sacks.", "One receipt per lot."]);
      return `<rect x="8" y="10" width="1086" height="684" fill="#0004"/><rect width="1086" height="684" fill="#2c3f78"/><rect x="26" y="26" width="1034" height="632" fill="#cdd3e4"/>` + rows.map((r, i) => ink("carbon", 80, 140 + i * 112, 48, r)).join("");
    },
  },
  stamps: {
    w: 1500, h: 860, // the slips, each stamped, beside the watch sheet bound with them
    draw(L) {
      const slips = [["15/7", "15 July", 4, "23:05"], ["15/8", "15 Aug", 3, "23:20"], ["8/7", "8 July", 3, "23:10"], ["6/8", "6 Aug", 3, "22:50"], ["15/8", "15 Aug", 4, "23:00"]];
      const boarded = ["22:35", "22:40", "22:50", "22:20", "22:35"];
      return slips.map(([vi, en, no, h], i) => `<g transform="translate(${20 + (i % 3) * 300} ${20 + Math.floor(i / 3) * 420})">${leafPaper(0, 0, 276, 390, "#d5ddcf")}${ink("print", 138, 46, 25, L("GIẤY KHÁM HÀNG", "INSPECTION PASS"), MID)}${ink("clerk", 28, 104, 34, L(vi, en))}${ink("clerk", 28, 152, 34, `${L("Số", "No.")} ${no}`)}${stamp3(150, 272, 92, L, h)}</g>`).join("") +
        `<g transform="translate(940 20)">${leafPaper(0, 0, 540, 810, PAPER_CREAM)}${ink("print", 270, 60, 34, L("SỔ TRỰC · GIỜ LÊN GHE", "WATCH SHEET · BOARDED"), MID)}${rule3(30, 92, 480)}` +
        table3(slips.map(([vi, en, no], i) => [L(vi, en), `${L("số", "No.")} ${no}`, boarded[i]]), [[44], [290, "middle"], [490, "end"]], 170, 110, 42, "clerk") + "</g>";
    },
  },
  dockets: {
    w: 1240, h: 820,
    draw(L) {
      const d = [["S11", "15/7 · 23:50", "15 July 23:50", 6], ["S18", "16/8 · 00:10", "16 Aug 00:10", 8], ["S15", "6/8 · 23:55", "6 Aug 23:55", 8], ["S16", "16/8 · 00:05", "16 Aug 00:05", 6]];
      return `<rect width="1240" height="820" fill="#5b4632"/>` + ink("print", 620, 58, 36, L("GA HÀNG HOÁ SÀI GÒN", "SAIGON GOODS STATION"), `${MID} style="fill:#efe6cf"`) + ink("print", 620, 104, 27, L("phu ga nhận bao có dấu từ xe chở ở bến tới", "marked sacks received by rail porter from landing cart"), `${MID} style="fill:#efe6cf"`) +
        d.map(([no, vi, en, n], i) => at3([-1.5, 1, 1.2, -1][i], 40 + (i % 2) * 590, 134 + Math.floor(i / 2) * 340, leafPaper(0, 0, 560, 306, "#efe0b8") + ink("print", 40, 92, 62, no) + rule3(30, 122, 500) + ink("clerk", 40, 186, 42, L(vi, en)) + ink("clerk", 40, 256, 42, L(`${n} bao`, `${n} sacks`)))).join("");
    },
  },
  /* the pass and the station papers */
  duty: {
    w: 1100, h: 640,
    draw: (L) => leafPaper(0, 0, 1090, 630, PAPER_CREAM) + ruled(40, 120, 1010, 480, 84) + ink("print", 545, 76, 42, L("SỔ TRỰC — TRẠM BẾN NGHÉ", "DUTY BOOK — BẾN NGHÉ POST"), MID) + rule3(40, 106, 1010) +
      [L("17/9 · Bến Nghé", "17/9 · Bến Nghé"), "22:00 – 24:00", "Fabre", L("khám hàng: không có lượt nào", "inspections: none")].map((r, i) => ink("fabre", 90, 196 + i * 84, 46, r)).join("") + ink("fabre", 90, 196 + 4 * 84, 34, L("một thiếu niên bị thương, chở vô Chợ Rẫy", "one injured boy, sent to Chợ Rẫy")),
  },
  leave: {
    w: 1100, h: 520,
    draw: (L) => leafPaper(0, 0, 1090, 510, "#e9e6d6") + ink("print", 545, 78, 42, L("NGHỈ PHÉP — THÁNG 9/1930", "LEAVE — SEPTEMBER 1930"), MID) + rule3(40, 110, 1010) + ink("clerk", 90, 230, 58, "Renaud") + ink("clerk", 90, 320, 48, L("nghỉ phép, Đà Lạt", "leave, Đà Lạt")) + ink("clerk", 90, 406, 48, L("15 – 20/9", "15–20 Sept")),
  },
  /* the crane return and what is filed with it */
  crane: {
    w: 1100, h: 760,
    draw(L) {
      const rows = L(["18/9, 0:30", "tàu hàng Jeanne-Marie", "nhận 8 bao “gạo” có dấu số 3 đỏ", "từ ghe C.T.Đ. 3", "bên đặt chỗ: Comptoir du Mékong"], ["18/9, 0:30", "freighter Jeanne-Marie", "received 8 sacks “rice” marked red 3", "from barge C.T.Đ. 3", "booked by Comptoir du Mékong"]);
      return leafPaper(0, 0, 1090, 750, "#f0ead8") + ink("print", 545, 84, 60, "K.H.", MID) + ink("print", 545, 136, 34, L("bến tàu biển Khánh Hội", "Khánh Hội ocean quay"), MID) + rule3(40, 164, 1010) + ruled(60, 180, 970, 540, 100) + rows.map((r, i) => ink("clerk", 80, 262 + i * 100, 44, r)).join("");
    },
  },
  landing: {
    w: 1240, h: 520,
    draw(L) {
      const d = [["K12", "16/8 · 00:25", "16 Aug 00:25", 8, "Jeanne-Marie"], ["K07", "9/7 · 00:15", "9 July 00:15", 6, "Étoile"]];
      return `<rect width="1240" height="520" fill="#31424a"/>` + ink("print", 620, 62, 38, L("K.H. · bến tàu biển · đã cẩu lên tàu", "K.H. · ocean quay · shipped aboard"), `${MID} style="fill:#efe6cf"`) +
        d.map(([no, vi, en, n, ship], i) => at3(i ? 1 : -1, 40 + i * 590, 104, leafPaper(0, 0, 560, 380, "#f0ead8") + ink("print", 40, 92, 62, no) + rule3(30, 122, 500) + ink("clerk", 40, 186, 42, L(vi, en)) + ink("clerk", 40, 258, 42, L(`${n} bao có dấu`, `${n} marked sacks`)) + ink("clerk", 40, 330, 42, ship))).join("");
    },
  },
  check: {
    w: 1240, h: 560,
    draw(L) {
      const rows = L(["Trích đủ tháng 7 và 8.", "Trong các tờ cẩu hàng và xe chở hàng có ghi dư một biên nhận.", "Đối chiếu sổ đóng quyển.", "Suốt mùa dùng cùng một lối nói trong nghề."],
        ["July and August extracts complete.", "One extra receipt entered among the crane and cart leaves.", "Check against bound books.", "Same trade terms all season."]);
      return leafPaper(0, 0, 1230, 550, PAPER_CREAM) + ruled(40, 40, 1150, 480, 96) + rows.map((r, i) => ink("fabre", 60, 122 + i * 96, 34, r)).join("") + ink("fabre", 1160, 510, 42, "— Fabre", END);
    },
  },
  loading: {
    w: 1200, h: 675,
    draw: () => cropView("bg_c3_khanhhoi.jpg", 640, 180, 1200, 675, khanhHoiSigns()),
  },
  /* the hold */
  row3: {
    w: 1300, h: 620,
    draw: () => `<svg width="1300" height="620" viewBox="962 575 690 329"><image href="${A("bg_c3_hold.jpg")}" width="1920" height="1080"/><image href="${A("prop_hold_sacks.png")}" x="984" y="588" width="649" height="300"/></svg><rect x="5" y="5" width="1290" height="610" fill="none" stroke="#efe6cf" stroke-width="14"/>`,
  },
  cipherfront: {
    w: 760, h: 860,
    draw: (L) => `<rect x="8" y="10" width="746" height="846" rx="18" fill="#0004"/><rect width="746" height="846" rx="18" fill="#6d4c33"/><rect x="34" y="34" width="678" height="778" rx="8" fill="#e2c795" stroke="#3b2a16" stroke-width="3"/>` + cipherWords(L).map((r, i) => ink("print", 373, 170 + i * 142, r.length > 14 ? 44 : 60, r, MID)).join(""),
  },
  route: {
    w: 1400, h: 860, // the back of the card: four ruled columns, then what the player worked out
    draw(L) {
      const done = state.flags.cipherSolved, cols = [[60], [420], [700], [1080]];
      let s = leafPaper(0, 0, 1390, 850, "#e2c795") + heads3(L(["Đêm", "Ghe", "Nơi giao", "Biên nhận"], ["Night", "Boat", "Landing", "Receipt"]), cols, 70, 38) + rule3(30, 92, 1330, "#3b2a16") + [390, 670, 1050].map((x) => `<path d="M${x} 30 V${done ? 520 : 820}" stroke="#3b2a16" stroke-width="2.5"/>`).join("");
      if (!done) return s + ruled(30, 92, 1330, 740, 92, "#a98d5b") + [1, 2, 3, 4, 5, 6].map((n) => ink("print", 60, 62 + n * 92, 32, n + ".")).join("") + ink("print", 1330, 806, 26, L("Bến Nghé · mỗi đêm một dòng", "Bến Nghé · one line a night"), END);
      s += table3(RUNS.map((r) => [L(...r.d), `B.N.${r.hull}`, r.receipt[0] === "K" ? "K.H." : L("ga Sài Gòn", "Saigon station"), r.receipt + (r.sum ? ` · ${r.sum}$` : "")]), cols, 160, 80, 38, "dong") + rule3(30, 520, 1330, "#3b2a16");
      s += ["bn", "kh", "vl", "ct", "time"].map((k, i) => ink("dong", 60, 580 + i * 58, 33, `${t(UI.cipherEntries[k])} = ${t(UI.glosses[GLOSS_KEY[k]])}`)).join("");
      return s + `<g opacity=".75">${ink("dong", 1330, 480, 34, "S18", END)}<path d="M1262 468 H1340" stroke="#8c2a1c" stroke-width="5"/></g>`;
    },
  },
});
const GLOSS_KEY = { bn: "bnHull", kh: "khQuay", vl: "toShip", ct: "toCart", time: "tOff" };
const cipherWords = (L) => [L("B.N. + số", "B.N. + number"), "K.H.", "VĨNH LONG", "CẦN THƠ", L("giờ trên giấy khám hàng", "time on the pass")];
// Out on the ocean quay: the crane's initials and the name of the wharf.
const khanhHoiSigns = () => `<text x="828" y="381" text-anchor="middle" font-size="31" font-family="Playfair Display, serif" font-weight="800" style="fill:#e9dfc2">K.H.</text>` +
  `<text x="1282" y="799" text-anchor="middle" font-size="28" transform="rotate(5 1282 790)" font-family="Playfair Display, serif" font-weight="800" style="fill:#efe4c4">Khánh Hội</text>`;
// On the 720 px picture of the pass: the form, the entry and the round stamp, inked before ten o'clock.
const passWriting = (L) => ink("print", 335, 160, 27, L("GIẤY KHÁM HÀNG", "INSPECTION PASS"), MID) + `<path d="M190 182 H505" stroke="#4a5548" stroke-width="2"/>` + ink("clerk", 196, 240, 34, "17/9") + ink("clerk", 196, 296, 34, L("Số 3", "No. 3")) + ink("clerk", 196, 352, 31, L("Đã khám — 23:15", "Inspected — 23:15")) +
  ink("clerk", 196, 440, 34, "Renaud") + `<g transform="translate(455 520) rotate(-8)">${ink("stamp", 0, -16, 19, L("ĐÃ KHÁM", "INSPECTED"), MID)}${ink("stamp", 0, 15, 28, "23:15", MID)}${ink("stamp", 0, 38, 14, "BẾN NGHÉ", MID)}</g>`;

Object.assign(DOC_WRITING, {
  c3note: {
    hand: "ut", rot: 0,
    lines: [
      [505, 152, 28, { vi: "17/9", en: "17/9" }],
      ...[
        ["Bên tiệm đòi lấy lại xấp giấy tập ký", "The shop wants the signature sheets"], ["chậm nhất là tối nay. Em nói em lấy", "back by tonight. I said I couldn't"], ["không được. Người ta nói rồi em sẽ", "get them. They said I'd be sorry."],
        ["biết tay. Tối nay em ra ghe nhờ người", "Tonight I'm going to the barge to ask"], ["đã đưa tờ giấy cho em giúp.", "the one who gave me the paper for help."], ["Mười giờ, anh tới ghe ở Bến Nghé.", "Ten o'clock, come to the barge at"], ["Em sẽ kể hết.", "Bến Nghé. I'll tell you everything."],
      ].map(([vi, en], i) => [104, 206 + i * 53, 27, { vi, en }]),
      [420, 590, 32, { vi: "— Út", en: "— Út" }],
    ],
  },
  c3tally: { hand: "clerk", rot: -12, mid: true, lines: [[590, 371, 15, { vi: "17/9 · B.N.3", en: "17/9 · B.N.3" }], [595, 394, 14, { vi: "chỗ đậu số 6", en: "berth 6" }], [600, 417, 14, { vi: "120 bao", en: "120 aboard" }]] },
  c3manifest: {
    hand: "clerk", rot: 0, title: [365, 190, 25, { vi: "BẢN KÊ HÀNG", en: "CARGO MANIFEST" }],
    lines: [
      [214, 236, 23, { vi: "17/9 · Ghe số 3", en: "17/9 · Barge No. 3" }], [214, 290, 23, { vi: "Chủ ghe: Công ty Đông", en: "Owner: Đông Company" }], [214, 344, 23, { vi: "Gạo trắng 120 bao", en: "White rice 120 sacks" }], [214, 398, 23, { vi: "Bến Nghé → Vĩnh Long", en: "Bến Nghé → Vĩnh Long" }],
      [214, 470, 19, { vi: "Tài công ký tên:", en: "Skipper:" }],
    ],
    extra: () => baySign(260, 530, 0.95),
  },
  c3pass: { hand: "clerk", rot: 0, lines: [], extra: passWriting },
  c3cipher: { hand: "print", rot: 0, mid: true, lines: [], extra: (L) => cipherWords(L).map((r, i) => ink("print", 360, 232 + i * 27, i === 4 ? 14.5 : 20, r, MID)).join("") },
  c3crane: {
    hand: "clerk", rot: 0,
    lines: [
      [106, 178, 21, "K.H."], [106, 226, 15, { vi: "bến tàu biển Khánh Hội", en: "Khánh Hội ocean quay" }], [106, 266, 16, "18/9, 0:30"], [106, 308, 15, { vi: "tàu hàng", en: "freighter" }], [106, 349, 16, "Jeanne-Marie"],
      [382, 226, 15, { vi: "nhận 8 bao “gạo”", en: "received 8 sacks “rice”" }], [382, 266, 15, { vi: "có dấu số 3 đỏ", en: "marked red 3" }], [382, 308, 15, { vi: "từ ghe C.T.Đ. 3", en: "from barge C.T.Đ. 3" }], [382, 390, 15, { vi: "bên đặt chỗ:", en: "booked by" }], [382, 431, 15, "Comptoir du Mékong"],
    ],
  },

  /* earlier chapters: pages that had been left blank */
  // Đông's notebook, one page to a witness: the left page leans -8°, the right one -8°
  ...Object.fromEntries(Object.entries({
    cubi: [[["Cu Bi, 6 giờ sáng:", "Cu Bi, 6 a.m.:"], ["Sang đi chợ,", "Sang off to market,"], ["giỏ trống không.", "basket empty."], ["Mèo còn ở ban công.", "Cat still on balcony."]], [["Ông Tây tầng trên", "Frenchman upstairs"], ["để đĩa cá ra", "puts fish on his"], ["lan can.", "railing."], ["Mèo ở trên đó!", "Cat is up there!"]]],
    night: [[["Cu Bi, 3 giờ sáng:", "Cu Bi, 3 a.m.:"], ["kính vỡ trên lầu,", "glass breaks, one"], ["cao hơn nhà bà", "floor above"], ["Duval một tầng.", "Mme Duval's."]], [["Có người đàn ông", "A man cries out,"], ["kêu lên, lắp bắp,", "stammering,"], ["rồi tắt ngấm.", "then nothing."], ["Ai bịt miệng?", "Who stopped him?"]]],
    sang: [[["Anh Sang:", "Sang:"], ["chợ Bến Thành", "Bến Thành market"], ["6 giờ – gần 9 giờ.", "6 to nearly 9."]], [["“Tôi không ghét", "“I don't hate"], ["con Bijou.”", "Bijou.”"], ["Mắt đỏ hoe:", "Red-eyed:"], ["đêm qua mất ngủ.", "no sleep last night."]]],
  }).map(([id, [left, right]]) => [id, {
    hand: "dong", rot: -8,
    lines: [...left.map(([vi, en], i) => [146 + i * 7, 292 + i * 46, 24, { vi, en }]), ...right.map(([vi, en], i) => [378 + i * 7, 322 + i * 44, 22, { vi, en }])],
  }])),
  paper: {
    hand: "news", rot: -8.5, lines: [],
    // the grey bars that stood for headlines are papered over before they are set in type
    extra: (L) => `<g fill="#e9ddc2"><path d="M140 306 L352 276 L357 312 L340 350 L166 378 Z"/><path d="M425 270 L564 249 L568 274 L428 295 Z"/></g>` +
      [[146, 268, 34, L("SÀI THÀNH THỜI BÁO", "SAIGON EVENING NEWS")], [146, 324, 17, L("Sở Mật thám: một tuần", "Sûreté reports a quiet")], [152, 350, 17, L("bình yên ở Sài Gòn", "week in Saigon")], [429, 288, 13.5, L("Giá gạo tăng nhẹ", "Rice prices edge up")]]
        .map(([x, y, size, text]) => ink("news", x, y, size, text, `transform="rotate(-8.5 ${x} ${y})"`)).join(""),
  },
});
