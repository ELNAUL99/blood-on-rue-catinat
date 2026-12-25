// The papers and the two photographs of Chapter 4, drawn like those of the earlier chapters (sheets.js).
// A sheet the player has to point at also has zones(): [key, x, y, w, h] for every line that can be
// ringed, true or not, so that nothing gives the right ones away.

const typed = (x, y, w, h, size, text) => lineBox(x, y, w, h, size, "typed", text);
const fine = (x, y, w, h, size, text) => lineBox(x, y, w, h, size, "body", text);
const pin4 = (x, y) => `<circle cx="${x + 3}" cy="${y + 5}" r="11" fill="#0005"/><circle cx="${x}" cy="${y}" r="11" fill="#a5342a" stroke="#5a1a12" stroke-width="3"/><circle cx="${x - 3}" cy="${y - 4}" r="3.4" fill="#f0b8a8"/>`;

/* ---------- plate 31 ---------- */

// The company ring on the giver's belt as the flash caught it: domed stud to the lens, the keys hanging and still swinging; from the top,
// clockwise: short oval, short triangle, short round, long round, short square; five tags burnt out.
function beltRing() {
  const cx = 365, cy = 353, r = 13;
  const keys = [[98, "oval"], [134, "triangle"], [168, "round"], [199, "round", true], [252, "square"]];
  const key = ([a, bow, long]) => {
    const rad = (a * Math.PI) / 180, x = cx + r * Math.sin(rad), y = cy - r * Math.cos(rad), len = long ? 47 : 27;
    const head = {
      round: `<circle cx="0" cy="6" r="${long ? 5.4 : 4.4}"/>`, square: `<rect x="-4.2" y="2" width="8.4" height="8.4"/>`,
      oval: `<ellipse cx="0" cy="6.4" rx="3" ry="5.2"/>`, triangle: `<path d="M0 1.4 L5 10.6 L-5 10.6 Z"/>`,
    }[bow];
    const d = `${head}<path d="M0 11 V${len} M0 ${len - 1.4} h5 M0 ${len - 5} h${long ? 5 : 3.6}"/>`;
    return `<g transform="translate(${x} ${y}) rotate(${180 + 180 + (a - 180) * 0.86})" fill="none"><g stroke="#0d0906" stroke-width="3.4" opacity=".7">${d}</g><g stroke="#a59a86" stroke-width="2.1">${d}</g><g stroke="#e9dfca" stroke-width=".7" transform="translate(-.5 -.4)">${d}</g></g>`;
  };
  // the tags hang between the keys: bone in the flash, white out to the edges
  const tags = [[72, 27], [118, 35], [151, 37], [224, 36], [276, 28]].map(([a, d]) => {
    const rad = (a * Math.PI) / 180;
    return `<ellipse cx="${cx + d * Math.sin(rad)}" cy="${cy - d * Math.cos(rad)}" rx="6.8" ry="4.4" transform="rotate(${a - 90} ${cx + d * Math.sin(rad)} ${cy - d * Math.cos(rad)})" fill="#fffdf4" filter="url(#burn4)"/>`;
  }).join("");
  return `<g filter="url(#soft4)"><ellipse cx="${cx + 3}" cy="${cy + 16}" rx="38" ry="38" fill="#000" opacity=".28" filter="url(#blur4)"/>${tags}${keys.map(key).join("")}<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#0d0906" stroke-width="4" opacity=".75"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#b3a893" stroke-width="2.3"/>
    <circle cx="${cx}" cy="${cy - r - 5}" r="6.4" fill="#a39884" stroke="#0d0906" stroke-width="1.2"/><circle cx="${cx - 1.6}" cy="${cy - r - 6.6}" r="3.2" fill="#f7f0df"/></g>`;
}
// The whole scene as the camera saw it, 1200 x 800.
const quayPhoto = () => `<defs><filter id="soft4"><feGaussianBlur stdDeviation=".45"/></filter><filter id="burn4" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.5"/></filter><filter id="blur4" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.6"/></filter></defs>
  <image href="${A("photo_c4bennghe.jpg")}" width="1200" height="800" preserveAspectRatio="none"/>
  <g font-family="Playfair Display, serif" font-weight="800" opacity=".74" text-anchor="middle" filter="url(#soft4)">${[["D", 526, 28], ["O", 546, 26], ["U", 564, 24.5], ["A", 580, 23], ["N", 595, 21.5], ["E", 608, 20]].map(([c, x, s]) => `<text style="fill:#33291f" x="${x}" y="${129 + (x - 526) * 0.085 + s * 0.35}" font-size="${s}">${c}</text>`).join("")}</g>
  <path d="M603 303 L626 308 L629 291 L620 296 Z" fill="#c9bda4" stroke="#1d1610" stroke-width=".8"/><path d="M629 291 L622.4 297.4 L627.7 298 Z M627.2 301.6 L624.2 302.8 L626.8 304.6 Z" fill="#17110c"/><path d="M620 296 L614 306 M622.4 297.4 L617.6 305" stroke="#6b5c46" stroke-width="1"/>
  ${beltRing()}
  <ellipse cx="897" cy="349" rx="8" ry="11" fill="#e8e6dd" opacity=".92" filter="url(#blur4)"/><ellipse cx="907" cy="381" rx="9" ry="4.4" fill="#f2f0e8" opacity=".8" filter="url(#blur4)"/>`;

// The print as the player framed it. `p` = { flip, zoom, x, y }: x, y is the corner of the frame on the glass.
function printPhoto(p, wash = "") {
  const w = 1200 / p.zoom, h = 800 / p.zoom;
  return `<svg x="0" y="0" width="1200" height="800" viewBox="${p.x} ${p.y} ${w} ${h}" preserveAspectRatio="none" overflow="hidden"><g ${p.flip ? 'transform="matrix(-1 0 0 1 1200 0)"' : ""}>${quayPhoto()}</g></svg>${wash}`;
}
const WHOLE = { flip: false, zoom: 1, x: 0, y: 0 };
const sleeve31 = (L) => at3(-3, 1300, 150, leafPaper(0, 0, 290, 250, "#c9b184") + ink("nguyen", 145, 74, 38, L("Kính số", "Plate"), MID) + ink("nguyen", 145, 158, 84, "31", MID) + ink("nguyen", 145, 216, 28, "14/9 · Bến Nghé", MID));
const printSheet = (p, L) => `<rect width="1640" height="900" fill="#4b3626"/>` + at3(-0.6, 40, 40, `<rect x="8" y="12" width="1230" height="830" fill="#0006"/><rect width="1230" height="830" fill="#f4eee0"/><g transform="translate(15 15)">${printPhoto(p)}</g>`) + sleeve31(L);

/* ---------- page two, twice ---------- */

const ITEM4 = {
  item: [["Náo động lúc ba giờ sáng tại số 14 phố Catinat: kính vỡ,", "có tiếng đàn ông kêu lên. Theo lời một phu kéo xe", "ban đêm. Sở Mật thám chưa trả lời."],
    ["Disturbance at three in the morning at No. 14 rue Catinat:", "broken glass, a man heard crying out. According to a night", "rickshaw-puller. The Sûreté has not responded."]],
  filler: [["Sở Mật thám: một tuần bình yên trên địa bàn Sài Gòn.", "Không có vụ việc nào đáng ghi nhận. Đồng bào", "cứ an tâm làm ăn."],
    ["Sûreté reports a quiet week in Saigon. No incident of any", "note has been recorded. The public may go about its", "business with an easy mind."]],
};
const COLX = [36, 484, 932], COLW = 432;
function pageTwo(slot, L) {
  const head = (c, y, text) => ink("print", COLX[c] + COLW / 2, y, 25, text, MID);
  const body = (c, y, h, text) => fine(COLX[c], y, COLW, h, 20, text);
  const line = (c, y) => rule3(COLX[c] + 130, y, COLW - 260, "#5b4a35");
  const ad = (c, y, h, big, small) => `<rect x="${COLX[c] + 4}" y="${y}" width="${COLW - 8}" height="${h}" fill="none" stroke="#2f2117" stroke-width="4"/><rect x="${COLX[c] + 11}" y="${y + 7}" width="${COLW - 22}" height="${h - 14}" fill="none" stroke="#2f2117" stroke-width="1.5"/>` +
    ink("print", COLX[c] + COLW / 2, y + h * 0.45, 29, big, MID) + ink("body", COLX[c] + COLW / 2, y + h * 0.75, 19, small, MID);
  return `<rect width="1400" height="900" fill="#e9dec1"/><path d="M0 450 H1400" stroke="#cbbd98" stroke-width="3"/>` +
    ink("print", 36, 46, 24, L("SÀI THÀNH THỜI BÁO", "THE SAIGON EVENING NEWS")) + ink("print", 700, 46, 24, L("TRANG HAI", "PAGE TWO"), MID) + ink("body", 1364, 46, 21, L("Chủ nhật, 14 tháng Chín 1930 · Số chiều", "Sunday, 14 September 1930 · Evening"), END) +
    `<path d="M36 60 H1364 M36 66 H1364" stroke="#2f2117" stroke-width="2.5"/><path d="M476 80 V880 M924 80 V880" stroke="#5b4a35" stroke-width="1.5"/>` +
    // first column
    head(0, 104, L("Giá gạo Chợ Lớn", "Chợ Lớn rice prices")) + body(0, 114, 190, L("Sau mấy trận mưa đầu tháng, ghe miền dưới lên chậm, giá gạo trắng ở Chợ Lớn nhích lên đôi chút. Các nhà máy xay cho biết hàng vẫn đủ. Giới buôn bán chờ xem phiên chợ đầu tuần tới, khi nước rút và ghe chạy lại đều.", "With the heavy rains of the first days of the month, boats from the lower provinces have been slow to come up and white rice in Chợ Lớn is a little dearer. The mills say stocks are ample. Traders will wait for the first market of next week, when the water falls.")) + line(0, 318) +
    ad(0, 336, 132, "VĨNH PHÁT", L("Sửa đồng hồ các kiểu · đường Espagne", "Watches mended · rue d'Espagne")) + line(0, 490) +
    head(0, 528, L("Trường học", "Schools")) + body(0, 538, 130, L("Các trường công trong thành phố tựu trường như đã định. Phụ huynh nào chưa nộp giấy khai sinh cho con thì đem tới văn phòng trước ngày hai mươi.", "The city's public schools reopen as announced. Parents who have not yet handed in a birth certificate should bring it to the office before the twentieth.")) + line(0, 686) +
    ad(0, 704, 158, L("XE KÉO PHÚC LỢI", "PHÚC LỢI RICKSHAWS"), L("Bánh cao su · cho mướn theo ngày", "Rubber tyres · hire by the day")) +
    // the middle column, with the slot
    head(1, 104, L("Mưa ngập", "Flooded streets")) + body(1, 114, 160, L("Trận mưa đêm qua làm nhiều phố ngập tới mắt cá. Ở mé chợ Cũ, mấy chiếc xe kéo phải đậu lại chờ nước rút. Sở Lục lộ cho phu đi vét cống từ sáng sớm.", "Last night's rain left several streets ankle-deep. By the Old Market a number of rickshaws had to wait for the water to drain. The Roads Department had men clearing the gutters from early morning.")) + line(1, 286) +
    head(1, 322, L("Tin vắn", "In brief")) + body(1, 332, 82, L("Một con chó săn lông vàng đi lạc gần vườn Bách thảo. Ai gặp xin đem lại phòng vé, có hậu tạ.", "Lost near the Botanical Gardens, a yellow hound. Kindly return it to the ticket office. Reward.")) + line(1, 424) +
    ITEM4[slot][L(0, 1)].map((r, i) => ink("body", COLX[1], 455 + i * 27, 18.5, r)).join("") + line(1, 526) +
    body(1, 536, 106, L("Tối nay đèn đường khu bến tàu thắp trễ nửa giờ vì sửa dây. Sở Điện xin bà con lượng thứ.", "Street lamps along the docks will be lit half an hour late this evening while a cable is mended. The Electricity Company begs the public's patience.")) + line(1, 636) +
    ad(1, 654, 208, L("RẠP NGUYỆT CUNG", "NGUYỆT CUNG THEATRE"), L("Mỗi tối · mở cửa lúc bảy giờ rưỡi", "Every evening · doors at half past seven")) +
    // third column
    ad(2, 84, 150, L("TÂN Á · THỢ MAY", "TÂN Á · TAILORS"), L("Âu phục, áo dài · lấy liền ba ngày", "Suits and áo dài · ready in three days")) + line(2, 254) +
    head(2, 292, L("Sân khấu", "On the stage")) + body(2, 302, 160, L("Đoàn cải lương Phước Cương diễn tối thứ Bảy. Vé hạng nhất đã hết từ hôm qua, hạng nhì còn vài chục chỗ. Khán giả nên tới sớm vì đường quanh rạp còn đọng nước.", "The Phước Cương opera troupe plays on Saturday night. First-class seats went yesterday and a few dozen second-class remain. Patrons should come early, as there is still water in the streets around the house.")) + line(2, 484) +
    head(2, 522, L("Tàu biển", "Shipping")) + body(2, 532, 134, L("Tàu thư từ Hải Phòng dự trù cập bến sáng thứ Ba. Thư gởi đi miền ngoài phải bỏ thùng trước năm giờ chiều thứ Hai.", "The mail steamer from Haiphong is expected on Tuesday morning. Letters for the north must be posted by five o'clock on Monday afternoon.")) + line(2, 666) +
    head(2, 704, L("Lịch", "Almanac")) + body(2, 714, 150, L("Thứ Hai, 15 tháng Chín. Trăng khuyết. Trời nhiều mây, chiều có mưa rào. Nhà thuốc trực đêm: tiệm Đức Hoà, đường Bonard.", "Monday, 15 September. Waning moon. Cloudy, with showers in the afternoon. Chemist open tonight: Đức Hoà, boulevard Bonard."));
}
const pageZones = (key) => () => [["pRice", 36, 80, 432, 230], ["pWatch", 36, 330, 432, 145], ["pSchool", 36, 500, 432, 175], ["pRick", 36, 700, 432, 168], ["pRain", 484, 80, 432, 200], ["pDog", 484, 296, 432, 122], [key, 474, 428, 452, 98], ["pLamp", 484, 534, 432, 96], ["pTheatre", 484, 650, 432, 216], ["pTailor", 932, 80, 432, 160], ["pStage", 932, 266, 432, 205], ["pShip", 932, 496, 432, 160], ["pAlm", 932, 678, 432, 180]];

/* ---------- the switchboard ---------- */

const LOG4 = [
  // key, time, line, for, note
  ["l0920", ["9g20", "9:20 a.m."], ["rạp Nguyệt Cung", "Nguyệt Cung theatre"], ["quảng cáo", "advertising"], ["đổi giờ mở cửa", "change of opening hour"]],
  ["l1115", ["11g15", "11:15 a.m."], ["Sở Lục lộ", "Roads Department"], ["phòng tin", "news desk"], ["tin vét cống", "gutters cleared"]],
  ["l1405", ["14g05", "2:05 p.m."], ["Bót Catinat", "Bót Catinat"], ["ông chủ bút", "the editor"], ["cắt tin số 14, đọc bài thay", "cut No. 14 item, text read for replacement"]],
  ["l1630", ["16g30", "4:30 p.m."], ["tiệm Vĩnh Phát", "Vĩnh Phát, watches"], ["quảng cáo", "advertising"], ["đăng thêm một tuần", "one more week"]],
  ["l1910", ["19g10", "7:10 p.m."], ["tiệm thuốc Bắc Vạn Thọ Đường", "Vạn Thọ Đường herbal pharmacy"], ["ông chủ bút", "the editor"], ["xưng “người bên ông Đức”", "says he is “Mr Đức's people”"]],
  ["l2040", ["20g40", "8:40 p.m."], ["Sở Điện", "Electricity Company"], ["phòng tin", "news desk"], ["đèn bến tàu đã sáng", "dock lamps lit again"]],
];

// The street plan, in metres. The four stretches are drawn from here, on the sheet and on the form.
const LEGS4 = {
  brick: { d: "M330 500 V640", m: 60, at: [250, 578] },
  canal: { d: "M330 640 V700 C520 760 860 750 1180 700 V470", m: 300, at: [740, 792] },
  front: { d: "M330 430 V260", m: 40, at: [250, 345] },
  market: { d: "M330 260 V150 H1180 V390", m: 240, at: [600, 128] },
};
function plan4(L, on = []) {
  const wall = (x, y, w, h, fill = "#d3bd8f") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#4a3622" stroke-width="7"/>`;
  return `<rect width="1400" height="860" fill="#ecdfc0"/><rect x="14" y="14" width="1372" height="832" fill="none" stroke="#6d5534" stroke-width="5"/>
    <path d="M20 800 C300 850 800 860 1380 790 V842 H20 Z" fill="#9fc0be"/>${ink("print", 110, 834, 24, L("KINH", "CANAL"), MID)}
    ${wall(120, 300, 170, 330)}${wall(372, 210, 90, 480)}${wall(520, 210, 600, 190)}${wall(520, 440, 600, 250)}${wall(1240, 120, 110, 560)}
    <rect x="196" y="418" width="250" height="92" fill="#f6eeda" stroke="#4a3622" stroke-width="7"/>${ink("print", 330, 476, 25, L("BẾP", "KITCHEN"), MID)}
    ${ink("print", 205, 334, 0.1, "")}<g transform="translate(152 540) rotate(-90)">${ink("body", 0, 0, 23, L("biệt thự ông Đức", "Mr Đức's villa"), MID)}</g>
    <path d="M296 260 H364 M296 640 H364" stroke="#4a3622" stroke-width="9" stroke-dasharray="12 8"/>${ink("body", 284, 268, 24, L("cổng trước", "front gate"), END)}${ink("body", 284, 662, 24, L("cổng vườn", "garden gate"), END)}
    ${ink("print", 820, 318, 32, L("CHỢ", "MARKET"), MID)}
    <path d="M752 126 V174 M768 126 V174 M784 126 V174" stroke="#a5342a" stroke-width="8"/>${ink("body", 768, 92, 24, L("lối qua chợ: đóng chắn 18:30 – 20:00", "market passage: barred 18:30 – 20:00"), MID)}
    <rect x="1066" y="390" width="238" height="80" fill="#f6eeda" stroke="#4a3622" stroke-width="7"/>${ink("print", 1186, 424, 21, "VẠN THỌ ĐƯỜNG", MID)}${ink("body", 1186, 452, 20, L("máy điện thoại", "telephone"), MID)}
    <g fill="none" stroke="#8a6a3f" stroke-width="7" stroke-dasharray="4 14" stroke-linecap="round">${Object.values(LEGS4).map((g) => `<path d="${g.d}"/>`).join("")}</g>
    <g fill="none" stroke="#1f5a8c" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" opacity=".85">${on.map((k) => `<path d="${LEGS4[k].d}"/>`).join("")}</g>
    ${Object.values(LEGS4).map((g) => `<rect x="${g.at[0] - 44}" y="${g.at[1] - 24}" width="88" height="34" rx="6" fill="#ecdfc0"/>${ink("nguyen", g.at[0], g.at[1] + 2, 29, `${g.m} m`, MID)}`).join("")}
    ${ink("body", 40, 56, 22, L("Trích niên giám · khoảng cách tính bằng mét, tới tận máy điện thoại", "From the directory · distances in metres, to the instrument itself"))}`;
}

/* ---------- the police papers, page by page ---------- */

const STATE4 = [
  ["set", ["LÀI", "LÀI"], ["“Sáu giờ rưỡi con thấy ông chủ lên dây đồng hồ, lấy giờ theo đồng hồ phòng khách. Ông vô phòng khoá cửa lại.”", "“At half past six I saw the master wind his watch and set it by the parlour clock. He locked himself in.”"]],
  ["cough", ["LÀI", "LÀI"], ["“Đồng hồ điểm bảy tiếng, con nghe ông ho. Lúc đó con đang châm đèn.”", "“I heard him cough as the clock struck seven. I was lighting the lamps.”"]],
  ["butler", ["KHIÊM", "KHIÊM"], ["“Bảy giờ kém mười lăm. Tôi bưng trà tới cửa ngách. Từ đó tới bảy giờ lẻ năm tôi ở trong phòng để đồ ăn.”", "“A quarter to seven. I took tea to the side door. From then till five past I was in the pantry.”"]],
  ["cook", ["THÍM NĂM", "THÍM NĂM"], ["“Lúc về, đồng hồ bếp chỉ bảy giờ lẻ năm. Ông Khiêm ngồi sẵn dưới bếp.”", "“Five past seven by the kitchen clock when I got back. Mr Khiêm was sitting in the kitchen.”"]],
  ["ice", ["THẰNG BÉ GIAO NƯỚC ĐÁ", "THE ICE BOY"], ["“Bảy giờ tụi con mới đi. Con xách đá theo thím về nhà. Lúc con đặt xuống là bảy giờ lẻ năm.”", "“We left at seven. I carried it home with her. Five past when I put it down.”"]],
  ["knock", ["LÀI", "LÀI"], ["“Bảy giờ mười hai, ông Tư gọi dây nói. Con gõ cửa. Cửa khoá rồi.”", "“Mr Tư rang at twelve past. I knocked. The door was locked.”"]],
  ["joint", ["LỜI KHAI CHUNG", "JOINT ACCOUNT"], ["“Bảy giờ mười lăm, cả ba chúng tôi phá cửa vô.”", "“The three of us broke in at a quarter past.”"]],
  ["arrive", ["LÀI", "LÀI"], ["“Người đầu tiên ở ngoài vô là cậu Đông, lúc bảy giờ hai mươi.”", "“The first one in from outside was Master Đông, at twenty past.”"]],
];
const stateAt = (i) => [i < 4 ? 40 : 720, 120 + (i % 4) * 178];
const AUTOPSY4 = [
  ["range", ["Bác sĩ của cảnh sát, 20:00. Chết trong khoảng 18:30 – 19:30.", "Police doctor, 8 p.m. Estimated death 6:30 – 7:30."]],
  ["dinner", ["Cơm tối gần như chưa tiêu.", "Dinner barely digested."]],
  ["card", ["Một góc bìa mỏng dưới móng tay cái bên phải.", "A corner of thin card under the right thumbnail."]],
  ["wound", ["Một vết thương chí mạng ở thái dương, khớp với góc bàn giấy.", "One fatal wound at the temple, matching the desk corner."]],
  ["dead", ["Chết ngay tại chỗ.", "Death immediate."]],
  ["glass", ["Thi thể nằm nghiêng bên trái. Đồng hồ trong túi gi-lê bên trái, miểng kính găm vào vải lót.", "Body on its left side. Watch in the left waistcoat pocket, broken glass embedded in the lining."]],
  ["jam", ["Thợ đồng hồ: vỏ móp, máy kẹt ngay lúc va đập, bánh răng kim giờ vẫn ăn khớp.", "Watchmaker: crushed case, movement jammed on impact, hour wheel still engaged."]],
  ["loose", ["Kim phút cong và lỏng, xoay tự do.", "Minute hand bent and loose; it turns freely."]],
];

const HANH4 = [
  ["proc", ["Ai gọi tới toà soạn cũng phải qua tổng đài trung ương. Cô tổng đài xướng tên máy gọi tới rồi mới nối dây. Tôi ghi đúng tên máy đã xướng.", "Every call to the paper comes through the central exchange. The operator announces the calling line before she connects. I write down the line exactly as announced."]],
  ["hands", ["Ngày 14 tháng Chín, chính tay tôi nối cả hai cuộc gọi cho ông chủ bút.", "On 14 September I put both of the editor's calls through myself."]],
  ["voices", ["Cuộc 14g05, bên Bót: một ông Tây, giọng nhà quan. Cuộc 19g10: một người đàn ông An Nam, giọng khàn.", "2:05 p.m., the Bót: a Frenchman, an official voice. 7:10 p.m.: an Annamite man, gravelly."]],
  ["model", ["Hôm đó tôi còn đánh máy một lá thư mẫu theo lời ông chủ bút, lúc bốn giờ chiều.", "The same day, at four in the afternoon, I typed a model letter at the editor's dictation."]],
];

Object.assign(SHEET, {
  c4notebook: {
    w: 1240, h: 720,
    draw: (L) => `<rect width="1240" height="720" rx="16" fill="#3d2a1e"/>` + leafPaper(24, 20, 590, 680, PAPER_CREAM) + leafPaper(626, 20, 590, 680, PAPER_CREAM) + `<path d="M620 20 V700" stroke="#a08a64" stroke-width="6"/>` + ruled(54, 90, 530, 590, 62) + ruled(656, 90, 530, 590, 62) +
      L(["12/9 · ông Đức tới, 10 giờ", "ngồi với ông Thái, đóng cửa", "", "13/9 · chụp đường ngập", "kính 27, 28, 29", "", "14/9 · 4 giờ, ông Đức tới nữa", "kính 30 đường Bonard"], ["12/9 · Mr Đức came, 10 o'clock", "with Mr Thái, door shut", "", "13/9 · flooded streets", "plates 27, 28, 29", "", "14/9 · 4 p.m., Mr Đức again", "plate 30, boulevard Bonard"]).map((r, i) => ink("nguyen", 62, 144 + i * 62, 34, r)).join("") +
      L(["14/9, 23 giờ, bến tàu Bến Nghé", "kính 31 toàn cảnh, 32 cận", "đối diện nhà kho quan thuế,", "tường sơn chữ DOUANE", "", "15/9 · 32 gửi Quảng Hưng,", "đại lộ Gaudot, Chợ Lớn"], ["14/9, 11 p.m., Bến Nghé quay", "plates 31 wide, 32 close", "facing customs shed,", "DOUANE painted on wall", "", "15/9 · 32 to Quảng Hưng,", "boulevard Gaudot, Chợ Lớn"]).map((r, i) => ink("nguyen", 664, 144 + i * 62, 34, r)).join(""),
  },
  c4archive: {
    w: 1280, h: 960,
    draw: (L) => `<rect width="1280" height="960" fill="#4b3626"/><rect x="28" y="28" width="1240" height="912" fill="#0006"/><rect x="20" y="20" width="1240" height="912" fill="#efe6cf"/><image href="${A("photo_c4parade.jpg")}" x="40" y="40" width="1200" height="800"/>` + ink("body", 640, 896, 38, L("Chánh Mật thám Lemaire dự lễ duyệt binh · 14 – 7 – 1930", "Sûreté chief Lemaire at the parade · 14 July 1930"), MID),
  },
  c4galley: {
    w: 1400, h: 860,
    draw: (L) => `<rect width="1400" height="860" fill="#4b3626"/>` + leafPaper(30, 20, 820, 820, "#eee4c9") +
      `<g transform="translate(240 90) rotate(-4)"><rect x="-180" y="-52" width="360" height="104" fill="none" stroke="#a5342a" stroke-width="6"/><g font-family="Playfair Display, serif" font-weight="800" text-anchor="middle"><text style="fill:#a5342a" y="-6" font-size="38">${L("DUYỆT", "APPROVED")}</text><text style="fill:#a5342a" y="34" font-size="27">${L("Thái — 14/9, 16g", "Thái — 14/9, 4 p.m.")}</text></g></g>` +
      ink("thai", 60, 196, 27, L("Chờ thư nhận trách nhiệm của ông Đức, chậm nhất 20 giờ", "Awaiting Mr Đức's letter of responsibility, by 8 p.m.")) +
      ink("thai", 60, 246, 27, L("14/9 · 19g20 — RÚT. Người bên ông Đức gọi xin rút bài.", "14/9 · 7:20 p.m. — PULLED. Mr Đức's people called to withdraw.")) +
      rule3(60, 270, 760) + ink("print", 440, 318, 34, L("AI CHE CHỞ HÀNG LẬU?", "WHO PROTECTS THE SMUGGLERS?"), MID) + ink("body", 440, 350, 23, L("số chiều 15 tháng Chín", "evening edition, 15 September"), MID) +
      fine(70, 372, 355, 460, 29, L("Bổn báo được ông Đông Đức, nhà buôn lúa gạo ở Sài Gòn, trao cho một tập hồ sơ về đường dây buôn lậu theo ghe hàng vô thành phố. Ông Đức hai lần đích thân tới toà soạn, ngày 12 và ngày 14 tháng Chín. Theo ông, hàng qua được là nhờ có người cho qua.", "This paper has been handed a file by Mr Đông Đức, rice merchant of Saigon, on a ring that brings contraband into the city by barge. Mr Đức came to our office in person twice, on the 12th and the 14th of September. The goods come through, he says, because someone lets them through.")) +
      fine(455, 372, 355, 460, 29, L("Đường dây ấy có người che chở ở trong chính quyền. Người ấy là ai, tập hồ sơ không ghi tên trên giấy. Bổn báo đăng nguyên lời ông Đức và để công luận xét. Ông Đức nhận trọn trách nhiệm về những điều đã nói với bổn báo.", "The ring has its protector inside the government. Who that person is, the file does not set down in writing. We print Mr Đức's account as he gave it and leave the public to judge. Mr Đức takes full responsibility for what he has told this paper.")) +
      `<path d="M440 376 V820" stroke="#5b4a35" stroke-width="1.5"/>` +
      at3(2, 900, 150, leafPaper(0, 0, 470, 540, "#dfe0d6") + typed(34, 50, 410, 40, 25, L("14/9 · cho ông Đức", "14/9 · for Mr Đức")) + typed(34, 130, 410, 40, 25, L("Kính gửi ông Thái …", "Dear Mr Thái …")) + typed(34, 220, 420, 76, 22, L("… xin chịu trọn trách nhiệm …", "… I accept full responsibility …")) + typed(34, 340, 410, 40, 25, L("… ghe B.N. …", "… barge B.N. …")) + typed(34, 440, 410, 40, 21, L("(bản giấy than)", "(carbon copy)")) + pin4(235, 20)),
    zones: () => [["stamp", 56, 32, 370, 122], ["wait", 52, 162, 780, 46], ["pulled", 52, 212, 780, 46], ["head", 150, 284, 580, 76], ["bodyA", 62, 368, 372, 450], ["bodyB", 446, 368, 372, 450], ["cdate", 922, 196, 420, 50], ["dear", 922, 276, 420, 50], ["resp", 918, 364, 420, 78], ["cbarge", 914, 484, 420, 50]],
  },
  c4scrap: {
    w: 720, h: 720,
    draw: () => `<image href="${A("ev_scrap.jpg")}" width="720" height="720"/><g class="doc-writing">${documentWriting("scrap").innerHTML}</g>`,
    zones: () => [["sdear", 188, 160, 172, 100], ["sresp", 262, 326, 166, 104], ["sbarge", 396, 440, 146, 104]],
  },
  c4proof: { w: 1400, h: 900, draw: (L) => pageTwo("item", L), zones: pageZones("item") },
  c4page: { w: 1400, h: 900, draw: (L) => pageTwo("filler", L), zones: pageZones("filler") },
  c4log: {
    w: 1500, h: 820,
    draw(L) {
      const k = L(0, 1), cols = [70, 250, 760, 990];
      return `<rect width="1500" height="820" rx="12" fill="#5a2a22"/>` + leafPaper(24, 20, 1452, 780, PAPER_CREAM) + ink("print", 750, 74, 36, L("SỔ TỔNG ĐÀI · CUỘC GỌI TỚI", "SWITCHBOARD LOG · INCOMING"), MID) +
        L(["14/9", "máy gọi", "cho", "ghi chú"], ["14/9", "calling line", "for", "note"]).map((c, j) => ink("print", cols[j], 128, 27, c)).join("") + rule3(50, 146, 1400) + `<path d="M234 100 V780 M744 100 V780 M974 100 V780" stroke="#b89b6c" stroke-width="2"/>` +
        LOG4.map(([, time, line, who, note], i) => { const y = 206 + i * 102; return ink("clerk", cols[0], y, 31, time[k]) + ink("clerk", cols[1], y, line[k].length > 26 ? 27 : 31, line[k]) + ink("clerk", cols[2], y, 31, who[k]) + ink("clerk", cols[3], y, note[k].length > 30 ? 22 : 29, note[k]) + `<path d="M50 ${y + 34} H1450" stroke="#9db3cc" stroke-width="1.5"/>`; }).join("");
    },
    zones: () => LOG4.map(([key], i) => [key, 54, 158 + i * 102, 1392, 78]),
  },
  c4plan: { w: 1400, h: 860, draw: (L) => plan4(L) },
  c4pace: {
    w: 900, h: 600,
    draw: (L) => leafPaper(10, 10, 870, 570, "#efe3c4") + `<rect x="36" y="36" width="818" height="518" fill="none" stroke="#6d5534" stroke-width="4"/>` + ink("print", 445, 108, 38, L("NGƯỜI CHẠY GIẤY", "FOOT MESSENGER"), MID) + rule3(240, 132, 410) +
      L(["Chuyến tối", "tính mỗi phút 60 mét, không dừng."], ["Evening rounds", "allow 60 metres a minute, no stops."]).map((r, i) => ink("clerk", 445, 220 + i * 66, 42, r, MID)).join("") +
      L(["Lối qua chợ đóng chắn", "từ 18:30 tới 20:00."], ["Market passage barred", "from 18:30 to 20:00."]).map((r, i) => ink("clerk", 445, 400 + i * 58, 36, r, MID)).join(""),
  },
  c4hanh: {
    w: 1240, h: 820,
    draw: (L) => leafPaper(10, 10, 1210, 790, PAPER_CREAM) + ink("print", 615, 82, 36, L("LỜI KHAI CÔ HẠNH", "STATEMENT OF MISS HẠNH"), MID) + rule3(420, 104, 390) +
      HANH4.map(([, text], i) => lineBox(80, 138 + i * 142, 1080, 130, 32, "clerk", text[L(0, 1)])).join("") + ink("clerk", 1140, 758, 38, L("Hạnh, 18/9", "Hạnh, 18/9"), END),
    zones: () => HANH4.map(([key], i) => [key, 58, 114 + i * 142, 1124, 120]),
  },
  c4statements: {
    w: 1400, h: 840,
    draw: (L) => leafPaper(10, 10, 1370, 810, PAPER_CREAM) + ink("print", 695, 76, 36, L("HỒ SƠ LỜI KHAI · 14/9", "STATEMENTS · 14 SEPTEMBER"), MID) + `<path d="M700 110 V800" stroke="#b89b6c" stroke-width="2"/>` +
      STATE4.map(([, who, text], i) => { const [x, y] = stateAt(i), k = L(0, 1); return ink("print", x + 10, y + 32, 24, who[k]) + lineBox(x + 10, y + 42, 620, 126, 28, "clerk", text[k]); }).join(""),
    zones: () => STATE4.map(([key], i) => { const [x, y] = stateAt(i); return [key, x, y, 640, 168]; }),
  },
  c4autopsy: {
    w: 1240, h: 840,
    draw: (L) => leafPaper(10, 10, 1210, 810, PAPER_CREAM) + ink("print", 615, 76, 35, L("BIÊN BẢN KHÁM NGHIỆM SƠ BỘ", "PRELIMINARY AUTOPSY REPORT"), MID) + rule3(400, 98, 430) +
      AUTOPSY4.map(([, text], i) => lineBox(70, 122 + i * 86, 1100, 80, 28, "clerk", text[L(0, 1)])).join(""),
    zones: () => AUTOPSY4.map(([key], i) => [key, 50, 104 + i * 86, 1136, 74]),
  },
  c4print: { w: 1640, h: 900, draw: (L) => printSheet(state.flags.print || WHOLE, L) },
  c4contact: { w: 1640, h: 900, draw: (L) => printSheet({ ...WHOLE, flip: !!state.flags.print?.flip }, L) },
  c4seo: {
    w: 1100, h: 840,
    draw: (L) => leafPaper(10, 10, 1070, 810, "#ebe3cf") + ink("print", 545, 84, 34, L("LỜI KHAI CÓ TUYÊN THỆ · BẢN SAO", "SWORN STATEMENT · COPY"), MID) + rule3(330, 106, 430) +
      typed(80, 140, 940, 480, 35, L("Tối 14/9, khoảng bảy giờ năm phút, tôi đi dọc bờ sông sau biệt thự ông Đức, thấy cậu Đông từ dưới cửa sổ phòng làm việc chạy ra, để lại một dãy dấu chân bùn dưới mái hiên ra tới lối lát gạch. Cậu ta đi giày da đế đinh, dẫm bùn kêu lạo xạo.", "On the evening of 14 Sept, about five past seven, I was walking along the riverbank behind Mr Đức's villa and saw Master Đông run from under the study window, leaving a trail of muddy prints under the eaves out to the brick path. He wore hobnailed leather shoes; they crunched in the mud.")) +
      ink("print", 800, 712, 27, L("Điểm chỉ: Sẹo", "Thumbprint: Sẹo"), END) +
      `<g transform="translate(900 700) rotate(9)" fill="none" stroke="#3a2f55" stroke-width="4.4" stroke-linecap="round"><ellipse rx="50" ry="68" stroke-dasharray="60 5 90 7"/><ellipse rx="40" ry="56" stroke-dasharray="80 6 40 5"/><ellipse cy="2" rx="30" ry="43" stroke-dasharray="50 5 70 6"/><ellipse cy="4" rx="20" ry="30" stroke-dasharray="44 6"/><ellipse cy="6" rx="10" ry="17"/><path d="M-3 3 Q0 -4 3 4"/></g>` +
      `<g transform="translate(230 706) rotate(-8)">${ink("stamp", 0, -8, 30, L("BIỆN LÝ CUỘC", "PROSECUTOR'S OFFICE"), MID)}${ink("stamp", 0, 26, 26, "SAIGON · 18 – 9 – 30", MID)}<rect x="-190" y="-48" width="380" height="96" fill="none" stroke="#6a4a8c" stroke-width="5"/></g>`,
  },
  c4verdict: {
    w: 1000, h: 640,
    draw: (L) => `<rect width="1000" height="640" fill="#4b3626"/>` + leafPaper(40, 24, 910, 586, "#eee4c9") + ink("body", 495, 82, 24, L("số sáng 19 tháng Chín · trang hai", "morning edition, 19 September · page two"), MID) + rule3(90, 100, 810) +
      L(["CON PHẢI ĐỀN MẠNG CHA", "Nhà chức trách đã nắm chắc."], ["SON TO ANSWER", "FOR FATHER'S DEATH"]).map((r, i) => ink("print", 495, 210 + i * 78, L([52, 38], [62, 62])[i], r, MID)).join("") + (L(true, false) ? "" : ink("print", 495, 358, 38, "Police certain.", MID)) +
      rule3(250, 392, 490) + fine(130, 414, 730, 170, 25, L("Đông Đức, nhà buôn lúa gạo, chết tại nhà riêng tối 14 tháng Chín. Người con trai đang bị giam.", "Đông Đức, rice merchant, died at his home on the evening of 14 September. The son is in custody.")),
  },
});

/* ---------- painted scenes: what is written on them ---------- */

const clock4 = (x, y, r, h, m, sx = 1) => `<g transform="translate(${x} ${y}) scale(${sx} 1)" stroke="#2a2018" stroke-linecap="round"><path d="M0 ${r * 0.1} V${-r * 0.5}" stroke-width="${r * 0.13}" transform="rotate(${(h % 12) * 30 + m / 2})"/><path d="M0 ${r * 0.13} V${-r * 0.76}" stroke-width="${r * 0.085}" transform="rotate(${m * 6})"/><circle r="${r * 0.08}" fill="#2a2018"/></g>`;

// What lies on the ledge, small, as in the case file.
const ledgeWriting = (L) => `<g transform="rotate(-1.5 362 630)">${ink("print", 360, 462, 24, L("ĐƯỜNG QUANH CHỢ", "AROUND THE MARKET"), MID)}<svg x="186" y="488" width="350" height="215" viewBox="0 0 1400 860" opacity=".95">${plan4(L).replace(/<rect width="1400" height="860" fill="#ecdfc0"\/>/, "")}</svg>
  ${ink("body", 360, 742, 19, L("Trích niên giám, tính bằng mét", "From the directory, in metres"), MID)}${ink("body", 360, 776, 19, L("Lối qua chợ: đóng chắn", "Market passage: barred"), MID)}${ink("body", 360, 802, 19, "18:30 – 20:00", MID)}</g>` +
  LOG4.map(([, time, line, who, note], i) => {
    const k = L(0, 1), x = i < 3 ? 684 : 1018, y = 498 + (i % 3) * 92;
    return ink("clerk", x, y, 19, `14/9 · ${time[k]}`) + ink("clerk", x, y + 25, line[k].length > 24 ? 14.5 : 18, line[k]) + ink("clerk", x, y + 47, note[k].length > 30 ? 12 : note[k].length > 20 ? 14.5 : 16, note[k]);
  }).join("") +
  at3(5.6, 1400, 562, ink("print", 150, 24, 21, L("NGƯỜI CHẠY GIẤY", "FOOT MESSENGER"), MID) + ink("clerk", 150, 66, 20, L("chuyến tối: mỗi phút 60 mét,", "evening: 60 metres a minute,"), MID) + ink("clerk", 150, 92, 20, L("không dừng", "no stops"), MID) + ink("clerk", 150, 130, 17, L("lối qua chợ: đóng 18:30 – 20:00", "market passage: barred 18:30 – 20:00"), MID));
// The top statement in the open file on the editor's desk.
const deskWriting4 = (L) => at3(-5, 810, 470, ink("print", 142, 14, 20, L("HỒ SƠ LỜI KHAI", "STATEMENTS"), MID) + lineBox(6, 34, 296, 300, 17, "clerk", `<b>LÀI</b><br>${STATE4[0][2][L(0, 1)]}<br><b>KHIÊM</b><br>${STATE4[2][2][L(0, 1)]}<br><b>THÍM NĂM</b><br>${STATE4[3][2][L(0, 1)]}`)) +
  `<g transform="translate(640 690) rotate(-4)">${ink("print", 0, 0, 27, L("PHÒNG LÀM VIỆC", "THE STUDY"), MID)}${ink("print", 0, 36, 22, "14 – 9 – 1930", MID)}</g>`;
