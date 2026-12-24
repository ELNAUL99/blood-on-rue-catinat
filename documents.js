// Handwriting laid over the blank paper pictures (ev_*.jpg), so both languages stay sharp and editable.
// Coordinates are pixels on the 720x720 picture. Each line: [x, y, size, {vi, en}]; x, y is where its
// baseline starts (or its middle, with mid: true) and rot tilts it to match the sheet (a fifth value overrides it).
// Hands: father, threat, lam (Uncle Tư), clerk (police), dong (the notebook), loi (the clerk Lợi), print.
const DOC_WRITING = {
  note: {
    hand: "father", rot: -8, mid: true,
    lines: [
      [342, 246, 20, { vi: "Tối nay về nhà ăn cơm.", en: "Come home for dinner tonight." }],
      [355, 303, 20, { vi: "Có chuyện hệ trọng.", en: "It's important." }],
      [425, 388, 25, { vi: "— Cha", en: "— Father" }],
    ],
  },
  letter: {
    hand: "threat", rot: -7.4, mid: true,
    lines: [
      [345, 240, 74, { vi: "Tiền", en: "Your money" }],
      [362, 345, 74, { vi: "hay mạng.", en: "or your life." }],
    ],
  },
  scrap: {
    hand: "father", rot: -5, mid: true,
    lines: [
      [270, 205, 26, { vi: "Kính gửi", en: "Dear" }],
      [270, 240, 26, { vi: "ông Th…", en: "Mr Th…" }],
      [340, 364, 19, { vi: "…xin chịu", en: "…accept full" }],
      [340, 389, 19, { vi: "trách", en: "responsi-" }],
      [340, 414, 19, { vi: "nhiệm…", en: "bility…" }],
      [470, 488, 28, { vi: "…ghe", en: "…barge" }],
      [470, 526, 28, { vi: "B.N.…", en: "B.N.…" }],
    ],
  },
  envelope: {
    hand: "loi", rot: 0,
    lines: [
      [178, 312, 30, { vi: "L.", en: "L." }],
      [258, 420, 28, { vi: "Kính gửi ông Đông Đức", en: "Mr Đông Đức" }],
      [258, 454, 28, { vi: "Sài Gòn", en: "Saigon" }],
      [163, 533, 24, { vi: "57", en: "57" }],
    ],
    circles: [[176, 524, 22]], // the number is ringed in ink
    // the postmark stamped in the round mark
    marks: [
      [480, 344, 11, { vi: "THỦ DẦU MỘT", en: "THỦ DẦU MỘT" }],
      [480, 362, 14, { vi: "11 - 9 - 30", en: "11 - 9 - 30" }],
    ],
  },
  bail: {
    hand: "lam", rot: -7.5,
    title: [333, 154, 30, { vi: "GIẤY BẢO LÃNH", en: "BAIL BOND" }],
    lines: [
      [214, 228, 21, { vi: "Người bảo lãnh: Đông Lâm", en: "Surety: Đông Lâm" }],
      [178, 258, 21, { vi: "Địa chỉ: đại lộ Gaudot, Chợ Lớn", en: "Address: blvd Gaudot, Chợ Lớn" }],
      [181, 281, 21, { vi: "Quan hệ: chú ruột", en: "Relation: uncle" }],
      [184, 306, 21, { vi: "Người được bảo lãnh: Đông", en: "Released: Đông" }],
      [187, 331, 21, { vi: "Thế chân: Kho hàng công ty", en: "Security: Kho hàng công ty" }],
      [322, 447, 24, { vi: "Ngày 15/9/1930", en: "Date: 15/9/1930" }],
      [334, 520, 40, { vi: "Đông Lâm", en: "Đông Lâm" }],
    ],
  },
  autopsy: {
    hand: "clerk", rot: -7.3,
    title: [363, 153, 21.5, { vi: "BIÊN BẢN KHÁM NGHIỆM", en: "POST-MORTEM REPORT" }],
    lines: [
      [214, 228, 20, { vi: "Nạn nhân: ông Đông Đức", en: "Deceased: Mr Đông Đức" }],
      [180, 258, 20, { vi: "Chết trong khoảng 18:30 – 19:30.", en: "Death between 6:30 and 7:30 p.m." }],
      [183, 282, 20, { vi: "Một cú đập duy nhất vào thái dương,", en: "A single blow to the temple," }],
      [186, 306, 20, { vi: "khớp với cạnh bàn: bị xô ngã.", en: "matching the desk corner: a fall." }],
      [190, 329, 20, { vi: "Cơm tối gần như chưa tiêu.", en: "Dinner barely digested." }],
      [193, 353, 20, { vi: "Đồng hồ ở túi áo gi-lê bên trái:", en: "Watch in left waistcoat pocket:" }],
      [197, 377, 20, { vi: "kính vỡ, kim phút cong, lỏng.", en: "glass broken, minute hand loose." }],
      [200, 401, 20, { vi: "Góc bìa mỏng dưới móng tay cái.", en: "Card corner under the thumbnail." }],
      [438, 595, 22, { vi: "Bác sĩ pháp y", en: "Police doctor" }],
    ],
  },
  statements: {
    hand: "clerk", rot: -21, mid: true,
    lines: [
      [244, 237, 19, { vi: "Hồ sơ lời khai", en: "Statements" }],
      [254, 266, 17, { vi: "14 - 9 - 1930", en: "14 - 9 - 1930" }],
    ],
    // what shows of the top sheet: Lài's statement, above her thumbprint
    extra: (L) => L(["LÀI khai:", "7 giờ 12, gõ cửa.", "Cửa khoá. Dòm", "qua lỗ khoá thấy", "cây đèn, lưng ghế.", "Không đụng", "tới cái gì hết."], ["LÀI states:", "12 past, knocked.", "Locked. Through", "the keyhole, lamp", "and chair back.", "Touched", "nothing."])
      .map((r, i) => { const [x, y] = [[380, 185], [380, 210], [382, 234], [384, 259], [387, 283], [442, 371], [444, 395]][i]; return `<text class="hand-clerk" x="${x}" y="${y}" font-size="14.5" transform="rotate(-8.4 ${x} ${y})">${r}</text>`; }).join(""),
  },
  words: {
    // one block centred on each page; the two pages lean differently
    hand: "dong", rot: -11, mid: true,
    lines: [
      [242, 325, 21, { vi: "Lemaire nói:", en: "Lemaire said:" }],
      [248, 358, 21, { vi: "«Chắc nó lăn", en: "“It must have" }],
      [255, 391, 21, { vi: "từ ban công", en: "rolled off" }],
      [261, 425, 21, { vi: "nhà tôi xuống.»", en: "my balcony.”" }],
      [478, 338, 21, { vi: "Ông ta muốn", en: "He wants" }, -9.5],
      [484, 371, 21, { vi: "lấy lại. Vì sao?", en: "it back. Why?" }, -9.5],
    ],
  },
};

// The writing for one piece of evidence as an SVG that scales with the picture, or null if it has none.
function documentWriting(id) {
  const doc = DOC_WRITING[id];
  if (!doc) return null;
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 720 720");
  svg.classList.add("doc-writing");
  const write = ([x, y, size, words, rot = doc.rot], cls, mid) => {
    const tx = document.createElementNS(NS, "text");
    Object.entries({ x, y, "font-size": size, "text-anchor": mid ? "middle" : "start", transform: `rotate(${rot} ${x} ${y})` })
      .forEach(([k, v]) => tx.setAttribute(k, v));
    tx.setAttribute("class", cls);
    tx.textContent = t(words);
    svg.appendChild(tx);
  };
  (doc.circles || []).forEach(([cx, cy, r]) => {
    const c = document.createElementNS(NS, "circle");
    Object.entries({ cx, cy, r, fill: "none", stroke: "#2f2117", "stroke-width": 2.5 }).forEach(([k, v]) => c.setAttribute(k, v));
    svg.appendChild(c);
  });
  doc.lines.forEach((line) => write(line, "hand-" + doc.hand, doc.mid));
  if (doc.title) write(doc.title, "hand-print", true);
  (doc.marks || []).forEach((mark) => write(mark, "hand-mark", true));
  // what is drawn rather than written: a signature, a seal (sheets.js)
  if (doc.extra) {
    const g = document.createElementNS(NS, "g");
    g.innerHTML = doc.extra((vi, en) => (state.lang === "vi" ? vi : en));
    svg.appendChild(g);
  }
  return svg;
}
