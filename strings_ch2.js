// Chapter 2 — "Trouble in Chợ Lớn": all player-facing text, Vietnamese and English.
// Lines follow game-script-full(.vi).md §2.0–2.8; edit wording here only.
Object.assign(UI, {
  demoNote: { vi: "Bản demo — Mở đầu, Chương 1, 2 và 3", en: "Demo build — Prologue, Chapters 1, 2 and 3" },
  continueCh3: { vi: "Sang Chương 3", en: "On to Chapter 3" },
  continueCh2: { vi: "Sang Chương 2", en: "On to Chapter 2" },
  chapter2: { vi: "Chương 2", en: "Chapter 2" },
  chapter2Title: { vi: "Sóng gió Chợ Lớn", en: "Trouble in Chợ Lớn" },
  answerPaper: { vi: "Trả lời", en: "Answer" },
  answerDone: { vi: "Xong", en: "Done" },
  stillBlank: { vi: "Còn chỗ để trống.", en: "Something is still blank." },
  trueLine: hint("Câu này thì khớp với những gì mình đã thấy.", "That one fits what I've seen."),
  openDrawer: { vi: "Mở ngăn bàn", en: "Unlock the desk drawer" },
  toOffice: { vi: "Trời sáng", en: "Morning" },
  openMap: { vi: "Mở bản đồ", en: "Open the map" },
  mapTitle: { vi: "Sài Gòn – Chợ Lớn, 1930", en: "Saigon – Chợ Lớn, 1930" },
  mapOffice: { vi: "Văn phòng", en: "Office" },
  mapHome: { vi: "Nhà ông Đức", en: "Mr Đức's villa" },
  mapHarbour: { vi: "Bến Nghé", en: "Bến Nghé" },
  mapCafe: { vi: "Quán cà phê Dì Ba", en: "Auntie Ba's café" },
  mapShop: { vi: "Tiệm giấy Vạn Lợi", en: "Vạn Lợi paper shop" },
  mapGuide: { vi: "Chọn nơi muốn tới.", en: "Choose where to go." },
  mapStay: { vi: "Chưa có lý do gì để tới đó.", en: "No reason to go there yet." },
  lookTable: { vi: "Xem mặt bàn", en: "Look over the table" },
  lookClock: { vi: "Xem đồng hồ", en: "Look at the clock" },
  lookStreet: { vi: "Nhìn ra đường", en: "Look out at the street" },
  compareMarks: { vi: "So dấu in nổi", en: "Compare the embossing" },
  compareGuide: { vi: "Bấm vào cùng một dấu trên cả hai tấm.", en: "Click the same mark on both papers." },
  notThere: { vi: "Chỗ đó không giống.", en: "Those don't match." },
  lookCounter: { vi: "Xem quầy", en: "Look over the counter" },
  lookAlmanac: { vi: "Xem lịch", en: "Read the almanac" },
  lookCloak: { vi: "Xem áo choàng", en: "Look at the cloak" },
  lookHatch: { vi: "Nhìn qua ô cửa", en: "Look through the hatch" },
  readCovers: { vi: "Lật bìa trong và trang lót", en: "Turn to the inside cover and flyleaf" },
  waitNight: { vi: "Đợi tối, ra hẻm sau", en: "Wait for dark, watch the back alley" },
  jump: { vi: "Nhảy", en: "Jump" },
  dodge: { vi: "Né", en: "Sidestep" },
  chaseGuide: { vi: "Nhảy: phím cách hoặc bấm chuột. Né xe kéo: phím mũi tên xuống hoặc nút Né. Vấp ba lần là mất dấu.", en: "Jump: Space or click. Sidestep a rickshaw: Down arrow or the Sidestep button. Three stumbles and you lose him." },
  chaseStumbles: { vi: "Vấp", en: "Stumbles" },
  chaseLost: { vi: "Mất dấu nó rồi. Quay lại miệng hẻm!", en: "Lost him. Back to the alley mouth!" },
  chaseAgain: { vi: "Đuổi tiếp", en: "Try again" },
  chaseAssist: { vi: "Trợ giúp", en: "Assist" },
  kitchenBook: { vi: "Sổ nhà bếp", en: "The kitchen book" },
  toCorner: { vi: "Trở vô Chợ Lớn, tìm phu xe", en: "Back to Chợ Lớn, to find the rickshaw puller" },
  toCounter: { vi: "Vô tiệm Vạn Lợi", en: "Into Vạn Lợi" },
  lookLitHatch: { vi: "Ô cửa sáng đèn", en: "The lit hatch" },
  lookStand: { vi: "Bến xe kéo", en: "The rickshaw stand" },
  lookBars: { vi: "Xem song sắt", en: "Look at the bars" },
  lookBackDoor: { vi: "Xem cửa sau", en: "Look at the back door" },
  testimonyCh2: { vi: "Đối chất — Tiệm Vạn Lợi", en: "Cross-examination — Vạn Lợi" },
  dateTitle: { vi: "Chuyến xe này nhằm ngày dương lịch nào?", en: "Date of the fare by the civil calendar?" },
  day: { vi: "Ngày", en: "Day" },
  month: { vi: "Tháng", en: "Month" },
  year: { vi: "Năm", en: "Year" },
  doorTitle: { vi: "Khách trả tiền giao tới cửa nào?", en: "Which door was paid for?" },
  houseNumber: { vi: "Số nhà", en: "Number" },
  sumTitle: { vi: "Tính cả ba trang. Mẫu từ đâu ra?", en: "Reckon the three pages. Where did the model come from?" },
  sumGuide: { vi: "Ghi số tổng cộng của từng trang, rồi bấm vào trang mà miếng giấy khớp vào.", en: "Write each page's total, then click the page the loose piece belongs to." },
  custodyTitle: { vi: "Có thể đã cắt ở đâu?", en: "Where could the cut have been made?" },
  custodyGuide: { vi: "Đánh dấu mọi nơi có thể.", en: "Mark every possible place." },
  custody: [
    { vi: "Biệt thự, trước khi kiểm", en: "Villa, before check" },
    { vi: "Văn phòng công ty, sau khi kiểm", en: "Company office, after check" },
    { vi: "Biệt thự, sau khi nhận lại", en: "Villa, after return" },
    { vi: "Tiệm, sau khi nhận mẫu", en: "Shop, after model intake" },
  ],
  endCh2Kicker: { vi: "Hết Chương 2", en: "End of Chapter 2" },
  nextChapter3: { vi: "Chương 3 — Chuyến ghe đêm", en: "Chapter 3 — The Night Boats" },
});

Object.assign(NAMES, {
  ba: { vi: "Dì Ba", en: "Auntie Ba" },
  lyvan: { vi: "Lý Vạn", en: "Lý Vạn" },
  hoa: { vi: "Chú Hỏa", en: "Chú Hỏa" },
  ut: { vi: "Út", en: "Út" },
  constable: { vi: "Viên lính", en: "Constable" },
});

EVIDENCE.letter.views = () => (state.flags.ch2 ? [{ img: "ev_c2envelope.jpg", doc: "c2flap" }] : []);
Object.assign(EVIDENCE, {
  c2ledger: {
    img: "ev_c2ledger.jpg",
    name: { vi: "Sổ nợ", en: "Debt ledger" },
    desc: { vi: "Bìa vải sẫm, miếng đồng bọc góc bên phải móp hai chỗ, một vết sâu và một vết nhỏ hơn cách đó 3 mm. Suốt mười một năm, mỗi tháng hai dòng: một khoản đề “Ô. Đ.”, một khoản đề “L.”, có mã như “B.N.3”. Không ghi tiền vào hay tiền ra. Cuối mỗi năm có chữ ký thật của cha.", en: "Dark cloth cover; the brass cap on the right corner is dented twice, a deep bite and a smaller one 3 mm along. For eleven years, two rows a month: one sum marked “Ô. Đ.”, one marked “L.”, with codes like “B.N.3”. Nothing says money in or money out. Each year closes with Father's real signature." },
    views: () => [{ sheet: "spread" }, { sheet: "closings" }],
  },
  c2wrapper: {
    img: "ev_c2wrapper.jpg",
    name: { vi: "Giấy gói hàng Vạn Lợi", en: "Vạn Lợi parcel wrapper" },
    desc: { vi: "Dấu hiệu nhà sản xuất in nổi phía trên tên tiệm. Phiếu buộc theo gói: “16/9 · chuyến sáng · phía đông · chỗ dừng thứ 3 · đã trả tiền · trước chín giờ · tài khoản 17.” Không ghi địa chỉ. Út trao gói lúc chín giờ kém hai mươi.", en: "Embossed maker's mark over the shop name. The tied slip: “16/9 · morning round · east · stop 3 · prepaid · before nine · account 17.” No written address. Út handed it over at twenty to nine." },
    views: () => [{ sheet: "slip" }, { sheet: "cafefront" }],
  },
  c2envelope: {
    img: "ev_c2envelope.jpg",
    name: { vi: "Phong bì giấy dó in nổi", en: "Embossed bark-paper envelope" },
    desc: { vi: "Cùng hình in nổi với thư hăm doạ ở biệt thự. Thẻ trên kệ ghi: “Làm riêng cho Vạn Lợi”.", en: "The same relief as the threat at the villa. The rack card reads: “Made exclusively for Vạn Lợi”." },
  },
  c2receipt: {
    img: "ev_c2receipt.jpg",
    name: { vi: "Biên lai 7:05", en: "Receipt 7:05" },
    desc: { vi: "“Vạn Lợi · quầy hẻm sau · 14/9 · 7:05 tối · đã nhận 20 xấp giấy dó in nổi, trả tiền mặt · Lý Vạn.” Một chữ ký. Ô cửa quầy nhìn thẳng ra bến xe kéo.", en: "“Vạn Lợi · back-alley counter · 14 Sept · 7:05 p.m. · received 20 packs embossed bark paper, cash · Lý Vạn.” One signature. The hatch looks straight out on the rickshaw stand." },
    views: () => ["cu_c2_hatch.jpg"],
  },
  c2custbook: {
    img: "ev_c2custbook.jpg",
    name: { vi: "Sổ khách hàng bị xé một trang", en: "Customer book with torn page" },
    desc: { vi: "“Tài khoản 16 · Ô. Đông Đức”, một cuống giấy ghi số “17”, rồi tới “Tài khoản 18”. Mặt trong bìa và trang lót có lời dặn.", en: "“Account 16 · Ô. Đông Đức”, a stub numbered “17”, then “Account 18”. There are directions inside the cover and on the flyleaf." },
    views: () => [{ sheet: "bookrule" }, { sheet: "rounds" }],
  },
  c2scrap: {
    img: "ev_c2scrap.jpg",
    name: { vi: "Mẩu lụa xám", en: "Grey silk scrap" },
    desc: { vi: "Mắc trên song sắt cạnh bến xe. Mép tưa khớp với chỗ rách trên áo choàng của Lý Vạn.", en: "Caught on the bars beside the stand. The ragged edge fits the tear in Lý Vạn's cloak." },
    views: () => ["cu_c2_cloak.jpg"],
  },
  c2bundle: {
    img: "ev_c2bundle.jpg",
    name: { vi: "Bọc đồ của Út", en: "Út's bundle" },
    desc: { vi: "Thuốc phiện lậu và một gói vải dầu. Phiếu việc kẹp bên ngoài: “Vạn Lợi · tài khoản 17 · nhận mẫu rời 9/9 · chép đúng mẫu giao · tập mười hai lần · trả lại mẫu · giữ thêm một bản đẹp nhất.” Bên trong là mười hai chữ ký “Đông Đức”.", en: "Contraband opium and an oilskin packet. The clip reads: “Vạn Lợi · account 17 · loose model received 9/9 · copy as supplied · twelve trials · return model · keep best extra copy.” Inside, twelve “Đông Đức” signatures." },
    views: () => [{ sheet: "clip" }, { sheet: "trials" }],
  },
  c2signed: {
    img: "ev_c2signed.jpg",
    name: { vi: "Biên nhận có chữ ký", en: "Signed receipt" },
    desc: { vi: "Nằm dưới kẹp. “Đã nhận tiền mặt — Đông Đức.” Giấy trắng kẻ dòng, lề xanh. Mép giấy cắt bằng dao, thẳng băng. Không nếp gấp, không vết ố hay vết dơ. Mặt sau chỉ có nửa dưới của một hàng số, bên trên hai nét bút.", en: "Under the clip. “Received in cash — Đông Đức.” Ruled white stock, blue margin. A straight knife edge. No fold, stain or dirt. On the back, only the lower halves of a row of figures over two pen strokes." },
    views: () => [{ sheet: "signedback" }],
  },
  c2kitchen: {
    img: "ev_c2kitchen.jpg",
    name: { vi: "Sổ nhà bếp", en: "Kitchen book" },
    desc: { vi: "Ba trang tiền chợ tháng 8 bị cắt ngang hàng tổng cộng: ngày 21, 28, 30. Kèm một mục nguyên vẹn chữ thím Năm và tờ kiểm sổ của văn phòng công ty.", en: "Three market pages of August, cut across the line of the total: the 21st, 28th and 30th. With them, a whole entry in Thím Năm's hand and the company office's check leaf." },
    views: () => [{ sheet: "kitchen" }],
  },
  c2ticket: {
    img: "ev_c2ticket.jpg",
    name: { vi: "Vé xe kéo", en: "Rickshaw ticket" },
    desc: { vi: "“1930 · tháng Bảy, ngày 22 · 7:20 tối · quầy sau Vạn Lợi đi Bến Nghé · áo choàng xám · tiền xe gấp đôi.” Khách ký trên cuống vé.", en: "“1930 · seventh month, day 22 · 7:20 p.m. · Vạn Lợi back counter to Bến Nghé · grey cloak · double fare.” The passenger signed the stub." },
    views: () => [{ sheet: "almanac" }],
  },
});

const PAPER2 = {
  masthead: PAPER.masthead,
  date: { vi: "Thứ Hai, 15 tháng Chín 1930 · Số chiều · Giá 3 xu", en: "Monday, 15 September 1930 · Evening edition · 3 cents" },
  lead: { vi: "Tìm thấy thi thể ông trùm lúa gạo; con trai được bảo lãnh tại ngoại", en: "Rice magnate found dead; son released on bail" },
  items: [
    { vi: "Thương giới Chợ Lớn bàng hoàng trước tin dữ", en: "Chợ Lớn traders stunned by the news" },
    { vi: "Sở Mật thám từ chối trả lời báo giới", en: "Sûreté declines to answer the press" },
    { vi: "Mưa còn kéo dài tới cuối tuần", en: "Rain expected until the end of the week" },
    { vi: "Giá gạo đứng yên trong phiên chiều", en: "Rice holds steady in afternoon trading" },
  ],
};

const SCRIPT2 = {
  // 2.0 — before dawn, the tiffin carrier
  dawnSleep: [
    { who: "narr", vi: "Đêm 15 rạng 16/9, Đông ngủ lại văn phòng.", en: "Đông spent the night of 15–16 September at his office." },
    { who: "sfx", vi: "Cốc. Cốc.", en: "Knock. Knock." },
  ],
  dawnDoor: [
    { who: "khiem", vi: "Cậu Đông không về nhà. Vậy thì nhà tới với cậu.", en: "You didn't come home, Master Đông. So the home comes to you." },
  ],
  dawnMeal: [
    { who: "narr", vi: "Cháo gừng, nấu y như hồi nhỏ mỗi lần Đông bịnh.", en: "Rice porridge with ginger, the way it was made when Đông was sick as a boy." },
    { who: "khiem", vi: "Cậu ăn đi cho nóng. Hồi nhỏ cậu chỉ chịu ăn khi có tôi ngồi cạnh.", en: "Eat while it's hot. When you were small you'd only eat if I sat with you." },
    { who: "dong", face: "sad", vi: "Khiêm, chuyện tối hôm đó —", en: "Khiêm, about that night —" },
    { who: "khiem", vi: "Ăn trước. Hỏi sau.", en: "Eat first. Questions after." },
    { who: "narr", vi: "Ông vươn tay sửa lại cà vạt cho Đông, như vẫn làm trước mỗi buổi đi học ngày xưa.", en: "He reaches over and straightens Đông's tie, the way he used to before school." },
    { who: "khiem", face: "sorrow", vi: "Lại xéo rồi. Hai chục năm rồi, chưa lần nào cậu thắt cho ngay.", en: "Crooked again. Twenty years and you've never once tied it straight." },
  ],
  dawnGone: [
    { who: "narr", vi: "Ông xách cà mên đi khi Đông còn chưa ăn xong. Đông nới cà vạt ra lại.", en: "He takes the tiffin carrier and leaves before Đông has finished. Đông loosens the tie again." },
  ],
  drawer: [
    { who: "narr", vi: "Quả bóng bọc trong chiếc khăn tay sạch vẫn nằm đúng chỗ anh cất chiều 14, sau khi bóng khô và trước bữa cơm tối.", en: "The ball, wrapped in a clean handkerchief, is where he put it on the afternoon of the 14th, once it had dried and before the dinner." },
    { who: "narr", vi: "Anh kẹp vào sổ tay bản phác bằng bút chì vẽ con dấu, vết khía và vết ố, đề ngày 14/9, rồi khoá ngăn bàn.", en: "He tucks his pencil sketch of the stamp, the nick and the stain, dated 14/9, into his notebook, and locks the drawer." },
  ],
  // 2.1 — the office
  office: [
    { who: "cubi", face: "proud", vi: "Hôm qua em tới lúc sáu giờ, cửa khoá im ỉm. Bữa nay em cũng tới đúng sáu giờ!", en: "I came at six yesterday, door was locked tight. Six sharp again today!" },
    { who: "cubi", face: "crying", vi: "…Chuyện ba anh, em xin chia buồn với anh.", en: "…I'm sorry about your dad, mister." },
    { who: "dong", face: "sad", vi: "Cảm ơn em. Để tờ báo đó cho anh.", en: "Thank you. Leave me the paper." },
  ],
  officeAfter: [
    { who: "dong", face: "thinking", when: () => !has("letter"), vi: "(Mình chẳng có manh mối nào trong tay. Mà chuyện gì ở Chợ Lớn cũng tới tai Dì Ba. Bắt đầu từ đó vậy.)", en: "(I haven't a single thread to pull. But everything in Chợ Lớn reaches Auntie Ba's ears. I'll start there.)" },
    { who: "dong", face: "thinking", when: () => has("letter"), vi: "(Chú Tư nói đem giấy lạ đi hỏi Dì Ba. Bắt đầu từ Chợ Lớn vậy.)", en: "(Uncle Tư said to take strange papers to Auntie Ba. Chợ Lớn it is, then.)" },
  ],
  // 2.2 — Auntie Ba's café
  cafeIntro: [
    { who: "narr", vi: "Chợ Lớn. Quán cà phê Dì Ba.", en: "Chợ Lớn. Auntie Ba's café." },
  ],
  baLetter: [
    { who: "dong", vi: "Dì coi giùm con tờ giấy này. Nó có mùi nhang.", en: "Would you look at this paper for me, Auntie? It smells of incense." },
    { who: "ba", vi: "Dãy phố đó cứ hai tiệm thì một tiệm đốt nhang. Đưa dì coi tờ giấy.", en: "They burn incense in every other shop on that street. Let me see the paper." },
  ],
  // the threatening letter was never found in the study
  baNoLetter: [
    { who: "dong", vi: "Dì Ba, dì có nghe ai nhắc tới cha con không?", en: "Auntie, have you heard anyone speak of my father?" },
    { who: "ba", vi: "Nghe thì ít. Mà dì có giữ cho con cái này.", en: "Not much. But I've been keeping something for you." },
  ],
  baParcel: [
    { who: "narr", vi: "Dì Ba đưa ra một gói giấy sáng nay Út của tiệm Vạn Lợi giao tới.", en: "Auntie Ba brings out a parcel Út from Vạn Lợi delivered this morning." },
    { who: "ba", vi: "Giao nhầm đó. Dì đâu có đặt gì bên Vạn Lợi. Mở ra thấy tên cha con nên dì giữ lại.", en: "Wrong address. I never ordered anything from Vạn Lợi. I opened it, saw your father's name, so I kept it." },
  ],
  baAgain: [{ who: "ba", vi: "Con cứ coi cho kỹ. Dì để nguyên trên bàn đó.", en: "Take your time with it. I've left it all on the table." }],
  clock: [
    { who: "ba", vi: "Lúc nó trao cho dì, dì đang lên dây cái đồng hồ đó. Chín giờ kém hai mươi.", en: "I was winding that clock when he handed it to me. Twenty to nine." },
  ],
  clockEarly: [{ who: "narr", vi: "Đồng hồ treo tường, dây còn căng.", en: "A wall clock, freshly wound." }],
  cafeStreet: [{ who: "narr", vi: "Chữ trên cửa sổ quán, và bảng tên đường kế bên.", en: "The lettering on the café window, and the street plate beside it." }],
  ledger: [
    { who: "narr", vi: "Trong gói là một cuốn sổ nợ. Suốt mười một năm, mỗi tháng hai dòng: một khoản đề “Ô. Đ.”, một khoản đề “L.”.", en: "Inside the parcel, a debt ledger. Eleven years, two rows a month: one sum marked “Ô. Đ.”, one marked “L.”." },
    { who: "dong", face: "thinking", vi: "(Không ghi tiền vào hay tiền ra.)", en: "(Nothing says money in or money out.)" },
  ],
  ledgerClosings: [
    { who: "dong", face: "sad", give: "c2ledger", vi: "(Cuối năm nào cha cũng ký.)", en: "(Father signed off every year.)" },
  ],
  wrapper: [
    { who: "narr", give: "c2wrapper", vi: "Giấy gói có một dấu hiệu in nổi phía trên tên tiệm. Phiếu buộc theo gói không ghi địa chỉ.", en: "The wrapper has an embossed maker's mark over the shop name. The slip tied to it gives no address." },
  ],
  policePhoto: [{ who: "narr", vi: "Ảnh cảnh sát chụp nắp phong bì thư hăm doạ, sau khi gỡ xi.", en: "The police photograph of the threat's envelope flap, after the wax was lifted." }],
  marksMatch: [
    { who: "dong", face: "surprised", vi: "(Cùng một dấu. Thư hăm doạ với gói này cùng một tiệm giấy ra.)", en: "(The same mark. The threat and this parcel came from the same paper shop.)" },
  ],
  tuCoffee: [
    { who: "narr", vi: "Chú Tư ghé uống cà phê. Dì Ba khoát tay chỉ cái bàn anh vẫn ngồi rồi tiếp tục bưng nước.", en: "Uncle Tư drops by for coffee. Auntie Ba waves him to his usual table and goes on serving." },
    { who: "tu", face: "concerned", vi: "Cha mày có lần nói với tao: “Bọn Mật thám ép tôi quá.” Tao biết có vậy thôi.", en: "Your father said to me once: “The Sûreté is squeezing me too hard.” That's all I know." },
  ],
  // 2.3 — Vạn Lợi
  shopIntro: [
    { who: "lyvan", vi: "Mời cậu vô. Giấy viết thư, giấy sổ, giấy gói, thứ gì tiệm tôi cũng có.", en: "Come in, sir. Letter paper, ledgers, wrapping, we have all of it." },
    { who: "dong", vi: "Cho tôi coi quanh một chút.", en: "I'd like to look round." },
  ],
  lyvanAgain: [{ who: "lyvan", vi: "Cậu cứ thong thả.", en: "Take your time, sir." }],
  shopReceipt: [
    { who: "narr", give: "c2receipt", vi: "Trên cây ghim giấy: “Vạn Lợi · quầy hẻm sau · 14/9 · 7:05 tối · đã nhận 20 xấp giấy dó in nổi, trả tiền mặt · Lý Vạn.”", en: "On the spike: “Vạn Lợi · back-alley counter · 14 Sept · 7:05 p.m. · received 20 packs embossed bark paper, cash · Lý Vạn.”" },
  ],
  shopBook: [
    { who: "narr", give: "c2custbook", vi: "“Tài khoản 16 · Ô. Đông Đức”, một cuống giấy ghi số “17”, rồi tới “Tài khoản 18”.", en: "“Account 16 · Ô. Đông Đức”, a stub numbered “17”, then “Account 18”." },
    { who: "dong", face: "surprised", vi: "(Có ai xé mất một trang.)", en: "(Somebody has torn a page out.)" },
  ],
  shopEnvelope: [
    { who: "narr", give: "c2envelope", vi: "Cùng hình in nổi với thư hăm doạ ở biệt thự. Thẻ trên kệ ghi: “Làm riêng cho Vạn Lợi”.", en: "The same relief as the villa threat. The rack card reads: “Made exclusively for Vạn Lợi”." },
    { who: "dong", face: "thinking", vi: "(Để coi lại ảnh nắp phong bì.)", en: "(Let me look at that flap again.)" },
  ],
  shopFlap: [{ who: "dong", face: "thinking", vi: "(Một dòng bút chì nhỏ, ngay chỗ xi bong ra.)", en: "(A small line in pencil, where the wax came away.)" }],
  almanac: [{ who: "dong", face: "thinking", vi: "(Lịch của tiệm. Không đánh số tháng, không kẻ ô ngày.)", en: "(The shop's almanac. No month numbers, no grid of days.)" }],
  cloak: [{ who: "narr", vi: "Áo choàng lụa xám của Lý Vạn, treo bên ô cửa quầy trổ ra hẻm. Gấu áo bị rách.", en: "Lý Vạn's grey silk cloak, hung by the alley hatch. The hem is torn." }],
  hatch: [{ who: "narr", vi: "Ô cửa quầy nhìn thẳng ra bến xe kéo.", en: "The hatch looks straight out on the rickshaw stand." }],
  shopDone: [{ who: "dong", face: "thinking", vi: "(Bây giờ mà hỏi thì ổng chối hết. Tối nay mình coi thử cửa sau có gì.)", en: "(Ask him now and he'll deny the lot. Tonight I'll see what goes out by the back door.)" }],
  // 2.4 — the stakeout
  alleyCard: { time: { vi: "Tối hôm đó, trời mưa", en: "That night, in the rain" }, place: { vi: "Con hẻm sau tiệm giấy", en: "The alley behind the paper shop" } },
  alleyScrap: [
    { who: "narr", give: "c2scrap", vi: "Một mẩu lụa xám mắc trên song sắt, ngay cạnh bến xe.", en: "A scrap of grey silk caught on the bars, right beside the stand." },
    { who: "dong", face: "thinking", vi: "(Mép tưa này khớp với chỗ rách trên áo choàng.)", en: "(That ragged edge fits the tear in the cloak.)" },
  ],
  alleyStand: [{ who: "narr", vi: "Bến xe kéo, cách ô cửa quầy vài bước.", en: "The rickshaw stand, a few steps from the hatch." }],
  alleyDoor: [{ who: "narr", vi: "Cửa sau của tiệm. Bên trong còn đèn.", en: "The shop's back door. There is still a light inside." }],
  alleyUt: [
    { who: "sfx", vi: "Két —", en: "Creak —" },
    { who: "narr", vi: "Út bước ra, ôm khư khư một bọc vải.", en: "Út comes out hugging a cloth bundle." },
    { who: "dong", face: "surprised", vi: "Khoan đã!", en: "Wait!" },
    { who: "narr", vi: "Thằng nhỏ thấy Đông thì bỏ chạy.", en: "The boy sees Đông, and runs." },
  ],
  // 2.5 — caught
  catch: [
    { who: "ut", vi: "Buông em ra! Em có làm gì đâu, em chỉ đi giao hàng thôi!", en: "Let go! I haven't done anything, I only carry the parcels!" },
    { who: "dong", vi: "Anh không phải lính. Trong bọc có gì?", en: "I'm not the police. What's in the bundle?" },
  ],
  bundle: [{ who: "narr", give: "c2bundle", vi: "Thuốc phiện lậu, và một gói vải dầu có phiếu việc kẹp bên ngoài.", en: "Contraband opium, and an oilskin packet with a job slip clipped to it." }],
  bundleTrials: [{ who: "dong", face: "angry", vi: "(Mười hai lần. Tên cha mình.)", en: "(Twelve times. My father's name.)" }],
  signed: [
    { who: "narr", give: "c2signed", vi: "Dưới kẹp còn một tờ: “Đã nhận tiền mặt — Đông Đức.” Mép giấy cắt bằng dao, thẳng băng. Không nếp gấp, không vết ố hay vết dơ.", en: "There is one more sheet under the clip: “Received in cash — Đông Đức.” A straight knife edge. No fold, stain or dirt." },
  ],
  signedBack: [
    { who: "dong", face: "thinking", vi: "(Lề xanh này… giống giấy trong sổ nhà bếp.)", en: "(That blue margin… it's like the paper in our kitchen book.)" },
  ],
  // the kitchen book, opened again
  kitchenCard: { time: { vi: "Khuya hôm đó", en: "Later that night" }, place: { vi: "Đông ghé về nhà. Bếp còn sáng đèn.", en: "Đông stops at the house. The kitchen lamp is still lit." } },
  kitchenNam: [
    { who: "dong", vi: "Thím cho con coi lại cuốn sổ nhà bếp.", en: "May I see the kitchen book again, Thím?" },
    { who: "thimnam", vi: "Tiền chợ thím ghi. Đồ vải con Lài lo. Đồ trong kho ông Khiêm lo. Ngày chót mỗi tháng đem nguyên cuốn lên văn phòng hãng. Trên đó coi xong mới gởi trả.", en: "I put down the market money. Lài does the linen. Mr Khiêm does the stores. Last day of the month the whole book goes to the company office. They send it back when they've checked it." },
  ],
  kitchenLeaf: {
    21: [{ who: "narr", vi: "Trang ngày 21/8. Hàng tổng cộng bị cắt ngang giữa từng con số.", en: "The page for 21 August. The knife went through the middle of every figure in the total." }],
    28: [{ who: "narr", vi: "Trang ngày 28/8. Cũng một nhát dao như vậy.", en: "The page for 28 August. The same cut." }],
    30: [{ who: "narr", vi: "Trang ngày 30/8. Giấy, khoảng cách dòng đều như hai trang kia.", en: "The page for 30 August. The same stock and the same spacing as the other two." }],
  },
  kitchenHand: [{ who: "narr", vi: "Một mục còn nguyên, đủ các con số thím Năm hay viết.", en: "A whole entry, with every figure as Thím Năm writes it." }],
  kitchenCheck: [{ who: "narr", vi: "Tờ kiểm sổ của văn phòng công ty, kẹp ở bìa sau.", en: "The company office's check leaf, tucked in the back cover." }],
  kitchenDone: [{ who: "dong", give: "c2kitchen", face: "thinking", vi: "(Mình mượn cuốn sổ. Giờ còn thiếu một nhân chứng: bến xe kéo nằm ngay trước ô cửa quầy.)", en: "(I'll borrow the book. One witness is still missing: that rickshaw stand is right in front of the hatch.)" }],
  // 2.6 — the rickshaw puller
  cornerIntro: [{ who: "narr", vi: "Góc phố gần bến xe kéo.", en: "The corner by the rickshaw stand." }],
  hoa: [
    { who: "dong", vi: "Tối Chủ nhật chú có chở ai từ quầy sau tiệm Vạn Lợi không?", en: "Did you take anyone from Vạn Lợi's back counter on Sunday night?" },
    { who: "hoa", vi: "Tôi ghi ngày ta, cậu à. Có cái mặt trăng nhỏ tôi vẽ kế bên đó.", en: "I write down the day by the moon. There's my little moon beside it." },
    { who: "narr", give: "c2ticket", vi: "Trên cuống vé có chữ ký của khách, nét chữ sít rịt.", en: "The passenger signed the stub in a small, cramped hand." },
  ],
  hoaDock: [
    { who: "hoa", vi: "Tới bến, ổng đưa một gói giấy cho một người làm trên boong chiếc ghe cắm cờ Công ty Đông.", en: "At the dock my fare handed a paper packet to a deckhand on a boat flying the Đông Company flag." },
    { who: "dong", vi: "Chú theo tôi vô tiệm được không?", en: "Would you come into the shop with me?" },
  ],
  hoaAgain: [{ who: "hoa", vi: "Tôi đi với cậu. Ổng còn đó, đèn chưa tắt.", en: "I'll come along. He's still in, the lamp's lit." }],
  litHatch: [{ who: "narr", vi: "Ô cửa quầy sau của Vạn Lợi vẫn sáng đèn.", en: "Vạn Lợi's back hatch is still lit." }],
  // 2.7 — cross-examination
  crossGuide: [
    { who: "narr", vi: "(Mỗi lượt có vài câu khai. Bấm ◀ ▶ để nghe hết, tìm ra câu nói láo rồi mới bấm “Đưa vật chứng”.)", en: "(Each round has more than one statement. Use ◀ ▶ to hear them all, find the lie, and only then press Present.)" },
    { who: "narr", vi: "(Có câu một món là đủ, có câu phải đưa ra nhiều món cùng lúc. Có chỗ còn phải trả lời trên giấy. Hình đính kèm trong Hồ sơ bấm vào là phóng to.)", en: "(Some claims fall to one piece, others need several shown together, and some want an answer on paper too. Pictures filed with a piece of evidence can be enlarged in the Case File.)" },
    { who: "narr", vi: "(“Gợi ý” chỉ được hai lần. Sai bốn lần là hết cơ hội.)", en: "(You only get two hints. Four wrong answers and it is over.)" },
  ],
  fail: [
    { who: "lyvan", vi: "Bốn lần cậu nói tôi láo, ngay trong tiệm của tôi.", en: "Four times you've called me a liar in my own shop." },
    { who: "lyvan", to: "ut", vi: "Đi kêu lính tới đây.", en: "Fetch the constable." },
  ],
  badEnd: [
    { who: "narr", vi: "Một viên lính từ hàng hiên bước vô. Lý Vạn chỉ cái gói Đông đang ôm trong tay.", en: "A constable comes in from the arcade. Lý Vạn points at the bundle in Đông's arms." },
    { who: "lyvan", to: "constable", vi: "Cậu đây muốn bán cho tôi một món. Thầy mở ra coi thử món gì.", en: "This gentleman wants to sell me something. Have a look what it is." },
    { who: "narr", art: true, vi: "Lớp vải dầu được mở ra. Mấy bánh thuốc nâu dưới ánh đèn. Út cúi nhìn sàn nhà.", en: "The oilskin is unfolded. Brown cakes under the lamp. Út looks at the floor." },
    { who: "dong", face: "sad", vi: "Tôi lấy nó từ… Thôi. Lấy từ ai cũng không quan trọng.", en: "I took it from… No. It doesn't matter who from." },
  ],
  badTitle: { vi: "Tang vật trong tay", en: "Caught Holding It" },
  badLine: { vi: "Thuốc phiện, trong tay một người đang được bảo lãnh. Không ai hỏi vì sao nó ở đó.", en: "Opium, in the hands of a man out on bail. Nobody asked how it got there." },
  letGo: [
    { who: "narr", vi: "Lý Vạn gấp sổ lại.", en: "Lý Vạn shuts the book." },
    { who: "dong", to: "ut", vi: "Em đi đi. Có chuyện gì thì tìm anh.", en: "Go. If there's trouble, find me." },
  ],
  // 2.8
  ending: [{ who: "narr", vi: "Quán cà phê Dì Ba, sau giờ đóng cửa. Đông mở sổ nợ tới hai dòng ghi mỗi tháng.", en: "Auntie Ba's café after closing. Đông opens the ledger to the two monthly lines." }],
  endingLast: [
    { who: "narr", vi: "Ngón tay anh dừng giữa hai dòng.", en: "His finger stops between them." },
    { who: "dong", face: "sad", vi: "Ô. Đ.… Mười một năm. Cha nộp tiền cho bọn buôn lậu — hay nhận tiền của chúng?", en: "Ô. Đ.… Eleven years. Did Father pay the smugglers — or take their money?" },
  ],
};

const TRUE2 = {
  account: { who: "lyvan", vi: "Ông Đức có tài khoản riêng ở tiệm tôi.", en: "Mr Đức had his own account here." },
  parcels: { who: "ut", vi: "Ông Lý sai em đi giao hàng cho tiệm.", en: "Mr Lý sends me out with the shop's parcels." },
  waited: { who: "hoa", vi: "Tôi đợi ở quầy sau.", en: "I waited at the back counter." },
};
const POINTS2 = [
  {
    lines: [
      TRUE2.waited,
      { who: "lyvan", lie: true, vi: "Suốt buổi tối hôm 14 tôi ở sau quầy này. Lúc xe chạy tôi còn ở đây, có biên lai làm chứng.", en: "I was behind this counter all evening on the fourteenth. My receipt covers that ride." },
      TRUE2.account,
    ],
    answer: ["c2ticket", "c2receipt"],
    then: [{ ask: { who: "dong", face: "thinking", vi: "Vé ghi ngày ta. Chuyến xe này nhằm ngày dương lịch nào?", en: "The ticket goes by the moon. What was the date of the fare by the civil calendar?" }, form: () => dateForm() }],
    solve: [
      { who: "dong", show: [{ img: "ev_c2receipt.jpg", doc: "c2receipt" }, { img: "ev_c2ticket.jpg", doc: "c2ticket" }], vi: "Ngày hai mươi hai. Chủ nhật mười bốn. Bảy giờ lẻ năm ông ký nhận giấy, bảy giờ hai mươi ký đi xe kéo. Ông có phải bước ra khỏi cửa bao xa đâu.", en: "The twenty-second day. Sunday the fourteenth. You signed for paper at five past seven and a rickshaw at twenty past. You hardly had to step outside." },
      { who: "hoa", vi: "Ông Lý đó. Lần nào ổng cũng trả gấp đôi.", en: "Mr Lý. Always pays double." },
    ],
    wrong: hint("Lụa rách không có ngày. Riêng chữ ký lúc 7:05 không chứng minh được suốt mười lăm phút sau vẫn ở đó. Cả Út lẫn anh bạn ghe đều không ký vé xe.", "The torn silk has no date. A signature at 7:05 alone gives no fifteen-minute alibi. Neither Út nor the deckhand signed the fare."),
    hints: [
      hint("Đếm ngày đầu tháng rồi hãy đếm ngày trong tháng.", "Count starts of months before counting days."),
      hint("Đọc dòng chữ nhỏ, tính ngay ngày sóc là ngày thứ nhất.", "Read the small print and use the new moon itself as day one."),
      hint("Tháng 7 dương lại là tháng Sáu âm. Từ 24/8 đếm thêm 21 ngày rồi so chữ ký và giờ.", "July repeats the sixth month. Count 21 days on from 24 August, then compare the signatures and hours."),
    ],
  },
  {
    lines: [
      { who: "lyvan", lie: true, vi: "Cuốn sổ đó đâu có được đem tới quán cà phê. Thằng Út giao trật địa chỉ.", en: "That ledger should never have gone to the café. Út took it to the wrong address." },
      TRUE2.parcels,
    ],
    answer: ["c2wrapper", "c2custbook"],
    then: [{ ask: { who: "dong", face: "thinking", vi: "Phiếu không ghi địa chỉ, chỉ ghi chỗ dừng. Khách trả tiền giao tới cửa nào?", en: "No address on the slip, only a stop. Which door was paid for?" }, form: () => doorForm() }],
    solve: [
      { who: "dong", vi: "Nó phải ghé số hai mươi hai lấy hàng. Vậy quán Dì Ba là cửa thứ ba. Tiền trả rồi, giao còn dư tới hai mươi phút.", en: "He had to call at twenty-two to collect. That makes Auntie Ba's the third door. Paid for and there with twenty minutes to spare." },
      { who: "ba", vi: "“Dì đâu có đặt gì bên Vạn Lợi.”", en: "“I never ordered anything.”" },
    ],
    wrong: hint("Dì Ba ngạc nhiên hay sổ nợ ghi tên ai cũng không cho biết khách trả tiền giao đi đâu hay muốn cho ai đọc.", "Her surprise and the name in the ledger tell us nothing about the paid destination or the intended reader."),
    hints: [
      hint("Thằng nhỏ đếm cái gì?", "What does the boy count?"),
      hint("Đọc chuyến ghi trên phiếu và lời dặn trong sổ.", "Read the round on the slip and the directions inside the book."),
      hint("Chỗ lấy hàng tính là chỗ dừng thứ hai. So cửa kế với cửa sổ quán.", "The collection counts as stop two. Compare the next door with the café window."),
    ],
  },
  {
    lines: [
      TRUE2.parcels,
      { who: "ut", lie: true, vi: "Em chỉ tập chữ cho vui. Ông Đức ký cuối năm làm sao, em ký y vậy được mà.", en: "I was practising my own writing for fun. I can sign just the way Mr Đức did at the end of every year." },
      TRUE2.account,
    ],
    answer: ["c2bundle", "c2ledger"],
    solve: [
      { who: "dong", show: [{ sheet: "closings" }, { sheet: "trials" }], vi: "Đây là chữ cha anh ký suốt mười một năm. Nét móc chữ Đ quay sang phải. Em tập ký tên ông mười hai lần, lần nào cũng móc sang trái. Tập mấy lần người ta cũng ghi sẵn trên phiếu việc.", en: "Eleven years of his hand. The hook on the Đ goes right. Twelve tries at his name and every one goes left. Even the number of tries is on the order." },
      { who: "ut", vi: "Người ta để gì trước mặt thì em chép nấy. Em đưa bút quẹo kiểu đó không được.", en: "I only copy what they put in front of me. I can't make that turn." },
    ],
    wrong: hint("Biên nhận là một tờ mẫu, có ích nhưng không cho thấy ông ký thế nào suốt bao năm. Thư hăm doạ không ký tên nên không có nét móc. Phiếu đặt chép không cho biết ai sẽ dùng bản chép.", "The receipt is one model, useful but no record of his years of signing. The unsigned threat gives no hook. An order for copies doesn't show who will use them."),
    hints: [
      hint("Một người ký hết năm này qua năm khác, nét nào vẫn vậy?", "What stays the same when a man signs year after year?"),
      hint("So chữ hoa đầu tiên trên xấp giấy với các mục khoá sổ cuối năm.", "Compare the first capital on the sheets and the yearly closings."),
      hint("Mười hai nét móc trái so với nét móc phải của cha, phiếu kẹp ghi tập mười hai lần.", "Twelve left hooks against Father's right turn, twelve trials on the clip."),
    ],
  },
  {
    lines: [
      { who: "ut", lie: true, vi: "Tờ em chép theo đó em lượm ngoài đống rác trong hẻm. Nằm trơ giữa đống bùn rác ướt nhẹp. Giấy thường của tiệm thôi.", en: "I picked the bit I copied off a rubbish heap in the alley. Loose in all that wet muck. Ordinary shop paper." },
      TRUE2.waited,
    ],
    answer: ["c2signed", "c2kitchen"],
    then: [{ ask: { who: "dong", face: "thinking", vi: "Tính cả ba trang. Mẫu từ đâu ra?", en: "Reckon the three pages. Where did the model come from?" }, form: () => sumForm() }],
    reveal: () => modelReveal(),
    solve: [
      { who: "dong", vi: "Giấy khô rang. Không một nếp gấp. Lề xanh nhà tôi, hai gạch của thím bếp nhà tôi. Đây, ngày hai mươi tám. Hai đồng ba mươi tám xu. Ráp miếng giấy của em vô là đủ số tiền thím cộng.", en: "Dry paper. No crease. Our blue margin, our cook's double line. Here, on the twenty-eighth. Two piastres thirty-eight. Your piece finishes her sum." },
      { who: "ut", vi: "Thôi được rồi. Có người đưa tận tay em. Ai thì em không nói đâu. Người đó biết ngay là em khai.", en: "All right. It was handed to me. I won't say who. That person would know it was me." },
    ],
    wrong: hint("Sổ nợ có chữ ký mà không có những vết cắt này. Riêng vết dơ có thể rửa sạch. Mục tiền chợ cho biết người ghi, đâu cho biết người cắt.", "The ledger carries signatures without these cuts. Dirt alone could wash away. A market entry names a writer, never the cutter."),
    hints: [
      hint("Đặt tờ giấy lại chỗ đã ghi mấy con số.", "Put the paper back where the figures were written."),
      hint("Cộng bốn món mỗi trang. So số 8 và 9 nguyên vẹn của thím bếp.", "Add the four prices on each page. Compare the cook's complete 8 and 9."),
      hint("Hai nét vòm cho 39 và 38 xu. Chỉ một số tận cùng bằng vòng kín trên mẫu.", "The two arches give 39 and 38 cents. Only one finishes with the loop on the model."),
    ],
  },
  {
    lines: [
      TRUE2.account,
      { who: "lyvan", lie: true, vi: "Mẫu đã rời khỏi sổ trước khi sổ tới văn phòng. Đích thân ông Đức trả tiền chép. Lá thư với gói hàng là của hai người khách khác. Cả ba trang đều có trong sổ tôi.", en: "The model was out of that book before it went to the office. Mr Đức paid for the copies himself. The letter and parcel were two other customers. All three pages are in my book." },
      TRUE2.parcels,
    ],
    answer: ["letter", "c2bundle", "c2wrapper"],
    then: [
      { ask: { who: "dong", vi: "Ba việc, cùng một số tài khoản. Vậy trang của người đó đâu?", en: "Three jobs, one account number. So where is that customer's page?" }, answer: ["c2custbook"] },
      { ask: { who: "dong", face: "thinking", vi: "Còn tờ mẫu: khi kiểm sổ nó còn đóng trong sổ, khi tiệm nhận nó đã rời. Có thể đã cắt ở đâu?", en: "And the model: still bound at the check, loose when the shop took it in. Where could the cut have been made?" }, form: () => custodyForm() },
    ],
    solve: [
      { who: "dong", vi: "Hôm ba mươi mốt còn đóng trong sổ. Tới mồng chín đã cắt rồi. Mẫu của ông có thể từ văn phòng ra, cũng có thể từ nhà tôi ra.", en: "Still bound on the thirty-first. Cut by the ninth. Your model could have come from the office or from home." },
      { who: "dong", show: [{ sheet: "flap" }, { sheet: "clip" }, { sheet: "slip" }], vi: "Mà ông coi chỗ tính tiền đi. Mười bảy bên dấu xi, mười bảy trên phiếu việc, mười bảy trên phiếu giao hàng. Trang của cha tôi là mười sáu. Trang kế ngay đó đâu rồi?", en: "But look at the bills. Seventeen by the wax, seventeen on the job, seventeen on the round. Father's sixteen. Where's the very next page?" },
      { who: "ut", vi: "Hôm mùng mười em đem lá thư hăm doạ tới biệt thự.", en: "I carried the threat to the villa on the tenth." },
      { who: "dong", face: "angry", to: "lyvan", vi: "Ai xé trang đó? Trên đó ghi tên ai?", en: "Who tore out that page? Whose name was on it?" },
    ],
    wrong: hint("Trang mười sáu còn nguyên, không tính tiền cho 18 hay số 3 chỉ chỗ dừng trên giấy gói. Biên lai mua giấy trả tiền mặt. Cuống giấy không ghi tên khách.", "Sixteen survives, and neither 18 nor the wrapper's stop 3 is charged. The stock receipt is a cash purchase. The stub names no customer."),
    hints: [
      hint("Lần riêng đường đi của giấy và người trả tiền.", "Follow the paper and the payer separately."),
      hint("Dựa vào lần kiểm và phiếu kẹp để khoanh lúc cắt. Đọc lệ ghi số cho cả ba việc.", "Bound the cut by the check and clip. Read the rule for numbers on all three jobs."),
      hint("Văn phòng và nhà đều có đủ thì giờ. So số 17 trên nắp phong bì, phiếu kẹp và phiếu giao với chỗ khuyết sau trang của cha.", "Both office and home had time. Compare 17 on flap, clip and slip with the gap after Father's page."),
    ],
  },
];

// What is wrong with an answer given on paper.
const WRONG2 = {
  date: {
    "16/8": hint("Vậy là tính tháng 7 dương làm tháng Bảy âm.", "That counts July as month seven."),
    "13/9": hint("Vậy là tính trùng một ngày.", "That counts a day twice."),
    "15/9": hint("Vậy là tính mồng một bằng không.", "That treats the new moon as day zero."),
    "13/10": hint("Vậy là lấy tháng Tám âm.", "That uses the eighth moon."),
    other: hint("Không khớp. Phải đếm lại từ tờ lịch.", "That doesn't fit. Count again from the almanac."),
  },
  door: {
    "canton30": hint("Vậy là bỏ chỗ lấy hàng.", "That skips the collection."),
    "canton22": hint("Vậy là đọc chuyến chiều.", "That reads the afternoon run."),
    "paris18": hint("Vậy là theo chuyến phía tây.", "That uses the west round."),
    "17": hint("Mười bảy là số tài khoản tính tiền.", "Seventeen is the bill."),
    other: hint("Không khớp với chuyến ghi trên phiếu.", "That doesn't fit the round on the slip."),
  },
  sum: hint("Cộng chưa đúng. Phải cộng đủ bốn món mỗi trang.", "The sums are off. All four items on every page have to go in."),
  leaf21: hint("Ngày 21 hai nét trên đều giống nhưng dưới phải có đuôi.", "The 21st shares both upper strokes but needs a tail."),
  leaf30: hint("Ngày 30 cũng tận cùng bằng 8 nhưng nét cong bắt đầu bên trái. Trên mẫu lại bắt đầu bên phải.", "The 30th ends in 8 too but starts the curve on the left. The model starts it on the right."),
  before: hint("Kiểm xong tờ có chữ ký vẫn còn trong sổ. Trước đó thì chưa ai cắt.", "At the end of inspection the signed leaf was still attached. Nobody had cut it before that."),
  shop: hint("Tiệm nhận mẫu thì tờ ấy đã rời rồi.", "It was already loose when the shop took it in."),
  half: hint("Chỉ niêm phong trên đường về. Văn phòng cũng giữ sổ qua đêm, rồi thím bếp, con ở và quản gia đều dùng sổ. Còn thiếu một nơi.", "The seal covers the journey home only. The office kept the book overnight; then the cook, maid and butler all used it. One place is missing."),
};
