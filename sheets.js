// Papers drawn here instead of painted, because what is written on them has to be exact: the cut
// figures, the signatures, the almanac, the slips. Each SHEET is { w, h, draw(L) } where L(vi, en) picks
// the language; draw returns SVG markup. Used in close views, in the case file and in the puzzles.

const INKS = { cook: "#2f2117", blue: "#7f9fc4", pencil: "#6d6a66", father: "#23303f" };
let sheetUid = 0;

// The cook's figures, drawn once so that every page has the same hand. Each fills a 60 x 100 box and a
// knife cut runs across the middle (y = 50). What matters: 8 and 9 share one upper loop; below the cut
// the 8 closes in a pinched loop, the 9 has only a tail and the 0 straight sides; the 3 starts its lower
// curve at the right, the flat-topped 5 at the left; the 2 ends in a sweeping foot.
const LOOP = "M30 5 C16 5 11 15 11 26 C11 38 19 47 30 47 C41 47 49 38 49 26 C49 15 44 5 30 5 Z";
const FIGURES = {
  0: "M30 5 C16 5 9 18 9 34 V66 C9 83 16 95 30 95 C44 95 51 83 51 66 V34 C51 18 44 5 30 5 Z",
  1: "M17 22 L33 6 V95",
  2: "M10 27 C11 9 27 3 39 8 C54 15 51 35 40 49 C30 63 16 78 8 93 C24 86 40 98 58 90",
  3: "M10 18 C16 3 47 1 47 24 C47 37 37 43 27 44 C40 44 53 54 53 71 C53 92 26 101 8 85",
  4: "M37 95 V6 L6 66 H56",
  5: "M50 7 H14 V56 C28 51 53 54 53 74 C53 94 25 101 8 86",
  6: "M46 8 C22 14 9 42 9 68 C9 102 52 102 52 73 C52 52 20 48 10 68",
  7: "M8 8 H52 C37 36 27 62 24 95",
  8: LOOP + " M30 47 C11 55 7 68 9 78 C13 99 47 99 51 78 C53 68 49 55 30 47",
  9: LOOP + " M49 26 C51 58 45 82 25 95",
  $: "M47 24 C40 9 14 9 14 28 C14 49 47 46 47 70 C47 91 17 93 9 77 M30 0 V102",
};
// `text` in those figures, h px tall, starting at x with its top at y; half: "top" | "bottom" keeps
// only what is left on that side of the cut.
function figures(text, x, y, h, { half = "", color = INKS.cook, width = 7 } = {}) {
  const k = h / 100;
  const id = `cut${++sheetUid}`;
  const strokes = [...text].map((c, i) => (FIGURES[c] ? `<path transform="translate(${i * 68} 0)" d="${FIGURES[c]}"/>` : "")).join("");
  const clip = half ? `<clipPath id="${id}"><rect x="-20" y="${half === "top" ? -20 : 50}" width="${text.length * 68 + 40}" height="70"/></clipPath>` : "";
  return `${clip}<g transform="translate(${x} ${y}) scale(${k})" ${half ? `clip-path="url(#${id})"` : ""}><g fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${strokes}</g></g>`;
}
const figuresWidth = (text, h) => text.length * 68 * (h / 100);

const ink = (hand, x, y, size, text, extra = "") => `<text class="hand-${hand}" x="${x}" y="${y}" font-size="${size}" ${extra}>${text}</text>`;
const MID = 'text-anchor="middle"', END = 'text-anchor="end"';
const leafPaper = (x, y, w, h, fill = "#f2ead6") => `<rect x="${x + 6}" y="${y + 8}" width="${w}" height="${h}" fill="#0004"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#8d7a58" stroke-width="2"/>`;
const ruled = (x, y, w, h, gap, color = "#9db3cc") => {
  let s = "";
  for (let v = y + gap; v < y + h - 6; v += gap) s += `M${x} ${v} H${x + w} `;
  return `<path d="${s}" stroke="${color}" stroke-width="1.5" opacity=".7" fill="none"/>`;
};
const sign = (name, x, y, w, h) => `<image href="${A(`sig/${name}.png`)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;

const PAPER_CREAM = "#f0e6cd";

/* ---------- Chapter 2 ---------- */

// The market pages of August: figures in xu, the total cut through below them.
const MARKET = {
  21: { items: ["96", "68", "47", "28"], total: "2$39" },
  28: { items: ["87", "76", "49", "26"], total: "2$38" },
  30: { items: ["98", "83", "46", "31"], total: "2$58" },
};
const GOODS = [["Gạo", "Rice"], ["Cá", "Fish"], ["Dầu", "Oil"], ["Rau", "Greens"]];
// One cut page, 420 x 560. `model`: the loose piece pushed up under the cut (0 = touching, else px below).
function marketPage(day, L, { model = null } = {}) {
  const { items, total } = MARKET[day];
  let s = leafPaper(0, 0, 420, 446) + ruled(0, 60, 420, 386, 46) + `<path d="M58 0 V446" stroke="${INKS.blue}" stroke-width="3"/>`;
  s += ink("clerk", 80, 46, 34, L(`Tiền chợ — ${day}/8`, `Market — ${day} Aug`));
  items.forEach((n, i) => {
    const y = 78 + i * 76;
    s += ink("clerk", 80, y + 42, 32, L(...GOODS[i])) + figures(n, 262, y, 50) + ink("clerk", 338, y + 42, 32, "¢");
  });
  // the total: only its upper half is still on the page
  s += ink("clerk", 70, 436, 28, L("Cộng", "Total")) + figures(total, 150, 401, 90, { half: "top" });
  if (model != null) s += `<g class="model" transform="translate(0 ${model})">${modelBack(0, 446, 420, 130, 150, 401, 90)}</g>`;
  return s;
}
// The back of the signed receipt: the lower halves of a total over the cook's double line.
function modelBack(x, y, w, h, fx, fy, fh) {
  return leafPaper(x, y, w, h, "#f8f4e8") + `<path d="M${x + 58} ${y} V${y + h}" stroke="${INKS.blue}" stroke-width="3"/>` +
    figures("2$38", fx, fy, fh, { half: "bottom" }) +
    `<path d="M${fx - 14} ${fy + fh + 14} H${fx + 262} M${fx - 14} ${fy + fh + 24} H${fx + 262}" stroke="${INKS.cook}" stroke-width="4" fill="none"/>`;
}

const SHEET = {
  almanac: {
    w: 700, h: 900,
    draw(L) {
      const days = L(["30/1", "28/2", "30/3", "29/4", "28/5", "26/6", "26/7", "24/8", "22/9", "22/10"], ["30 Jan", "28 Feb", "30 Mar", "29 Apr", "28 May", "26 Jun", "26 Jul", "24 Aug", "22 Sep", "22 Oct"]);
      let s = leafPaper(0, 0, 690, 890, PAPER_CREAM) + `<rect x="18" y="18" width="654" height="854" fill="none" stroke="#a03a28" stroke-width="5"/>`;
      s += ink("print", 345, 104, 74, "1930", `${MID} style="fill:#a03a28"`);
      s += ink("print", 345, 156, 29, L("Các ngày sóc kể từ Tết Nguyên đán", "New moons from New Year's Day"), MID);
      s += `<foreignObject x="60" y="176" width="570" height="84"><div class="sheet-note" xmlns="http://www.w3.org/1999/xhtml">${L("Ngày mồng một mỗi tháng âm lịch, bắt đầu từ tháng Giêng", "First day of each moon, beginning with the first month of the lunar year")}</div></foreignObject>`;
      days.forEach((d, i) => {
        const x = i % 2 ? 470 : 220, y = 318 + Math.floor(i / 2) * 74;
        s += `<circle cx="${x - 92}" cy="${y - 14}" r="17" fill="#2b2420"/>` + ink("print", x, y, 40, d, MID);
      });
      s += `<path d="M40 660 H650" stroke="#a03a28" stroke-width="3"/>`;
      s += ink("print", 345, 706, 26, L("Trà Thiết Quan Âm · Nhang trầm · Pháo", "Iron Goddess tea · Joss sticks · Firecrackers"), MID) + ink("print", 345, 746, 24, L("Dầu cù là trị nhức đầu, sổ mũi", "Balm for headache and cold"), MID);
      s += ink("mark", 345, 812, 21, L("Năm nay có hai tháng Sáu âm lịch.", "The sixth month comes twice this year."), MID) + ink("mark", 345, 842, 21, L("Tháng Tám dương lịch có 31 ngày.", "August has 31 days."), MID);
      return s;
    },
  },
  // the ledger open at the summer: every month one row "Ô. Đ." and one "L."
  spread: {
    w: 1180, h: 900,
    draw(L) {
      const rows = [[90, 262, "8/7/1930", "B.N.3", "116$", "Ô. Đ."], [90, 330, "15/7/1930", "B.N.4", "85$", "L."], [382, 262, "6/8/1930", "B.N.3", "124$", "Ô. Đ."], [382, 330, "15/8/1930", "B.N.3", "100$", "L."]];
      return `<svg x="0" y="0" width="1180" height="900" viewBox="62 145 590 450"><image href="${A("ev_c2ledger_open.jpg")}" width="720" height="720"/>` +
        ink("father", 92, 196, 16, L("Tháng 7 – 1930", "July 1930")) + ink("father", 390, 196, 16, L("Tháng 8 – 1930", "August 1930")) +
        rows.map(([x, y, d, code, sum, to]) => ink("father", x, y, 12.5, d) + ink("father", x + 90, y, 12.5, code) + ink("father", x + 154, y, 12.5, sum) + ink("father", x + 204, y, 12.5, to)).join("") + "</svg>";
    },
  },
  closings: {
    w: 1340, h: 800,
    draw(L) {
      let s = leafPaper(0, 0, 1330, 790, PAPER_CREAM);
      for (let i = 0; i < 11; i++) {
        const y = 1919 + i, cx = 20 + (i % 3) * 436, cy = 14 + Math.floor(i / 3) * 192;
        s += `<rect x="${cx}" y="${cy}" width="420" height="180" fill="none" stroke="#b9a67e" stroke-width="2"/>` + ink("print", cx + 16, cy + 38, 28, `31/12/${y}`) +
          ink("father", cx + 178, cy + 38, 23, L("Đã đối chiếu —", "Reconciled —")) + sign(`father_${y}`, cx + 60, cy + 46, 320, 130);
      }
      return s;
    },
  },
  trials: {
    w: 1340, h: 800,
    draw() {
      let s = leafPaper(0, 0, 1330, 790, "#efe9da");
      for (let i = 0; i < 12; i++) {
        const cx = 20 + (i % 3) * 436, cy = 14 + Math.floor(i / 3) * 192;
        s += `<rect x="${cx}" y="${cy}" width="420" height="180" fill="none" stroke="#c9bfa6" stroke-width="2"/>` + ink("mark", cx + 14, cy + 34, 26, i + 1) + sign(`ut_trial_${String(i + 1).padStart(2, "0")}`, cx + 50, cy + 28, 330, 140);
      }
      return s;
    },
  },
  clip: {
    w: 760, h: 520,
    draw(L) {
      const rows = [[L("Vạn Lợi · tài khoản 17", "Vạn Lợi · account 17"), 36], [L("nhận mẫu rời 9/9", "loose model received 9/9"), 32], [L("chép đúng mẫu giao", "copy as supplied"), 32], [L("tập mười hai lần", "twelve trials"), 32], [L("trả lại mẫu", "return model"), 32], [L("giữ thêm một bản đẹp nhất", "keep best extra copy"), 32]];
      return leafPaper(0, 0, 750, 510, PAPER_CREAM) + ruled(40, 60, 670, 430, 66) + `<path d="M350 -4 V74 a16 16 0 0 0 32 0 V14 a10 10 0 0 0 -20 0 V64" fill="none" stroke="#7b7f83" stroke-width="6"/>` +
        rows.map(([text, size], i) => ink("clerk", 60, 118 + i * 66, size, text)).join("");
    },
  },
  slip: {
    w: 900, h: 480,
    draw(L) {
      const rows = [L("16/9 · chuyến sáng · phía đông", "16/9 · morning round · east"), L("chỗ dừng thứ 3 · đã trả tiền", "stop 3 · prepaid"), L("trước chín giờ", "before nine"), L("tài khoản 17", "account 17")];
      return `<path d="M96 6 H884 V464 H96 L10 360 V110 Z" fill="#0004" transform="translate(6 8)"/><path d="M96 6 H884 V464 H96 L10 360 V110 Z" fill="${PAPER_CREAM}" stroke="#8d7a58" stroke-width="3"/><circle cx="70" cy="235" r="20" fill="#5b4a35"/>` +
        rows.map((r, i) => ink("clerk", 150, 116 + i * 96, 46, r)).join("");
    },
  },
  // the café as the delivery boy finds it: the lettered window and the street plate beside it
  cafefront: {
    w: 1200, h: 560,
    draw(L) {
      return `<rect width="1200" height="560" fill="#cdb894"/><path d="M0 470 H1200" stroke="#8a7350" stroke-width="6"/><rect x="60" y="60" width="700" height="400" fill="#5b3a24"/><rect x="84" y="84" width="652" height="352" fill="#26383a"/><path d="M84 436 L300 84 H420 L204 436 Z M470 436 L686 84 H720 L504 436 Z" fill="#fff" opacity=".07"/>` +
        ink("print", 410, 250, 72, L("Cà phê Ba", "Ba's Coffee"), `${MID} style="fill:#f0d9a0"`) + ink("print", 410, 356, 82, "26", `${MID} style="fill:#f0d9a0"`) +
        `<rect x="830" y="130" width="320" height="120" rx="8" fill="#1f3f7a" stroke="#e9e4d4" stroke-width="7"/>` + ink("print", 990, 205, 40, "rue de Canton", `${MID} style="fill:#f3efe2"`);
    },
  },
  bookrule: {
    w: 900, h: 340,
    draw: (L) => leafPaper(0, 0, 890, 330, PAPER_CREAM) + ink("clerk", 445, 90, 38, L("Vạn Lợi — Sổ khách hàng", "Vạn Lợi — Customer book"), MID) +
      `<foreignObject x="80" y="140" width="730" height="240"><div class="sheet-hand" xmlns="http://www.w3.org/1999/xhtml">${L("Mọi phiếu việc và phiếu giao hàng đều phải ghi số tài khoản của khách.", "Use customer's account number on all dockets and delivery slips.")}</div></foreignObject>`,
  },
  rounds: {
    w: 1080, h: 720,
    draw(L) {
      const rows = [
        [L("Dặn người đánh xe — 16/9", "Carter's directions — 16 Sept"), 40],
        [L("Kho · khởi hành tính là số không.", "Depot · start at zero."), 33],
        [L("Mỗi cửa tính một chỗ dừng, kể cả ghé lấy hàng.", "Count one stop per door, including collections."), 33],
        [L("Phía đông, sáng · 18 rue de Canton, 22 rue de Canton (lấy hàng),", "East, morning · 18 rue de Canton, 22 rue de Canton (collect),"), 33],
        [L("26 rue de Canton, 30 rue de Canton.", "26 rue de Canton, 30 rue de Canton."), 33, 90],
        [L("Phía đông, chiều · cũng mấy cửa đó, đi ngược lại.", "East, afternoon · same doors in reverse."), 33],
        [L("Phía tây, sáng · 10, 14, 18, 22 rue de Paris.", "West, morning · 10, 14, 18, 22 rue de Paris."), 33],
      ];
      return leafPaper(0, 0, 1070, 710, PAPER_CREAM) + ruled(40, 56, 990, 640, 88) + rows.map(([text, size, x = 60], i) => ink("clerk", x, 128 + i * 88, size, text)).join("");
    },
  },
  // the cook's three cut pages with a whole entry of hers and the office's check leaf beside them
  kitchen: {
    w: 1500, h: 820,
    draw(L) {
      let s = [21, 28, 30].map((d, i) => `<g transform="translate(${10 + i * 450} 10)">${marketPage(d, L)}</g>`).join("");
      s += `<g transform="translate(10 500)">${leafPaper(0, 0, 700, 290)}${ruled(0, 20, 700, 270, 54)}` + ink("clerk", 30, 60, 30, L("Thím Năm ghi:", "In Thím Năm's hand:")) + figures("0123456789", 30, 90, 84) +
        ink("clerk", 30, 252, 32, L("1$ = 100 xu · cộng đủ các món.", "1$ = 100 cents · add all items.")) + "</g>";
      return s + `<g transform="translate(740 500)">${checkLeaf(L)}</g>`;
    },
  },
  signedback: {
    w: 900, h: 460,
    draw: () => leafPaper(0, 0, 890, 450, "#f8f4e8") + ruled(0, 40, 890, 410, 58) + `<path d="M120 0 V450" stroke="${INKS.blue}" stroke-width="5"/>` +
      figures("2$38", 300, -110, 220, { half: "bottom", width: 6.4 }) + `<path d="M270 146 H890 M270 166 H890" stroke="${INKS.cook}" stroke-width="7" fill="none"/>`,
  },
  // the job clip, the wax flap and the morning slip side by side: the number each was billed to
  flap: {
    w: 720, h: 720,
    draw: () => `<image href="${A("ev_c2envelope.jpg")}" width="720" height="720" style="filter:grayscale(1) contrast(1.05)"/><g style="filter:grayscale(1)">${flapMarks()}</g><rect x="6" y="6" width="708" height="708" fill="none" stroke="#f4f1ea" stroke-width="24"/>`,
  },
};
function checkLeaf(L) {
  const rows = [
    L("31/8 · văn phòng công ty", "31 Aug · company office"),
    L("biên nhận tiền chợ ngày 21, 28, 30 còn đóng trong sổ", "market receipts 21, 28, 30 still bound"),
    L("khi kiểm xong lúc 6 giờ chiều", "at close of check, 6 p.m."),
    L("niêm phong trả về lúc tám giờ ngày 1/9,", "sealed for return 1 Sept at eight,"),
    L("mở ở biệt thự lúc chín giờ", "opened at villa at nine"),
    L("tới hết 14/9 không giao ra lần nào nữa.", "no further issue through 14 Sept."),
  ];
  return leafPaper(0, 0, 730, 290, "#e9e2cf") + rows.map((r, i) => ink("clerk", 28, 48 + i * 45, i ? 27 : 31, r)).join("");
}
// On the police copy of the threat's opened flap: the broken wax and the pencil docket under it.
const flapMarks = () => `<path d="M330 292 c-34 -8 -50 18 -34 38 c-10 26 26 40 46 26 c26 14 52 -10 40 -32 c10 -30 -26 -46 -52 -32 Z" fill="#8c1c13" opacity=".9"/><path d="M318 318 l46 18 M344 300 l-12 48" stroke="#5a0f0a" stroke-width="4"/>` +
  `<text class="hand-dong" x="352" y="218" font-size="40" text-anchor="middle" transform="rotate(-4 352 218)" style="fill:#6d6a66">17 · 10/9</text>`;

// A drawn sheet as an element; .write() again in the current language.
function sheetArt(id, parent, draw) {
  const { w, h } = SHEET[id];
  const box = el("div", "sheet-art", parent);
  box.write = () => (box.innerHTML = `<svg class="doc-sheet" viewBox="0 0 ${w} ${h}">${(draw || SHEET[id].draw)((vi, en) => (state.lang === "vi" ? vi : en))}</svg>`);
  box.write();
  return box;
}
// One view of a piece of evidence: "file.jpg", { sheet } or { img, doc } (a picture with its writing).
function viewArt(v, parent) {
  if (typeof v === "string") {
    const img = el("img", "", parent);
    img.src = A(v);
    return img;
  }
  if (v.sheet) return sheetArt(v.sheet, parent);
  const box = el("div", "view-art", parent);
  el("img", "", box).src = A(v.img);
  const w = documentWriting(v.doc);
  if (w) box.appendChild(w);
  return box;
}
// Sheets full-screen over the scene, one after another.
async function showSheets(...views) {
  for (const v of views)
    await paperView("note-view", (box) => {
      const slot = el("div", "sheet-slot", box);
      return () => {
        slot.innerHTML = "";
        viewArt(v, slot);
      };
    });
}

Object.assign(DOC_WRITING, {
  c2ledger: { hand: "father", rot: 11, mid: true, lines: [[396, 256, 24, { vi: "Sổ riêng", en: "Private" }], [389, 299, 17, { vi: "1919 – 1930", en: "1919 – 1930" }]] },
  c2wrapper: {
    hand: "clerk", rot: 19, lines: [[443, 226, 12, { vi: "16/9 · sáng", en: "16/9 · a.m." }], [438, 240, 12, { vi: "phía đông · 3", en: "east · 3" }], [433, 254, 12, { vi: "tk. 17", en: "acct 17" }]],
  },
  c2receipt: {
    hand: "clerk", rot: 0,
    lines: [
      [230, 236, 27, { vi: "Vạn Lợi", en: "Vạn Lợi" }], [230, 272, 22, { vi: "quầy hẻm sau", en: "back-alley counter" }], [230, 312, 25, { vi: "14/9 · 7:05 tối", en: "14 Sept · 7:05 p.m." }],
      [230, 362, 21, { vi: "đã nhận 20 xấp giấy", en: "received 20 packs" }], [230, 390, 21, { vi: "dó in nổi,", en: "embossed bark paper," }], [230, 418, 21, { vi: "trả tiền mặt", en: "cash" }],
    ],
    extra: () => sign("lyvan_receipt_0705", 250, 470, 220, 110),
  },
  c2custbook: {
    hand: "clerk", rot: 0,
    lines: [[94, 182, 18, { vi: "Tài khoản 16", en: "Account 16" }], [94, 222, 21, "Ô. Đông Đức"], [402, 182, 18, { vi: "Tài khoản 18", en: "Account 18" }], [364, 186, 15, "17"]],
    extra: (L) => `<g opacity=".75">${[[96, 268, L("giấy viết thư", "letter paper"), "1$20"], [96, 302, L("phong bì", "envelopes"), "0$60"], [96, 336, L("sổ sách", "account books"), "4$10"], [408, 226, L("giấy gói", "wrapping"), "2$75"], [408, 260, L("nhãn", "labels"), "0$90"]].map(([x, y, a, b]) => ink("clerk", x, y, 14, a) + ink("clerk", x < 200 ? x + 232 : 612, y, 14, b, END)).join("")}</g>`,
  },
  c2bundle: { hand: "clerk", rot: 21, lines: [[423, 372, 11, "Vạn Lợi · 17"], [412, 396, 10, "9/9"]] },
  c2signed: {
    hand: "clerk", rot: 0, lines: [[176, 318, 27, { vi: "Đã nhận tiền mặt —", en: "Received in cash —" }]],
    extra: () => sign("father_receipt_28aug", 330, 340, 290, 140),
  },
  c2ticket: {
    hand: "loi", rot: -12.5,
    lines: [
      [166, 316, 21, { vi: "1930 · tháng Bảy, ngày 22", en: "1930 · seventh month, day 22" }], [172, 344, 21, { vi: "7:20 tối · tiền xe gấp đôi", en: "7:20 p.m. · double fare" }],
      [178, 372, 21, { vi: "quầy sau Vạn Lợi đi Bến Nghé", en: "Vạn Lợi back counter to Bến Nghé" }], [184, 400, 21, { vi: "áo choàng xám", en: "grey cloak" }],
    ],
    extra: () => `<g transform="rotate(-12.5 440 440)">${sign("lyvan_ticket_1920", 350, 400, 180, 88)}</g>`,
  },
  c2flap: { hand: "dong", rot: 0, lines: [], extra: flapMarks },
  c2kitchen: { hand: "clerk", rot: 0, lines: [[84, 250, 24, { vi: "Tiền chợ", en: "Market" }], [84, 286, 22, { vi: "tháng 8 – 1930", en: "August 1930" }], [84, 346, 17, { vi: "biên nhận đóng kèm:", en: "receipts bound in:" }], [84, 370, 17, "21 · 28 · 30"]],
    // the facing page: linen and stores, with Father's pencil queries
    extra: (L) => ink("lam", 446, 170, 21, L("Đồ vải — Lài", "Linen — Lài")) + ink("loi", 446, 338, 21, L("Đồ kho — Khiêm", "Stores — Khiêm")) +
      [["lam", 218, L("Khăn bàn, 2 tấm", "2 tablecloths"), "3$00", 1], ["lam", 266, L("Giặt ủi", "Laundry"), "3$00"], ["loi", 386, L("Gạo, 50 ký", "Rice, 50 kg"), "6$00"], ["loi", 434, L("Dầu lửa, 1 thùng", "Lamp oil, 1 tin"), "3$60", 1], ["loi", 482, L("Củi", "Firewood"), "4$00"]]
        .map(([h, y, a, b, q]) => ink(h, 446, y, 18, a) + ink(h, 672, y, 18, b, END) + (q ? `<text class="hand-father" x="682" y="${y}" font-size="24" style="fill:#6d6a66">?</text>` : "")).join("") },
});
