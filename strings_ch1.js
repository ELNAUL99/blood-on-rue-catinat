// Chapter 1 — "Death in a Locked Room": all player-facing text, Vietnamese and English.
// Lines follow game-script-full(.vi).md §1.1–1.10; edit wording here only.
Object.assign(UI, {
  chapter1: { vi: "Chương 1", en: "Chapter 1" },
  chapter1Title: { vi: "Cái chết trong phòng khoá kín", en: "Death in a Locked Room" },
  playCh1: { vi: "Chương 1", en: "Chapter 1" },
  continueCh1: { vi: "Sang Chương 1", en: "On to Chapter 1" },
  toCorridor: { vi: "Hành lang bếp", en: "Kitchen corridor" },
  toParlour: { vi: "Phòng khách", en: "Parlour" },
  toGarden: { vi: "Vườn sau", en: "Back garden" },
  toKitchen: { vi: "Nhà bếp", en: "Kitchen" },
  toLedger: { vi: "Xem cuốn sổ", en: "Look at the book" },
  lookDesk: { vi: "Xem mặt bàn", en: "Look over the desk" },
  lookFloor: { vi: "Xem sàn gần cửa", en: "Look at the floor by the door" },
  lookDoor: { vi: "Xem cánh cửa", en: "Examine the door itself" },
  lookWindow: { vi: "Xem cửa sổ", en: "Look at the window" },
  lookPrints: { vi: "Xem dấu chân", en: "Look at the footprints" },
  lookWell: { vi: "Xem giếng", en: "Look at the well" },
  tryLock: { vi: "Thử chìa từ phía trong", en: "Try the key from inside" },
  liftCatch: { vi: "Nhấc chốt, vỗ khung cửa", en: "Lift the catch and jar the frame" },
  turnLeaf: { vi: "Lật tờ", en: "Turn the leaf" },
  stepBack: { vi: "Lùi lại", en: "Step back" },
  leaveAnyway: { vi: "Cứ rời phòng", en: "Leave anyway" },
  badRetryStudy: { vi: "Quay lại xem phòng làm việc", en: "Go back and search the study" },
  leaveStudy: { vi: "Rời phòng làm việc", en: "Leave the study" },
  reconstruct: { vi: "Dựng lại hiện trường", en: "Reconstruct the evening" },
  interrogation: { vi: "Thẩm vấn — Bót Catinat", en: "Interrogation — Bót Catinat" },
  testimonyCh1: { vi: "Đối chất", en: "Cross-examination" },
  pickMany: { vi: "Bấm để đánh dấu ✓, bấm lại để bỏ. Có thể đưa ra nhiều món.", en: "Click to tick, click again to untick. You may show several." },
  picked: { vi: "Đang đưa ra", en: "Showing" },
  readFile: { vi: "Đọc hồ sơ", en: "Read the file" },
  savedViews: { vi: "Đã lưu hình vào hồ sơ: ", en: "Pictures filed with: " },
  askLamp: { vi: "Hỏi thêm về chuyện châm đèn", en: "Press her about lighting the lamps" },
  letHerBe: { vi: "Để em làm việc", en: "Let her get on" },
  boardTitle: { vi: "Năm mươi phút: 6:30 – 7:20", en: "Fifty minutes: 6:30 – 7:20" },
  rowSelf: { vi: "Đương sự tự khai", en: "What they claim" },
  rowSeen: { vi: "Người khác trông thấy", en: "What someone else saw" },
  boardMargin: { vi: "Bên lề — 6:20: cãi nhau trong bữa cơm, Đông ra cổng.", en: "Margin — 6:20: the quarrel at dinner; Đông leaves by the gate." },
  boardPick: { vi: "Chọn một lời khai ở dưới.", en: "Pick a statement from below." },
  boardStart: { vi: "Bấm mốc giờ trên đúng hàng.", en: "Click its time on the right row." },
  boardEnd: { vi: "Bấm mốc giờ kết thúc.", en: "Now click the time it ends." },
  boardPlaced: { vi: "1. Xếp các lời khai lên bảng", en: "1. Put the statements on the board" },
  boardFall: { vi: "2. Cha ngã lúc mấy giờ? Xem chiếc đồng hồ vỡ trong Hồ sơ, rồi bấm cột giờ đó.", en: "2. When did Father fall? Check the broken watch in the Case File, then click that time's column." },
  boardTurn: { vi: "3. Bấm lật những thẻ chứng minh được một người ở đâu đúng lúc đó (lời tự khai không tính), rồi bấm Xong.", en: "3. Click the cards that prove where someone was right then (their own word doesn't count), then Done." },
  boardDone: { vi: "Xong", en: "Done" },
  endCh1Kicker: { vi: "Hết Chương 1", en: "End of Chapter 1" },
  nextChapter2: { vi: "Chương 2 — Sóng gió Chợ Lớn", en: "Chapter 2 — Trouble in Chợ Lớn" },
});

Object.assign(NAMES, {
  vasseur: { vi: "Đại uý Vasseur", en: "Captain Vasseur" },
  father: { vi: "Cha", en: "Father" },
  khiem: { vi: "Ông Khiêm", en: "Khiêm" },
  lai: { vi: "Lài", en: "Lài" },
  thimnam: { vi: "Thím Năm", en: "Thím Năm" },
  tu: { vi: "Chú Tư", en: "Uncle Tư" },
});

Object.assign(EVIDENCE, {
  watch: {
    img: "ev_watch.jpg",
    name: { vi: "Đồng hồ quả quýt", en: "Pocket watch" },
    desc: { vi: "Của cha. Mặt kính vỡ, kim phút cong và lỏng chân. Đồng hồ chỉ bảy giờ lẻ năm. Vasseur giữ bản gốc trong hộp vật chứng.", en: "Father's. Glass broken, the minute hand bent and loose. It reads five past seven. Vasseur keeps the original in its evidence box." },
  },
  letter: {
    img: "ev_letter.jpg",
    name: { vi: "Thư tống tiền", en: "Blackmail letter" },
    desc: { vi: "Đã bóc, nằm trên bàn giấy. Viết tay: “Tiền hay mạng.” Dấu xi đỏ, giấy dó in nổi, thoang thoảng mùi nhang.", en: "Opened, lying on the desk. Handwritten: “Your money or your life.” Red wax seal, embossed bark paper, a faint smell of incense." },
  },
  studykey: {
    img: "ev_key2.jpg",
    name: { vi: "Chìa phòng làm việc", en: "Study key" },
    desc: { vi: "Chìa của cha, chiếc duy nhất từ khi thay ổ khoá. Nằm phía trong, cách ngưỡng cửa chính chừng một mét, ngay sát cuối một vệt trầy mới trên ván sàn.", en: "Father's key, the only one since the lock was changed. About a metre inside the main door, beside the end of a fresh mark on the boards." },
    views: () => (state.flags.lockTested ? ["ev_keyhole_empty.jpg", "ev_keyhole_key.jpg"] : []),
  },
  scratch: {
    img: "ev_scratch.jpg",
    name: { vi: "Vệt trầy trên sàn", en: "Scratch on the floor" },
    desc: { vi: "Một vệt mới trên ván sàn gần cửa chính. Nhìn từ trên xuống thì cong.", en: "A fresh mark in the boards by the main door. Seen from above, it curves." },
    views: () => [
      ...(state.flags.hingeSeen ? ["ev_hinge.jpg"] : []),
      ...(state.flags.cornerSeen ? ["ev_corner.jpg"] : []),
      ...(state.flags.boltSeen ? ["ev_bolt.jpg"] : []),
    ],
  },
  splinter: {
    img: "ev_splinter.jpg",
    name: { vi: "Mảnh gỗ", en: "Splinter" },
    desc: { vi: "Một dăm gỗ màu sáng trên sàn, cạnh chìa khoá. Cạnh gãy khớp với chỗ vừa toạc trên khung cửa.", en: "A sliver of pale wood on the floor by the key. Its broken edge fits the fresh break in the frame." },
  },
  window: {
    img: "ev_window.jpg",
    name: { vi: "Cửa sổ phòng làm việc", en: "Study window" },
    desc: { vi: "Đóng kín, chốt đã sập. Nhấc chốt lỏng lên rồi vỗ vào khung thì chốt rơi vào ngàm. Sau cánh kính có một cánh cửa chớp mở ra ngoài, lá chớp cố định, cách nhau một ngón tay.", en: "Shut, latch down. Lift the loose catch and jar the frame and it drops into its slot. Behind the sash, one outward-opening louvred shutter; its fixed slats are a finger apart." },
  },
  web: {
    img: "ev_web.jpg",
    name: { vi: "Mạng nhện", en: "Spider web" },
    desc: { vi: "Tơ giăng liền từ mép cánh cửa chớp bên không có bản lề sang khung cố định. Giữa mạng có một cánh hoa giấy khô, bản vẽ lúc 19:40 cũng có. Lài: “Hồi chưa dọn cơm, con tính quơ chổi quét đi. Thấy nó giăng khéo quá, con lại thôi.”", en: "Unbroken threads cross from the free edge of the shutter to the fixed frame. A dry bougainvillea petal hangs in the middle, also in the police sketch of 7:40. Lài: “I went to brush it off before supper. Then I saw what a pretty thing she'd spun and left it.”" },
  },
  tea: {
    img: "ev_tea.jpg",
    name: { vi: "Chén trà", en: "Tea cup" },
    desc: { vi: "Khay trà của nhà bếp nằm trên bàn giấy của cha. Trà đổ gần mép bàn, chén đặt thẳng trên khay, không lót gì.", en: "The kitchen's tea tray is on Father's desk. Tea spilled near the edge; the cup stands on the bare tray." },
  },
  footprints: {
    img: "ev_footprints.jpg",
    name: { vi: "Dấu chân dưới mái hiên", en: "Footprints under the eaves" },
    desc: { vi: "Ngay dưới cửa sổ phòng làm việc, mưa không tạt tới, còn nguyên như bản vẽ của cảnh sát. Một dãy từ chân tường ra lối gạch, không có dấu đi ngược lại. Mũi giày hướng ra lối gạch, bước rất ngắn, gót lún sâu, mũi lún cạn, đế cao su trơn. Bùn bắn ra sau từng gót. Trên gờ gạch ở chân tường có vài vệt bùn, càng về phía bếp càng mờ.", en: "Right below the study window, sheltered from the rain, as in the police sketch. One line from the wall to the brick path, none the other way. Toes towards the path, very short strides, deep heels, shallow toes, smooth rubber soles. Mud kicked back behind each heel. On the ledge at the foot of the wall, smears of mud, fainter towards the kitchen." },
  },
  scrap: {
    img: "ev_scrap.jpg",
    name: { vi: "Mẩu giấy cháy", en: "Burnt scrap" },
    desc: { vi: "Trong gạt tàn, còn đọc được: “Kính gửi ông Th…”, “…xin chịu trọn trách nhiệm…”, “…ghe B.N.…”", en: "In the ashtray, still legible: “Dear Mr Th…”, “…accept full responsibility…”, “…barge B.N.…”" },
  },
  autopsy: {
    img: "ev_autopsy.jpg",
    name: { vi: "Biên bản khám nghiệm sơ bộ", en: "Preliminary autopsy report" },
    desc: {
      vi: "Bác sĩ của cảnh sát, 20:00. Chết trong khoảng 18:30–19:30. Cơm tối gần như chưa tiêu. Một góc bìa mỏng dưới móng tay cái bên phải. Một vết thương chí mạng ở thái dương khớp với góc bàn giấy. Thi thể nằm nghiêng bên trái. Đồng hồ trong túi gi-lê bên trái, miểng kính găm vào vải lót, kim phút cong và lỏng. Chết ngay tại chỗ. Thợ đồng hồ: vỏ móp, máy kẹt ngay lúc va đập, bánh răng kim giờ vẫn ăn khớp, kim phút lỏng, xoay tự do.",
      en: "Police doctor, 8 p.m. Estimated death 6:30–7:30. Dinner barely digested. A corner of thin card under the right thumbnail. One fatal wound at the temple, matching the desk corner. Body on its left side. Watch in the left waistcoat pocket, broken glass embedded in the lining, minute hand bent and loose. Death immediate. Watchmaker: crushed case, movement jammed on impact, hour wheel still engaged, loose minute hand turns freely.",
    },
  },
  statements: {
    img: "ev_statements.jpg",
    name: { vi: "Hồ sơ lời khai", en: "Police statement file" },
    desc: { vi: "Lời khai của Lài, Khiêm, Thím Năm, thằng bé giao nước đá, lời khai chung và phụ lục của cảnh sát.", en: "Statements by Lài, Khiêm, Thím Năm and the ice boy, their joint account, and the police appendix." },
    views: () => (state.flags.wellSeen ? ["ev_well.jpg"] : []),
    read: true,
  },
  bail: {
    img: "ev_bail.jpg",
    name: { vi: "Giấy bảo lãnh do Chú Tư ký", en: "Bail paper signed by Uncle Tư" },
    desc: {
      vi: "Bản than. Chú Tư tự tay điền cả tờ: họ tên Đông Lâm, đại lộ Gaudot, Chợ Lớn, chú ruột, tài sản thế chân Kho hàng công ty, số tiền viết bằng chữ, ngày 15/9. Chú ký, thư ký Bót ký xác nhận và giữ bản chính.",
      en: "The carbon. Uncle Tư filled in the whole form in his own hand: Đông Lâm, boulevard Gaudot, Chợ Lớn, uncle, security Kho hàng công ty (the firm's godown), the sum written out in words, 15/9. He signed; the Bót clerk countersigned and filed the original.",
    },
  },
  envelope: {
    img: "ev_envelope.jpg",
    name: { vi: "Phong bì rỗng", en: "Empty envelope" },
    desc: { vi: "Dấu bưu điện Thủ Dầu Một ngày 11/9, gửi cho cha, người gửi “L.” Góc dưới bên trái có số 57 viết nhỏ, khoanh tròn bằng mực. Bên trong không còn gì.", en: "Thủ Dầu Một postmark, 11 Sept. Addressed to Father, sender “L.” A small circled 57 in ink at the lower left corner. Nothing inside." },
  },
});

// The police statement file, readable in full (case file → "Read the file"). The interviews taken at
// the villa are added as they happen.
const STATEMENT_FILE = [
  { h: { vi: "LÀI", en: "LÀI" }, p: [{ vi: "“Sáu giờ rưỡi con thấy ông chủ lên dây đồng hồ, lấy giờ theo đồng hồ phòng khách. Ông vô phòng khoá cửa lại. Từ đó tới bảy giờ con dọn mấy phòng ngủ. Đồng hồ điểm bảy tiếng, con nghe ông ho. Lúc đó con đang châm đèn.”", en: "“At half past six I saw the master wind his watch and set it by the parlour clock. He locked himself in. I did the bedrooms from then till seven. I heard him cough as the clock struck seven. I was lighting the lamps.”" }] },
  { h: { vi: "KHIÊM", en: "KHIÊM" }, p: [{ vi: "“Bảy giờ kém mười lăm. Tôi bưng trà tới cửa ngách. Ông chủ đỡ lấy khay, tôi nghe tiếng ông cài then. Từ đó tới bảy giờ lẻ năm tôi ở trong phòng để đồ ăn. Tôi tỉa bấc mấy cây đèn ngoài sảnh rồi cất đồ nghề.”", en: "“A quarter to seven. I took tea to the side door. The master took it and I heard him slide the bolt. From then till five past I was in the pantry. I trimmed the hall-lamp wicks and put my tools away.”" }] },
  { h: { vi: "THÍM NĂM", en: "THÍM NĂM" }, p: [{ vi: "“Sáu giờ ba mươi lăm tôi lót khăn lên khay, đặt chén lên rồi để khay trà trên bàn ngoài hành lang. Tôi đi mua nước đá. Lúc về, đồng hồ bếp chỉ bảy giờ lẻ năm. Khay trà đã có người bưng đi. Ông Khiêm ngồi sẵn dưới bếp. Từ đó tới lúc lên phụ con Lài, hai chúng tôi ở chung một chỗ.”", en: "“At six thirty-five I laid a cloth on the tray, set out the cup and left the tea on the corridor table. I went for ice. Five past seven by the kitchen clock when I got back. No tray. Mr Khiêm was sitting in the kitchen. We were together till we went to help Lài.”" }] },
  { h: { vi: "THẰNG BÉ GIAO NƯỚC ĐÁ", en: "THE ICE BOY" }, p: [{ vi: "“Thím đứng đợi với con từ bảy giờ kém hai mươi tới khi chặt được một cục đá. Bảy giờ tụi con mới đi. Con xách đá theo thím về nhà. Lúc con đặt xuống là bảy giờ lẻ năm. Cửa bếp mở toang.”", en: "“She waited with me from twenty to seven till we got a block cut. We left at seven. I carried it home with her. Five past when I put it down. The kitchen door stood wide open.”" }] },
  { h: { vi: "LÀI (tiếp)", en: "LÀI (continued)" }, p: [{ vi: "“Bảy giờ mười hai, ông Tư gọi dây nói. Con gõ cửa. Cửa khoá rồi. Con quỳ xuống dòm qua lỗ khoá, thấy cây đèn với lưng ghế ông ngồi. Con gọi vọng xuống hành lang rồi đứng luôn ở cửa.”", en: "“Mr Tư rang at twelve past. I knocked. The door was locked. I knelt at the keyhole. I could see the lamp and the back of his chair. I called down the passage and stayed by the door.”" }] },
  {
    h: { vi: "LỜI KHAI CHUNG", en: "JOINT ACCOUNT" },
    p: [
      { vi: "“Bảy giờ mười lăm, cả ba chúng tôi phá cửa vô. Cửa ngách phía bếp có cài then. Ông Khiêm đi gọi dây nói. Thím Năm đi lấy nước.”", en: "“The three of us broke in at a quarter past. The bolt on the kitchen side door was shot. Mr Khiêm went to telephone. Thím Năm fetched water.”" },
      { vi: "LÀI: “Con ở một mình với ông chừng một phút. Con không đụng tới cái gì hết. Người đầu tiên ở ngoài vô là cậu Đông, lúc bảy giờ hai mươi. Cậu chạy vô suýt đá trúng cái chìa.”", en: "LÀI: “I had a minute alone with him. I touched nothing. The first one in from outside was Master Đông, at twenty past. He nearly kicked the key coming in.”" },
      { vi: "THÍM NĂM: “Lúc đó tôi về tới rồi. Tôi thấy chân cậu sượt qua sát bên.”", en: "THÍM NĂM: “I was back by then. I saw his foot miss it.”" },
    ],
  },
  {
    h: { vi: "PHỤ LỤC", en: "APPENDIX" },
    p: [
      { vi: "Sơ đồ từ vườn vào sảnh; bản vẽ phòng làm việc và cửa sổ lúc 19:40, trước khi cảnh sát xê dịch đồ đạc.", en: "Ground plan from the garden to the hall; study and window sketches at 7:40, before anything was moved by police." },
      { vi: "Giấy tờ cháy thu được trên bàn: một mẩu, “Kính gửi ông Th…”.", en: "Burnt writing recovered from the desk: one scrap, “Dear Mr Th…”." },
      { vi: "Dấu chân dưới cửa sổ phòng làm việc, vẽ đúng tỉ lệ lúc 20:15. Đường viền trơn, bằng cỡ thật. Bên lề, bút chì: “giày đế đinh?”", en: "Footprints under the study window, drawn to scale at 8:15. Smooth outlines, actual size. In the margin, in pencil: “hobnailed?”" },
      { vi: "Đế giày của Đông lúc được đưa vào Bót: đế da.", en: "Intake sketch of Đông's shoes: leather soles." },
    ],
  },
  { who: "khiem", h: { vi: "KHIÊM — hỏi tại biệt thự", en: "KHIÊM — at the villa" }, p: [{ vi: "“Bảy giờ kém mười lăm tôi bưng trà. Rồi vô phòng để đồ ăn. Tôi tỉa bấc đèn rồi cất kéo. Lúc tôi ngồi xuống là bảy giờ lẻ năm.”", en: "“Tea at a quarter to seven. Then the pantry. I trimmed the wicks and put the shears away. Five past when I sat down.”" }] },
  { who: "lai", h: { vi: "LÀI — hỏi tại biệt thự", en: "LÀI — at the villa" }, p: [{ vi: "“Từ hồi ông chủ cho thay ổ khoá, có một chìa hà. Vô phòng là ông cứ để chìa cắm trong ổ phía trong. Bảy giờ con đang châm đèn ngoài sảnh. Con nghe tiếng ho đó. Con đâu có thấy ông.”", en: "“Only one key since he had the lock changed. He'd leave it in the lock inside. At seven I was lighting the hall lamps. I heard that cough. I didn't see him.”" }, { vi: "“Lúc người ta đi kêu cứu, con cứ đứng đó. Con không đụng tới cái gì hết.”", en: "“When they went for help I just stood there. I touched nothing.”" }, { flag: "lampPressed", vi: "“Hồi bảy giờ khói lên dữ lắm. Có ai tỉa bấc đâu. Đầu bấc cây nào cũng còn nguyên cục than đen đóng từ hồi trước.”", en: "“Smoked something awful at seven. Nobody had trimmed those wicks. The old black crust was still on every one.”" }] },
  { who: "thimnam", h: { vi: "THÍM NĂM — hỏi tại biệt thự", en: "THÍM NĂM — at the villa" }, p: [{ vi: "“Chiều nào thím cũng lấy giờ cho đồng hồ bếp theo đồng hồ trên phòng khách. Dọn khay ra là thím đi mua nước đá liền. Thím để cửa bếp mở cho thằng nhỏ vô. Thím với nó về tới thì ông Khiêm ngồi đó rồi. Thím với ổng đang đập nước đá thì con Lài kêu.”", en: "“I set the kitchen clock by the parlour clock every afternoon. I went straight out for the ice after I set out the tray. I left the kitchen door open for the boy. When we got back Mr Khiêm was sitting there. We were chipping the ice when Lài called.”" }] },
  { who: "tu", h: { vi: "CHÚ TƯ — hỏi tại biệt thự", en: "UNCLE TƯ — at the villa" }, p: [{ vi: "“Mấy tuần nay cha mày lo lắm. Cứ nhắc ‘sổ sách’. Có lần còn chửi ‘lũ chó Mật thám’. Tối qua tao ở Chợ Lớn.”", en: "“My brother had been worried for weeks. Kept saying ‘the books’. Once he cursed ‘those Sûreté dogs’. I was in Chợ Lớn last night.”" }] },
];

// 1.8 — the cards for the evening board. `row`: what the person claims, or what somebody else saw.
// from/to are times on the board; `src` is the statement a wrong placement opens again.
const BOARD_TIMES = ["6:30", "6:35", "6:40", "6:45", "6:50", "6:55", "7:00", "7:05", "7:10", "7:12", "7:15", "7:16", "7:20"];
const BOARD_CARDS = [
  { id: "rooms", row: "self", from: "6:30", to: "7:00", name: { vi: "Lài dọn phòng ngủ", en: "Lài does the bedrooms" }, src: [{ who: "lai", vi: "Từ đó tới bảy giờ con dọn mấy phòng ngủ.", en: "I did the bedrooms from then till seven." }] },
  { id: "entry", row: "seen", from: "7:15", name: { vi: "Ba người phá cửa", en: "The three break in" }, src: [{ who: "narr", vi: "Lời khai chung: “Bảy giờ mười lăm, cả ba chúng tôi phá cửa vô.”", en: "Joint account: “The three of us broke in at a quarter past.”" }] },
  { id: "tea", row: "self", from: "6:45", name: { vi: "Khiêm bưng trà", en: "Khiêm takes in the tea" }, src: [{ who: "khiem", vi: "Bảy giờ kém mười lăm. Tôi bưng trà tới cửa ngách.", en: "A quarter to seven. I took tea to the side door." }] },
  { id: "ice", row: "seen", from: "6:40", to: "7:05", name: { vi: "Thằng bé: thím ở cùng con", en: "Ice boy: she was with him" }, src: [{ who: "narr", vi: "Thằng bé: “Thím đứng đợi với con từ bảy giờ kém hai mươi… Bảy giờ tụi con mới đi… Lúc con đặt xuống là bảy giờ lẻ năm.”", en: "The ice boy: “She waited with me from twenty to seven… We left at seven… Five past when I put it down.”" }] },
  { id: "lamps", row: "self", from: "7:00", name: { vi: "Lài châm đèn, nghe ho", en: "Lài: lamps, and the cough" }, src: [{ who: "lai", vi: "Đồng hồ điểm bảy tiếng, con nghe ông ho. Lúc đó con đang châm đèn.", en: "I heard him cough as the clock struck seven. I was lighting the lamps." }] },
  { id: "lock", row: "seen", from: "6:30", name: { vi: "Lài: cha chỉnh giờ, khoá cửa", en: "Lài: he sets his watch, locks up" }, src: [{ who: "lai", vi: "Sáu giờ rưỡi con thấy ông chủ lên dây đồng hồ… Ông vô phòng khoá cửa lại.", en: "At half past six I saw the master wind his watch… He locked himself in." }] },
  { id: "cookout", row: "self", from: "6:35", to: "7:05", name: { vi: "Thím Năm: đi mua đá", en: "Thím Năm: out for ice" }, src: [{ who: "thimnam", vi: "Tôi đi mua nước đá. Lúc về, đồng hồ bếp chỉ bảy giờ lẻ năm.", en: "I went for ice. Five past seven by the kitchen clock when I got back." }] },
  { id: "kitchen", row: "seen", from: "7:05", to: "7:15", name: { vi: "Hai người dưới bếp", en: "The two in the kitchen" }, src: [{ who: "thimnam", vi: "Ông Khiêm ngồi sẵn dưới bếp. Từ đó tới lúc lên phụ con Lài, hai chúng tôi ở chung một chỗ.", en: "Mr Khiêm was sitting in the kitchen. We were together till we went to help Lài." }] },
  { id: "tray", row: "self", from: "6:35", name: { vi: "Thím Năm để khay trà", en: "Thím Năm sets out the tray" }, src: [{ who: "thimnam", vi: "Sáu giờ ba mươi lăm tôi lót khăn lên khay, đặt chén lên rồi để khay trà trên bàn ngoài hành lang.", en: "At six thirty-five I laid a cloth on the tray, set out the cup and left the tea on the corridor table." }] },
  { id: "dongback", row: "seen", from: "7:20", name: { vi: "Đông về", en: "Đông gets back" }, src: [{ who: "narr", vi: "Lài: “Người đầu tiên ở ngoài vô là cậu Đông, lúc bảy giờ hai mươi.” Thím Năm: “Tôi thấy chân cậu sượt qua sát bên.”", en: "Lài: “The first one in from outside was Master Đông, at twenty past.” Thím Năm: “I saw his foot miss it.”" }] },
  { id: "knock", row: "self", from: "7:12", name: { vi: "Lài gõ cửa, dòm lỗ khoá", en: "Lài knocks and looks" }, src: [{ who: "lai", vi: "Bảy giờ mười hai, ông Tư gọi dây nói. Con gõ cửa… Con quỳ xuống dòm qua lỗ khoá.", en: "Mr Tư rang at twelve past. I knocked… I knelt at the keyhole." }] },
  { id: "pantry", row: "self", from: "6:45", to: "7:05", name: { vi: "Khiêm: ở phòng để đồ ăn", en: "Khiêm: in the pantry" }, src: [{ who: "khiem", vi: "Từ đó tới bảy giờ lẻ năm tôi ở trong phòng để đồ ăn.", en: "From then till five past I was in the pantry." }] },
  { id: "alone", row: "self", from: "7:15", to: "7:16", name: { vi: "Lài ở một mình", en: "Lài alone with him" }, src: [{ who: "lai", vi: "Con ở một mình với ông chừng một phút. Con không đụng tới cái gì hết.", en: "I had a minute alone with him. I touched nothing." }] },
];

const hint = (vi, en) => [{ who: "dong", face: "thinking", vi: `(${vi})`, en: `(${en})` }];

const SCRIPT1 = {
  // 1.1 — CG, 19:40
  open: [
    { who: "narr", vi: "Chủ nhật, 14 tháng Chín 1930. 19 giờ 40. Biệt thự họ Đông.", en: "Sunday, 14 September 1930. 7:40 p.m. The Đông family villa." },
    { who: "vasseur", vi: "Không ai được động đậy! — Cậu kia. Tránh xa cái xác ra.", en: "Nobody move! — You. Step away from the body." },
    { who: "dong", face: "surprised", vi: "…Cha?", en: "…Father?" },
    { who: "vasseur", vi: "Cậu là con ông ấy? Cái cậu bỏ ngang bữa cơm đấy hả? Đứng dậy. Đi theo tôi.", en: "You're the son? The one who walked out on him at dinner? On your feet. You're coming with me." },
    { who: "khiem", vi: "Từ từ thôi, cậu Đông. Đây, vịn vai tôi.", en: "Easy, Master Đông. Here, lean on me." },
  ],
  // 1.2 — interrogation room: nothing to present yet, so each accusation is pressed
  room: [{ who: "narr", vi: "Bót Catinat. Phòng thẩm vấn. Ban đêm.", en: "Bót Catinat, Sûreté headquarters. The interrogation room. Night." }],
  roomHint: hint("Mình chưa có gì trong tay. Chỉ có thể hỏi thêm, nghe coi ông ta dựa vào đâu.", "I've got nothing in my hands. All I can do is press him and hear what he's got."),
  accusations: [
    {
      who: "vasseur", face: "stern",
      vi: "Sáu giờ hai mươi, Lài thấy cậu ra cổng trước. Bảy giờ hai mươi, cậu lại có mặt trong phòng làm việc. Suốt một tiếng đồng hồ đó, cậu làm gì? Nói tôi nghe coi.",
      en: "Lài saw you go out the front gate at twenty past six. At twenty past seven you're back in the study. Tell me about the hour in between.",
      press: [
        { who: "dong", vi: "Ai thấy tôi đi?", en: "Who saw me leave?" },
        { who: "vasseur", vi: "Con ở trong nhà cậu. Nó đứng ngay cửa sổ bếp.", en: "Your own maid. From the kitchen window." },
      ],
    },
    {
      who: "vasseur", face: "stern",
      vi: "Theo tôi, cậu lén về ngả vườn, vào bằng cửa bếp. Cha cậu cho vào rồi khoá lại. Xong chuyện, cậu trèo cửa sổ ra. Dấu giày còn ngay dưới đó, chạy ra lối gạch.",
      en: "I say you came back by the garden and the kitchen. Your father let you in and locked up again. You left by the window. Your prints are right under it, running to the brick path.",
      press: [
        { who: "dong", face: "angry", vi: "Dấu giày nào?", en: "What prints?" },
        { who: "vasseur", vi: "Dưới cửa sổ phòng làm việc. Từ đó ra tới lối lát gạch toàn là bùn. Ai trèo ra cũng phải đạp lên.", en: "Under the study window. It's all mud from there to the brick path. Anyone climbing out has to cross it." },
      ],
    },
    {
      who: "vasseur", face: "skeptical",
      vi: "Nào. Cậu với cha cậu cãi nhau chuyện gì?",
      en: "So. What did you and your father argue about?",
      press: [{ who: "dong", face: "sad", vi: "…Tôi không biết. Tôi không để cha nói hết.", en: "…I don't know. I didn't let him finish." }],
    },
  ],
  // 1.3 — the dinner, 18:00
  dinnerCard: { time: { vi: "Trước đó, 18 giờ", en: "Earlier that evening, 6 p.m." }, place: { vi: "Phòng ăn nhà họ Đông", en: "The dining room of the Đông villa" } },
  dinner: [
    { who: "father", vi: "Ngồi đi. Ăn đã. …Khiêm, đóng cửa ra hành lang lại.", en: "Sit. Eat first. …Khiêm, close the hall door." },
    { who: "khiem", vi: "Dạ, thưa ông.", en: "Yes, sir." },
    { who: "father", face: "stern", vi: "Đông. Chuyện làm ăn…—", en: "Đông. About the business…—" },
  ],
  // What Đông brings up first. Not a decision: each opening leads round to the other subject, and he
  // walks out before Father can finish either way (nothing is remembered).
  dinnerOpenings: [
    { vi: "Chuyện ông Lemaire nhắn sáng nay…", en: "About what Lemaire said this morning…" },
    { vi: "Chuyện con làm thám tử…", en: "About my being a detective…" },
  ],
  dinnerLemaire: [
    { who: "dong", face: "angry", vi: "Sáng nay ông Lemaire nhờ con nhắn cha: thoả thuận của hai người vẫn như cũ. Thoả thuận gì vậy cha?", en: "Lemaire gave me a message for you this morning. Your arrangement still stands. What arrangement, Father?" },
    { who: "father", face: "stern", vi: "…Mày gặp Lemaire? Ở đâu?", en: "…You met Lemaire? Where?" },
    { who: "dong", face: "angry", vi: "Con đang làm việc. Còn cha, cha làm việc cho Sở Mật thám từ hồi nào vậy?", en: "I was working. And you? Since when do you work for the Sûreté?" },
    { who: "father", face: "stern", vi: "Làm việc? Cái nghề đó dắt mày tới trước mặt hạng người như hắn. Bỏ đi. Về nhà lo việc hãng thay tao.", en: "Working? That work of yours put you in front of a man like him. Give it up. Come home and take over the family firm." },
    { who: "dong", face: "angry", vi: "Con hỏi chuyện của cha, cha lại lôi chuyện của con ra. Nghề của con, với cha, chỉ là trò chơi của cậu ấm. Cha chưa bao giờ hỏi con muốn gì.", en: "I ask about you, and you turn it round on me. My work's a rich boy's hobby to you. You've never once asked what I want." },
    { who: "father", vi: "Mày không hiểu đâu. Để tao nói hết đã—", en: "You don't understand. Let me finish—" },
    { who: "dong", face: "angry", vi: "Con không muốn nghe.", en: "I don't want to hear it." },
  ],
  dinnerDetective: [
    { who: "dong", face: "angry", vi: "Cha lại tính rầy con chuyện làm thám tử nữa sao?", en: "Are you going to lecture me about being a detective again?" },
    { who: "father", face: "stern", vi: "Bỏ cái nghề đó đi. Về nhà lo việc hãng thay tao. Tao già rồi—", en: "Give it up. Come home and take over the family firm. I'm getting old—" },
    { who: "dong", face: "angry", vi: "Lần nào cũng vậy. Với cha, đó chỉ là trò chơi của cậu ấm. Cha chưa bao giờ hỏi con muốn gì.", en: "Every time. It's a rich boy's hobby to you. You've never once asked what I want." },
    { who: "father", face: "stern", vi: "Cái nghề đó chỉ tổ rước hoạ vô nhà.", en: "That work of yours will only bring trouble to this house." },
    { who: "dong", face: "angry", vi: "Hoạ ở trong nhà này sẵn rồi. Sáng nay ông Lemaire nhờ con nhắn cha: thoả thuận của hai người vẫn như cũ. Cha kêu con về lo việc hãng, là lo luôn cái thoả thuận đó phải không?", en: "It's already here. Lemaire gave me a message for you this morning: your arrangement still stands. Take over the firm, you say. Does the arrangement come with it?" },
    { who: "father", face: "stern", vi: "…Mày gặp Lemaire?", en: "…You met Lemaire?" },
    { who: "dong", face: "angry", vi: "Cha làm việc cho Sở Mật thám từ hồi nào vậy?", en: "Since when do you work for the Sûreté?" },
    { who: "father", vi: "Mày không hiểu đâu. Để tao nói hết đã—", en: "You don't understand. Let me finish—" },
    { who: "dong", face: "angry", vi: "Con không muốn nghe.", en: "I don't want to hear it." },
  ],
  dinnerEnd: [
    { who: "narr", vi: "Đông đứng dậy.", en: "Đông stands up." },
    { who: "father", vi: "Đông. Lemaire không phải bạn của cha.", en: "Đông. Lemaire is not my friend." },
    { who: "narr", vi: "Đông không quay lại.", en: "Đông doesn't turn back." },
  ],
  // the cutscene that follows the dinner (bg per line)
  afterDinner: [
    { who: "narr", bg: "bg_v_corridor_before.jpg", vi: "Dưới bếp, Thím Năm ngừng tay, lắng nghe tiếng la lối vọng xuống.", en: "In the kitchen, Thím Năm stops working and listens to the shouting." },
    { who: "narr", bg: "bg_v_gate.jpg", fx: "rain", vi: "Đông bước ra cổng trước, đóng sầm cổng. Lài nhìn theo qua cửa sổ bếp.", en: "Đông walks out of the front gate and slams it. From the kitchen window, Lài watches him go." },
    { who: "narr", vi: "Đông một mình bên bờ sông.", en: "Đông, alone by the river." },
    { who: "narr", vi: "19 giờ 20. Đông quay về để xin lỗi cha. Vừa tới cổng đã nghe tiếng Lài khóc vọng ra từ phòng làm việc của cha.", en: "7:20 p.m. Đông comes back to apologise to his father. At the gate he hears Lài crying from his father's study." },
  ],
  roomAfter: [{ who: "vasseur", vi: "Không biết. Tiện thật. Đêm nay cậu ngủ lại đây.", en: "You don't know. How convenient. You'll spend the night here." }],
  // 1.4 — front desk, next morning
  deskCard: { time: { vi: "Sáng hôm sau", en: "The next morning" }, place: { vi: "Bàn trực, Bót Catinat", en: "The front desk, Bót Catinat" } },
  desk: [
    { who: "narr", give: "bail", vi: "Chú Tư nộp tiền bảo lãnh, tự tay điền cả tờ giấy — họ tên, địa chỉ, quan hệ, tài sản thế chân, số tiền viết bằng chữ, ngày 15/9 — rồi ký. Viên thư ký Bót ký xác nhận.", en: "Uncle Tư pays the bail and fills in the whole form in his own hand — name, address, relationship, the security pledged, the sum in words, the date, 15/9 — then signs. The clerk countersigns." },
    { who: "tu", face: "scowl", vi: "Cha mày với tao cãi nhau ba chục năm. Vậy chớ tao đâu để người ta treo cổ con ổng.", en: "Your father and I fought for thirty years. Doesn't mean I'll let them hang his son." },
    { who: "vasseur", to: "dong", face: "stern", vi: "Cậu vẫn là nghi phạm chính trong vụ này. Cậu chỉ được đi lại trong hai thành phố Sài Gòn và Chợ Lớn.", en: "You're still the main suspect in this case. You are not to leave Saigon or Chợ Lớn." },
    { who: "dong", to: "vasseur", vi: "Vậy là tôi còn có cơ hội tự minh oan. Xin ông cho tôi xem lại phòng làm việc của cha tôi.", en: "Then I still have a chance to clear my name. Let me see my father's study, Captain." },
    { who: "vasseur", to: "dong", face: "stern", vi: "Phòng đó tôi đã niêm phong. Cho nghi phạm vô làm gì?", en: "That room is under my seal. Why would I let a suspect in?" },
    { who: "dong", to: "vasseur", vi: "Ông cứ đứng ngay đó mà coi. Nếu tôi có tội, thế nào tôi cũng lộ ra. Còn nếu không, ông khỏi treo cổ lầm người.", en: "Stand there and watch me. If I did it, I'm bound to give myself away. If I didn't, you'll be spared hanging the wrong man." },
    { who: "vasseur", to: "dong", face: "thinking", vi: "…Được. Một lần thôi. Tôi đi với cậu.", en: "…Very well. Once. And I come with you." },
    { who: "narr", door: true, vi: "Ra tới cửa, Chú Tư dúi cho Đông một xấp giấy.", en: "At the door, Uncle Tư slips Đông a sheaf of papers." },
    { who: "tu", to: "dong", give: "autopsy", vi: "Họ cho tao một bản sao hồ sơ. Lát ra nhớ ký nhận.", en: "They let me have a copy of the file. Sign for it on your way out." },
    { who: "dong", give: "statements", face: "thinking", vi: "(Biên bản khám nghiệm. Lời khai của cả nhà.)", en: "(The autopsy report. Everyone's statements.)" },
    { who: "tu", to: "dong", vi: "Xe tao đậu ngoài kia. Lên đi, tao chở về. Ông Vasseur ngồi băng sau.", en: "My car's outside. Get in, I'll drive you home. The captain can sit in the back." },
  ],
  // the drive to the villa (ch1Drive)
  drive: [
    { who: "vasseur", to: "dong", face: "stern", vi: "Nhớ cho kỹ. Phòng đó tôi chỉ mở một lần. Cậu bước ra là tôi niêm phong lại.", en: "Remember this. I open that room once. The moment you step out, I seal it again." },
    { who: "dong", face: "sad", vi: "(Tối qua mình bước ra khỏi cổng nhà, không hề ngoái lại nhìn cha.)", en: "(Last night I walked out of our gate and never looked back at him.)" },
  ],
  // 1.5 — the study
  studyIntro: [
    { who: "narr", vi: "Biệt thự họ Đông. Vasseur cho xem niêm phong từ đêm qua rồi gỡ ra. Đồng hồ nằm trong hộp vật chứng ông mang theo.", en: "The Đông villa. Vasseur shows last night's seal and breaks it. He has brought the watch in its evidence box." },
    { who: "vasseur", face: "stern", vi: "Xem đi. Tôi đứng đây.", en: "Look, then. I'll be standing right here." },
    { who: "dong", face: "sad", vi: "(Phòng làm việc của cha. Cửa chính bị phá. Cửa ngách vẫn cài then.)", en: "(Father's study. The main door broken in. The side door still bolted.)" },
    { who: "dong", face: "thinking", vi: "(Nếu ông ta không chịu nhìn, thì mình nhìn. Bàn giấy, sàn nhà, cánh cửa, cửa ngách, cửa sổ.)", en: "(If he won't look, I will. The desk, the floor, the door, the side door, the window.)" },
  ],
  noKeyYet: [{ hint: true, who: "dong", face: "thinking", vi: "(Muốn thử ổ khoá thì phải có chìa. Chìa còn nằm dưới sàn, gần cửa. Xem nó trước đã.)", en: "(To try the lock I need the key. It's still on the floor by the door. I'll look at that first.)" }],
  // the way out pressed too early: nothing examined yet, or something left. Once sealed, the room stays shut.
  studyNothingYet: [{ who: "dong", face: "thinking", vi: "Khoan. Mình chưa xem xét gì trong phòng này cả. Bước ra là Vasseur niêm phong lại, không bao giờ vô được nữa. Vẫn ra sao?", en: "Hold on. I haven't examined anything in here. Once I step out, Vasseur seals the room and I'll never get back in. Leave anyway?" }],
  studySomeLeft: [{ who: "dong", face: "thinking", vi: "Khoan. Trong phòng này vẫn còn thứ chưa xem. Bước ra là Vasseur niêm phong lại, không bao giờ vô được nữa. Vẫn ra sao?", en: "Hold on. There's still something in here I haven't looked at. Once I step out, Vasseur seals the room and I'll never get back in. Leave anyway?" }],
  studyDone: [{ who: "dong", face: "thinking", vi: "(Trong phòng này xem đủ rồi. Ra hỏi người trong nhà.)", en: "(I've seen what's in this room. Time to hear the household.)" }],
  studySeal: [{ who: "narr", vi: "Vasseur niêm phong phòng làm việc trở lại.", en: "Vasseur seals the study again." }],
  things: {
    watch: [
      { who: "dong", face: "sad", vi: "Đồng hồ quả quýt của cha. Mặt kính vỡ, kim phút cong, lỏng chân.", en: "Father's pocket watch. The glass is broken; the minute hand is bent and loose." },
      { who: "dong", face: "thinking", give: "watch", vi: "Đồng hồ chỉ bảy giờ lẻ năm.", en: "It reads five past seven." },
    ],
    letter: [
      { who: "dong", face: "thinking", vi: "Một lá thư đã bóc. Viết tay: “Tiền hay mạng.” Dấu xi đỏ, giấy dó in nổi.", en: "An opened letter. In handwriting: “Your money or your life.” A red wax seal, embossed bark paper." },
      { who: "dong", face: "thinking", give: "letter", vi: "Thoang thoảng mùi nhang.", en: "A faint smell of incense." },
    ],
    tea: [{ who: "dong", face: "thinking", give: "tea", vi: "Khay trà của nhà bếp, trên bàn giấy của cha. Trà đổ gần mép bàn. Chén đặt thẳng trên khay, không lót gì.", en: "The kitchen's tea tray, on Father's desk. Tea spilled near the edge. The cup stands on the bare tray." }],
    ash: [
      { who: "dong", face: "thinking", vi: "Trong gạt tàn, giấy bị đốt. Còn một mẩu đọc được…", en: "Burnt paper in the ashtray. One scrap is still legible…" },
      { who: "dong", face: "thinking", give: "scrap", vi: "“Kính gửi ông Th…” “…xin chịu trọn trách nhiệm…” “…ghe B.N.…”", en: "“Dear Mr Th…” “…accept full responsibility…” “…barge B.N.…”" },
    ],
    drawer: [
      { who: "dong", face: "thinking", vi: "Ngăn kéo. Một phong bì dấu bưu điện Thủ Dầu Một, ngày 11/9, gửi cho cha. Người gửi chỉ ký “L.” Góc dưới có số 57 khoanh tròn.", en: "The drawer. An envelope to Father, Thủ Dầu Một postmark, 11 September. The sender signs only “L.” A circled 57 in the lower corner." },
      { who: "dong", face: "thinking", give: "envelope", vi: "Rỗng không.", en: "Empty." },
    ],
    scratch: [{ who: "dong", face: "thinking", give: "scratch", vi: "Một vệt trầy mới trên ván sàn gần cửa. Từ trên nhìn xuống mới thấy nó cong.", en: "A fresh mark in the boards by the door. Only from above can you see that it curves." }],
    splinter: [{ who: "dong", face: "thinking", give: "splinter", vi: "Một dăm gỗ màu sáng. Cạnh gãy khớp với chỗ vừa toạc trên khung cửa.", en: "A sliver of pale wood. Its broken edge fits the fresh break in the frame." }],
    key: [{ who: "dong", face: "thinking", give: "studykey", vi: "Chìa phòng làm việc của cha. Nằm phía trong, cách ngưỡng cửa chừng một mét, ngay sát cuối vệt trầy.", en: "Father's study key. About a metre inside the door, right by the end of the mark." }],
    hinge: [{ who: "dong", face: "thinking", vi: "Bản lề trên bung khỏi khung, gỗ toạc theo. Bản lề dưới còn giữ.", en: "The top hinge is torn out of the frame, wood and all. The lower one still holds." }],
    corner: [{ who: "dong", face: "thinking", vi: "Góc dưới cánh cửa còn dính một dăm gỗ từ ván sàn.", en: "A sliver of floorboard is still caught on the door's bottom corner." }],
    sideDoor: [{ who: "dong", face: "thinking", vi: "Cửa ngách thông ra hành lang bếp. Chỉ có then cài phía trong, không có lỗ khoá.", en: "The side door to the kitchen corridor. Only a bolt, on the inside. No keyhole." }],
    latch: [{ who: "dong", face: "thinking", vi: "Cửa sổ đóng kín, chốt đã sập. Chốt này lỏng.", en: "The window is shut, the latch down. The catch is loose." }],
    latchTest: [
      { who: "dong", face: "thinking", vi: "Nhấc chốt lên rồi vỗ mạnh vào khung: chốt rơi trở vào ngàm.", en: "Lift the catch and jar the frame: it drops back into its slot." },
      { who: "dong", face: "thinking", give: "window", vi: "Sau cánh kính là một cánh cửa chớp mở ra ngoài. Lá chớp cố định, cách nhau một ngón tay. Muốn chui qua phải đẩy cả khung cửa chớp ra.", en: "Behind the sash is one louvred shutter that opens outward. Its slats are fixed, a finger apart. To get through, the whole frame has to swing out." },
    ],
  },
  // 1.6 — corridor and kitchen
  corridorIntro: [{ who: "dong", face: "thinking", vi: "(Hành lang bếp. Cái bàn để khay trà, cửa ngách phòng cha, và cửa bếp.)", en: "(The kitchen corridor. The table for the tea tray, the side door to Father's study, the kitchen door.)" }],
  kitchenIntro: [{ who: "dong", face: "thinking", vi: "(Nhà bếp. Thím Năm đang nấu cháo, con Lài phụ nhặt rau. Cuốn sổ chi tiêu nằm trên bàn.)", en: "(The kitchen. Thím Năm has porridge on, and Lài is helping with the greens. The household account book is on the table.)" }],
  parlourIntro: [{ who: "dong", face: "thinking", vi: "(Phòng khách. Chú Tư tới, đang đợi mình.)", en: "(The parlour. Uncle Tư has come over and is waiting for me.)" }],
  khiem: [
    { who: "khiem", face: "sorrow", vi: "Cậu Đông. Tôi rất tiếc.", en: "Master Đông. I'm so sorry." },
    { who: "khiem", vi: "Bảy giờ kém mười lăm tôi bưng trà. Rồi vô phòng để đồ ăn. Tôi tỉa bấc đèn rồi cất kéo. Lúc tôi ngồi xuống là bảy giờ lẻ năm.", en: "Tea at a quarter to seven. Then the pantry. I trimmed the wicks and put the shears away. Five past when I sat down." },
    { who: "khiem", vi: "Sáng giờ cậu chưa ăn gì hết phải hôn? Cậu vô bếp ngồi đi.", en: "You haven't had breakfast, have you? Go and sit down in the kitchen." },
  ],
  khiemRing: [
    { who: "narr", vi: "Lúc ông đưa tay chỉ về phía bếp, vạt áo hở ra, cả chùm chìa khoá ở thắt lưng phơi ra.", en: "As he holds out an arm towards the kitchen, his jacket falls open and the whole ring at his belt comes into view." },
    { who: "narr", vi: "Năm chìa, năm thẻ xương: kho, cổng, sân, cân, xe. Toàn cửa ngoài hãng. Không chiếc nào là chìa phòng làm việc.", en: "Five keys, five bone tags: godown, gate, yard, scales, carts. All doors down at the company. None of them fits the study lock." },
  ],
  khiemAgain: [{ who: "khiem", face: "tense", vi: "Cậu vô bếp ngồi đi. Thím Năm nấu cháo sắp xong rồi.", en: "Go and sit down in the kitchen. Thím Năm has porridge nearly ready." }],
  lai: [
    { who: "lai", face: "crying", vi: "Cậu Đông…", en: "Master Đông…" },
    { who: "lai", vi: "Từ hồi ông chủ cho thay ổ khoá, có một chìa hà. Vô phòng là ông cứ để chìa cắm trong ổ phía trong.", en: "Only one key since he had the lock changed. He'd leave it in the lock inside." },
    { who: "lai", face: "frightened", vi: "Bảy giờ con đang châm đèn ngoài sảnh. Con nghe tiếng ho đó. Con đâu có thấy ông.", en: "At seven I was lighting the hall lamps. I heard that cough. I didn't see him." },
    { who: "lai", vi: "Lúc người ta đi kêu cứu, con cứ đứng đó. Con không đụng tới cái gì hết.", en: "When they went for help I just stood there. I touched nothing." },
    { who: "narr", vi: "Lài buông cọng rau xuống rổ. Một tay đưa lên che túi áo. Mấy chìa tủ đồ vải nhỏ bằng đồng thau treo trên một sợi dây.", en: "She lets a stem of greens drop into the basket. One hand goes up to cover the pocket of her blouse. The little brass linen keys hang from a cord." },
  ],
  laiLamp: [{ who: "lai", vi: "Hồi bảy giờ khói lên dữ lắm. Có ai tỉa bấc đâu. Đầu bấc cây nào cũng còn nguyên cục than đen đóng từ hồi trước.", en: "Smoked something awful at seven. Nobody had trimmed those wicks. The old black crust was still on every one." }],
  laiAgain: [{ who: "lai", face: "crying", vi: "Con khai hết rồi, cậu…", en: "I've told you all I know, sir…" }],
  thimnam: [
    { who: "thimnam", face: "worried", vi: "Chiều nào thím cũng lấy giờ cho đồng hồ bếp theo đồng hồ trên phòng khách.", en: "I set the kitchen clock by the parlour clock every afternoon." },
    { who: "thimnam", vi: "Dọn khay ra là thím đi mua nước đá liền. Thím để cửa bếp mở cho thằng nhỏ vô.", en: "I went straight out for the ice after I set out the tray. I left the kitchen door open for the boy." },
    { who: "thimnam", face: "worried", vi: "Thím với nó về tới thì ông Khiêm ngồi đó rồi. Thím với ổng đang đập nước đá thì con Lài kêu.", en: "When we got back Mr Khiêm was sitting there. We were chipping the ice when Lài called." },
    { who: "narr", vi: "Thím chỉ có một chiếc chìa, chìa phòng để đồ ăn, buộc ở dải lưng.", en: "Her single key, to the pantry, is tied to her sash." },
  ],
  thimnamAgain: [{ who: "thimnam", face: "smile", vi: "Cháo gần chín rồi. Cậu đừng có bỏ bữa.", en: "The porridge is nearly done. Don't skip meals." }],
  table: [{ who: "dong", face: "thinking", vi: "Cái bàn cuối hành lang. Sáu giờ ba mươi lăm khay trà nằm ở đây. Bảy giờ lẻ năm thì không còn.", en: "The table in the corridor. At 6:35 the tray was here. By 7:05 it was gone." }],
  ledger: [
    { who: "thimnam", vi: "Tiền chợ thím ghi. Đồ vải con Lài lo. Đồ trong kho ông Khiêm lo. Ngày chót mỗi tháng đem nguyên cuốn lên văn phòng hãng. Trên đó coi xong mới gởi trả.", en: "I put down the market money. Lài does the linen. Mr Khiêm does the stores. Last day of the month the whole book goes to the company office. They send it back when they've checked it." },
    { who: "dong", face: "thinking", vi: "(Cả mục đồ vải lẫn mục kho đều bị cha đánh dấu hỏi bằng bút chì.)", en: "(Father has queried both the linen and the stores, in pencil.)" },
    { who: "dong", face: "thinking", vi: "(Mặt trước tờ nào cũng là biên nhận cha ký. Có một tờ bị cắt mất, dao cắt thẳng băng, ngang qua dãy số. Ai lấy tờ biên nhận cũ có chữ ký của cha làm gì?)", en: "(Every leaf has a receipt on its face, signed by Father. One has been cut out with a knife, straight through a line of figures. Who would want an old receipt with Father's signature on it?)" },
  ],
  tu: [
    { who: "tu", face: "concerned", vi: "Mấy tuần nay cha mày lo lắm. Cứ nhắc “sổ sách”. Có lần còn chửi “lũ chó Mật thám”.", en: "My brother had been worried for weeks. Kept saying “the books”. Once he cursed “those Sûreté dogs”." },
    { who: "tu", vi: "Tối qua tao ở Chợ Lớn.", en: "I was in Chợ Lớn last night." },
  ],
  tuLetter: [{ who: "tu", face: "scowl", vi: "Giấy này lạ. Mày đem qua hỏi Dì Ba đi, như mày vẫn làm hồi trước.", en: "Strange paper. Take it to Auntie Ba, like you used to." }],
  tuAgain: [{ who: "tu", face: "scowl", vi: "Còn đứng đó làm gì? Đi làm việc của mày đi.", en: "What are you standing there for? Go and do your job." }],
  // 1.7 — the garden
  gardenIntro: [{ who: "dong", face: "thinking", vi: "(Vườn sau, mưa vừa tạnh. Ông ta nói mình trèo ra cửa sổ kia rồi chạy lối này.)", en: "(The back garden, just after the rain. He says I climbed out of that window and ran this way.)" }],
  kitchenDoor: [{ who: "dong", face: "thinking", vi: "Từ lối lát gạch thấy cửa bếp không cài then.", en: "From the brick path: the kitchen door isn't barred." }],
  web: [
    { who: "dong", face: "thinking", vi: "Tơ nhện giăng liền từ mép cánh cửa chớp bên không có bản lề sang khung cố định. Giữa mạng có một cánh hoa giấy khô.", en: "Unbroken threads cross from the free edge of the shutter to the fixed frame. A dry bougainvillea petal hangs in the middle." },
    { who: "lai", vi: "Cậu thấy cái cánh hoa đó hôn? Hồi chưa dọn cơm, con tính quơ chổi quét đi. Thấy nó giăng khéo quá, con lại thôi.", en: "See that petal? I went to brush it off before supper. Then I saw what a pretty thing she'd spun and left it." },
    { who: "narr", give: "web", vi: "Đứng ngoài cửa sổ vẫn nghe tiếng đồng hồ ngoài sảnh vọng qua các lá chớp.", en: "Standing outside the window, you can hear the hall clock through the slats." },
  ],
  prints: [
    { who: "dong", face: "thinking", vi: "Ngay dưới cửa sổ phòng cha. Mái hiên che nên dấu còn nguyên, khớp với bản vẽ của cảnh sát. Chỉ có một dãy, từ chân tường ra lối gạch.", en: "Right below Father's window. The eaves kept the rain off, so they match the police sketch. Just the one line, from the wall to the brick path." },
    { who: "dong", face: "thinking", give: "footprints", vi: "Mũi giày hướng ra lối gạch. Bước rất ngắn, gót lún sâu, mũi lún cạn. Bùn bắn ra sau từng gót. Đế cao su trơn.", en: "Toes towards the path. Very short strides, deep heels, shallow toes. Mud kicked back behind each heel. Smooth rubber soles." },
    { who: "dong", face: "thinking", vi: "Từ bếp ra giếng rồi ra tới cổng vườn đều có gạch, đâu ai cần đạp bùn. Chỉ người trèo ra từ cửa sổ này mới phải đi qua đây.", en: "From the kitchen to the well and on to the garden gate, it's brick all the way. Nobody needs to step in the mud. Only someone climbing out of this window would have to cross it." },
    { who: "dong", face: "thinking", vi: "Trên gờ gạch ở chân tường cũng có vài vệt bùn. Càng về phía bếp càng mờ.", en: "There are smears of mud on the brick ledge too, along the foot of the wall. They get fainter towards the kitchen." },
  ],
  well: [
    { who: "dong", face: "thinking", vi: "Nắp giếng bị xê dịch. Một vết trầy mới chạy vắt qua mép trong miệng giếng. Nhìn xuống không thấy gì.", en: "The well cover has shifted. A fresh scrape runs over the inner lip. Nothing to see below." },
    { who: "narr", vi: "Ghi vào mục Nghi vấn: “Miệng giếng”. Hình được đính vào hồ sơ cảnh sát.", en: "Noted under Doubts: “Well rim”. The view is added to the police file." },
  ],
  vasseurGarden: [{ who: "vasseur", face: "stern", vi: "Tôi để cậu xem vì luật cho phép. Đừng có đụng vào cái gì.", en: "I'm letting you look because the law allows it. Don't touch anything." }],
  // 1.8 — reconstruction
  allSeen: hint("Đủ rồi. Ra phòng khách dựng lại năm mươi phút đó.", "That's everything. To the parlour, and rebuild those fifty minutes."),
  boardIntro: [{ who: "vasseur", face: "skeptical", vi: "Dựng lại cho tôi năm mươi phút đó coi. Ai khai gì, cậu cứ xếp lên đây.", en: "Give me those fifty minutes. Put down what each of them said." }],
  boardFallWrong: hint("Đồng hồ trong hộp vật chứng chỉ mấy giờ?", "What does the watch in the evidence box read?"),
  boardTurnWrong: hint("Chỉ nghe tiếng, chỉ biết người đó vẫn làm mỗi ngày, hay chỉ có lời người đó khai thì chưa đủ.", "A voice, a chore or one's own word isn't enough."),
  boardEnd: [{ who: "vasseur", face: "stern", vi: "Bảy giờ lẻ năm. Tạm gác bà bếp với ông quản gia qua một bên. Còn cậu với Lài. Cô ta đâu có cãi nhau om sòm với cha cậu. Mà tôi đã thấy mấy dấu giày đó rồi.", en: "Five past seven. I'll leave the cook and the butler out of it for now. That leaves you and Lài. She didn't have a shouting match with him. And I've seen those prints." }],
  crossGuide: [
    { who: "narr", vi: "(Bấm “Đưa vật chứng”, rồi bấm vào món muốn đưa ra để đánh dấu ✓. Có câu một món là đủ, có câu phải đưa ra nhiều món cùng lúc, và phải đúng cả bộ.)", en: "(Press Present evidence, then click what you want to show to tick it. Some claims fall to one piece; others need several shown together, and the whole set has to be right.)" },
    { who: "narr", vi: "(Bí thì bấm “Gợi ý”, nhưng cả buổi chỉ được hai lần. Sai bốn lần là hết cơ hội.)", en: "(Stuck? Click Hint, but you only get two for the whole cross-examination. Four wrong answers and it is over.)" },
  ],
  // 1.9 — four checkpoints, in order
  checkpoints: [
    {
      who: "vasseur", face: "stern",
      vi: "Cậu chui ra cửa sổ. Ra rồi giật mạnh cửa lại là chốt sập xuống.",
      en: "Out you went by the window. Pull it hard behind you and the catch drops.",
      answer: ["window", "web"],
      solve: [
        { who: "dong", vi: "Chốt có sập. Nhưng muốn ra, tôi phải đẩy cánh cửa chớp ra ngoài. Từ trước bữa cơm, cánh hoa đó đã mắc trên mấy sợi tơ giăng ngang khe cửa. Chính người của ông cũng vẽ nó vào đây.", en: "The catch drops. But I'd have to swing the shutter out. That petal's been hanging across the opening since before dinner. Even your man drew it." },
        { who: "vasseur", face: "skeptical", vi: "Được rồi. Vậy thì cửa ra vào.", en: "Very well. The door." },
      ],
      wrong: hint("Chốt có thể tự sập. Chỉ nhìn mạng nhện thì không biết lá chớp mở được tới đâu. Dấu chân dưới cửa sổ chỉ cho biết có người đứng đó, không chứng tỏ có ai chui ra. Lài hay người lạ chui qua thì cũng làm đứt mấy sợi tơ đó.", "A shut latch can fall by itself. A web alone doesn't show how far the slats open. Prints below the window show that someone stood there, not that anyone came through it. The same threads bar Lài and a stranger."),
      hints: [
        hint("Thử tìm cách chui ra trước khi tính chuyện đóng cửa.", "Try getting out before shutting up."),
        hint("So cánh cửa chớp với hình nhìn từ vườn.", "Compare the shutter with the garden view."),
        hint("Đẩy cửa chớp ra sẽ làm đứt những sợi tơ giữ cánh hoa.", "Swinging the shutter would tear the threads that held the petal."),
      ],
    },
    {
      who: "vasseur", face: "stern",
      vi: "Cha cậu tự khoá cửa bên trong. Chìa vẫn cắm trong ổ cho tới lúc người ta phá cửa.",
      en: "Your father locked himself in. The key stayed in the lock till they broke the door.",
      answer: ["statements", "studykey"],
      tested: true, // the key proves nothing until he has tried it in the lock
      solve: [
        { who: "dong", show: ["ev_keyhole_empty.jpg", "ev_keyhole_key.jpg"], vi: "Bảy giờ mười hai, Lài thấy cây đèn với lưng ghế. Đây là hai hình lúc mình thử. Cắm chìa vào rồi, ông thấy gì?", en: "At twelve past, Lài saw the lamp and the back of the chair. Here are the two views we took. With the key in, what can you see?" },
        { who: "vasseur", face: "irritated", vi: "Chẳng thấy gì hết.", en: "Nothing." },
        { who: "dong", face: "angry", vi: "Nếu Lài nói thật thì trước khi phá cửa, trong ổ đã không còn chìa.", en: "If she's telling the truth, the lock was empty before they broke in." },
      ],
      wrong: hint("Thói quen của cha cho biết ban đầu ông để chìa thế nào. Bản vẽ sàn cho biết sau cùng chìa nằm đâu. Hai điều đó không kiểm chứng được những gì Lài thấy qua lỗ khoá. Then cửa ngách không cần chìa.", "Father's habit says how he left it. The floor drawing says where it ended. Neither tests what Lài saw earlier. The side bolt needs no key."),
      hints: [
        hint("Trước khi phá cửa có thể kiểm tra điều gì?", "What could be checked before the break?"),
        hint("Đối chiếu lời Lài kể về lúc 7:12 với kết quả thử ổ khoá.", "Read Lài at 7:12 beside the lock test."),
        hint("Nếu chìa còn cắm phía trong thì cô không thể thấy ghế.", "With the key inside she couldn't have seen the chair."),
      ],
    },
    {
      who: "vasseur", face: "skeptical",
      vi: "Có người đứng ngoài sảnh khoá cửa rồi luồn chìa trở vô phòng qua khe dưới cửa. Vệt trầy đó chạy tới tận chiếc chìa.",
      en: "Somebody locked up from the hall and slid it back underneath. That scratch runs right to the key.",
      answer: ["scratch", "splinter", "studykey"],
      solve: [{ who: "dong", vi: "Nhìn từ trên xuống, nó cong vòng quanh bản lề. Góc cửa cào ra vệt đó. Mảnh gỗ văng từ khung cửa nằm đè lên vệt trầy, chìa lại nằm trên mảnh gỗ. Cửa bật vào trước. Chìa rơi sau.", en: "From above it curves round the hinge. The door corner cut it. Wood torn from the frame lies across the cut, and the key rests on the wood. Door first. Then the key." }],
      wrong: hint("Riêng đường cong không cho biết lúc nào chìa rơi. Mạng nhện và then cửa không cho biết thứ tự. Hình nhìn qua lỗ khoá chỉ nói được chuyện trước khi phá cửa.", "The arc alone dates no key. The web and bolt tell no order. The keyhole view ends before entry."),
      hints: [
        hint("Xem các dấu trên sàn từ lớp dưới lên lớp trên.", "Read the floor from bottom to top."),
        hint("So bản lề, mảnh gỗ và chìa trong các hình lúc 19:40. Rồi xem lời khai lúc Đông về.", "Compare the hinge, torn wood and key in the 7:40 views. Then check the arrival accounts."),
        hint("Gỗ đè lên vệt cửa cào, chìa đè lên gỗ, hai người thấy chìa trước khi mình quỳ xuống.", "The wood covers the door cut, the key covers the wood, and two people saw it before I knelt."),
      ],
    },
    {
      who: "vasseur", face: "stern",
      vi: "Cậu quỳ ngay bên xác mà. Biết đâu cậu thả chìa xuống lúc đó?",
      en: "You knelt beside the body. You could have dropped it then.",
      answer: ["statements"],
      follow: true, // the second half of the same checkpoint
      solve: [
        { who: "dong", vi: "Hai người thấy tôi chạy vô suýt đá trúng nó. Trước khi tôi quỳ xuống, nó đã nằm đó rồi. Lúc ấy những ai đã bước qua cửa?", en: "Two people saw me nearly kick it on the way in. It was down before I knelt. Who'd been through that door?" },
        { who: "lai", face: "frightened", vi: "Dạ, có ba người tụi con thôi. Thím Năm, ông Khiêm với con.", en: "Just us three, sir. Thím Năm, Mr Khiêm and me." },
      ],
      wrong: hint("Đông về trễ quá, không thể đặt chìa trước lúc đó. Cả ba người vào trước đều có cơ hội, bản vẽ không phân biệt được ai.", "I got there too late to plant it before that. All three who went in had a chance, and the sketch can't tell them apart."),
      hints: [
        hint("Ai đã thấy chiếc chìa trước khi mình quỳ xuống?", "Who saw the key before I knelt?"),
        hint("Xem lời khai lúc mình chạy vô.", "Check the accounts of the moment I came in."),
        hint("Lài với Thím Năm thấy mình suýt đá trúng nó.", "Lài and Thím Năm saw me nearly kick it."),
      ],
    },
    {
      who: "vasseur", face: "stern",
      vi: "Còn mấy dấu giày của cậu thì sao? Từ ngay dưới cửa sổ chạy thẳng ra lối lát gạch đó.",
      en: "I still have your tracks. From right under that window, running for the brick path.",
      answer: ["footprints", "statements"],
      solve: [
        { who: "dong", vi: "Bước ngắn. Gót lún sâu. Đây, bùn từ gót này bắn ra nằm dưới dấu đế giày kế bên, gần tường hơn. Mũi hướng ra, người đi giật lùi vô. Rồi men theo gờ gạch: vệt bùn trên đó càng về phía bếp càng mờ. Đế cao su trơn. Giày tôi mang, ông đã cho ghi lại rồi. Đế da.", en: "Short steps. Deep heels. Here, mud thrown off this heel lies under the next sole, nearer the wall. Toes out, walking backwards up to the house. Then along the ledge: the mud on it gets fainter towards the kitchen. Smooth rubber. You took down what I wore. Leather." },
        { who: "vasseur", face: "skeptical", vi: "Vậy là người đó muốn tôi tưởng có người trèo ra cửa sổ đó.", en: "And whoever made them wanted me to think someone went out of that window." },
      ],
      wrong: hint("Hướng mũi giày chỉ cho biết người quay mặt về đâu. Mạng nhện cho biết không ai chui ra cửa sổ, không cho biết giày của ai ở dưới đó. Bản vẽ ghi hình đế giày nhưng không ghi các vết đè lên nhau ra sao. Vết trầy miệng giếng không cho biết ai đi.", "Toe direction gives facing only. The web says nobody came through the window, not whose shoes stood under it. The sketch records soles but misses the overlap. The well scrape names no walker."),
      hints: [
        hint("Dấu nào in xuống sau?", "Which mark came second?"),
        hint("Tìm chỗ bùn bắn bị đạp bẹp giữa hai dấu rồi so với bản vẽ của viên cảnh sát.", "Find flattened spray between prints, then compare the officer's drawing."),
        hint("Đế giày phía tường đạp lên bùn bắn từ phía lối gạch. So đế đó với đế giày mình.", "The sole nearer the wall stepped on mud from the path side. Compare that sole with mine."),
      ],
    },
  ],
  // the study was left before he had what a claim needs
  hintNoProof: hint("Mình không có đủ trong tay để bác lại câu này. Thứ còn thiếu là thứ mình đã bỏ qua trong phòng làm việc của cha.", "I don't have enough in hand to answer that. What's missing is something I passed over in Father's study."),
  lockUntested: [
    { who: "vasseur", face: "skeptical", vi: "Một chiếc chìa. Cậu đã thử nó vô ổ khoá chưa?", en: "A key. Did you ever try it in the lock?" },
    { who: "dong", face: "sad", vi: "…Chưa. Giờ thì phòng đã niêm phong rồi.", en: "…No. And now the room is sealed." },
  ],
  // four misses: arrested, then the bad ending in the interrogation room
  fail: [
    { who: "vasseur", face: "irritated", vi: "Đủ rồi. Cậu đang đoán mò.", en: "Enough. You're guessing." },
    { who: "vasseur", face: "stern", vi: "Tôi đã cho cậu bốn lần. Rốt cuộc tôi vẫn chỉ có một nghi phạm.", en: "I gave you four chances. I'm still left with one suspect." },
    { who: "lai", face: "crying", vi: "Cậu Đông!", en: "Master Đông!" },
    { who: "vasseur", face: "stern", vi: "Còng cậu ta lại.", en: "Cuff him." },
  ],
  badEnd: [
    { who: "narr", vi: "Bót Catinat. Đêm thứ ba.", en: "Bót Catinat. The third night." },
    { who: "narr", vi: "Cây đèn không bao giờ tắt. Không ai cho Đông ngủ.", en: "The lamp is never put out. Nobody lets Đông sleep." },
    { who: "vasseur", face: "stern", vi: "Ký đi. Ký rồi cậu được ngủ.", en: "Sign it. Then you can sleep." },
    { who: "dong", face: "sad", vi: "Tôi… không giết cha tôi.", en: "I… didn't kill my father." },
    { who: "vasseur", face: "skeptical", vi: "Đêm đầu cậu nói câu đó mười một lần. Đêm nay mới được hai.", en: "You said that eleven times the first night. Tonight, twice." },
    { who: "vasseur", face: "stern", vi: "Nửa đêm tôi hết ca. Người vào thay tôi không hỏi bằng miệng đâu.", en: "I go off at midnight. The man after me doesn't ask with words." },
    { who: "dong", face: "sad", when: () => !studyProof(), vi: "(Thứ cứu được mình nằm trong căn phòng đó. Mình đã bước ra khi chưa xem hết… rồi họ dán niêm phong lại.)", en: "(What could have saved me was in that room. I walked out before I'd seen it all… and they sealed the door behind me.)" },
    { who: "dong", face: "sad", when: () => studyProof(), vi: "(Mình đã thấy hết rồi. Mình có đủ mọi thứ trong tay… mà không nói được cho ra lẽ.)", en: "(I saw it all. I had everything in my hands… and I couldn't make it make sense.)" },
    { who: "sfx", fx: "black", vi: "Cạch. — Cửa mở. Tiếng giày lạ bước vào.", en: "Clack. — The door opens. Someone else's boots." },
    { who: "narr", vi: "Sáng ra, dưới bản khai đã có chữ ký của Đông. Nét chữ run tới mức không ai nhận ra.", en: "By morning the confession had his signature on it. The hand shook so badly that nobody would have known it for his." },
  ],
  badTitle: { vi: "Bản khai có chữ ký", en: "A Signed Confession" },
  badLine: { vi: "Khám Lớn, chờ ngày xử. Còn kẻ để rơi chiếc chìa trên mảnh gỗ ấy vẫn ngồi ăn cơm tối như mọi ngày.", en: "Khám Lớn prison, awaiting trial. Whoever let that key fall on the splinter sat down to dinner as usual." },
  // 1.10 — ending
  ending: [
    { who: "vasseur", to: "dong", vi: "Cậu không còn là người tôi nghi nhất nữa. Đừng đi khỏi thành phố.", en: "You're no longer my first choice. Stay in town." },
    { who: "narr", when: () => has("envelope"), vi: "Lài gom chén. Thím Năm xếp khăn bàn. Khiêm đóng cửa ra vườn. Đông lật mặt sau bản sao phong bì rỗng.", en: "Lài gathers the cups. Thím Năm folds the tablecloth. Khiêm closes the garden door. Đông turns the copy of the empty envelope over." },
    { who: "dong", face: "sad", when: () => has("envelope"), vi: "Thủ Dầu Một. Người ta gởi gì cho cha vậy, cha? Rồi ai lấy đi?", en: "Thủ Dầu Một. What did you get in the post, Father? And who took it?" },
    // the empty envelope was never found
    { who: "narr", when: () => !has("envelope"), vi: "Lài gom chén. Thím Năm xếp khăn bàn. Khiêm đóng cửa ra vườn.", en: "Lài gathers the cups. Thím Năm folds the tablecloth. Khiêm closes the garden door." },
    { who: "dong", face: "sad", when: () => !has("envelope"), vi: "(Có người bày ra mấy dấu giày đó để đổ tội cho mình. Là ai vậy, cha?)", en: "(Somebody laid those tracks to put this on me. Who was it, Father?)" },
  ],
};
