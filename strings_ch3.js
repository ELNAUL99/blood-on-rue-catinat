// Chapter 3 — "Late Night at Bến Nghé": all player-facing text, Vietnamese and English.
// Lines follow game-script-full(.vi).md §3.1–3.8; edit wording here only.
Object.assign(UI, {
  chapter3: { vi: "Chương 3", en: "Chapter 3" },
  chapter3Title: { vi: "Đêm khuya Bến Nghé", en: "Late Night at Bến Nghé" },
  nextChapter3: { vi: "Chương 3 — Đêm khuya Bến Nghé", en: "Chapter 3 — Late Night at Bến Nghé" },
  partLine: hint("Đúng hướng rồi, nhưng chừng này chưa đủ.", "That's part of it, but it doesn't prove the whole thing yet."),
  lookPlate: { vi: "Xem biển trên mạn ghe", en: "Look at the hull plate" },
  lookShed: { vi: "Nhìn sang trạm quan thuế", en: "Look across at the customs shed" },
  lookBoard: { vi: "Đọc bảng chỗ đậu", en: "Read the berth board" },
  slipAboard: { vi: "Lẻn lên ghe", en: "Slip aboard" },
  lookLantern: { vi: "Nhấc đèn lên, xem mặt bàn", en: "Lift the lantern over the table" },
  lookHatch: { vi: "Nhìn qua miệng hầm", en: "Look up through the hatch" },
  lookSacks: { vi: "Xem hàng bao", en: "Look at the row of sacks" },
  lookCabin: { vi: "Nhìn vào buồng tài công", en: "Look into the skipper's cabin" },
  lookPocket: { vi: "Xem túi áo Út", en: "Check Út's pocket" },
  lookRice: { vi: "Xem mấy bao gạo thường", en: "Look at the plain rice sacks" },
  carryUt: { vi: "Bế Út lên boong", en: "Carry Út up on deck" },
  tailGuide: { vi: "Nhấn giữ phím ← (hoặc nút bên dưới) để đi theo ghe, buông ra để nấp. Đèn trên ghe sắp quay vào bờ thì phải nấp sau xe hay sau bao hàng.", en: "Hold ← (or the button below) to follow the barge, let go to duck. When the lamp aboard is about to swing to the bank, be down behind a cart or some sacks." },
  tailGo: { vi: "Giữ để đi", en: "Hold to walk" },
  tailSeen: { vi: "Bị phát hiện", en: "Spotted" },
  tailHidden: { vi: "Nấp kín", en: "Hidden" },
  tailOpen: { vi: "Lộ", en: "In the open" },
  lookCrane: { vi: "Xem cần cẩu", en: "Look at the crane" },
  lookQuaySign: { vi: "Đọc bảng trên bến", en: "Read the sign on the quay" },
  lookLoading: { vi: "Xem hàng đang sang tàu", en: "Watch the loading" },
  backBenNghe: { vi: "Về Bến Nghé", en: "Back to Bến Nghé" },
  lookCounter3: { vi: "Xem giấy tờ trên quầy", en: "Look at the papers on the counter" },
  lookRack: { vi: "Xem các tờ cũ", en: "Go through the older leaves" },
  oldLeaves: { vi: "Các tờ cũ — bấm vào từng tờ để đọc", en: "Older leaves — click each one to read it" },
  workCipher: { vi: "Giải bảng mật mã", en: "Work out the cipher card" },
  cipherTitle: { vi: "Phải bỏ biên nhận nào? Dựng lại các chuyến.", en: "Which receipt must come out? Rebuild the runs." },
  leafNames: {
    Lman: { vi: "Tờ khai cũ", en: "Old declarations" },
    Lcarbon: { vi: "Bản than", en: "Carbon" },
    Llog: { vi: "Sổ ghe", en: "Barge log" },
    Lstamp: { vi: "Phiếu khám cũ", en: "Old inspection slips" },
    Lland: { vi: "Biên nhận cẩu hàng", en: "Landing receipts" },
    Ldock: { vi: "Phiếu xe ra ga", en: "Station cart dockets" },
    Lcheck: { vi: "Fabre kiểm bảng kê", en: "Fabre's check" },
    Lledger: { vi: "Sổ nợ", en: "Debt ledger" },
  },
  routeHead: [{ vi: "Đêm · ghe · tờ khai", en: "Night · boat · declaration" }, { vi: "Biên nhận", en: "Receipt" }, { vi: "Tiền trong sổ nợ", en: "Sum in the ledger" }],
  strikeRow: { vi: "Gạch bỏ biên nhận", en: "Strike out the receipt" },
  cipherEntries: {
    bn: { vi: "B.N. + số", en: "B.N. + number" },
    kh: { vi: "K.H.", en: "K.H." },
    vl: { vi: "VĨNH LONG", en: "VĨNH LONG" },
    ct: { vi: "CẦN THƠ", en: "CẦN THƠ" },
    time: { vi: "giờ trên giấy khám hàng", en: "time on the pass" },
  },
  glosses: {
    toTown: { vi: "Giao lô có dấu tại tỉnh đó", en: "The marked lot is landed in that town" },
    bnBerth: { vi: "Bến Nghé và số chỗ đậu", en: "Bến Nghé and the berth number" },
    tOff: { vi: "Giờ ghe nhổ neo", en: "Hour the boat casts off" },
    toShip: { vi: "Cẩu lô có dấu lên tàu ở Khánh Hội", en: "The marked lot goes aboard ship at Khánh Hội" },
    khShip: { vi: "Tên tàu nhận hàng", en: "Name of the ship that loads" },
    tBoard: { vi: "Giờ người ta lên ghe khám", en: "Hour the boat is boarded" },
    bnHull: { vi: "Bến Nghé và số ghe của công ty", en: "Bến Nghé and the company hull number" },
    tPay: { vi: "Giờ tiền công xuống ghe", en: "Hour the pay comes aboard" },
    toCart: { vi: "Xe chở lô có dấu ra ga Sài Gòn", en: "The marked lot goes by cart to Saigon station" },
    khQuay: { vi: "Bến tàu biển Khánh Hội", en: "Khánh Hội ocean quay" },
    bnSacks: { vi: "Bến Nghé và số bao có dấu", en: "Bến Nghé and the number of marked sacks" },
    tBack: { vi: "Giờ ghe về bến", en: "Hour the boat is back" },
  },
  choosePick: { vi: "Chọn…", en: "Choose…" },
  countSpot: { vi: "Đếm bao dưới khoang", en: "Count the sacks in the hold" },
  countTitle: { vi: "Dưới khoang còn bao nhiêu bao?", en: "How many sacks are left in the hold?" },
  countLabel: { vi: "Số bao", en: "Sacks" },
  toCross3: { vi: "Hỏi chuyện Bảy Ghe", en: "Question Captain Bảy" },
  testimonyCh3: { vi: "Đối chất — tài công Bảy Ghe", en: "Cross-examination — Captain Bảy" },
  berthTitle: { vi: "Lần theo ghe số 3 hai hôm sang tàu lần trước và đêm nay.", en: "Trace No. 3 on the two earlier ship dates and tonight." },
  berthGuide: { vi: "Ghi số chỗ đậu cạnh từng ngày.", en: "Enter the berth beside each date." },
  berthDates: [{ vi: "8/7", en: "8 July" }, { vi: "15/8", en: "15 Aug" }, { vi: "17/9", en: "17 Sept" }],
  endCh3Kicker: { vi: "Hết Chương 3", en: "End of Chapter 3" },
  nextChapter4: { vi: "Chương 4 — Tiếng máy in", en: "Chapter 4 — The Sound of the Press" },
});

Object.assign(NAMES, {
  bachin: { vi: "Bà Chín", en: "Bà Chín" },
  map: { vi: "Anh Mập", en: "Anh Mập" },
  bayghe: { vi: "Bảy Ghe", en: "Captain Bảy" },
  fabre: { vi: "Ông Fabre", en: "M. Fabre" },
  merchant: { vi: "Ông lái gạo", en: "Rice merchant" },
  nurse: { vi: "Bà sơ", en: "Nursing sister" },
});

const seen3 = (k) => !!state.flags.seen?.has(k);
Object.assign(EVIDENCE, {
  c3note: {
    img: "ev_c3note.jpg",
    name: { vi: "Mảnh giấy của Út", en: "Út's note" },
    desc: { vi: "“Bên tiệm đòi lấy lại xấp giấy tập ký chậm nhất là tối nay. Em nói em lấy không được. Người ta nói rồi em sẽ biết tay. Tối nay em ra ghe nhờ người đã đưa tờ giấy cho em giúp. Mười giờ, anh tới ghe ở Bến Nghé. Em sẽ kể hết. — Út”. Đề ngày 17/9.", en: "“The shop wants the signature sheets back by tonight. I said I couldn't get them. They said I'd be sorry. Tonight I'm going to the barge to ask the one who gave me the paper for help. Ten o'clock, come to the barge at Bến Nghé. I'll tell you everything. — Út”. Dated 17 Sept." },
  },
  c3bachin: {
    img: "portrait_bachin.jpg",
    name: { vi: "Lời khai Bà Chín", en: "Bà Chín's statement" },
    desc: { vi: "Đèn bến tắt lúc chín rưỡi như mọi tối, chỉ còn đèn mũi ghe số 3. Chiều 17 ông Lý bên tiệm giấy ra hỏi Út hay ghé ghe nào. Chạng vạng ông quay lại, mặc áo dài đen, đứng nhìn mấy chiếc ghe. Lúc khách đông, bà không thấy ông đâu nữa.", en: "The quay lamps went out at half past nine, same as every night, leaving only the bow lantern of No. 3. On the afternoon of the 17th Mr Lý from the paper shop asked which barge Út visits. At dusk he was back in a black áo dài, watching the barges. During a rush of customers she lost sight of him." },
  },
  c3map: {
    img: "portrait_map.jpg",
    name: { vi: "Lời khai Anh Mập", en: "Anh Mập's statement" },
    desc: { vi: "Sau khi đèn tắt, Út chạy lên ghe số 3, cúi chào một ông mặc áo đen rồi hai người cùng xuống khoang. Không thấy mặt. Đêm nào có chuyến hàng cũng có người bên hãng đem tiền công đi thẳng lên ghe. Có đêm có xe chờ sẵn; hụt chuyến xe lửa chở hàng chót là bị trừ công.", en: "After the lamps went out Út ran up onto No. 3, bowed to a man in black, and the two went down into the hold. He saw no face. On trip nights someone from the company takes the pay envelope straight aboard. Some nights a cart is waiting; if they miss the last goods train their pay is stopped." },
  },
  c3tally: {
    img: "ev_c3tally.jpg",
    name: { vi: "Thẻ đếm bao của Anh Mập", en: "Anh Mập's tally stick" },
    desc: { vi: "Thẻ tre khắc vạch, có vạch thường và vạch đỏ. Sợi dây xỏ qua đầu thẻ buộc hai tờ phiếu.", en: "A notched bamboo tally with plain cuts and red ones. The string through the end holds two chits." },
    views: () => [{ sheet: "tallystick" }, { sheet: "chits" }, ...(seen3("Llog") ? [{ sheet: "log" }] : [])],
  },
  c3scarf: {
    img: "ev_c3scarf.jpg",
    name: { vi: "Khăn quàng dính máu của Út", en: "Út's bloody scarf" },
    desc: { vi: "Đông đã dùng để ép lên vết thương sau đầu Út.", en: "Đông pressed it to the wound at the back of Út's head." },
  },
  c3manifest: {
    img: "ev_c3manifest.jpg",
    name: { vi: "Bản kê hàng", en: "Cargo manifest" },
    desc: { vi: "“17/9 · Ghe số 3 · chủ ghe: Công ty Đông · gạo trắng 120 bao · Bến Nghé → Vĩnh Long · Bảy Ghe.” Các hình ở bến và các tờ cũ lưu kèm.", en: "“17/9 · Barge No. 3 · owner: Đông Company · white rice 120 sacks · Bến Nghé → Vĩnh Long · Bảy Ghe.” The quay views and older leaves are filed with it." },
    views: () => [{ sheet: "plate" }, { sheet: "shore22" }, { sheet: "board" }, { sheet: "mapring" }, ...(seen3("Lman") ? [{ sheet: "manifests" }] : []), ...(seen3("Lcarbon") ? [{ sheet: "carbon" }] : []), ...(seen3("Ldock") ? [{ sheet: "dockets" }] : []), ...(seen3("belt") ? [{ sheet: "bayring" }] : [])],
  },
  c3pass: {
    img: "ev_c3pass.jpg",
    name: { vi: "Giấy khám hàng", en: "Inspection pass" },
    desc: { vi: "“17/9 · Số 3 · Đã khám — 23:15 — Renaud.” Đông cầm tờ này trong khoang ghe.", en: "“17/9 · No. 3 · Inspected — 23:15 — Renaud.” Đông held it in the barge's hold." },
    views: () => [{ sheet: "hatch22" }, ...(state.flags.castOff ? [{ sheet: "shore2315" }] : []), ...(seen3("duty") ? [{ sheet: "duty" }] : []), ...(seen3("leave") ? [{ sheet: "leave" }] : []), ...(seen3("Lstamp") ? [{ sheet: "stamps" }] : [])],
  },
  c3cipher: {
    img: "ev_c3cipher.jpg",
    name: { vi: "Bảng mật mã", en: "Cipher card" },
    desc: { vi: "Một tấm bìa cứng trong hộc bàn của tài công. Mặt trước có năm mục, mặt sau kẻ bốn cột.", en: "A stiff card from the skipper's drawer. Five entries on the front, four ruled columns on the back." },
    views: () => [{ sheet: "cipherfront" }, { sheet: "route" }],
  },
  c3opium: {
    img: "ev_c3opium.jpg",
    name: { vi: "Bánh thuốc phiện (bao số 3 đỏ)", en: "Opium cake (red-3 sack)" },
    desc: { vi: "Một bánh bọc giấy dầu, lòi ra từ bao rách trong hàng bao sơn số 3 đỏ.", en: "A cake wrapped in oilpaper, from the split sack in the row painted with a red 3." },
    views: () => [{ sheet: "row3" }],
  },
  c3crane: {
    img: "ev_c3crane.jpg",
    name: { vi: "Sổ cẩu hàng Khánh Hội", en: "Khánh Hội crane tally" },
    desc: { vi: "“K.H. · bến tàu biển Khánh Hội · 18/9, 0:30 · tàu hàng Jeanne-Marie · nhận 8 bao ‘gạo’ có dấu số 3 đỏ từ ghe C.T.Đ. 3 · bên đặt chỗ: Comptoir du Mékong.”", en: "“K.H. · Khánh Hội ocean quay · 18/9, 0:30 · freighter Jeanne-Marie · received 8 sacks ‘rice’ marked red 3 from barge C.T.Đ. 3 · booked by Comptoir du Mékong.”" },
    views: () => [{ sheet: "crane" }, ...(state.flags.tailWon ? [{ sheet: "loading" }] : []), ...(seen3("Lland") ? [{ sheet: "landing" }] : []), ...(seen3("Lcheck") ? [{ sheet: "check" }] : [])],
  },
});

const SCRIPT3 = {
  // 3.1 — the office
  officeNote: [
    { who: "cubi", vi: "Anh Đông! Thằng Út bên tiệm giấy nhờ em đưa anh cái này.", en: "Mr Đông! Út from the paper shop asked me to bring you this." },
  ],
  officeNoteAfter: [
    { who: "dong", face: "thinking", give: "c3note", vi: "(Mười giờ tối nay, Bến Nghé.)", en: "(Ten o'clock tonight, Bến Nghé.)" },
  ],
  officeBa: [
    { who: "ba", vi: "Khách của dì đó con. Bưu điện làm mất tiền của ổng mà cảnh sát chẳng chịu làm gì hết. Ổng có tiền trả công.", en: "A customer of mine. The post office lost his money, and the police won't lift a finger. He can pay." },
    { who: "merchant", to: "dong", vi: "Một tờ hối phiếu ngân hàng, bỏ trong thư bảo đảm tôi gửi ở Bưu điện Trung tâm sáng 14. Tờ hối phiếu không tới nơi.", en: "A bank draft, in a registered letter I posted at the Central Post Office on the morning of the 14th. The draft never arrived." },
    { who: "merchant", to: "dong", hold: 900, vi: "Tám giờ rưỡi tôi đứng ở quầy bảo đảm. Ông thân sinh của cậu xếp hàng trước tôi, đang gửi cái gì đó. Gửi cho ai thì tôi không thấy.", en: "I was at the registered counter at half past eight. Your father was ahead of me in the queue, posting something. I never saw who it was addressed to." },
    { who: "dong", face: "surprised", vi: "Cha tôi? Sáng 14?", en: "My father? On the morning of the 14th?" },
    { who: "dong", to: "merchant", vi: "Ông để lại tên với số biên nhận cho tôi. Tôi sẽ lo vụ này.", en: "Leave me your name and the receipt number. I'll look into it." },
  ],
  // 3.2 — the quay at ten
  quayCard: { time: { vi: "Mười giờ đêm", en: "Ten at night" }, place: { vi: "Bến Nghé", en: "The quay at Bến Nghé" } },
  bachin: [
    { who: "bachin", vi: "Đèn bến tắt hồi chín rưỡi, như mọi tối. Tối thui, chỉ còn cái đèn trên mũi ghe số 3.", en: "The quay lamps went out at half past nine, same as every night. Pitch black — only the lantern on the bow of No. 3." },
    { who: "bachin", give: "c3bachin", vi: "À, chiều nay có ông Lý bên tiệm giấy ra hỏi thằng Út hay ghé ghe nào. Chạng vạng ổng còn quay lại, mặc áo dài đen, đứng nhìn đăm đăm mấy chiếc ghe một hồi lâu. Rồi khách kéo tới đông quá. Lúc ngó lại tôi chẳng thấy ổng đâu nữa.", en: "Oh, and this afternoon Mr Lý from the paper shop came asking which barge young Út visits. At dusk he came back in a black áo dài and stood staring at the barges a good while. Then I had a rush on. I lost sight of him." },
  ],
  bachinAgain: [{ who: "bachin", vi: "Tôi thấy có bao nhiêu nói hết với cậu rồi đó.", en: "That's all I saw, young man." }],
  map: [
    { who: "map", vi: "Đèn bến tắt rồi, thằng nhỏ chạy lên ghe số 3. Có một ông mặc áo đen đứng sẵn trên boong. Thằng nhỏ cúi chào ổng. Rồi hai người cùng xuống khoang. Mặt thì tôi không thấy.", en: "After the lamps went out the kid ran up onto No. 3. A man in black was on deck. The kid bowed. They went down into the hold together. Couldn't see a face." },
    { who: "map", give: "c3map", vi: "Đêm nào có chuyến hàng cũng có người bên hãng đem phong bì tiền công xuống. Đi thẳng lên ghe. Ông Bảy nói đứa nào để người lạ dòm vô khoang, ổng trừ một tháng công.", en: "On trip nights someone from the company comes down with the pay envelope. Goes straight aboard. Bảy says he'll dock us a month's pay if we let a stranger look in the hold." },
    { who: "map", vi: "Chiều nay tôi vác xuống ghe một trăm mười hai bao gạo trắng, với tám bao sơn số 3 đỏ. Ông Bảy dặn để mấy bao đó sát vách khoang. Có đêm có xe chờ sẵn. Hụt chuyến xe lửa chở hàng chót là tụi tôi bị trừ công.", en: "This afternoon I loaded a hundred and twelve sacks of white rice, eight with a red 3. Bảy wanted those by the hold wall. Some nights there's a cart waiting for us. If we miss the last goods train it's our pay they stop." },
  ],
  mapTally: [{ who: "narr", give: "c3tally", vi: "Anh đưa Đông cái thẻ tre đếm bao. Đầu thẻ có buộc hai tờ phiếu.", en: "He hands Đông the bamboo tally. Two chits hang from the end of it." }],
  mapAgain: [{ who: "map", vi: "Cậu coi chừng ông Bảy. Tôi còn phải ăn lương của ổng.", en: "Watch out for Bảy. I still have to draw my pay from him." }],
  plate: [{ who: "narr", vi: "Mập chồm qua lan can soi đèn giùm. Chùm chìa đeo ở thắt lưng anh lòng thòng trước mặt Đông.", en: "Mập leans over the rail to hold the light. The ring at his belt dangles right in front of Đông." }],
  shed: [{ who: "narr", vi: "Trạm quan thuế ở đầu kia bến. Đồng hồ trên tường sáng đèn.", en: "The customs shed is at the far end of the quay. Its wall clock is lit." }],
  board: [{ who: "narr", vi: "Bảng chỗ đậu treo trên cột quán, chữ sơn trắng.", en: "The berth board hangs on the post of the stall, in white paint." }],
  quayDone: [{ who: "dong", face: "thinking", vi: "(Đầu cầu ván phía bờ tối om. Không ai đứng canh phía quán nước.)", en: "(The shore end of the gangplank is pitch dark. Nobody is watching the side by the tea stall.)" }],
  // 3.3 — the hold
  holdIn: [
    { who: "dong", face: "surprised", vi: "Út!", en: "Út!" },
    { who: "narr", give: "c3scarf", vi: "Máu ở sau đầu. Đông ép khăn quàng của Út lên vết thương.", en: "Blood at the back of the head. Đông presses Út's own scarf to the wound." },
    { who: "dong", face: "angry", vi: "Anh Mập! Kêu người tới cứu! Thằng nhỏ còn thở!", en: "Anh Mập! Get help! He's still breathing!" },
  ],
  manifest: [{ who: "narr", give: "c3manifest", vi: "Một bản kê hàng kẹp trong bìa.", en: "A cargo manifest, clipped in its folder." }],
  pass: [{ who: "dong", face: "surprised", give: "c3pass", vi: "(Đã khám — 23:15?)", en: "(Inspected — 23:15?)" }],
  card: [{ who: "narr", give: "c3cipher", vi: "Trong hộc bàn đang mở có một tấm bìa cứng.", en: "In the open drawer is a stiff card." }],
  hatch: [{ who: "narr", vi: "Qua miệng hầm thấy đồng hồ trên bến.", en: "The quay clock shows through the hatch." }],
  sacks: [{ who: "narr", give: "c3opium", vi: "Út ngã vào một hàng bao sơn số 3 màu đỏ. Một bao rách toạc, lòi ra một bánh bọc giấy dầu.", en: "Út fell against a row of sacks painted with a red 3. One has split open, showing a cake wrapped in oilpaper." }],
  cabin: [{ who: "narr", vi: "Cửa buồng tài công mở ra ngay cạnh bao rách.", en: "The skipper's cabin opens directly beside the split sack." }],
  rice: [{ who: "narr", vi: "Bao thường. Mấy hạt gạo rời rớt dưới chân đống bao.", en: "Plain sacks. A few loose grains have spilled at the foot of the pile." }],
  pocket: [{ who: "narr", vi: "Trong túi Út có địa chỉ báo Sài Thành Thời Báo và một cái tên: “Anh Nguyễn”.", en: "In Út's pocket, the address of the Saigon Evening News and a name: “Anh Nguyễn”." }],
  // 3.4 — the gangplank
  gangplank: [
    { who: "vasseur", face: "stern", vi: "Đứng lại. Đêm nay không ai lên xuống ghe này.", en: "Stop. Nobody goes on or off this barge tonight." },
    { who: "fabre", vi: "Đại uý Vasseur, thằng bé còn thở. Tôi đã gọi xe ngựa của trạm; lính của tôi sẽ đưa nó vô Chợ Rẫy. Tôi phải về trực — nhưng tôi đã thấy thằng bé này, và tôi sẽ ghi vào sổ trạm.", en: "Captain Vasseur, the boy is breathing. I've called the post's carriage; my man will take him to Chợ Rẫy. I have to get back on duty — but I've seen this boy, and I'll put it in the station log." },
    { who: "vasseur", hold: 1800, vi: "…Đưa nó xuống. Cậu cũng xuống luôn, cậu Đông. Từ giờ tới khi ghe tháo dây rời bến, không người ngoài nào được lên ghe này.", en: "…Take him down. You too, young Đông — off. Until this barge casts off, no outsider sets foot on it." },
  ],
  after: [
    { who: "narr", vi: "Đông trao Út cho người lính quan thuế. Xe ngựa đi khuất.", en: "Đông hands Út to the customs orderly. The carriage drives away." },
    { who: "dong", face: "angry", to: "vasseur", vi: "Ông canh cái ghe này cho ai?", en: "Who are you guarding this barge for?" },
    { who: "vasseur", vi: "Phải canh ghe số 3 với tài công cho tới lúc ghe tháo dây rời bến. Lệnh của Bót. Tôi chỉ biết có vậy.", en: "No. 3 and her skipper stay under guard till she casts off. Orders from the Bót. That's all I know." },
    { who: "fabre", to: "dong", vi: "Sáng mai, nếu cậu còn muốn biết ghe này chở gì, tới trạm tìm tôi.", en: "In the morning, if you still want to know what this barge carries, come and find me at the post." },
  ],
  // 3.5 — the tail
  tailIn: [{ who: "dong", face: "thinking", vi: "(Đi theo nó.)", en: "(After her.)" }],
  tailLost: [{ who: "narr", vi: "Ghe khuất dưới cầu Mống. Tới khi Đông qua được cầu thì mặt sông trống trơn.", en: "The barge slips under the Mống bridge. By the time Đông is across, the river is empty." }],
  khIn: [{ who: "narr", vi: "Mười hai giờ rưỡi khuya.", en: "Half past midnight." }],
  khCrane: [{ who: "narr", vi: "Trên buồng cần cẩu có sơn hai chữ.", en: "Two letters are painted on the crane's cab." }],
  khSign: [{ who: "narr", vi: "Tấm bảng gắn trên bờ đá.", en: "A board fixed to the stone quay." }],
  khLoad: [{ who: "narr", vi: "Mấy bao số 3 đỏ rời khoang ghe, đong đưa trên dây cẩu rồi hạ xuống tàu Jeanne-Marie.", en: "The red-3 sacks leave the barge, swing on the crane rope and come down aboard the Jeanne-Marie." }],
  // 3.6 — the customs post
  customsCard: { time: { vi: "Rạng sáng 18 tháng Chín", en: "Before sunrise, 18 September" }, place: { vi: "Trạm quan thuế Bến Nghé", en: "The Bến Nghé customs post" } },
  customsIn: [
    { who: "fabre", vi: "Cậu tới thật. Giấy tờ đây, cậu cứ coi.", en: "So you came. Here are the papers. Go through them." },
  ],
  duty: [{ who: "narr", vi: "Sổ trực của trạm, mục đêm 17/9.", en: "The station's duty book, the entry for the night of the 17th." }],
  leave: [{ who: "narr", vi: "Tờ nghỉ phép của nhân viên trạm.", en: "The leave sheet for the post's officers." }],
  crane: [{ who: "fabre", give: "c3crane", vi: "Bảng kê bên Khánh Hội gửi qua hồi nãy.", en: "The return from Khánh Hội. It came over just now." }],
  fabre: [{ who: "fabre", vi: "Mấy tờ cũ nằm trong ngăn tủ trên tường. Tôi đã rút sẵn tháng 7 với tháng 8.", en: "The older leaves are in the rack on the wall. I've pulled July and August for you." }],
  customsDone: [{ who: "dong", face: "thinking", vi: "(Năm chuyến, sáu tờ biên nhận. Tấm bìa trong hộc bàn chắc là để đọc mấy tờ này.)", en: "(Five runs and six receipts. That card in the drawer must be how you read them.)" }],
  cipherDone: [{ who: "dong", face: "confident", vi: "Bến Nghé. Ghe số ba. Giờ nghe thử ông tài công gọi nó là gì.", en: "Bến Nghé. Barge three. Now let's hear what her skipper calls it." }],
  cipherHints: [
    hint("Trừ số bao đem về, mỗi ghe phải giao một lần trước khi về.", "Subtract what came back and give each boat one landing before it came home."),
    hint("Thử đối hai biên nhận tám bao sau chuyến 15/8 với chuyến trước cùng nơi đến. So dấu với sổ ghe.", "Try the two receipts for eight after 15 August against the earlier run with the same destination. Compare the stamps with the log."),
    hint("K07 xác định Vĩnh Long là cẩu lên tàu. Giữ K12, gạch phiếu xe trùng chuyến. Theo chỗ đậu thay đổi và cột lúc nào cũng trùng giờ đóng dấu.", "K07 fixes Vĩnh Long by crane. Keep K12 and cross out the rival cart. Follow the changing berth and the column that always gives the stamped time."),
  ],
  // 3.7 — the barge comes back
  countIn: [
    { who: "narr", vi: "Năm giờ rưỡi. Ghe số 3 về lại Bến Nghé, không còn ai canh.", en: "Half past five. Barge No. 3 is back at Bến Nghé, and nobody is guarding her." },
  ],
  countWrong: [hint("Chưa đúng. Đếm số hàng rồi đếm số bao mỗi hàng.", "That's off. Count the rows, then the sacks in a row.")],
  countDone: [{ who: "narr", vi: "Không bao nào có dấu. Đông ghi số đếm được vào sổ ghe buộc theo thẻ.", en: "Not one is marked. Đông writes the count in the log kept with the tally." }],
  belt: [{ who: "narr", vi: "Bảy mở buồng cho Fabre xem rồi cúi xuống lượm cái áo rớt.", en: "Bảy opens his cabin for Fabre and bends to pick up a fallen shirt." }],
  beltAgain: [{ who: "bayghe", vi: "Buồng tôi đó, mấy ông coi cho đã đi.", en: "That's my cabin. Look all you like." }],
  crossGuide: [
    { who: "fabre", vi: "Thằng bé còn sống. Vẫn chưa tỉnh.", en: "The boy's alive. Still asleep." },
    { who: "narr", vi: "(Tìm câu nói láo rồi mới bấm “Đưa vật chứng”. Có câu gói mấy chuyện láo cùng lúc: phải có đủ vật chứng cho từng chuyện. Đưa đúng mà còn thiếu thì không bị tính sai.)", en: "(Find the lie before you press Present. Some claims pack several lies together, and each needs its own proof. Showing part of the right proof doesn't count as a mistake.)" },
    { who: "narr", vi: "(“Gợi ý” chỉ được hai lần. Sai bốn lần là hết cơ hội.)", en: "(You only get two hints. Four wrong answers and it is over.)" },
  ],
  fail: [{ who: "bayghe", vi: "Cậu nói tới nói lui cũng vậy. Ông quan thuế, ghe tôi còn phải đi.", en: "You keep going round in circles. Officer, my boat has work to do." }],
  letGo: [{ who: "fabre", to: "dong", vi: "Một bánh thuốc, tám bao đã đi mất. Giờ tôi bắt Bảy thì bên nhận hàng biến mất luôn. Tôi sẽ bắt đầu từ Comptoir du Mékong.", en: "One cake and eight sacks gone. If I take Bảy now the receiver disappears. I'll start with the Comptoir du Mékong." }],
  letGoFirst: [{ who: "narr", vi: "Fabre niêm phong bánh thuốc, ghi số 17/9-1 rồi đưa biên nhận cho Đông.", en: "Fabre seals the cake as 17/9-1 and gives Đông a receipt." }],
  badDawn: [
    { who: "fabre", to: "dong", vi: "Tôi tin cậu. Nhưng tôi không giữ một chiếc ghe bằng niềm tin được.", en: "I believe you, monsieur. But I can't hold a hull on a belief." },
    { who: "bayghe", vi: "Tháo dây.", en: "Cast off." },
  ],
  badNight: [{ who: "narr", vi: "Đêm đó Đông một mình trở lại bến, tìm thêm một bằng chứng.", en: "That night Đông goes back to the quay alone, to look for one more proof." }],
  badCreak: [{ who: "sfx", vi: "Kẹt…", en: "A plank creaks behind him." }],
  badSplash: [{ who: "sfx", hold: 900, vi: "ÙM!", en: "SPLASH!" }],
  badTitle: { vi: "Đèn bến tắt", en: "The Quay Lamps Go Out" },
  badLine: { vi: "Ba ngày sau, một người chèo đò vớt được cuốn sổ tay. Trang nào mực cũng nhoè hết.", en: "Three days later a boatman fished out a notebook. The ink had run on every page." },
  // 3.8 — the hospital
  hospitalCard: { time: { vi: "Sáng 18 tháng Chín", en: "The morning of 18 September" }, place: { vi: "Nhà thương Chợ Rẫy", en: "Chợ Rẫy hospital" } },
  hospital: [
    { who: "nurse", vi: "Cậu ấy sẽ qua khỏi. Nhưng tôi chưa nói được chừng nào cậu ấy tỉnh.", en: "He'll live. But I can't tell you when he'll wake." },
  ],
  hospitalLast: [
    { who: "dong", face: "sad", hold: 900, vi: "Ghe của cha chở thuốc phiện. Cha có biết không?", en: "Father's boats carried opium. Did he know?" },
    { who: "dong", face: "sad", vi: "(Năm nào cha cũng ký “đã đối chiếu”.)", en: "(Every year Father signed “reconciled”.)" },
  ],
};

const TRUE3 = {
  castoff: { who: "bayghe", vi: "Ghe tôi tháo dây rời bến lúc mười một giờ mười lăm.", en: "We cast off at a quarter past eleven." },
  cabin: { who: "bayghe", vi: "Buồng tôi mở ra khoang hàng.", en: "My cabin opens onto the hold." },
};
const POINTS3 = [
  {
    lines: [
      TRUE3.castoff,
      { who: "bayghe", lie: true, vi: "Đúng 23:15 ông Renaud lên ghe, đích thân khám cho qua. Dấu của ổng đây.", en: "Renaud came aboard at 23:15 and passed us himself. There's his stamp." },
      TRUE3.cabin,
    ],
    answer: ["c3pass"],
    solve: [
      { who: "dong", show: [{ sheet: "hatch22" }, { sheet: "duty" }, { sheet: "leave" }], vi: "Mười giờ tôi đã cầm tờ có dấu đó trong tay. Tới 23:15 ghe ông chạy thẳng qua trạm. Sổ không ghi lượt khám nào, còn Renaud thì đang nghỉ phép ở Đà Lạt.", en: "I had that stamp in my hand at ten. At 23:15 you sailed straight past. No inspection in the book, and Renaud was on leave in Đà Lạt." },
      { who: "fabre", vi: "Ca tôi trực. Tôi sẽ ký xác nhận.", en: "My watch. I'll sign to that." },
    ],
    wrong: hint("Bảng mật mã đã giải cho biết ý nghĩa một mốc giờ, bản kê khai hàng chở trên ghe. Không món nào ghi có người lên khám. Fabre trực đâu có nghĩa là ông ký.", "The solved card explains a time, the manifest declares a cargo. Neither records a visit. Fabre's duty doesn't make him the signer."),
    hints: [
      hint("Dấu mực có từ lúc nào?", "When did the ink first exist?"),
      hint("Mở lại giấy khám hàng và cả hai hình đồng hồ.", "Reopen the pass and both clock views."),
      hint("Giấy khám hàng đã đóng dấu trước lúc ghe đi, mang tên một người đang nghỉ phép.", "The inspection was stamped before departure, in the name of a man on leave."),
    ],
  },
  {
    lines: [
      { who: "bayghe", lie: true, vi: "Trăm hai chục bao đó giờ còn nguyên dưới khoang. Bao nào cũng là gạo.", en: "The same hundred and twenty sacks are down there now. Every one was rice." },
      TRUE3.cabin,
      TRUE3.castoff,
    ],
    answer: ["c3tally", "c3opium"],
    solve: [
      { who: "dong", show: [{ sheet: "tallystick" }, { sheet: "row3" }], vi: "Còn một trăm mười hai bao. Bao số ba đỏ mất hết. Bánh này lòi ra từ chỗ rách trên một trong tám bao đó.", en: "A hundred and twelve left. Every red three gone. This came through the tear in one of those eight." },
      { who: "bayghe", vi: "Một bao. Mấy bao kia cậu có mở ra coi đâu.", en: "One sack. You never opened the others." },
    ],
    wrong: hint("Bản kê khai 120 bao. Sổ cẩu hàng ghi là gạo, không đếm được trong khoang bây giờ còn mấy bao. Bọc đồ của Út lấy ở tiệm, đâu phải trên ghe. Chưa có bằng chứng Anh Mập biết trong bao có gì.", "The manifest declares 120. The crane return calls the goods rice and can't count the hold now. Út's shop bundle came from another place. No proof Mập knew the contents."),
    hints: [
      hint("Kiểm tra cả số bao lẫn thứ đựng bên trong.", "Test both number and contents."),
      hint("So hai lần đếm rồi mở lại hình bao rách.", "Compare the two counts and reopen the split sack."),
      hint("Tám vạch đỏ không còn bao nào tương ứng trên ghe. Bánh thuốc lấy từ nhóm đó.", "Eight red cuts have no sacks left aboard. The cake came from that group."),
    ],
  },
  {
    lines: [
      TRUE3.cabin,
      { who: "bayghe", lie: true, vi: "Thằng nhỏ một mình xuống ăn cắp hàng. Dưới ghe có ai cần gặp nó đâu. Tối nay chẳng ai xuống phát công. Từ chín tới mười giờ tôi ở trên bờ. Phiếu dầu đó người khác ký.", en: "The boy came alone to steal cargo. Nobody had business with him aboard. No pay call tonight. I was ashore from nine till ten. That's somebody else's mark on the oil chit." },
      TRUE3.castoff,
    ],
    answer: ["c3note", "c2bundle", "c3bachin", "c3map"],
    then: [{
      ask: { who: "dong", vi: "Vậy là rõ thằng nhỏ tới vì chuyện gì. Còn ông với tiền công thì sao? Ai có thể tới chỗ nó?", en: "So that's what brought the boy. Now, your pay, and yourself. Who could have reached him?" },
      answer: ["c3tally", "c3manifest"],
    }],
    solve: [
      { who: "dong", show: [{ sheet: "clip" }, { sheet: "log" }, { sheet: "chits" }], vi: "Nó tới vì xấp giấy này. Ông chủ tiệm đi kiếm nó. Đèn tắt được ba phút thì tiền công của ông xuống ghe. Mập thấy hai người xuống khoang. Còn đây là chính tay ông ký ở buồng kế bên.", en: "He came about these sheets. The shopkeeper was looking for him. Your pay came aboard three minutes after the lights went out. Mập saw two go below. And this is your own hand in the next room." },
      { who: "bayghe", vi: "Tôi ở trong đó. Tôi nghe một bao đổ xuống. Tôi cứ ngồi im, chẳng dám ló đầu ra.", en: "I was in there. I heard a sack go over. I kept my head down." },
    ],
    wrong: hint("Mảnh giấy hẹn Đông mười giờ, không cho biết lúc đánh. Riêng phiếu việc không nói có ai hăm doạ. Áo đen và cái cúi chào không nhận diện được ai trong hai người khách.", "The note sets a ten o'clock meeting, no time for the blow. The order alone says nothing about a threat. Black cloth and a bow identify neither visitor."),
    hints: [
      hint("Xét riêng lý do tới và những ai tới được chỗ nó.", "Separate the reason for the visit from the people within reach."),
      hint("Đối lời đòi với giấy tập ký. Xem lời ở quán, mục tiền công và phiếu trong buồng.", "Read the demand against the trials. Check the stall, the pay entry and the cabin chit."),
      hint("Tiệm đòi xấp giấy. Người bên hãng ký trên ghe lúc 21:33, tài công ký cạnh khoang lúc 21:35.", "The shop wanted the sheets. A company visitor signed aboard at 21:33 and the skipper signed beside the hold at 21:35."),
    ],
  },
  {
    lines: [
      TRUE3.castoff,
      TRUE3.cabin,
      { who: "bayghe", lie: true, vi: "Ghe số 3 là của tôi. Mấy số đó là số chỗ đậu. Chuyến giao hàng lên tàu đó chẳng dính dáng gì tới sổ sách ông Đức ký.", en: "No. 3 belongs to me. That run to the ship has nothing to do with the books Mr Đức signed. Those figures are berth numbers." },
    ],
    answer: ["c3manifest", "c3crane", "c2ledger"],
    then: [{ ask: { who: "dong", face: "thinking", vi: "Số chỗ đậu à? Vậy lần theo ghe số 3 thử coi.", en: "Berth numbers? Then let's follow No. 3 and see." }, form: () => berthForm() }],
    solve: [
      { who: "dong", show: [{ sheet: "manifests" }, { sheet: "spread" }, { sheet: "crane" }], vi: "Chỗ đậu thứ ba, thứ tư, thứ sáu. Số ba đi theo ghe. Ghe của Công ty Đông. Đúng mười hai giờ rưỡi khuya, tám bao từ ghe đó sang tàu Jeanne-Marie. Còn đây là sổ năm nào cha tôi cũng ký.", en: "Third berth, fourth berth, sixth berth. The three goes with the hull. The Đông Company's hull. And at half past midnight eight sacks went from her to the Jeanne-Marie. Here's the book Father signed every year." },
      { who: "bayghe", vi: "Tôi chạy chiếc ghe này mười một năm rồi. Đêm nào có chuyến hàng cũng có người bên hãng đem phong bì tiền chuyến xuống. Tôi biết vậy thôi, không hỏi thêm.", en: "Eleven years I've run her. On shipment nights a company man brings the trip envelope. That's as far as I ask." },
    ],
    wrong: hint("Bảy ký với tư cách tài công. Comptoir đặt chỗ gửi hàng. Không ai trong hai bên đứng tên chủ ghe.", "Bảy signs as skipper. The Comptoir books the cargo. Neither is listed as owner."),
    hints: [
      hint("Theo một số qua nhiều chỗ đậu.", "Follow the same number through different berths."),
      hint("Tìm biên nhận của tàu tháng 7 và 8 trên tờ đã điền rồi đối tờ khai.", "Find the July and August ship receipts on your sheet and match their declarations."),
      hint("Số ba vẫn còn khi chỗ đậu đổi từ 3 qua 4 tới 6. So tên chủ ghe với số ghe trên bảng kê cẩu hàng.", "The three survives changes from berth 3 to 4 to 6. Compare the owner with the hull on the crane return."),
    ],
  },
];

// What is wrong with an answer given on paper.
const WRONG3 = {
  strike: {
    K07: hint("Bỏ tờ đó thì có chuyến thiếu biên nhận.", "Take that one out and a sailing has no receipt."),
    S16: hint("Bỏ S16 thì ghe số 4 cần biên nhận sáu bao mà chỉ còn loại tám bao.", "Without S16, No. 4 needs a receipt for six and only receipts for eight are left."),
    K12: hint("Bỏ K12 thì Vĩnh Long có hai nghĩa khác nhau.", "Without K12, Vĩnh Long would mean two different things."),
  },
  twice: hint("Mỗi lô một biên nhận. Có tờ bị dùng hai lần.", "One receipt per lot. One of these is used twice."),
  receipt: hint("Có biên nhận không khớp số bao hay không khớp đêm ghe đi.", "One of these receipts doesn't fit its boat's count, or its night."),
  hundred: hint("100$ thuộc ghe mang số 3 dù cả hai cùng đi ngày mười lăm.", "The 100$ belongs to the hull numbered 3, even though both went out on the fifteenth."),
  sums: hint("Số tiền chưa khớp sổ nợ. Tính ngày lúc đi, kể cả khi qua nửa đêm mới giao.", "The sums don't match the ledger. Date by departure, even when landing after midnight."),
  bnBerth: hint("Chỗ đậu 3 dùng cho hai ghe, còn ghe số 3 dùng chỗ 3, 6 và 4.", "Berth 3 serves two hulls, and No. 3 uses berths 3, 6 and 4."),
  khShip: hint("Tên tàu thay đổi mà chữ tắt thì không.", "The ship's name changes. The initials don't."),
  toTown: hint("Lô có dấu đâu có tới tỉnh nào trong hai tỉnh đó. Nó giao xong trước khi ghe về.", "Neither town is the first handover. The marked lot is gone before the boat gets there."),
  time: hint("Dấu không khớp cột đó. Phải có một cột trùng hết cả năm chuyến.", "The stamps don't match that column every time. One column fits all five runs."),
  gloss: hint("Nghĩa của năm mục chưa khớp với các chuyến.", "The meanings don't fit the runs yet."),
  berth: {
    july: hint("Ngày 15/7 chỗ đậu 3 dành cho ghe 4. Phải theo ghe số 3.", "On 15 July berth 3 belongs to hull 4. It's No. 3 I have to follow."),
    aug: hint("Chuyến 6/8 từ chỗ đậu 6 giao cho xe ra ga. Không có biên nhận của tàu.", "The 6 August run from berth 6 went to station carts. It has no ship receipt."),
    hull4: hint("Chỗ đậu đó là của ghe số 4.", "That berth was hull 4's."),
    other: hint("Sáu và tám chỉ là số bao ở vài chuyến. Phải coi cột chỗ đậu.", "Six and eight only count sacks on certain runs. It's the berth column that matters."),
  },
};
