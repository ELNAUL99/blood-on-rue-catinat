// The papers and exhibits of Chapter 5, drawn like those of the earlier chapters (sheets.js). A sheet the
// player points at has zones(): every line or part that can be ringed, whether it is an answer or not.

const note5 = (x, y, size, text, extra = "") => ink("clerk", x, y, size, text, extra);
const court5 = (L, title, w) => ink("print", w / 2, 78, 34, title, MID) + rule3(w / 2 - 210, 100, 420);
const stamp5 = (x, y, L, date = "SAIGON · 22 – 9 – 30") => `<g transform="translate(${x} ${y}) rotate(-7)"><rect x="-180" y="-44" width="360" height="88" fill="none" stroke="#6a4a8c" stroke-width="4"/>${ink("stamp", 0, -6, 27, L("PHÒNG LỤC SỰ", "CLERK OF THE COURT"), MID)}${ink("stamp", 0, 27, 24, date, MID)}</g>`;

/* ---------- soles ---------- */

// Right soles from above, heel at the top and toe down, as they lie in the garden; the outer edge is on the
// left. All the same length. 200 x 460. A: broad rubber heel; B: leather with a separate square heel;
// C: rubber that narrows sharply at the heel, a shallow scallop on the outer edge.
const SOLE5 = {
  A: ["M104 6 C146 6 166 30 166 64 C166 104 156 130 152 165 C150 205 170 255 172 318 C176 390 150 452 104 454 C56 456 26 396 28 322 C30 256 52 206 52 165 C50 130 42 104 42 64 C42 30 62 6 104 6 Z"],
  B: ["M50 6 H158 L156 128 H52 Z", "M64 146 H146 C146 200 172 250 174 318 C178 400 140 454 104 454 C66 454 24 400 26 322 C28 256 64 200 64 146 Z"],
  C: ["M104 6 C132 6 146 26 146 58 C146 100 132 124 130 160 C128 200 168 250 172 318 C176 390 150 452 104 454 C56 456 26 396 28 322 C30 256 78 206 78 162 C78 134 67 118 63 100 C78 90 78 64 62 53 C66 24 78 6 104 6 Z"],
};
const sole5 = (kind, x, y, k, { left = false, fill = "none", stroke = "#3a3a3a", width = 4, extra = "" } = {}) =>
  `<g transform="translate(${x} ${y}) scale(${left ? -k : k} ${k}) translate(-100 0)" fill="${fill}" stroke="${stroke}" stroke-width="${width / k}" stroke-linejoin="round" ${extra}>${SOLE5[kind].map((d) => `<path d="${d}"/>`).join("")}</g>`;
// The print of the way back as the police drew it: one unbroken outline, the heel pressed deepest.
const print5 = (x, y, k, left = false) => sole5("C", x, y, k, { left, fill: "#c9b48e", stroke: "#54504a", width: 3.4 }) +
  `<ellipse cx="${x}" cy="${y + 58 * k}" rx="${34 * k}" ry="${46 * k}" fill="#54412c" opacity=".38"/>`;

/* ---------- the ring ---------- */

// The ring traced off the photograph: only outlines. `flip` turns the tracing over; as the court's print
// shows it (unturned) the keys run the wrong way round.
function ringTracing(flip, turn = 0) {
  const keys = [[98, "oval"], [134, "triangle"], [168, "round"], [199, "round", true], [252, "square"]];
  const head = { round: (l) => `<circle cy="34" r="${l ? 30 : 24}"/>`, square: () => `<rect x="-22" y="12" width="44" height="44"/>`, oval: () => `<ellipse cy="36" rx="16" ry="27"/>`, triangle: () => `<path d="M0 8 L27 58 L-27 58 Z"/>` };
  return `<g transform="translate(300 270) scale(${flip ? 1 : -1} 1) rotate(${turn})" fill="none" stroke="#2f4a6b" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><circle r="82"/><circle cy="-112" r="25"/><circle cx="-7" cy="-119" r="8" stroke-width="4"/>
    ${keys.map(([a, bow, long]) => `<g transform="rotate(${a}) translate(0 -82) rotate(180) translate(0 ${-164}) translate(0 164)"><g transform="rotate(180)"></g>${head[bow](long)}<path d="M0 ${long ? 66 : 60} V${long ? 178 : 118} m0 -6 h${long ? 24 : 18} m${long ? -24 : -18} -20 h${long ? 24 : 16}"/></g>`).join("")}</g>`;
}
// The photographer's enlargement for the court: it was printed with the glass the wrong way up.
const COURT_VIEW = { flip: true, zoom: 1.45, x: 372, y: 40 };
const courtPhoto = (v = COURT_VIEW) => printPhoto(v);
// The brass corner with its double fold, from the photograph; `deep` and `shallow` are the two bites.
const cap5 = (x, y, k, { fold = true, fill = "#b98b35", inside = "" } = {}) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="${fold ? "M0 0 H86 L96 40 L106 0 H140 L145 13 L150 0 H260 V260 L150 150 Z" : "M0 0 H260 V260 L150 150 Z"}" fill="${fill}" stroke="#2f2117" stroke-width="${7 / k}" stroke-linejoin="round"/>${inside}<circle cx="222" cy="40" r="9" fill="#5c4018"/><circle cx="222" cy="150" r="9" fill="#5c4018"/></g>`;
const scale3 = (x, y, k) => `<path d="M${x} ${y - 10} V${y + 10} M${x} ${y} H${x + 49 * k} M${x + 49 * k} ${y - 10} V${y + 10}" stroke="#2f2117" stroke-width="4"/>` + ink("nguyen", x + 24 * k, y - 16, 26, "3 mm", MID);

/* ---------- rows of testimony ---------- */

const rows5 = (list, x, y, w, gap, size, L) => list.map(([, who, text], i) => ink("print", x + 14, y + i * gap + 30, 23, who[L(0, 1)]) + lineBox(x + 14, y + i * gap + 38, w - 28, gap - 44, size, "clerk", text[L(0, 1)])).join("");
const rowZones = (list, x, y, w, gap) => list.map(([key], i) => [key, x, y + i * gap, w, gap - 8]);

const LAI5 = [
  ["cough5", ["LÀI · 14/9", "LÀI · 14 SEPT"], ["“Đồng hồ điểm bảy tiếng, con nghe ông ho.”", "“I heard him cough as the clock struck seven.”"]],
  ["entry5", ["LỜI KHAI CHUNG", "JOINT ACCOUNT"], ["“Bảy giờ mười lăm, cả ba chúng tôi phá cửa vô.”", "“The three of us broke in at a quarter past.”"]],
  ["left", ["LỜI KHAI CHUNG", "JOINT ACCOUNT"], ["“Ông Khiêm đi gọi dây nói. Thím Năm đi lấy nước.”", "“Mr Khiêm went to telephone. Thím Năm fetched water.”"]],
  ["alone", ["LÀI", "LÀI"], ["“Con ở một mình với ông chừng một phút.”", "“I had a minute alone with him.”"]],
  ["key5", ["LÀI · 15/9", "LÀI · 15 SEPT"], ["“Vô phòng là ông cứ để chìa cắm trong ổ phía trong.”", "“He'd leave the key in the lock inside.”"]],
  ["apron", ["GHI TẠI BIỆT THỰ · 15/9", "NOTED AT THE VILLA · 15 SEPT"], ["Ngồi nhặt rau trong bếp. Một tay cứ che túi áo.", "Picking over greens in the kitchen. One hand over the pocket of her blouse."]],
];
const KITCHEN5 = [
  ["market5", ["THÍM NĂM · 16/9", "THÍM NĂM · 16 SEPT"], ["“Tiền chợ thím ghi.”", "“I put down the market money.”"]],
  ["linen5", ["", ""], ["“Đồ vải con Lài lo.”", "“Lài does the linen.”"]],
  ["stores5", ["", ""], ["“Đồ trong kho ông Khiêm lo.”", "“Mr Khiêm does the stores.”"]],
  ["month", ["", ""], ["“Ngày chót mỗi tháng đem nguyên cuốn lên văn phòng hãng.”", "“Last day of the month the whole book goes to the company office.”"]],
  ["back5", ["", ""], ["“Trên đó coi xong mới gởi trả.”", "“They send it back when they've looked.”"]],
];
const LAMPS5 = () => [
  ["pantry", ["KHIÊM · 14/9", "KHIÊM · 14 SEPT"], ["“Từ đó tới bảy giờ lẻ năm tôi ở trong phòng để đồ ăn.”", "“From then till five past I was in the pantry.”"]],
  ["trim", ["KHIÊM · 15/9", "KHIÊM · 15 SEPT"], ["“Tôi tỉa bấc đèn rồi cất kéo.”", "“I trimmed the wicks and put the shears away.”"]],
  ["wait", ["THẰNG BÉ GIAO NƯỚC ĐÁ", "THE ICE BOY"], ["“Thím đứng đợi với con từ bảy giờ kém hai mươi. Bảy giờ tụi con mới đi.”", "“She waited with me from twenty to seven. We left at seven.”"]],
  ["lamplit", ["LÀI", "LÀI"], ["“Bảy giờ con đang châm đèn ngoài sảnh.”", "“At seven I was lighting the hall lamps.”"]],
  ...(state.flags.lampPressed ? [
    ["smoke", ["LÀI", "LÀI"], ["“Hồi bảy giờ khói lên dữ lắm.”", "“Smoked something awful at seven.”"]],
    ["crust", ["LÀI", "LÀI"], ["“Có ai tỉa bấc đâu. Đầu bấc cây nào cũng còn nguyên cục than đen đóng từ hồi trước.”", "“Nobody had trimmed those wicks. The old black crust was still on every one.”"]],
  ] : []),
];
const SEO5 = [
  // key, y, height, text
  ["time", 128, 50, ["Tối 14/9, khoảng bảy giờ năm phút,", "On the evening of 14 Sept, about five past seven,"]],
  ["walk", 184, 50, ["tôi đi dọc bờ sông sau biệt thự ông Đức,", "I was walking along the riverbank behind Mr Đức's villa"]],
  ["dir", 240, 50, ["thấy cậu Đông từ dưới cửa sổ phòng làm việc chạy ra,", "and saw Master Đông run from under the study window,"]],
  ["trail", 296, 88, ["để lại một dãy dấu chân bùn dưới mái hiên ra tới lối lát gạch.", "leaving a trail of muddy prints under the eaves out to the brick path."]],
  ["hob", 392, 50, ["Cậu ta đi giày da đế đinh,", "He wore hobnailed leather shoes;"]],
  ["crunch", 448, 50, ["dẫm bùn kêu lạo xạo.", "they crunched in the mud."]],
];
Object.assign(SHEET.c4seo, {
  draw: (L) => leafPaper(10, 10, 1070, 810, "#ebe3cf") + ink("print", 545, 78, 34, L("LỜI KHAI CÓ TUYÊN THỆ · BẢN SAO", "SWORN STATEMENT · COPY"), MID) + rule3(330, 98, 430) +
    SEO5.map(([, y, h, text]) => typed(66, y + 4, 970, h - 4, 27, text[L(0, 1)])).join("") +
    ink("print", 800, 672, 27, L("Điểm chỉ: Sẹo", "Thumbprint: Sẹo"), END) +
    `<g transform="translate(900 660) rotate(9)" fill="none" stroke="#3a2f55" stroke-width="4.4" stroke-linecap="round"><ellipse rx="50" ry="68" stroke-dasharray="60 5 90 7"/><ellipse rx="40" ry="56" stroke-dasharray="80 6 40 5"/><ellipse cy="2" rx="30" ry="43" stroke-dasharray="50 5 70 6"/><ellipse cy="4" rx="20" ry="30" stroke-dasharray="44 6"/><ellipse cy="6" rx="10" ry="17"/><path d="M-3 3 Q0 -4 3 4"/></g>` +
    `<g transform="translate(250 680) rotate(-8)">${ink("stamp", 0, -8, 30, L("BIỆN LÝ CUỘC", "PROSECUTOR'S OFFICE"), MID)}${ink("stamp", 0, 26, 26, "SAIGON · 18 – 9 – 30", MID)}<rect x="-190" y="-48" width="380" height="96" fill="none" stroke="#6a4a8c" stroke-width="5"/></g>`,
  zones: () => [...SEO5.map(([key, y, h]) => [key, 54, y - 2, 984, h + 2]), ["thumb", 820, 580, 160, 160]],
});

/* ---------- the garden plan ---------- */

const DIG5 = { stove: [776, 300, 124, 128], well: [195, 366, 148, 148], soil: [590, 640, 330, 100], river: [420, 826, 560, 74] };
function gardenPlan5(L, on = "") {
  const wall = (x, y, w, h, fill = "#f6eeda") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#4a3622" stroke-width="9"/>`;
  const ring = ([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="40" fill="none" stroke="#b2331f" stroke-width="7"/>`;
  return `<rect width="1500" height="920" fill="#ecdfc0"/><rect x="12" y="12" width="1476" height="896" fill="none" stroke="#6d5534" stroke-width="5"/>
    ${wall(165, 50, 515, 200)}${wall(680, 50, 156, 200, "#e3d2a8")}${wall(836, 50, 344, 100)}${wall(836, 150, 344, 100)}${wall(545, 250, 355, 220)}<rect x="692" y="242" width="86" height="16" fill="#e3d2a8"/><rect x="844" y="242" width="48" height="16" fill="#f6eeda"/>
    ${ink("print", 412, 150, 30, L("PHÒNG LÀM VIỆC", "STUDY"), MID)}${ink("print", 1008, 110, 25, L("PHÒNG NGƯỜI LÀM", "MAIDS' ROOM"), MID)}${ink("print", 1008, 209, 25, L("PHÒNG ĐỂ ĐỒ ĂN", "PANTRY"), MID)}${ink("print", 655, 375, 28, L("BẾP", "KITCHEN"), MID)}<g transform="translate(766 150) rotate(-90)">${ink("body", 0, 0, 23, L("hành lang bếp", "kitchen corridor"), MID)}</g>
    <g transform="translate(838 348)"><rect x="-46" y="-32" width="92" height="64" fill="#a7795a" stroke="#4a3622" stroke-width="5"/><circle cx="-20" r="13" fill="#4a3622"/><circle cx="20" r="13" fill="#4a3622"/></g>${ink("body", 838, 410, 23, L("lò bếp", "stove"), MID)}
    <path d="M165 252 H543 V474 H745 V498 H519 V276 H165 Z" fill="#c98a68" stroke="#4a3622" stroke-width="4"/><path d="M470 264 H531 V486 H735" fill="none" stroke="#5b3b22" stroke-width="7" stroke-dasharray="26 16" opacity=".55"/>${ink("body", 632, 527, 22, L("gờ gạch, vệt bùn", "brick ledge, smears"), MID)}
    <rect x="415" y="236" width="96" height="24" fill="#9fc0be" stroke="#4a3622" stroke-width="4"/>${ink("body", 463, 226, 22, L("cửa sổ", "window"), MID)}
    <rect x="743" y="462" width="94" height="46" fill="#b98f63" stroke="#4a3622" stroke-width="5"/>${ink("body", 852, 505, 22, L("bậc thềm bếp", "kitchen step"))}
    <path d="M790 508 V560 M930 560 H18" fill="none" stroke="#b4694a" stroke-width="42" opacity=".6"/>${ink("body", 560, 568, 23, L("lối lát gạch", "brick path"), MID)}${ink("body", 34, 610, 22, L("← ra cổng vườn", "← to the garden gate"))}
    ${[300, 345, 390, 435, 480, 525].map((y, i) => `<ellipse cx="${i % 2 ? 450 : 470}" cy="${y}" rx="6" ry="9" fill="#5b3b22"/>`).join("")}
    <circle cx="269" cy="440" r="58" fill="#b4694a" stroke="#4a3622" stroke-width="6"/><circle cx="269" cy="440" r="38" fill="#2f3b3a"/><path d="M241 405 L315 425 L299 477 L227 457 Z" fill="#b98f63" stroke="#4a3622" stroke-width="5" opacity=".9"/>${ink("body", 269, 352, 22, L("giếng · xem hình kèm", "well · see the view"), MID)}
    <g>${[0, 1, 2].map((i) => `<rect x="${606 + i * 104}" y="654" width="90" height="72" rx="14" fill="#a9b27c" stroke="#4a3622" stroke-width="4"/><path d="M${622 + i * 104} 674 h58 M${622 + i * 104} 692 h58 M${622 + i * 104} 710 h58" stroke="#6d7a45" stroke-width="5"/>`).join("")}</g>${ink("body", 755, 766, 24, L("luống cây", "garden beds"), MID)}
    <path d="M20 838 C400 812 1000 860 1480 826 V900 H20 Z" fill="#9fc0be"/>${ink("print", 700, 880, 26, L("SÔNG", "RIVER"), MID)}
    ${leafPaper(1080, 420, 380, 350, PAPER_CREAM)}${ink("print", 1270, 466, 25, L("KHÁM VƯỜN · 14–15/9", "GARDEN SURVEY · 14–15 SEPT"), `${MID} textLength="336" lengthAdjust="spacingAndGlyphs"`)}${lineBox(1104, 486, 336, 276, 26, "clerk", L("Trong lò bếp không có tro vải.<br>Luống cây không có chỗ nào mới đào.<br>Không có dấu chân đi về phía sông.", "No cloth ash in the stove.<br>No fresh digging in the beds.<br>No trail towards the river."))}
    ${on ? ring(DIG5[on]) : ""}`;
}

/* ---------- the photograph ---------- */

// Đông's photograph in its card border, its lower right corner gone, torn. PHOTO5: the tear, in 720 px.
const TEAR5 = "M720 598 L712 598 L708 599 L700 604 L697 609 L690 616 L690 622 L680 624 L673 624 L668 630 L664 639 L658 641 L656 650 L649 656 L641 656 L632 660 L632 665 L628 674 L622 684 L614 685 L609 693 L604 694 L600 703 L601 710 L598 720";
const cornerPiece = (extra = "") => `<path d="${TEAR5} L720 720 Z" ${extra}/>`;
const fibre5 = (c) => `<path d="M690 622 l-5 -4 M684 625 l-4 -5 M668 630 l-3 -6 M656 650 l-6 -2 M650 653 l-5 -4 M632 660 l-3 -5 M622 684 l-6 -2 M604 694 l-4 -4" fill="none" stroke="${c}" stroke-width="1.3" stroke-linecap="round"/>`;
const photo5 = () => `<image href="${A("ev_c5photo.jpg")}" width="720" height="720"/>`;

/* ---------- what is in the knot ---------- */

const blueCross = (x, y, k = 1) => `<path d="M${x - 13 * k} ${y - 13 * k} L${x + 13 * k} ${y + 13 * k} M${x + 13 * k} ${y - 13 * k} L${x - 13 * k} ${y + 13 * k}" stroke="#2f5d9a" stroke-width="${6 * k}" stroke-linecap="round"/>`;
const weave5 = (x, y, w, h) => { let s = ""; for (let v = 14; v < h; v += 14) s += `M${x} ${y + v} h${w} `; for (let v = 14; v < w; v += 14) s += `M${x + v} ${y} v${h} `; return `<path d="${s}" stroke="#cfc4a8" stroke-width="1.2" opacity=".6"/>`; };

const watchDial5 = (cx, cy, minute) => `<circle cx="${cx}" cy="${cy}" r="196" fill="#faf3df" stroke="#3b2a1a" stroke-width="8"/>` +
  Array.from({ length: 60 }, (_, i) => `<path d="M${cx} ${cy - 178} v${i % 5 ? 10 : 24}" stroke="#3b2a1a" stroke-width="${i % 5 ? 2 : 6}" transform="rotate(${i * 6} ${cx} ${cy})"/>`).join("") +
  ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"].map((n, i) => ink("print", cx + 132 * Math.sin((i * Math.PI) / 6), cy - 132 * Math.cos((i * Math.PI) / 6) + 10, 27, n, MID)).join("") +
  `<path d="M${cx} ${cy + 14} V${cy - 84}" stroke="#23180f" stroke-width="13" stroke-linecap="round" transform="rotate(205 ${cx} ${cy})"/><path d="M${cx} ${cy + 20} V${cy - 150}" stroke="#23180f" stroke-width="7" stroke-linecap="round" transform="rotate(${minute * 6} ${cx} ${cy})"/><circle cx="${cx}" cy="${cy}" r="11" fill="#8f8a80" stroke="#23180f" stroke-width="3"/>`;

Object.assign(SHEET, {
  /* on the clerk's table */
  c5minute: {
    w: 900, h: 640,
    draw: (L) => leafPaper(10, 10, 870, 610, PAPER_CREAM) + court5(L, L("BIÊN BẢN MỞ PHIÊN", "OPENING MINUTE"), 890) +
      L(["22 tháng Chín 1930. Vụ Đông Đức.", "Theo lời những người có mặt trong bữa cơm:", "ăn lúc sáu giờ,", "bị cáo ra cổng lúc sáu giờ hai mươi."], ["22 September 1930. The death of Đông Đức.", "By the dinner witnesses:", "dinner at six,", "the accused out at the gate at twenty past."]).map((r, i) => note5(70, 186 + i * 70, 36, r)).join("") + stamp5(660, 530, L),
  },
  c5inventory: {
    w: 1200, h: 760,
    draw: (L) => leafPaper(10, 10, 1170, 730, PAPER_CREAM) + court5(L, L("ĐỒ CỦA BỊ CÁO LÚC NHẬP KHÁM", "THE ACCUSED'S EFFECTS AT INTAKE"), 1190) + ruled(60, 130, 600, 480, 74) +
      L(["Quần áo đang mặc", "Giày da, một đôi", "Ví, một cái", "Thiệp mời gấp, một tấm", "Chìa khoá: không có"], ["Clothes as worn", "Leather shoes, one pair", "Wallet, one", "Invitation, folded, one", "Keys: none"]).map((r, i) => note5(74, 190 + i * 74, 38, r)).join("") +
      `<rect x="710" y="130" width="420" height="500" fill="#f8f2e0" stroke="#8d7a58" stroke-width="2"/>` + sole5("B", 818, 160, 0.86) + sole5("B", 1022, 160, 0.86, { left: true }) + ink("body", 920, 604, 25, L("đế giày, bằng cỡ thật", "soles, actual size"), MID) + stamp5(330, 662, L),
  },
  c5card: {
    w: 720, h: 720,
    draw: (L) => leafPaper(10, 10, 690, 690, "#e9e4d3") + ink("print", 355, 80, 30, L("MẨU BÌA DƯỚI MÓNG TAY CÁI", "CARD FROM UNDER THE THUMBNAIL"), MID) + `<g transform="translate(-1300 -1240) scale(2.5)"><path d="${TEAR5} L720 720 Z" fill="none" stroke="#2f4a6b" stroke-width="2"/><path d="M700 604 V700 H604" fill="none" stroke="#2f4a6b" stroke-width="1.4" stroke-dasharray="5 4"/>${fibre5("#2f4a6b")}</g>` +
      ink("clerk", 355, 634, 27, L("Bác sĩ đồ lại, phóng lớn. Viền trắng, sợi giấy rách.", "Doctor's tracing, enlarged. White border, torn fibre."), `${MID} textLength="610" lengthAdjust="spacingAndGlyphs"`),
  },
  c5garden: { w: 1500, h: 920, draw: (L) => gardenPlan5(L) },
  c5return: {
    w: 1240, h: 720,
    draw: (L) => leafPaper(10, 10, 1210, 690, "#e8dfc6") + court5(L, L("CÔNG TY ĐÔNG · KÊ CHÌA KHO", "ĐÔNG COMPANY · RETURN OF GODOWN KEYS"), 1230) +
      L(["14–18/9 · đã phát ba bộ chìa kho:", "Khiêm, Bảy Ghe, Anh Mập.", "Vòng niêm lúc phát; đinh tán kiểm mỗi sáng và lúc trả: còn nguyên.", "Mặt trước nổi vồng, mặt sau phẳng.", "Chìa chạy tự do trên vòng, đầu chìa không vượt qua nhau được."], ["14–18 Sept · three godown sets issued:", "Khiêm, Bảy Ghe, Anh Mập.", "Rings sealed at issue; rivets checked each morning and on return: intact.", "Domed front, flat back.", "Keys run free on the ring; the bows cannot pass each other."]).map((r, i) => note5(70, 190 + i * 82, 34, r)).join("") + stamp5(980, 616, L),
  },
  c5court: {
    w: 1640, h: 900,
    draw: (L) => `<rect width="1640" height="900" fill="#4b3626"/>` + at3(0.5, 40, 36, `<rect x="8" y="12" width="1230" height="830" fill="#0006"/><rect width="1230" height="830" fill="#f4eee0"/><g transform="translate(15 15)">${courtPhoto()}</g>`) +
      at3(2, 1312, 190, leafPaper(0, 0, 286, 300, PAPER_CREAM) + ink("print", 143, 70, 28, L("ẢNH CỦA TOÀ", "COURT PRINT"), MID) + rule3(50, 92, 186) + note5(143, 156, 32, L("phóng từ kính 31", "from plate 31"), MID) + note5(143, 214, 30, L("thợ ảnh của toà", "court photographer"), MID) + note5(143, 266, 30, "20/9/1930", MID)),
  },
  /* Sẹo */
  c5prints: {
    w: 720, h: 720,
    draw: () => `<image href="${A("ev_footprints.jpg")}" width="720" height="720"/>`,
    zones: () => [["smear", 362, 48, 350, 78], ["heel1", 342, 180, 74, 74], ["inner", 342, 256, 80, 104], ["spray1", 342, 361, 76, 44], ["heel2", 236, 290, 74, 66], ["sole", 226, 358, 82, 122], ["spray2", 236, 481, 74, 46], ["stride", 308, 280, 34, 200], ["heel1b", 344, 408, 74, 66], ["outer", 344, 478, 80, 118], ["heel2b", 236, 528, 74, 62], ["soleb", 226, 592, 82, 122]],
  },
  c5sketch: {
    w: 1100, h: 840,
    draw: (L) => leafPaper(10, 10, 1070, 810, "#efe8d2") + ink("print", 545, 70, 30, L("DƯỚI CỬA SỔ PHÒNG LÀM VIỆC · 14/9, 20:15", "BELOW THE STUDY WINDOW · 14 SEPT, 8:15 P.M."), MID) +
      `<path d="M60 126 H760 M60 156 H760" stroke="#54504a" stroke-width="4"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${90 + i * 80} 126 V156" stroke="#54504a" stroke-width="3"/>`).join("") + ink("body", 780, 150, 25, L("gờ gạch", "brick ledge")) +
      print5(300, 214, 0.57) + print5(480, 168, 0.57, true) + print5(300, 506, 0.57) + print5(480, 460, 0.57, true) +
      ink("body", 545, 804, 24, L("vẽ đúng tỉ lệ, đường viền theo mép dấu", "drawn to scale, outlines as found"), MID) +
      `<g transform="translate(850 420) rotate(-6)">${ink("dong", 0, 0, 46, L("giày đế đinh?", "hobnailed?"), `${MID} style="fill:#77736c"`)}</g>`,
    zones: () => [["outline", 226, 164, 330, 286], ["outline2", 226, 456, 330, 316], ["margin", 700, 360, 300, 90], ["ledge5", 60, 112, 700, 56]],
  },
  /* Lài */
  c5lai: { w: 1240, h: 860, draw: (L) => leafPaper(10, 10, 1210, 830, PAPER_CREAM) + rows5(LAI5, 60, 30, 1120, 132, 32, L), zones: () => rowZones(LAI5, 60, 30, 1120, 132) },
  c5photo: {
    w: 720, h: 720,
    draw: () => photo5() + cornerPiece('fill="#e9dfc6"') + `<path d="${TEAR5}" fill="none" stroke="#6b5c46" stroke-width="3" stroke-linejoin="round"/>` + fibre5("#8d7a58"),
  },
  /* the quay */
  c5tracing: {
    w: 1000, h: 700,
    draw: (L) => leafPaper(10, 10, 970, 670, "#eceadd") + `<g transform="translate(20 80)">${ringTracing(true)}</g>` + `<g transform="translate(330 88)">${ink("print", 0, 0, 34, "DOUANE", MID)}</g>` +
      L(["Bản đồ lại", "đã lật đúng chiều", "Khiêm", "Bến Nghé", "14/9, 23:00"], ["Tracing", "turned the right way", "Khiêm", "Bến Nghé", "14 Sept, 23:00"]).map((r, i) => note5(780, 200 + i * 74, i === 1 ? 29 : 38, r, MID)).join(""),
  },
  c5capprint: {
    w: 1300, h: 760,
    draw: (L) => `<rect width="1300" height="760" fill="#4b3626"/>` + `<rect x="40" y="70" width="620" height="620" fill="#f4eee0"/><svg x="55" y="85" width="590" height="590" viewBox="505 215 190 190" preserveAspectRatio="none">${quayPhoto()}</svg>` + ink("body", 350, 48, 27, L("ảnh của toà, lật đúng chiều", "the court print, turned the right way"), `${MID} style="fill:#efe6cf"`) +
      leafPaper(700, 70, 560, 620, "#eceadd") + `<path d="M760 190 H1200 V640 H760 Z" fill="#3b4756" opacity=".35" stroke="#2f2117" stroke-width="4"/>` + cap5(940, 190, 1, { fill: "#d8c48a" }) + scale3(1036, 174, 1) + ink("clerk", 980, 116, 30, L("góc phải, đồ phóng lớn", "right corner, traced larger"), MID) + ink("body", 850, 560, 25, L("bìa vải sẫm", "dark cloth cover"), MID),
    zones: () => [["pcap", 930, 176, 280, 290], ["pcloth", 762, 500, 200, 100], ["phand", 110, 440, 260, 200], ["pleaf", 380, 300, 180, 120]],
  },
  c5caps: {
    w: 1400, h: 760,
    draw: (L) => leafPaper(10, 10, 1370, 730, PAPER_CREAM) + ink("print", 380, 72, 30, L("SỔ NỢ", "DEBT LEDGER"), MID) + ink("print", 1130, 72, 30, L("SỔ NHÀ BẾP", "KITCHEN BOOK"), MID) +
      `<rect x="80" y="130" width="640" height="470" fill="#2c3848" stroke="#2f2117" stroke-width="6"/><path d="M80 130 h640 v470 h-640 Z" fill="none" stroke="#46566a" stroke-width="2" transform="translate(0 0)"/>` + cap5(460, 130, 1) + `<g transform="translate(340 130) scale(-1 1)">${cap5(0, 0, 1, { fold: false })}</g>` +
      `<rect x="250" y="440" width="300" height="100" fill="#e9dfc6" stroke="#2f2117" stroke-width="3"/>` + ink("father", 400, 502, 32, "1919 – 1930", MID) +
      ink("body", 210, 650, 26, L("góc trái", "left corner"), MID) + ink("body", 600, 650, 26, L("góc phải", "right corner"), MID) + scale3(556, 114, 1) +
      `<rect x="900" y="130" width="440" height="470" fill="#cbb48a" stroke="#2f2117" stroke-width="6"/><path d="M930 130 V600" stroke="#8a7350" stroke-width="5"/>` + ink("clerk", 1130, 330, 40, L("Chi tiêu trong nhà", "Household"), MID) + ink("body", 1130, 650, 26, L("bìa giấy trơn", "plain paper cover"), MID),
    zones: () => [["lcap", 74, 120, 272, 280], ["rcap", 454, 120, 280, 290], ["cloth", 90, 420, 150, 170], ["label5", 250, 432, 300, 116], ["kbook", 900, 130, 440, 470]],
  },
  c5kitchen: {
    w: 1200, h: 720,
    draw: (L) => leafPaper(10, 10, 1170, 690, PAPER_CREAM) + ink("print", 590, 74, 32, L("NHÀ BẾP · THÍM NĂM KHAI NGÀY 16/9", "THE KITCHEN · THÍM NĂM, 16 SEPTEMBER"), MID) + rule3(380, 96, 420) + KITCHEN5.map(([, , text], i) => note5(80, 180 + i * 104, text[L(0, 1)].length > 56 ? 32 : 37, text[L(0, 1)])).join(""),
    zones: () => KITCHEN5.map(([key], i) => [key, 60, 124 + i * 104, 1070, 88]),
  },
  c5lamps: {
    w: 1240, h: 860,
    draw: (L) => leafPaper(10, 10, 1210, 830, PAPER_CREAM) + rows5(LAMPS5(), 60, 30, 1120, 132, 32, L),
    zones: () => rowZones(LAMPS5(), 60, 30, 1120, 132),
  },
  c5watch: {
    w: 1200, h: 640,
    draw: (L) => leafPaper(10, 10, 1170, 610, "#efe4c8") + watchDial5(310, 300, 5) + watchDial5(880, 300, 50) + note5(310, 560, 34, L("lúc tìm thấy", "as found"), MID) + note5(880, 560, 34, L("bản chép, theo kim giờ", "copy, set by the hour hand"), MID),
    zones: () => [["short", 236, 306, 90, 98], ["long5", 296, 140, 110, 130], ["short2", 806, 306, 90, 98], ["long50", 740, 200, 118, 90]],
  },
  c5receipt: {
    w: 1000, h: 620,
    draw: (L) => `<rect width="1000" height="620" fill="#4b3626"/><g transform="translate(40 26)">${marketPage(28, L, { model: 0 })}</g>` +
      at3(2, 530, 110, leafPaper(0, 0, 420, 330, "#e8dfc6") + ink("print", 210, 60, 27, L("SỔ TIỀN CÔNG · 17/9", "WAGES · 17 SEPT"), MID) + rule3(80, 80, 260) + L(["21:33 · Ghe số 3", "người bên hãng, lên ghe", "ký nhận: ×"], ["21:33 · Barge No. 3", "company man, aboard", "signed: ×"]).map((r, i) => note5(40, 146 + i * 64, 34, r)).join("")),
  },
  /* the well */
  c5cloth: {
    w: 1400, h: 800,
    draw: (L) => `<rect width="1400" height="800" fill="#4b3626"/>` + ink("body", 345, 52, 28, L("mặt ngoài", "outer face"), `${MID} style="fill:#efe6cf"`) + ink("body", 1035, 52, 28, L("mặt trong, chỗ nút buộc", "inner face, inside the knot"), `${MID} style="fill:#efe6cf"`) +
      `<rect x="50" y="80" width="590" height="660" fill="#e6dcc2" stroke="#2f2117" stroke-width="5"/>${weave5(50, 80, 590, 660)}<path d="M74 104 H616 V716 H74 Z" fill="none" stroke="#b9ab88" stroke-width="4" stroke-dasharray="12 8"/><path d="M90 180 C160 120 260 210 240 300 C200 360 110 320 90 180 Z M330 420 C420 380 470 470 400 540 C330 560 290 480 330 420 Z" fill="#7a4632" opacity=".45"/><path d="M80 560 C180 520 200 640 130 700 C90 710 78 640 80 560 Z" fill="#4d5a40" opacity=".4"/>${[0, 1, 2].map((i) => blueCross(490 + i * 42, 676)).join("")}` +
      `<rect x="700" y="80" width="650" height="660" fill="#ddd2b6" stroke="#2f2117" stroke-width="5"/>${weave5(700, 80, 650, 660)}<path d="M700 420 C860 380 900 560 1010 740 M1350 300 C1240 330 1180 300 1130 80" stroke="#b9ab88" stroke-width="10" fill="none" opacity=".6"/>` +
      // the edge of a brass corner in blood: across the top, broken by the deep bite and the shallow one, then down
      `<g fill="none" stroke="#6b2f22" stroke-width="17" stroke-linecap="butt" stroke-linejoin="miter"><path d="M800 230 H925 L940 292 L955 230 H990 L998 250 L1006 230 H1190 V540"/></g><path d="M1190 540 L1010 360" stroke="#6b2f22" stroke-width="7" opacity=".45"/>` +
      `<path d="M940 292 C920 330 900 336 872 372 C850 398 860 420 830 440" fill="none" stroke="#2f5d9a" stroke-width="6" stroke-linecap="round"/><path d="M944 300 l30 26 M938 310 l26 24" stroke="#fbf8ee" stroke-width="7" stroke-linecap="round"/><path d="M974 326 l7 -3 M974 326 l3 8 M964 334 l7 0 M964 334 l1 8" stroke="#fbf8ee" stroke-width="3"/>`,
    zones: () => [["crosses", 466, 640, 134, 72], ["smudge", 86, 150, 170, 190], ["smudge2", 300, 398, 160, 160], ["angle", 1010, 206, 200, 150], ["angle2", 1130, 360, 90, 200], ["deep5", 900, 206, 72, 92], ["shallow5", 976, 206, 46, 62], ["stitch", 912, 298, 90, 52], ["thread", 820, 352, 88, 100]],
  },
  c5under: {
    w: 1200, h: 720,
    draw: (L) => leafPaper(10, 10, 1170, 690, PAPER_CREAM) + ink("print", 590, 72, 32, L("MIẾNG ĐỒNG GÓC PHẢI SỔ NỢ · DƯỚI KÍNH LÚP", "RIGHT CAP OF THE DEBT LEDGER · UNDER THE GLASS"), `${MID}`) + rule3(380, 94, 420) +
      `<path d="M90 190 H1110 V650 H90 Z" fill="#2c3848" stroke="#2f2117" stroke-width="5"/>` + cap5(560, 190, 1.75) +
      `<path d="M728 262 C716 300 700 312 690 344 C684 364 696 372 688 392" fill="none" stroke="#2f5d9a" stroke-width="8" stroke-linecap="round"/><path d="M728 264 l-34 24 M734 274 l-32 24" stroke="#fbf8ee" stroke-width="9" stroke-linecap="round"/><path d="M694 288 l-8 0 M694 288 l0 8 M702 298 l-7 3" stroke="#fbf8ee" stroke-width="4"/>` +
      ink("clerk", 320, 330, 33, L("dưới vết móp sâu có", "caught under the"), `${MID} style="fill:#efe6cf"`) + ink("clerk", 320, 378, 33, L("sợi chỉ mắc lại", "deeper dent: a thread"), `${MID} style="fill:#efe6cf"`),
    zones: () => [["deep", 672, 176, 110, 230], ["shallow", 792, 176, 60, 70], ["rivet", 900, 220, 100, 90], ["uncloth", 120, 430, 400, 190]],
  },
  c5soles: {
    w: 1500, h: 760,
    draw: (L) => leafPaper(10, 10, 1470, 730, "#efe8d2") + ["A", "B", "C"].map((k, i) => { const x = 200 + i * 350; return ink("print", x, 78, 44, k, MID) + sole5(k, x - 86, 110, 1.05) + sole5(k, x + 86, 110, 1.05, { left: true }); }).join("") +
      `<path d="M1100 60 V690" stroke="#8d7a58" stroke-width="4" stroke-dasharray="12 10"/>` + ink("print", 1290, 78, 28, L("DẤU NGOÀI VƯỜN", "GARDEN PRINT"), MID) + print5(1290, 110, 1.05) + ink("body", 1290, 640, 25, L("chân phải · bản vẽ 20:15", "right foot · drawing of 8:15"), MID) + ink("body", 550, 680, 27, L("cùng một tỉ lệ với bản vẽ ngoài vườn", "all to the scale of the garden drawing"), MID),
  },
});
