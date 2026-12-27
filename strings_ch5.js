// Chapter 5 — "The First Trial": all player-facing text, Vietnamese and English.
// Lines follow game-script-full(.vi).md §5.0–5.5; edit wording here only.
Object.assign(UI, {
  chapter5: { vi: "Chương 5", en: "Chapter 5" },
  chapter5Title: { vi: "Phiên toà đầu tiên", en: "The First Trial" },
  demoNote: { vi: "Bản demo — Mở đầu, Chương 1 đến 5", en: "Demo build — Prologue, Chapters 1 to 5" },
  toChapter5: { vi: "Chương 5 — Phiên toà đầu tiên", en: "Chapter 5 — The First Trial" },
  continueCh5: { vi: "Sang Chương 5", en: "On to Chapter 5" },
  endCh5Kicker: { vi: "Hết Chương 5", en: "End of Chapter 5" },
  nextChapter6: { vi: "Chương 6 — còn đang viết", en: "Chapter 6 — still being written" },
  lookClerkTable: { vi: "Xem giấy tờ trên bàn lục sự", en: "Look at the papers on the clerk's table" },
  openSession: { vi: "Vô phiên xử", en: "The court sits" },
  justice: { vi: "CÔNG LÝ", en: "JUSTICE" },
  testimonySeo: { vi: "Đối chất — Sẹo", en: "Cross-examination — Sẹo" },
  testimonyLai: { vi: "Đối chất — Lài", en: "Cross-examination — Lài" },
  testimonyQuay: { vi: "Đối chất — bến tàu", en: "Cross-examination — the quay" },
  testimonyGarden: { vi: "Đối chất — bàn giấy và khu vườn", en: "Cross-examination — the desk and the garden" },
  recallTitle: { vi: "Gọi ai ra khai lại?", en: "Who is to be recalled?" },
  // who had reason to go in, who had the chance
  motiveTitle: { vi: "Ai có lý do vô phòng làm việc tối đó?", en: "Who had a reason to enter the study?" },
  motiveGuide: { vi: "Bấm một tờ giấy rồi bấm người nó nói tới. Xong thì bấm Xong.", en: "Click a paper, then the person it belongs to. Then Done." },
  motiveLinen: { vi: "Đồ vải, 3$00 — cha ghi dấu “?”", en: "Linen, 3$00 — Father's “?”" },
  motiveStores: { vi: "Đồ kho, 3$60 — cha ghi dấu “?”", en: "Stores, 3$60 — Father's “?”" },
  motiveQuarrel: { vi: "Cãi nhau lúc ăn cơm", en: "The quarrel over dinner" },
  motiveIce: { vi: "6:50, có người đứng cạnh suốt", en: "6:50, somebody beside them the whole time" },
  // the photograph
  fitTitle: { vi: "Đặt hình bác sĩ đồ vào chỗ khuyết.", en: "Lay the doctor's tracing in the gap." },
  fitGuide: { vi: "Xoay hoặc lật miếng giấy can. Khớp rồi thì bấm Xong.", en: "Turn the tracing round or over. When it fits, press Done." },
  turnQuarter: { vi: "Xoay", en: "Turn" },
  turnOver: { vi: "Lật", en: "Turn over" },
  // the key ring
  ringTitle: { vi: "Chùm chìa trên ảnh của toà là của ai?", en: "Whose keys are on the court print?" },
  ringGuide: { vi: "Chỉ động vào bản đồ lại, không động vào bản gốc.", en: "Work on the tracing only. The originals stay as they are." },
  ringPrint: { vi: "Ảnh của toà", en: "The court's print" },
  ringTrace: { vi: "Bản đồ lại", en: "The tracing" },
  ringRefs: { vi: "Để so", en: "To compare" },
  ringShed: { vi: "Xem nhà kho", en: "The shed" },
  ringBelt: { vi: "Xem thắt lưng", en: "The belt" },
  refBreakfast: { vi: "Lúc ăn sáng, 15/9", en: "At breakfast, 15 Sept" },
  refStevedore: { vi: "Ở bến, phu khuân vác", en: "On the quay, the stevedore" },
  refSkipper: { vi: "Ở bến, tài công", en: "On the quay, the skipper" },
  refShed: { vi: "Nhà kho quan thuế, nhìn từ bến", en: "The customs shed from the quay" },
  refInventory: { vi: "Đồ của Đông lúc nhập khám", en: "Đông's effects at intake" },
  refReturn: { vi: "Bản kê của hãng", en: "The company return" },
  ringWho: { vi: "Của ai?", en: "Whose?" },
  // the tray, the garden, the heels, the floor
  absentTitle: { vi: "Trên bàn giấy thiếu món gì?", en: "What is missing from the desk?" },
  absentGuide: { vi: "Bấm món thiếu, rồi bấm Xong.", en: "Click what is missing, then Done." },
  itemSpoon: { vi: "Muỗng trà", en: "Teaspoon" },
  itemCloth: { vi: "Khăn lót", en: "Tray cloth" },
  itemPot: { vi: "Ấm trà", en: "Teapot" },
  itemPhoto: { vi: "Tấm ảnh", en: "Photograph" },
  itemEnvelope: { vi: "Thư trong phong bì", en: "The letter from the envelope" },
  itemTray: { vi: "Khay", en: "Tray" },
  digTitle: { vi: "Xin toà cho lệnh tìm ở đâu?", en: "Where should the court order a search?" },
  digGuide: { vi: "Bấm một chỗ trên sơ đồ, rồi bấm Xong.", en: "Click one place on the plan, then Done." },
  untie: { vi: "Tháo nút", en: "Untie the knot" },
  turnCorner: { vi: "Lật góc khăn", en: "Turn the corner over" },
  exhibitGo: { vi: "Trở lại phiên xử", en: "Back to the hearing" },
  heelTitle: { vi: "Đế giày nào khớp dấu chân trở về?", en: "Which sole fits the prints of the way back?" },
  heelGuide: { vi: "Cả ba hình vẽ cùng tỉ lệ với bản vẽ ngoài vườn. Chọn một đôi để đặt gót phải lên dấu.", en: "All three are on the same scale as the garden drawing. Pick a pair to lay its right heel over the print." },
  heelPair: { vi: "Đôi", en: "Pair" },
  accuseTitle: { vi: "Ai đặt chìa? Món nào xuống sàn trước?", en: "Who left the key? What fell first?" },
  accuseGuide: { vi: "Bấm ba món theo thứ tự chúng rơi xuống sàn, rồi bấm một cái tên.", en: "Click the three in the order they came to the floor, then click a name." },
  accuseReset: { vi: "Xếp lại", en: "Start over" },
  courtBreak: { vi: "Toà tạm nghỉ", en: "Recess" },
});

Object.assign(NAMES, {
  seo: { vi: "Sẹo", en: "Sẹo" },
  bertrand: { vi: "Chánh án Bertrand", en: "Judge Bertrand" },
  girard: { vi: "Biện lý Girard", en: "Prosecutor Girard" },
});

Object.assign(EVIDENCE, {
  c5photo: {
    sheet: "c5photo",
    name: { vi: "Tấm ảnh hồi nhỏ", en: "Childhood photograph" },
    desc: { vi: "Đông đội mũ học trò, đứng thật thẳng, đang nín cười. Góc khuyết khớp với hình bác sĩ đồ lại, tới cả một sợi giấy rách vắt ngang viền trắng. Lài lấy lúc ở một mình với cha.", en: "Đông in a school cap, standing very straight and trying not to laugh. The missing corner fits the doctor's tracing, down to a torn fibre through the white border. Lài took it in her minute alone with Father." },
  },
  c5cloth: {
    sheet: "c5cloth",
    name: { vi: "Khăn lót khay trà dưới giếng", en: "Tea-tray cloth from the well" },
    desc: { vi: "Thím Năm thêu ba dấu thập xanh ở góc. Khăn bọc một hòn đá, mắc trên một viên gạch trên mặt nước. Trong nút buộc có vết máu hình góc vuông, đứt hai chỗ cách nhau 3 mm, và một mũi mạng trắng đứt đôi.", en: "Three blue crosses at the corner, Thím Năm's needle. It was tied round a stone, caught on a brick above the water. Inside the knot is a bloody right angle with two breaks 3 mm apart, and a white repair stitch torn in half." },
  },
  // Until the pair is named the file only has the court's lettered comparison.
  c5shoes: {
    get sheet() { return state.flags.shoesNamed ? undefined : "c5soles"; },
    img: "ev_c5shoes.jpg",
    get name() { return state.flags.shoesNamed ? { vi: "Giày của Khiêm", en: "Khiêm's shoes" } : { vi: "Ba đôi giày", en: "Three pairs of shoes" }; },
    get desc() {
      return state.flags.shoesNamed
        ? { vi: "Đế cao su trơn, thót hẳn lại ở gót. Mép ngoài gót phải khuyết một vòng cung nông.", en: "Smooth rubber soles that narrow sharply at the heel. The outer edge of the right heel has a shallow scallop." }
        : { vi: "Giày của hai người làm và bản vẽ giày bị cáo, đặt cạnh dấu ngoài vườn, cùng tỉ lệ. Chỉ ghi chữ cái, chưa ghi tên.", en: "The two servants' shoes and the drawing of the accused's, beside the garden print, all to one scale. Letters only, no names." };
    },
    views: () => [{ sheet: "c5soles" }],
  },
});
// The court file adds its own papers to exhibits the player already knows.
{
  const more = (id, sheets) => {
    const before = EVIDENCE[id].views;
    EVIDENCE[id].views = () => [...(before?.() || []), ...(state.flags.ch5 ? sheets().map((sheet) => ({ sheet })) : [])];
  };
  more("c4print", () => ["c5court", ...(state.flags.ringSolved ? ["c5tracing"] : [])]);
  more("c3manifest", () => ["c5return"]);
  more("autopsy", () => ["c5card"]);
  more("watch", () => ["c5watch"]);
  more("footprints", () => ["c5sketch"]);
  more("statements", () => ["c5minute", "c5inventory", "c5garden", "c5sketch"]);
  more("c2ledger", () => ["c5caps", ...(state.evidence.includes("c5cloth") ? ["c5under"] : [])]);
}
STATEMENT_FILE.push(
  { flag: "ch5", h: { vi: "NHÀ BẾP — hỏi ngày 16/9", en: "THE KITCHEN — 16 September" }, p: [{ vi: "THÍM NĂM: “Tiền chợ thím ghi. Đồ vải con Lài lo. Đồ trong kho ông Khiêm lo. Ngày chót mỗi tháng đem nguyên cuốn lên văn phòng hãng. Trên đó coi xong mới gởi trả.”", en: "THÍM NĂM: “I put down the market money. Lài does the linen. Mr Khiêm does the stores. Last day of the month the whole book goes to the company office. They send it back when they've looked.”" }] },
  {
    flag: "trialOpen", h: { vi: "BIÊN BẢN PHIÊN TOÀ, 22/9", en: "MINUTES OF THE TRIAL, 22 SEPTEMBER" },
    p: [
      { vi: "Theo lời những người có mặt trong bữa cơm: ăn lúc sáu giờ, bị cáo đi lúc sáu giờ hai mươi.", en: "By the dinner witnesses: dinner at six, the accused left at twenty past." },
      { flag: "seoBroken", vi: "SẸO: “Tôi có biết chữ đâu. Năm chục đồng để lăn ngón tay vô đó. Một tay trung gian ở Chợ Lớn. Lục Tam.” Giữ lại về tội khai gian.", en: "SẸO: “I can't read. Fifty đồng to put my thumb there. A middleman in Chợ Lớn. Lục Tam.” Held for perjury." },
      { flag: "ringSolved", vi: "Ảnh của toà in ngược. Bản đồ lại đúng chiều đính kèm: chùm chìa của Khiêm, Bến Nghé, 14/9, 23:00. KHIÊM: “Không ai mượn hết. Tôi đi giao một gói đồ của hãng.”", en: "The court print is reversed. Corrected tracing attached: Khiêm's set, Bến Nghé, 14 Sept, 23:00. KHIÊM: “Nobody borrows them. I was delivering a company parcel.”" },
      { flag: "utTold", vi: "ÚT: “Ông Khiêm đưa con tờ biên nhận đó để chép. Hôm mười bảy con đi kiếm ổng nhờ giúp. Con cúi chào. Ổng dắt con xuống khoang. Ổng nói ‘quay lưng lại’. Con chỉ nhớ tới đó.”", en: "ÚT: “Mr Khiêm gave me that receipt to copy. On the seventeenth I went to ask him for help. I bowed. He took me down into the hold. He said ‘turn around’. That's all I remember.”" },
    ],
  },
);

const SCRIPT5 = {
  // 5.0
  cellIn: [{ who: "narr", vi: "Khám Lớn Sài Gòn, sáng 22 tháng Chín.", en: "Khám Lớn, Saigon Central Prison, morning of 22 September." }],
  cellTu: [
    { who: "tu", to: "dong", vi: "Thím Năm nấu đó. Ăn chút gì đi.", en: "Thím Năm made it. Eat something." },
    { who: "tu", to: "dong", vi: "Hãng có luật sư. Tao nói một tiếng là ông ấy tới toà.", en: "The company has a lawyer. One word from me and he'll be in court." },
    { who: "dong", to: "tu", vi: "Con nhờ Cô Vân rồi, chú Tư.", en: "I have Miss Vân, Uncle." },
    { who: "tu", to: "dong", vi: "Tuỳ mày.", en: "Suit yourself." },
  ],
  cellVan: [
    { who: "van", to: "dong", vi: "Hồ sơ của toà đã có những gì cảnh sát thu ở biệt thự, cùng với tấm ảnh và những lời khai tôi đã nộp.", en: "The court file already holds what the police collected at the villa, plus the photo and the statements I've filed." },
  ],
  cellBall: [
    { who: "van", to: "dong", vi: "Quả bóng anh kể với tôi ấy. Nếu có ngày Lemaire đứng ở bục nhân chứng, chỉ nhớ thôi thì chưa đủ. Có gì chứng minh được quả bóng đó là thứ gì thì anh giữ lấy.", en: "That ball you told me about. If Lemaire ever stands in a witness box, a memory won't be enough. Anything that proves what it was — keep it." },
  ],
  // the clerk's table, before the hearing
  filesCard: { time: { vi: "Cũng sáng hôm đó", en: "Later that morning" }, place: { vi: "Toà án Sài Gòn", en: "The Saigon courthouse" } },
  filesIn: [{ who: "van", to: "dong", vi: "Toà chưa vào. Mình còn được xem giấy tờ trên bàn lục sự.", en: "The judge isn't in yet. We may still look at the papers on the clerk's table." }],
  filesVan: [{ who: "van", to: "dong", vi: "Xuất trình món nào, gọi ai ra khai lại, lục sự đều ghi vô hồ sơ ngay.", en: "Whatever we show, whoever we call back, the clerk puts it straight into the file." }],
  filesVanAgain: [{ who: "van", to: "dong", vi: "Lúc nào anh xong thì mình bắt đầu.", en: "We'll start when you're done." }],
  filesDone: [{ who: "bertrand", vi: "Toà bắt đầu xử.", en: "The court is in session." }],
  // 5.1
  seoGuide: [
    { who: "girard", to: "bertrand", vi: "Nhân chứng Sẹo. Đã tuyên thệ hôm 18.", en: "The witness Sẹo. Sworn on the 18th." },
    { who: "narr", vi: "(Đưa đúng giấy tờ rồi còn phải chỉ ra chỗ nào trong đó nói lên điều ấy. “Gợi ý” chỉ được hai lần mỗi lượt đối chất.)", en: "(The right papers aren't enough: you'll be asked which part of them says so. Two hints for each cross-examination.)" },
  ],
  // 5.2
  laiIn: [
    { who: "girard", to: "lai", vi: "Người con đã quay về. Anh ta rành cửa bếp. Cô thấy anh ta bên cạnh cha mình.", en: "The son came back. He knew the kitchen door. You saw him beside his father." },
  ],
  motiveDone: [
    { who: "dong", face: "thinking", vi: "(Lài hay ông Khiêm đều có thể vô vì chuyện tính sổ. Tôi thì đã cãi nhau, lại rành cửa bếp. Sáu giờ năm mươi chỉ thím Năm có người đứng cạnh.)", en: "(Lài or Mr Khiêm could have gone in about the reckoning. I'd quarrelled with him, and I know the kitchen door. At ten to seven only Thím Năm had someone beside her.)" },
    { who: "dong", face: "thinking", vi: "(Lúc cha ngã là một chuyện. Lúc chìa nằm lại trên sàn là chuyện khác.)", en: "(When he fell is one question. How the key got back on the floor is another.)" },
  ],
  photoGive: [
    { who: "lai", to: "dong", vi: "Bữa nào cậu không về ăn cơm, ông chủ lại đem ra để kế dĩa của ông. Đây. Của cậu.", en: "He'd put it out by his plate when you didn't come home. Here. It's yours.", give: "c5photo" },
    { who: "dong", face: "sad", vi: "…", en: "…" },
  ],
  // 5.2a
  quayIn: [
    { who: "narr", vi: "Ba người trong nhà đứng dọc lan can.", en: "The three of the household stand along the rail." },
  ],
  recallGuide: [{ who: "narr", vi: "(“Gọi lại” mời một người trong nhà trả lời thêm. Không mất lượt.)", en: "(“Recall” has someone of the household answer again. It costs nothing.)" }],
  recall: {
    khiem: [{ who: "khiem", to: "dong", vi: "Tôi không có gì khai thêm.", en: "I have nothing to add." }],
    thimnam: [{ who: "thimnam", to: "dong", vi: "Lúc đó thím đang đợi nước đá mà cậu.", en: "I was off waiting for the ice then." }],
    lai: [{ who: "lai", to: "dong", vi: "Hồi bảy giờ khói lên dữ lắm. Có ai tỉa bấc đâu. Đầu bấc cây nào cũng còn nguyên cục than đen đóng từ hồi trước.", en: "Smoked something awful at seven. Nobody had trimmed those wicks. The old black crust was still on every one." }],
  },
  // Út
  utIn: [{ who: "narr", vi: "Út tỉnh lại từ hôm 20. Lính dìu nó vô, cho ngồi trước lan can.", en: "Út has been awake since the 20th. A guard helps him in and gives him a chair before the rail." }],
  ut: [
    { who: "ut", to: "dong", show: [{ sheet: "c5receipt" }, { img: "ev_c3note.jpg", doc: "c3note" }], vi: "Ông Khiêm đưa con tờ biên nhận đó để chép. Hôm mười bảy con đi kiếm ổng nhờ giúp. Con cúi chào. Ổng dắt con xuống khoang. Ổng nói “quay lưng lại”. Con chỉ nhớ tới đó.", en: "Mr Khiêm gave me that receipt to copy. On the seventeenth I went to ask him for help. I bowed. He took me down into the hold. He said “turn around”. That's all I remember." },
    { who: "ut", to: "khiem", vi: "Ổng nuôi cơm con từ hồi con mười tuổi.", en: "He fed me since I was ten." },
    { who: "khiem", to: "ut", vi: "Tôi nhớ lúc cậu xuống ghe.", en: "I remember you coming aboard." },
    { who: "dong", face: "thinking", vi: "(Xuống ghe thì khai. Cú đánh thì chưa. Mà người đưa sổ chưa chắc đã thấy cha ngã. Người dàn cảnh cũng chưa chắc là người xô.)", en: "(He'll own to the boat, not to the blow. And a courier needn't have seen Father fall. Nor need whoever staged the room have pushed him.)" },
  ],
  // 5.3
  gardenIn: [{ who: "bertrand", vi: "Trở lại phòng làm việc. Biện lý?", en: "Back to the study. Prosecutor?" }],
  recess: [{ who: "narr", vi: "Toà nghỉ một giờ rưỡi. Vasseur trở lại, giày còn dính bùn vườn.", en: "The court rises for an hour and a half. Vasseur comes back with garden mud on his boots." }],
  bundle: [{ who: "vasseur", to: "bertrand", vi: "Mắc trên một viên gạch khuất tầm mắt, bên trên mặt nước.", en: "Caught on a brick out of sight, above the water." }],
  crosses: [
    { who: "thimnam", vi: "Tôi thêu ba chữ thập bằng chỉ xanh cho khỏi lộn với khăn đậy bánh mì. Đúng cái khăn tôi lót hồi sáu giờ ba mươi lăm.", en: "Three in blue so I'd know it from the bread cloth. That's the one I laid at six thirty-five.", give: "c5cloth" },
  ],
  shoesIn: [{ who: "bertrand", vi: "Lấy giày của hai người làm đặt cạnh bản vẽ lúc bị cáo nhập khám. Đánh dấu bằng chữ cái, khoan ghi tên.", en: "Put both servants' shoes beside the drawing made of the accused's. Letters only. No names yet." }],
  exhibitsDone: [{ who: "bertrand", to: "khiem", vi: "Ông Khiêm. Ông còn điều gì muốn khai?", en: "Mr Khiêm. Do you wish to say anything?" }],
  confess: [
    { who: "khiem", to: "dong", pose: "confess", vi: "Tôi không định giết ông chủ. Sáu giờ bốn mươi lăm, tôi bưng trà vào phòng làm việc. Ông chủ muốn đưa cuốn sổ cho toà báo. Tôi đưa tay giật cuốn sổ, tôi xô… đầu ông chủ đập vào cạnh bàn. Tôi chỉ xô có một cái.", en: "I never meant to kill the master. At a quarter to seven I took the tea into the study. He wanted to give the book to the newspaper. I grabbed for it, I shoved… his head hit the edge of the desk. One shove." },
    { who: "khiem", to: "dong", vi: "Tôi đỡ đầu ông chủ lên. Lấy cái khăn đó lau tay. Đồng hồ chết lúc bảy giờ kém mười. Kim dài lỏng rồi. Tôi đẩy tới bảy giờ lẻ năm. Tôi tính giờ đó tôi đã ngồi dưới bếp với Thím Năm.", en: "I lifted his head. I wiped my hands on that cloth. The watch had stopped at ten to seven. The long hand was loose. I pushed it round to five past. By then I'd be in the kitchen with Thím Năm." },
    { who: "khiem", to: "dong", vi: "Tôi cài then cửa ngách. Lấy chìa của ông chủ, ra ngoài sảnh khoá cửa lại, giấu chìa trong tay áo. Tôi quăng cái khăn xuống giếng. Bảy giờ, tôi đứng dưới cửa sổ giả tiếng ông chủ ho. Rồi tôi đi giật lùi qua chỗ bùn tới cửa sổ đó, bước lên gờ gạch, men về bếp.", en: "I bolted the side door. I took his key, locked up from the hall and kept it in my sleeve. I threw the cloth down the well. At seven I coughed like him under the window. Then I walked backwards over the mud to that window and took the ledge home to the kitchen." },
    { who: "khiem", to: "dong", vi: "Hồi phá cửa, tôi té quỵ xuống. Thấy vệt cánh cửa cào trên sàn, tôi buông chìa xuống ngay đó, ngay cuối vệt.", en: "When we broke in, I went down on my knees. I saw the mark the door had made. I let the key drop just there, at the end of it." },
    { who: "khiem", to: "dong", vi: "Tôi chỉ xô có một cái. Còn bao nhiêu chuyện về sau, tôi có dư thì giờ suy tính. Tôi muốn người ta tới bắt cậu, cậu Đông à.", en: "One shove. Everything I did after that, I had time to think about. I wanted them to come for you, Master Đông." },
  ],
  confessUt: [
    { who: "khiem", vi: "Và tôi đã định giết thằng Út.", en: "And I meant to kill the boy Út." },
    { who: "bertrand", vi: "Bị cáo Đông được trả tự do. Ông Khiêm bị tạm giam tại Khám Lớn, buồng biệt giam, giao Cảnh sát Tư pháp canh giữ, chờ xét xử.", en: "The accused Đông is released. Mr Khiêm is remanded to Khám Lớn, in solitary confinement, in the custody of the Police Judiciaire, pending trial." },
  ],
  // the bad ending
  fail: [{ who: "bertrand", vi: "Bên bào chữa còn gì nữa không?", en: "Has the defence anything further?" }],
  badCourt: [
    { who: "bertrand", vi: "…Vậy toà tuyên án. Đông phạm tội giết cha. Hình phạt là tử hình.", en: "…Then the court will rule. Đông is guilty of the murder of his father. The sentence is death." },
    { who: "van", to: "dong", vi: "Tôi sẽ kháng án. Anh nghe tôi nói không, Đông? Tôi sẽ kháng án.", en: "I'll appeal. Do you hear me, Đông? I'm going to appeal." },
  ],
  badCell: [
    { who: "narr", vi: "Trời chưa sáng. Chén cơm còn nguyên.", en: "Before dawn. A bowl nobody has touched." },
    { who: "sfx", vi: "Tiếng chân dọc hành lang. Chậm lại.", en: "Footsteps along the corridor. They slow down." },
    { who: "sfx", vi: "Dừng ngay trước cửa này.", en: "They stop at this door." },
  ],
  badTitle: { vi: "Trước khi phố thức", en: "Before the Street Wakes" },
  badLine: { vi: "Ở Khám Lớn, người ta tới lúc bốn giờ sáng, trước khi phố thức.", en: "At Khám Lớn they come at four in the morning, before the street wakes." },
  // 5.4
  whoSent: [{ who: "van", vi: "Ai sai ông?", en: "Who sent you?" }],
  obeyed: [{ who: "khiem", vi: "Tôi chỉ làm điều cha cậu đã làm suốt mười một năm. Tôi vâng lời.", en: "I only did what your father did for eleven years: I obeyed." }],
  gallery: [{ who: "narr", vi: "Trên hàng ghế dự khán, Lemaire xoay xoay cây ba toong đầu bạc trơn.", en: "In the public gallery, Lemaire twirls a plain silver-capped cane." }],
  paper: [
    { who: "narr", vi: "Lính dẫn Khiêm đi ngang bàn bào chữa. Ông dúi một mẩu giấy gấp tư vào tay Cô Vân, không nhìn Đông.", en: "Guards lead Khiêm past the defence table. He presses a paper folded in four into Miss Vân's hand, without looking at Đông." },
    { who: "khiem", to: "van", vi: "(rất khẽ) Tối mai. Lô số 7. Tiền tháng vẫn trả ở đó. Tôi sẽ không tới.", en: "(very low) Tomorrow night. Box 7. The monthly money is still paid there. I won't be coming." },
  ],
  // 5.5
  steps: [
    { who: "lemaire", to: "dong", vi: "Félicitations, Monsieur Đông. Bà Duval gửi lời thăm. Bijou khoẻ lắm.", en: "Félicitations, Monsieur Đông. Madame Duval sends her regards. Bijou is in excellent health." },
  ],
  stepsKept: [{ who: "lemaire", to: "dong", face: "smirk", vi: "Người của tôi chưa bao giờ tìm thấy quả bóng nhỏ đó. Đồ đã mất ở Sài Gòn thường mất luôn.", en: "My men never found that little ball. Things lost in Saigon tend to stay lost." }],
  stepsGave: [{ who: "lemaire", to: "dong", face: "smirk", vi: "Chuyện quả bóng, ông đã xử sự rất đúng mực. Ở Sài Gòn, thanh niên đúng mực dễ làm nên lắm.", en: "You were very correct about the ball. Correct young men do well in Saigon." }],
  stepsBye: [{ who: "lemaire", to: "dong", vi: "Toà đã có lời thú tội. Chắc tối nay ông ngủ ngon hơn. Bonne soirée.", en: "The court has its confession. I imagine you'll sleep better tonight. Bonne soirée." }],
  stepsVan: [{ who: "van", to: "dong", vi: "Hắn không tới nghe tuyên án. Hắn tới để nhìn anh.", en: "He didn't come for the verdict. He came to look at you." }],
  cafe: [
    { who: "ba", vi: "Tối nay dì đãi. Mai thì trả tiền như ai.", en: "Free tonight. Tomorrow you pay like everyone." },
    { who: "nguyen", vi: "Tôi có tít rồi: “Thám tử tóc đỏ được tự do.” Ông Thái chê dài.", en: "I've got the headline: “Red-haired detective walks free.” Thái says it's too long." },
    { who: "dong", vi: "Tấm kính chụp cận. Anh lấy lại chưa?", en: "The close plate. Did you get it back?" },
    { who: "nguyen", vi: "Sau khi mất trộm hộp kính ảnh, tôi báo cho ông thợ khắc bản hay. Lúc đó ổng chưa làm bản in. Ổng đem tấm kính cất vô két, khoá lại. Ổng nói phải có lệnh toà mới giao.", en: "After they stole my plate box, I warned the engraver. He hadn't made the block yet. He locked the plate in his safe. Says he'll only hand it over against a court order." },
    { who: "cubi", vi: "Bảy xu. Tất cả tiền công của em đó. Để dành lần sau.", en: "Seven cents. All my pay. For next time." },
    { who: "dong", vi: "Lần sau?", en: "Next time?" },
    { who: "cubi", vi: "Thì anh bị bắt hoài mà.", en: "You get arrested a lot, mister." },
    { who: "narr", vi: "Cả bàn cười. Đông đẩy cái hộp trượt trên mặt bàn về phía Cu Bi. Cô Vân không cười.", en: "Everyone laughs. Đông slides the tin back across the table. Miss Vân doesn't laugh." },
    { who: "van", vi: "(khẽ) Đừng cảm ơn tôi vội. Tối nay Khiêm vẫn nằm trong khám, và mình vẫn chưa biết ai đã dùng hồ sơ cảnh sát đó để viết lời khai cho Sẹo.", en: "(quietly) Don't thank me yet. Khiêm's in a cell tonight, and we still don't know who used that police file to write Sẹo's statement." },
    { who: "dong", face: "thinking", vi: "(Cháo gừng. “Hỏi sau.”)", en: "(Porridge with ginger. “Questions after.”)" },
  ],
  thatNight: [
    { who: "narr", vi: "Ngay đêm đó, Khiêm chết trong buồng biệt giam. Biên bản của Sở Mật thám ghi: “tự treo cổ bằng dây lưng, khoảng 2 giờ sáng”. Chữ ký: Lemaire.", en: "That same night, Khiêm dies in the solitary cell. The Sûreté report reads: “hanged himself with his belt, about 2 a.m.” Signed: Lemaire." },
  ],
  officeVasseur: [{ who: "vasseur", to: "dong", vi: "Tôi không ký biên bản đó.", en: "I didn't sign that report." }],
  last: [{ who: "dong", vi: "Mười một năm vâng lời. Vâng lời ai?", en: "Eleven years of obeying. Obeying whom?" }],
};

// What a proof doesn't show, checkpoint by checkpoint.
const WRONG5 = {
  trail: hint("Đồng hồ cho biết giờ ngã, đâu cho biết giờ chạy. Đi giật lùi mũi giày vẫn chĩa ra ngoài. Mạng nhện cho biết không ai chui ra cửa sổ, nhưng hắn chỉ thề là thấy chạy từ dưới cửa sổ. Dù có dãy dấu chân khác thì hắn vẫn nhận sai dãy này.", "The watch dates the fall, never a run. Toes point out even in a backward walk. The web keeps anyone from coming through the window, but he only swears to a run from under it. A different set of tracks wouldn't save his identification of this one."),
  nails: hint("Tôi có giày da. Chừng đó đâu làm bùn in dấu đinh. Chép sai y nhau thì đáng hỏi, nhưng chưa biết người viết là cảnh sát hay người nào khác có bản sao.", "I own leather shoes. That doesn't put nails in the mud. A copied mistake warrants the question. It can't tell a police writer from anyone with a copy."),
  took: hint("Túi cũng có thể đựng tiền công. Biên nhận cắt ra là giấy viết. Cuốn sổ cho hai động cơ, phong bì rỗng không cho biết ai lấy.", "The pocket alone might hold wages. A cut receipt is writing paper. The book gives two motives, the empty envelope no taker."),
  motive: hint("Coi lại ai lo khoản nào trong sổ nhà bếp, ai cãi nhau trong bữa cơm, ai đi mua nước đá.", "Look again at who keeps which money in the kitchen book, who quarrelled at dinner and who went for ice."),
  fit: hint("Không khớp. Viền trắng với sợi giấy rách phải nối liền nhau.", "It doesn't fit. The white border and the torn fibre have to run on into each other."),
  ring: hint("Phải có ngày giờ, có nơi, có tấm ảnh, có hình để so và có người đã thấy chùm chìa ở nhà.", "It needs the date and place, the picture itself, something to compare it with, and someone who saw the ring at home."),
  bayghe: hint("Chùm của Bảy khớp tấm ảnh khi chưa sửa. Mà chữ trên nhà kho đâu có đọc như vậy.", "Bảy's ring matches the uncorrected picture. But that isn't how the shed reads."),
  unflipped: hint("Tên thì được. Nhưng để bản đồ như vầy thì thứ tự chìa còn ngược. Nút lồi hướng về ống kính nên không thể vì thấy mặt sau mà ngược.", "The name may be right. But as the tracing lies, the order still runs backwards. The dome faces the lens, so it isn't that we see the back of the ring."),
  overflipped: hint("Bảy khớp tấm ảnh chưa sửa thôi. Lật lại cho đúng chiều thì hết khớp.", "Bảy only matches the uncorrected picture. Turned the right way round, he doesn't."),
  map: hint("Chùm của Mập đảo hai đầu chìa giữa. Trượt chìa thì chỗ trống đổi, thứ tự không đảo được.", "Mập's ring swaps the two middle bows. Sliding the keys moves the gap but can't change their order."),
  laiRing: hint("Chìa tủ vải của Lài treo trên một sợi dây.", "Lài's linen keys hang from a cord."),
  thimnamRing: hint("Thím Năm chỉ có một cái chìa lẻ.", "Thím Năm has only a single key."),
  dongRing: hint("Bản kê đồ của tôi lúc nhập khám không có chùm chìa nào.", "My effects at intake have no ring of keys."),
  lyvanRing: hint("Gói giấy trước đây của ông Lý không chứng tỏ ông được cấp chìa.", "Mr Lý's earlier packet doesn't show he was ever issued a set."),
  accounts: hint("Biên nhận có chữ ký khớp cuống giấy dưới bếp nhưng không cho biết gì về bìa này. Giấy gói ghi ngày của chuyến giao sau. Cả Lài lẫn người bên hãng đều có thể là người đưa sổ cho ông.", "The signed receipt fits the kitchen stub but tells nothing about this cover. The wrapper dates a later journey. Neither Lài nor the company hands can be ruled out as the person who gave him the book."),
  wicks: hint("Khói cũng có thể do dầu xấu. Chỉ nhìn kim đồng hồ đâu biết ai làm gì. Thằng bé chỉ làm chứng cho thím bếp. Nói dối về một việc vặt chưa đủ chứng tỏ người nói đã vào phòng làm việc.", "Smoke alone can mean bad oil. The hands on the watch alone say nothing about work. The boy covers only the cook. A lie about a chore doesn't put its teller in the study."),
  desk: hint("Thím không kể muỗng trà. Trà đã đổ. Tấm ảnh nằm dưới bàn tay. Trong hộc bàn không có món nào dọn cùng trà.", "The teaspoon isn't in her list. Tea has spilt. The photograph was under a hand. Nothing in the drawer was served with tea."),
  dig: hint("Gạt tàn có giấy viết bị đốt. Biên bản khám vườn không ghi nhận tro vải trong lò, đất mới đào trên luống hay dấu chân ra sông. Dấu chân chỉ cho biết hướng đi.", "The ashtray holds burnt writing. The garden survey found no cloth ash in the stove, no new dig in the beds and no trail to the river. The tracks give a direction only."),
  stitch: hint("Góc trái không có nếp gập. Sổ nhà bếp và tấm ảnh không bọc đồng. Riêng sợi chỉ xanh có thể từ đồ vải trong nhà.", "The left corner has no fold. There is no brass on the kitchen book or the picture. A blue thread alone could come from the house linen."),
  heelA: hint("Đế này dài bằng, nhưng gót rộng tràn ra ngoài dấu chân.", "This sole is the same length, but its broad heel runs over the print."),
  heelB: hint("Gót này vuông, đóng rời khỏi đế. Dấu ngoài vườn liền một mạch.", "This heel is square and separate from the sole. The garden print is all in one."),
  order: hint("Cửa cào sàn trước. Món nào rơi đè lên vệt cào? Món nào nằm trên cùng?", "The door cut the floor first. What fell across the mark? What lies on top?"),
  accuse_lai: hint("Lài có thể đặt chìa, nhưng gót rộng của cô tràn ngoài dấu chân.", "Lài could plant a key, but her broad heel overlaps the print."),
  accuse_thimnam: hint("Thím Năm cũng vô, nhưng đi vắng lúc cha ngã.", "Thím Năm came in too, but she was away at the fall."),
  accuse_dong: hint("Gót da rời của tôi không khớp, và chìa đã nằm đó trước khi tôi quỳ xuống.", "My separate leather heel fails, and the key was down before I knelt."),
  accuse_other: hint("Người này không vô phòng cùng ba người trong nhà.", "That one never came into the room with the three of the household."),
  all: hint("Mượn chìa không giải thích được việc đã nhận là có đi giao. Vẫn có thể có người tiếp tay dàn cảnh. Riêng dấu chân không định được lúc xô.", "A borrowed ring can't explain the admitted delivery. A helper could still have staged the room. No track by itself dates a shove."),
};
const ASK5 = { who: "dong", face: "thinking", vi: "(Chỗ nào trong mấy thứ này nói lên điều đó?)", en: "(Which part of these says so?)" };

const POINTS5_SEO = [
  {
    lines: [
      { who: "seo", to: "girard", vi: "Dưới mái hiên có dấu chân.", en: "There are tracks under the eaves." },
      { who: "seo", to: "girard", vi: "Bảy giờ lẻ năm tôi thấy cậu ta từ dưới cửa sổ phòng làm việc chạy ra, để lại đúng dãy dấu chân đó dưới mái hiên.", en: "At five past seven I saw him running from under the study window, making that very trail of prints under the eaves.", lie: true },
    ],
    answer: ["footprints", "c4seo"],
    then: [{ ask: ASK5, label: UI.pointOut, form: () => tapForm(["c5prints", "c4seo"], [["spray1", "spray2"], ["dir", "trail"]], ["heel1", "heel2", "heel1b", "heel2b", "stride", "inner"], WRONG5.trail) }],
    solve: [
      { who: "dong", to: "seo", pose: "point", show: [{ sheet: "c5prints" }], vi: "Bùn này rơi xuống trước. Bàn chân gần tường hơn đạp lên trên. Anh chỉ giùm coi, ai chạy khỏi chân tường mà dấu chân sau chót lại nằm sát chân tường?", en: "That mud landed first. The foot nearer the wall came down on top of it. Show us a man running away from a wall who leaves his last print against it." },
      { who: "seo", to: "dong", vi: "Trời nhập nhoạng rồi. Tôi nghe tiếng giày cậu ta.", en: "It was getting dark. I heard his shoes." },
    ],
    wrong: WRONG5.trail,
    hints: [
      hint("Đầu nào là cuối đường đi?", "Which end is last?"),
      hint("So bùn bắn và bước chân với hướng đi hắn đã thề trước toà.", "Compare spray and stride to the sworn direction."),
      hint("Bùn gót ngoài bắn ra nằm dưới bàn chân phía trong.", "Mud from the outer heel lies under the inner foot."),
    ],
  },
  {
    lines: [
      { who: "seo", to: "girard", vi: "Dấu tay đó của tôi.", en: "That thumbprint's mine." },
      { who: "seo", to: "girard", vi: "Cậu ta đi giày da đế đinh. Dẫm bùn kêu lạo xạo. Có ai mớm lời cho tôi đâu.", en: "He wore hobnailed leather shoes. They crunched in the mud. Nobody told me what to say.", lie: true },
    ],
    answer: ["statements", "footprints", "c4seo"],
    then: [{ ask: ASK5, label: UI.pointOut, form: () => tapForm(["c5sketch", "c5prints", "c4seo"], [["margin"], ["inner", "sole", "outer", "soleb"], ["hob"]], ["outline", "outline2", "crunch", "thumb", "heel1", "heel2", "heel1b", "heel2b"], WRONG5.nails) }],
    solve: [
      { who: "dong", to: "seo", pose: "point", show: [{ sheet: "c5sketch" }, { sheet: "c4seo" }], vi: "Cao su trơn. “giày đế đinh?” chỉ là lời đoán trong một tập hồ sơ chưa công bố. Lúc viết lời khai cho anh, ai bỏ mất dấu hỏi vậy?", en: "Smooth rubber. “Hobnailed?” was a guess in an unpublished file. Who took away the question mark when they wrote your statement?" },
      { who: "seo", to: "dong", pose: "shaken", vi: "Tôi có biết chữ đâu. Năm chục đồng để lăn ngón tay vô đó. Một tay trung gian ở Chợ Lớn. Lục Tam.", en: "I can't read. Fifty đồng to put my thumb there. A middleman in Chợ Lớn. Lục Tam." },
      { who: "girard", to: "seo", vi: "Ai viết?", en: "Who wrote it?" },
      { who: "seo", to: "girard", vi: "Tôi chỉ gặp có Lục Tam.", en: "I only ever met Lục Tam." },
      { who: "bertrand", vi: "Giữ nhân chứng lại về tội khai gian.", en: "Hold the witness for perjury." },
    ],
    wrong: WRONG5.nails,
    hints: [
      hint("Còn ai lầm như vậy?", "Who else made that mistake?"),
      hint("Nhìn ra ngoài đường viền đế giày và bên cạnh dấu tay.", "Look outside the drawn soles and beside the thumb."),
      hint("Câu hỏi bằng bút chì thành lời quả quyết trong tờ khai.", "A question in pencil turns into a certainty in the deposition."),
    ],
  },
];

const POINTS5_LAI = [
  {
    lines: [
      { who: "lai", to: "girard", vi: "Lúc ông đại uý tới đã có cậu ở đó.", en: "He was there when the captain came." },
      { who: "lai", to: "girard", vi: "Bảy giờ con nghe tiếng ho.", en: "I heard a cough at seven." },
      { who: "lai", to: "girard", vi: "Lúc người ta đi, còn mình con với ông chủ, con cứ đứng đó. Con không đụng tới cái gì hết. Con không lấy gì đi hết.", en: "When they left me with him I just stood there. I touched nothing. I took nothing away.", lie: true },
    ],
    answer: ["autopsy", "statements"],
    then: [{ ask: ASK5, label: UI.pointOut, form: () => tapForm(["c4autopsy", "c5lai"], [["card"], ["alone"], ["apron"]], ["left", "entry5"], WRONG5.took) }],
    solve: [
      { who: "dong", to: "lai", vi: "Dưới móng tay cha tôi có một góc bìa. Có một phút chỉ mình Lài ở đó với cha tôi. Tới sáng hôm sau, cần cả hai tay ôm đồ vải mà Lài vẫn để một tay ở đây. Lài lấy cái gì?", en: "A corner under his nail. You had him to yourself for a minute. Even the next morning, when you needed both hands for the linen, you kept one here. What did you take?" },
      { who: "lai", to: "dong", vi: "Con sợ cậu chôn luôn theo ông chủ.", en: "I was afraid you'd put him in the ground with it." },
      { who: "narr", swap: "book", vi: "Cô mở một cuốn kinh nhỏ.", en: "She opens a little prayer book." },
      { who: "lai", to: "dong", vi: "Cậu đi rồi con mới lấy trong túi áo ra.", en: "I took it out of my pocket when you went away." },
    ],
    wrong: WRONG5.took,
    hints: [
      hint("Một tay có thể lấy đi cái gì?", "What could come away in one hand?"),
      hint("Đọc những chi tiết nhỏ bác sĩ ghi, rồi lời khai chung và lời ghi về Lài ở biệt thự.", "Read the doctor's small findings, then the joint account and the note made of her at the villa."),
      hint("Bìa mỏng rách ngay ngón cái. Hỏi xem trong phút đó cô bỏ túi cái gì.", "Thin card tore at the thumb. Ask what she pocketed in that minute."),
    ],
  },
];

const POINTS5_QUAY = [
  {
    lines: [
      { who: "thimnam", to: "girard", vi: "Sổ chi tiêu trong nhà tụi tôi gởi lên văn phòng hãng.", en: "We send the household book to the office." },
      { who: "girard", to: "dong", vi: "Sau cây dù ấy thì tay ai mà chẳng được. Anh không thể nói rõ người nào, ở đâu, lúc mấy giờ.", en: "Behind that umbrella it could be any hand. You can't put a name, a place and an hour to it.", lie: true },
    ],
    answer: ["c4notebook", "c4print", "c3manifest", "statements"],
    then: [{ ask: { who: "bertrand", vi: "Chùm chìa trên tấm ảnh của toà là của ai? Chỉ rõ cách anh xét.", en: "Whose set is on the court print? Show how you read it." }, form: () => ringForm() }],
    solve: [
      { who: "dong", to: "khiem", pose: "point", flag: "ringSolved", show: [{ sheet: "c5tracing" }], vi: "Đọc chữ trên tường sau lưng họ đi. Giờ lật ngược cả tấm lại. Từ chìa dài, vuông, bầu dục, tam giác, tròn. Hồi ăn sáng tôi thấy chính chùm này. Ông Khiêm, có ai mượn chìa khoá của ông không?", en: "Read the wall behind them. Now turn the whole thing over. From the long key, square, oval, triangle, round. I saw that very ring at breakfast. Mr Khiêm, did you lend it to anyone?" },
      { who: "khiem", to: "dong", vi: "Không ai mượn hết. Tôi đi giao một gói đồ của hãng.", en: "Nobody borrows them. I was delivering a company parcel." },
    ],
    wrong: WRONG5.ring,
    hints: [
      hint("Xét cả tấm ảnh trước khi tin bên trái bên phải.", "Check the whole print before trusting left and right."),
      hint("So nhà kho với hình ở bến. Xem vòng chìa quay mặt nào ra.", "Compare the shed with the quay view. Check which face of the ring is showing."),
      hint("Lật ảnh toà một lần. Từ chìa dài lần theo bốn đầu chìa ngắn theo chiều kim đồng hồ trong cả ba hình.", "Reverse the court print once. Start at the long key and follow the four short bows clockwise in all three views."),
    ],
  },
  {
    lines: [
      { who: "thimnam", to: "girard", vi: "Lúc tôi về cửa bếp mở.", en: "I found the kitchen door open." },
      { who: "khiem", to: "dong", vi: "Tôi đem sổ chi tiêu trong nhà xuống. Để kiểm sổ như thường lệ thôi.", en: "I took the household accounts down. Just the usual check.", lie: true },
    ],
    answer: ["c4print", "c2ledger", "statements"],
    then: [{ ask: ASK5, label: UI.pointOut, form: () => tapForm(["c5capprint", "c5caps", "c5kitchen"], [["pcap"], ["rcap"], ["month"]], ["pcloth", "cloth", "stores5", "back5"], WRONG5.accounts) }],
    solve: [
      { who: "dong", to: "khiem", show: [{ sheet: "c5capprint" }, { sheet: "c5caps" }], vi: "Cuối tháng mới kiểm sổ. Cuốn này là cuốn đưa tới quán cà phê. Tới miếng đồng cũng móp vô đúng chỗ đó.", en: "The check is at month's end. This is the book that came to the café. Even the brass is folded in the same place." },
      { who: "khiem", to: "dong", vi: "Lúc người ta đưa tôi thì gói kín rồi. Dọc đường giấy tuột ra.", en: "It was wrapped when they gave it to me. The paper came loose." },
    ],
    wrong: WRONG5.accounts,
    hints: [
      hint("Kiểm tra cả món đồ lẫn lệ thường.", "Test the object and the custom."),
      hint("So hai góc bên phải sau khi chỉnh chiều ảnh rồi đọc lời khai dưới bếp.", "Compare the right corners after orienting the print and read the kitchen interview."),
      hint("Miếng đồng khớp sổ nợ. Ngày mười bốn chưa phải cuối tháng.", "The cap fits the debt ledger. The fourteenth isn't month's end."),
    ],
  },
  {
    before: SCRIPT5.recallGuide,
    recall: () => recallForm(),
    lines: [
      { who: "khiem", to: "dong", vi: "Bảy giờ kém mười tôi ở trong phòng để đồ ăn. Tôi tỉa hết bấc đèn ngoài sảnh ở đó trước khi con Lài châm đèn.", en: "At ten to seven I was in the pantry. I trimmed every hall wick there before Lài lit them.", lie: true },
    ],
    answer: ["statements", "watch"],
    then: [{ ask: ASK5, label: UI.pointOut, form: () => tapForm(["c5lamps", "c5watch"], [["crust"], ["wait"], ["short", "short2"]], ["pantry", "smoke", "trim", "lamplit", "long50"], WRONG5.wicks) }],
    solve: [
      { who: "dong", to: "khiem", vi: "Có tỉa chút nào đâu. Bảy giờ kém mười thím bếp đi mua nước đá. Chẳng ai làm chứng được cho Khiêm. Cho Lài cũng vậy. Cho tôi cũng vậy.", en: "Nothing cut off. At ten to seven the cook was buying ice. Nobody could speak for you. Or Lài. Or me." },
      { who: "khiem", to: "dong", vi: "Tôi ngồi đó trong tối. Bỏ bê công việc.", en: "I sat there in the dark. I let the work go." },
    ],
    wrong: WRONG5.wicks,
    hints: [
      hint("Việc nào kiểm tra được?", "Which work could be checked?"),
      hint("Đọc lời người châm đèn hoặc gọi cô lại. Đặt điều cô thấy cạnh mốc ngã.", "Read or recall the lamp lighter. Set what she saw beside the fall."),
      hint("Cục than cũ vẫn còn. Lúc 6:50 chỉ thím bếp có nhân chứng.", "The old crust was still there. At 6:50 only the cook had a witness."),
    ],
  },
];

const POINTS5_GARDEN = [
  {
    lines: [
      { who: "khiem", to: "girard", vi: "Bảy giờ lẻ năm tôi ở dưới bếp.", en: "At five past I was in the kitchen." },
      { who: "girard", to: "dong", vi: "Thím bếp dọn trà có những gì thì trên bàn giấy trong hình cảnh sát vẽ có đủ cả.", en: "Everything the cook put out for tea is on that desk in the police drawing.", lie: true },
    ],
    answer: ["statements", "tea"],
    then: [{ ask: { who: "bertrand", vi: "Thiếu món gì?", en: "What is missing?" }, form: () => absentForm() }],
    solve: [
      { who: "dong", to: "girard", pose: "point", vi: "Chén có đây. Khay cũng có. Cái khăn lót dưới chén đâu rồi?", en: "The cup is there. So is the tray. Where's the cloth that went under it?" },
      { who: "girard", to: "dong", vi: "Một món đồ đem giặt. Anh định bắt đầu tìm từ đâu đây?", en: "A piece of washing. Where would you even begin?" },
    ],
    wrong: WRONG5.desk,
    hints: [
      hint("Dọn lại khay theo thứ tự.", "Rebuild the tray in order."),
      hint("Nhìn bàn giấy, đọc câu đầu thím bếp khai.", "Read the cook's first sentence over the desk."),
      hint("Trước khi đặt chén lên đã đặt gì?", "What went on before the cup?"),
    ],
  },
  {
    lines: [
      { who: "khiem", to: "girard", vi: "Tôi có phụ phá cửa.", en: "I helped break the door." },
      { who: "girard", to: "dong", vi: "Muốn tìm thì không đâu bằng cái lò dưới bếp.", en: "There's no better place to look than the kitchen stove.", lie: true },
    ],
    answer: ["statements", "footprints"],
    then: [{ ask: { who: "bertrand", vi: "Vậy theo anh thì tìm ở đâu?", en: "Then where would you have us look?" }, form: () => digForm() }],
    solve: [
      { who: "dong", to: "bertrand", vi: "Gờ gạch đưa người đó về bậc thềm bếp, mà từ bậc thềm, lối gạch chạy ngang giếng. Có người xê nắp giếng rồi kéo vật gì nặng qua miệng giếng. Tôi sẽ cho người xuống.", en: "The ledge brings him back to the kitchen step, and from that step the bricks run past the well. Someone shifted that cover and dragged something heavy over the lip. I'd send a man down." },
      { who: "bertrand", vi: "Đại uý Vasseur. Toà tạm nghỉ.", en: "Captain Vasseur. We'll recess." },
    ],
    wrong: WRONG5.dig,
    hints: [
      hint("Tìm dấu xê dịch trên đường về.", "Find a disturbance on the return."),
      hint("Theo lối lát gạch, xem các hình ngoài vườn.", "Follow the brick path and read the garden views."),
      hint("Chỗ nào có thứ bị dời rồi có vết trầy phía trong?", "What was moved, then scraped on the inside?"),
    ],
  },
  {
    before: () => ch5Bundle(),
    lines: [
      { who: "khiem", to: "dong", vi: "Tôi trao trà cho ông chủ ở cửa. Cái khăn đó chưa hề đụng cuốn sổ tôi đem đi. Dấu chân đó có khi của con ở. Tôi đâu có từ vườn đi ngược về.", en: "I gave him the tea at the door. That cloth never touched the book I carried. Those could be the maid's tracks. I never walked back from the garden.", lie: true },
    ],
    answer: ["c5cloth", "c2ledger", "c4print", "footprints", "c5shoes", "statements"],
    then: [
      { ask: ASK5, label: UI.pointOut, form: () => tapForm(["c5cloth", "c5under"], [["angle", "angle2", "deep5", "shallow5"], ["stitch", "thread"], ["deep"]], ["crosses", "shallow"], WRONG5.stitch) },
      { ask: { who: "bertrand", vi: "Còn đôi giày?", en: "And the shoes?" }, form: () => heelForm() },
      { ask: { who: "bertrand", vi: "Ai khớp dấu trở về và có thể đã đặt chìa? Chỉ thứ tự trên sàn.", en: "Who fits the return and could have left the key? Show the order on the floor." }, form: () => accuseForm() },
    ],
    solve: [
      { who: "dong", to: "khiem", pose: "point", show: [{ sheet: "c5cloth" }, { sheet: "c5under" }], vi: "Nửa mũi chỉ dưới giếng. Nửa kia dưới miếng đồng trên cuốn sổ ông mang ra bến. Giày ông trên đường về. Rồi khi cửa đổ, có người theo cửa vào đặt chìa lên trên mảnh gỗ gãy. Ông bưng khay đó vô tới đâu?", en: "Half the stitch in the well. Half under the brass on the book you took to the river. Your shoes on the way back. And when the door went down, somebody who came in with it laid the key on the broken wood. How far did you take that tray?" },
    ],
    wrong: WRONG5.all,
    hints: [
      hint("Món gì rời bàn hai lần, một lần in trên khăn, một lần trong tay người?", "What left the desk twice, once on the cloth and once in a man's hand?"),
      hint("So mũi chỉ đứt với hai vết móp trên đồng rồi thử áp các gót phải lên dấu về.", "Compare the broken stitch with the two bites in the brass, then try the right heels over the return."),
      hint("Theo vòng chìa đã chỉnh chiều về tới người bưng trà. Gót ông khớp. Từ lúc cửa cào sàn tới khi tôi suýt đá trúng chìa, ai ở trong phòng?", "Follow the corrected ring back to the tea bearer. His heel fits. Who was inside between the door cutting the floor and me nearly kicking the key?"),
    ],
  },
];
