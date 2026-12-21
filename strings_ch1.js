// Chapter 1 — "Death in a Locked Room": all player-facing text, Vietnamese and English.
// Lines follow game-script-full(.vi).md §1.1–1.10; edit wording here only.
Object.assign(UI, {
  chapter1: { vi: "Chương 1", en: "Chapter 1" },
  chapter1Title: { vi: "Người chết trong phòng khoá", en: "Death in a Locked Room" },
  playCh1: { vi: "Chương 1", en: "Chapter 1" },
  continueCh1: { vi: "Sang Chương 1", en: "On to Chapter 1" },
  toCorridor: { vi: "Hành lang bếp", en: "Kitchen corridor" },
  toParlour: { vi: "Phòng khách", en: "Parlour" },
  toGarden: { vi: "Vườn sau", en: "Back garden" },
  toStudy: { vi: "Phòng làm việc", en: "The study" },
  reconstruct: { vi: "Dựng lại hiện trường", en: "Reconstruct the scene" },
  confront: { vi: "Đối chất", en: "Cross-examine" },
  interrogation: { vi: "Thẩm vấn — Bót Catinat", en: "Interrogation — Bót Catinat" },
  testimonyCh1: { vi: "Đối chất — Biệt thự họ Đông", en: "Cross-examination — the Đông villa" },
  recon1: { vi: "Cha ngã xuống lúc mấy giờ? Chọn vật chứng cho biết.", en: "When did Father fall? Pick the evidence that tells you." },
  recon2: { vi: "Ai đó đã vào bằng cửa ngách. Vật gì chứng tỏ?", en: "Someone came in through the side door. What proves it?" },
  recon3: { vi: "Cửa chính đã được khoá từ phía nào?", en: "From which side was the main door locked?" },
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
  bail: {
    img: "ev_bail.jpg",
    name: { vi: "Giấy bảo lãnh", en: "Bail paper" },
    desc: {
      vi: "Chú Tư tự tay điền cả tờ: họ tên Đông Lâm, phố Khổng Tử, Chợ Lớn, chú ruột, số tiền viết bằng chữ, ngày 15/9. Chú ký, thư ký Bót ký xác nhận.",
      en: "Uncle Tư filled in the whole form in his own hand: Đông Lâm, rue Khổng Tử, Chợ Lớn, uncle, the sum written out in words, 15/9. He signed; the Bót clerk countersigned.",
    },
  },
  autopsy: {
    img: "ev_autopsy.jpg",
    name: { vi: "Biên bản khám nghiệm sơ bộ", en: "Preliminary autopsy report" },
    desc: {
      vi: "Bác sĩ pháp y, 20:00. Chết trong khoảng 18:30–19:30. Một cú đập duy nhất vào thái dương, khớp với cạnh bàn: bị xô ngã, không phải bị đánh. Cơm tối gần như chưa tiêu. Đồng hồ quả quýt trong túi gi-lê bên trái, đúng bên người áp xuống sàn: kính vỡ, kim phút cong.",
      en: "Police doctor, 8 p.m. Death between 6:30 and 7:30. A single blow to the temple, matching the desk corner: a fall after a push, not a beating. Dinner barely digested. The pocket watch was in the left waistcoat pocket, on the side he fell on: glass broken, minute hand bent.",
    },
  },
  statements: {
    img: "ev_statements.jpg",
    name: { vi: "Hồ sơ lời khai", en: "Police statement file" },
    desc: {
      vi: "Khiêm: “Tôi ở trong bếp suốt buổi tối, không ai đi qua hành lang bếp.” “Tôi thấy cậu Đông chạy ra qua vườn.” “Chìa chủ số 1 chưa rời thắt lưng tôi.” · Lài: “Sáu rưỡi tôi thấy ông chủ chỉnh đồng hồ quả quýt theo đồng hồ phòng khách.” “Đồng hồ phòng khách vừa điểm bảy giờ thì tôi nghe ông chủ ho.” · Thím Năm: “Sáu giờ ba mươi lăm tôi để khay trà ngoài bàn hành lang rồi ra đầu ngõ mua đá. Về thì bảy giờ năm. Khay trà mất rồi.” · Kèm bản vẽ dấu chân lúc 20:15; góc giấy có chữ bút chì: “giày đế đinh?”",
      en: "Khiêm: “I was in the kitchen all evening; nobody went down the kitchen corridor.” “I saw Master Đông run off through the garden.” “Master key No. 1 never left my belt.” · Lài: “At half past six I saw the master set his pocket watch by the parlour clock.” “The parlour clock had just struck seven when I heard the master cough.” · Thím Năm: “At six thirty-five I put the tea tray on the corridor table and went to the corner for ice. I came back at five past seven. The tray was gone.” · Attached: the footprint sketch, 8:15 p.m.; pencilled in the corner: “hobnailed?”",
    },
  },
  watch: {
    img: "ev_watch.jpg",
    name: { vi: "Đồng hồ quả quýt", en: "Pocket watch" },
    desc: { vi: "Của cha. Mặt kính vỡ, kim phút cong. Dừng ở 6 giờ 50.", en: "Father's. Glass broken, minute hand bent. Stopped at 6:50." },
  },
  letter: {
    img: "ev_letter.jpg",
    name: { vi: "Thư tống tiền", en: "Blackmail letter" },
    desc: { vi: "Viết tay: “Tiền hay mạng.” Dấu xi đỏ, giấy dó in nổi, thoang thoảng mùi nhang.", en: "Handwritten: “Your money or your life.” Red wax seal, embossed bark paper, a faint smell of incense." },
  },
  key2: {
    img: "ev_key2.jpg",
    name: { vi: "Chìa số 2", en: "Key No. 2" },
    desc: { vi: "Chìa riêng của cha. Nằm trên sàn, cách cửa chính gần một mét. Một vệt trầy mới chạy thẳng từ khe cửa tới chỗ chìa.", en: "Father's own key. On the floor almost a metre inside the main door. A fresh scratch runs straight from the gap under the door to the key." },
  },
  tea: {
    img: "ev_tea.jpg",
    name: { vi: "Chén trà", en: "Tea cup" },
    desc: { vi: "Chén trà trên khay trà của nhà bếp, nằm trên bàn giấy của cha. Trà đổ gần mép bàn.", en: "A tea cup on the kitchen's tea tray, on Father's desk. Tea spilled near the edge." },
  },
  scrap: {
    img: "ev_scrap.jpg",
    name: { vi: "Mẩu giấy cháy", en: "Burnt scrap" },
    desc: { vi: "Trong gạt tàn, còn đọc được: “Kính gửi ông Th…”, “…xin chịu trách nhiệm…”, “…ghe B.N.…”", en: "In the ashtray, still legible: “Dear Mr Th…”, “…accept full responsibility…”, “…barge B.N.…”" },
  },
  envelope: {
    img: "ev_envelope.jpg",
    name: { vi: "Phong bì rỗng", en: "Empty envelope" },
    desc: { vi: "Dấu bưu điện Thủ Dầu Một, ngày 11/9. Gửi cho cha. Người gửi: “L.” Bên trong không còn gì.", en: "Thủ Dầu Một postmark, 11 Sept. Addressed to Father. Sender: “L.” Nothing inside." },
  },
  footprints: {
    img: "ev_footprints.jpg",
    name: { vi: "Dấu chân dưới mái hiên", en: "Footprints under the eaves" },
    desc: { vi: "Dưới mái hiên cửa bếp, mưa không tạt tới. Bước rất ngắn, gót lún sâu, mũi nông, bùn bắn ra sau gót. Đế cao su. Mũi giày hướng ra vườn.", en: "Under the kitchen eaves, out of the rain. Very short strides, deep heels, shallow toes, mud kicked out behind the heel. Rubber soles. Toes pointing out to the garden." },
  },
});

const SCRIPT1 = {
  // 1.1 — CG, 19:40
  open: [
    { who: "narr", vi: "Chủ nhật, 14 tháng Chín 1930. 19 giờ 40. Biệt thự họ Đông.", en: "Sunday, 14 September 1930. 7:40 p.m. The Đông family villa." },
    { who: "vasseur", vi: "Không ai được động đậy! — Cậu kia. Tránh xa cái xác ra.", en: "Nobody move! — You. Step away from the body." },
    { who: "dong", face: "surprised", vi: "…Cha?", en: "…Father?" },
    { who: "vasseur", vi: "Đông, con trai người chết. Sáu giờ hai mươi ra khỏi cổng, miệng vẫn còn chửi ông cụ. Bảy giờ hai mươi đã quay về. Khéo thật. Cậu đi theo tôi.", en: "Đông, son of the deceased. Out the gate at twenty past six, still cursing the old man. Back already at twenty past seven. Very convenient. You're coming with me." },
  ],
  // 1.2 — interrogation room
  room: [
    { who: "narr", vi: "Bót Catinat. Phòng thẩm vấn. Ban đêm.", en: "Bót Catinat, Sûreté headquarters. The interrogation room. Night." },
    { who: "vasseur", face: "stern", vi: "Cửa chính khoá, chìa của ông ấy nằm ngay sau cánh cửa, cửa ngách cài then. Ông ấy tự nhốt mình trong đó, và chỉ mở cho người nhà. Người nhà duy nhất cãi nhau với ông ấy tối nay đang ngồi trước mặt tôi.", en: "Main door locked, his key on the floor right behind it, side door bolted. He shut himself in and opened only to family. The only family who quarrelled with him tonight is sitting in front of me." },
  ],
  roomHint: [{ who: "dong", face: "thinking", vi: "(Mình chưa có gì trong tay. Chưa thể đưa vật chứng. Chỉ có thể hỏi thêm.)", en: "(I've got nothing in my hands. Nothing to present. All I can do is press him.)" }],
  roomPresent: [{ who: "vasseur", face: "skeptical", vi: "Cậu định đưa tôi xem cái gì? Túi cậu rỗng không.", en: "What are you going to show me? Your pockets are empty." }],
  roomPress: [
    { who: "dong", face: "angry", vi: "Ông chưa hỏi tôi một câu nào mà đã kết luận rồi.", en: "You've decided before you've asked me a single question." },
    { who: "vasseur", vi: "Thì tôi hỏi đây. Nào. Cậu với cha cậu cãi nhau chuyện gì?", en: "Then I'm asking. So. What did you and your father argue about?" },
    { who: "dong", face: "sad", vi: "…Tôi không biết. Tôi không để cha nói hết.", en: "…I don't know. I didn't let him finish." },
  ],
  // 1.3 — the dinner, 18:00
  dinner: [
    { who: "narr", vi: "Trước đó. 18 giờ. Phòng ăn.", en: "Earlier that evening. 6 p.m. The dining room." },
    { who: "father", vi: "Ngồi đi. Ăn đã. …Khiêm, đóng cửa lại.", en: "Sit. Eat first. …Khiêm, close the door." },
    { who: "khiem", vi: "Vâng, thưa ông.", en: "Yes, sir." },
    { who: "father", face: "stern", vi: "Đông. Chuyện công việc…—", en: "Đông. About the business…—" },
  ],
  dinnerChoices: [
    { vi: "“Có phải chuyện ‘thoả thuận’ với Lemaire không?”", en: "“Is this about Lemaire's ‘arrangement’?”" },
    { vi: "“Cha lại tính thuyết giảng con về chuyện làm thám tử à?”", en: "“Are you going to lecture me about being a detective again?”" },
  ],
  dinnerA: [
    { who: "dong", face: "angry", vi: "Có phải chuyện “thoả thuận” với Lemaire không?", en: "Is this about Lemaire's “arrangement”?" },
    { who: "father", face: "stern", vi: "Ai nói với con thứ đó?", en: "Who told you that?" },
    { who: "dong", face: "angry", vi: "Cha làm tay sai cho Mật thám từ bao giờ vậy?", en: "Since when do you work for the Sûreté?" },
    { who: "father", vi: "Con không hiểu đâu. Để cha nói hết đã—", en: "You don't understand. Let me finish—" },
    { who: "dong", face: "angry", vi: "Con không muốn nghe.", en: "I don't want to hear it." },
  ],
  dinnerB: [
    { who: "dong", face: "angry", vi: "Cha lại tính thuyết giảng con về chuyện làm thám tử à?", en: "Are you going to lecture me about being a detective again?" },
    { who: "father", face: "stern", vi: "Bỏ cái nghề thám tử đó đi. Về đây tiếp quản công việc làm ăn của nhà mình. Cha già rồi—", en: "Give up this detective business. Come home and take over the family firm. I'm getting old—" },
    { who: "dong", face: "angry", vi: "Lần nào cũng vậy. Cha chưa bao giờ hỏi con muốn gì.", en: "Every time. You've never once asked what I want." },
    { who: "father", vi: "Để cha nói hết đã—", en: "Let me finish—" },
    { who: "dong", face: "angry", vi: "Con không muốn nghe.", en: "I don't want to hear it." },
  ],
  dinnerEnd: [
    { who: "narr", vi: "Đông đứng dậy.", en: "Đông stands up." },
    { who: "father", vi: "Đông. Lemaire không phải bạn của cha.", en: "Đông. Lemaire is not my friend." },
    { who: "narr", vi: "Đông không quay lại.", en: "Đông doesn't turn back." },
  ],
  // the cutscene that follows the dinner (bg per line)
  afterDinner: [
    { who: "narr", bg: "bg_v_corridor.jpg", vi: "Dưới bếp, Thím Năm ngừng tay, nghe tiếng cãi nhau vọng xuống.", en: "In the kitchen, Thím Năm stops working and listens to the shouting." },
    { who: "narr", bg: "bg_v_gate.jpg", fx: "rain", vi: "Đông bước ra cổng trước, đóng sầm cổng. Qua cửa sổ bếp, Lài nhìn theo.", en: "Đông walks out of the front gate and slams it. From the kitchen window, Lài watches him go." },
    { who: "narr", vi: "Một tiếng đồng hồ lang thang dọc bến sông, dưới mưa.", en: "An hour wandering along the river, in the rain." },
    { who: "narr", vi: "19 giờ 20. Đông quay về để xin lỗi cha. Vừa tới cổng đã nghe tiếng Lài khóc vọng ra từ phòng làm việc của cha.", en: "7:20 p.m. Đông comes back to apologise to his father. At the gate he hears Lài crying in his father's study." },
  ],
  roomAfter: [
    { who: "vasseur", vi: "Không biết. Tiện thật. Đêm nay cậu ngủ lại đây.", en: "You don't know. How convenient. You'll spend the night here." },
  ],
  // 1.4 — front desk, next morning
  desk: [
    { who: "narr", vi: "Sáng hôm sau. Quầy tiếp dân, Bót Catinat.", en: "The next morning. The front desk, Bót Catinat." },
    { who: "narr", give: "bail", vi: "Chú Tư nộp tiền bảo lãnh, tự tay điền cả tờ giấy — họ tên, địa chỉ, quan hệ, số tiền viết bằng chữ, ngày 15/9 — rồi ký. Viên thư ký ký xác nhận.", en: "Uncle Tư pays the bail and fills in the whole form in his own hand — name, address, relationship, the sum in words, the date, 15/9 — then signs. The clerk countersigns." },
    { who: "tu", face: "scowl", vi: "Cha mày với tao cãi nhau ba chục năm. Không có nghĩa tao để người ta treo cổ con ổng.", en: "Your father and I fought for thirty years. Doesn't mean I'll let them hang his son." },
    { who: "vasseur", to: "dong", face: "stern", vi: "Cậu vẫn đang là nghi phạm chính trong vụ này. Không được phép rời Sài Gòn – Chợ Lớn đâu đấy.", en: "You're still the main suspect in this case. You are not to leave Saigon or Chợ Lớn." },
    { who: "narr", vi: "Ra tới cửa, Chú Tư dúi cho Đông một xấp giấy.", en: "At the door, Uncle Tư slips Đông a sheaf of papers." },
    { who: "tu", to: "dong", give: "autopsy", vi: "Bản sao hồ sơ. Ở cái bót này, tiền mua được nhiều thứ.", en: "Copy of the file. In this station, money buys a lot." },
    { who: "dong", give: "statements", face: "thinking", vi: "(Biên bản khám nghiệm. Lời khai của cả nhà. Về biệt thự thôi.)", en: "(The autopsy report. Everyone's statements. Back to the villa.)" },
  ],
  // 1.5 — the study
  studyIntro: [
    { who: "dong", face: "sad", vi: "(Phòng làm việc của cha. Cửa chính bị phá. Cửa ngách vẫn cài then từ bên trong.)", en: "(Father's study. The main door broken in. The side door still bolted from inside.)" },
    { who: "dong", face: "thinking", vi: "(Nếu ông Vasseur không chịu nhìn, thì mình nhìn.)", en: "(If Vasseur won't look, I will.)" },
  ],
  studySpots: {
    watch: [
      { who: "dong", face: "sad", vi: "Đồng hồ quả quýt của cha. Mặt kính vỡ, kim phút cong.", en: "Father's pocket watch. The glass is broken, the minute hand bent." },
      { who: "dong", face: "thinking", give: "watch", vi: "Dừng ở 6 giờ 50.", en: "Stopped at 6:50." },
    ],
    letter: [
      { who: "dong", face: "thinking", vi: "Một lá thư viết tay, giấy dó in nổi, dấu xi đỏ. “Tiền hay mạng.”", en: "A handwritten letter on embossed bark paper, a red wax seal. “Your money or your life.”" },
      { who: "dong", face: "thinking", give: "letter", vi: "Thoang thoảng mùi nhang. Ai tống tiền cha?", en: "A faint smell of incense. Who was blackmailing Father?" },
    ],
    key2: [
      { who: "dong", face: "thinking", vi: "Chìa số 2, chìa riêng của cha. Nằm trên sàn… gần một mét tính từ cửa.", en: "Key No. 2, Father's own key. On the floor… almost a metre from the door." },
      { who: "dong", face: "thinking", give: "key2", vi: "Và một vệt trầy mới trên sàn gỗ, chạy thẳng từ khe cửa tới chỗ chìa.", en: "And a fresh scratch on the floorboards, running straight from the gap under the door to the key." },
    ],
    tea: [
      { who: "dong", face: "thinking", give: "tea", vi: "Khay trà của nhà bếp, trên bàn giấy của cha. Trà đổ gần mép bàn.", en: "The kitchen's tea tray, on Father's desk. Tea spilled near the edge." },
    ],
    ash: [
      { who: "dong", face: "thinking", vi: "Trong gạt tàn, giấy bị đốt. Còn một mẩu đọc được…", en: "Burnt paper in the ashtray. One scrap is still legible…" },
      { who: "dong", face: "thinking", give: "scrap", vi: "“Kính gửi ông Th…” “…xin chịu trách nhiệm…” “…ghe B.N.…”", en: "“Dear Mr Th…” “…accept full responsibility…” “…barge B.N.…”" },
    ],
    drawer: [
      { who: "dong", face: "thinking", vi: "Ngăn kéo. Một phong bì, dấu bưu điện Thủ Dầu Một, ngày 11/9. Người gửi chỉ ký “L.”", en: "The drawer. An envelope, Thủ Dầu Một postmark, 11 September. The sender signs only “L.”" },
      { who: "dong", face: "thinking", give: "envelope", vi: "Rỗng không.", en: "Empty." },
    ],
    sideDoor: [
      { who: "dong", face: "thinking", vi: "Cửa ngách thông ra hành lang bếp. Chỉ có then cài phía trong. Cha lúc nào cũng cài then.", en: "The side door to the kitchen corridor. Only a bolt, on the inside. Father always bolted it." },
    ],
    window: [
      { who: "dong", face: "thinking", vi: "Cửa sổ trông ra lối đi hông nhà, có giàn hoa giấy.", en: "The window onto the side passage, with the bougainvillea." },
    ],
    door: [
      { who: "dong", face: "thinking", vi: "Cửa chính. Khung cửa vỡ toác quanh ổ khoá. Tối qua người nhà phải phá cửa mới vào được.", en: "The main door. The frame split around the lock. Last night they had to break it in." },
    ],
  },
  studyMore: [{ who: "dong", face: "thinking", vi: "(Còn hành lang bếp và vườn sau, rồi Chú Tư đang đợi ở phòng khách. Phải nghe người trong nhà nói, và xem chỗ ông Khiêm bảo mình đã chạy qua.)", en: "(There's still the kitchen corridor and the garden, and Uncle Tư is waiting in the parlour. I need to hear the household, and see where Khiêm says I ran.)" }],
  studyReady: [{ who: "dong", face: "thinking", vi: "(Đủ rồi. Thử dựng lại chuyện đã xảy ra trong căn phòng này.)", en: "(That's enough. Let's rebuild what happened in this room.)" }],
  // 1.6 — corridor and kitchen
  corridorIntro: [{ who: "dong", face: "thinking", vi: "(Hành lang bếp. Cái bàn nhỏ để khay trà, cửa ngách phòng cha, và cửa bếp ra vườn ở cuối.)", en: "(The kitchen corridor. The little table for the tea tray, the side door to Father's study, the kitchen door to the garden at the end.)" }],
  parlourIntro: [{ who: "dong", face: "thinking", vi: "(Phòng khách. Chú Tư tới, đang đợi mình.)", en: "(The parlour. Uncle Tư has come over and is waiting for me.)" }],
  khiem: [
    { who: "khiem", face: "sorrow", vi: "Cậu Đông. Tôi rất tiếc.", en: "Master Đông. I'm so sorry." },
    { who: "khiem", vi: "Tôi ở trong bếp suốt buổi tối. Không ai đi qua hành lang bếp cả.", en: "I was in the kitchen all evening. Nobody went down the kitchen corridor." },
    { who: "khiem", face: "tense", vi: "Chìa chủ số 1 chưa rời thắt lưng tôi. Cậu xem đây.", en: "Master key No. 1 never left my belt. See for yourself." },
    { who: "dong", face: "thinking", vi: "(Ông giơ chùm chìa lên. Một chiếc đeo thẻ “1”.)", en: "(He holds up his key ring. One key wears a tag marked “1”.)" },
  ],
  khiemAgain: [{ who: "khiem", face: "tense", vi: "Tôi đã khai hết với ông đại uý rồi, thưa cậu.", en: "I've told the captain everything, sir." }],
  lai: [
    { who: "lai", face: "crying", vi: "Cậu Đông… con xin lỗi, con không nín được…", en: "Master Đông… I'm sorry, I can't stop crying…" },
    { who: "lai", vi: "Sáu rưỡi con thấy ông chủ chỉnh đồng hồ quả quýt theo đồng hồ phòng khách, như mọi tối.", en: "At half past six I saw the master set his pocket watch by the parlour clock, like every evening." },
    { who: "lai", vi: "Đồng hồ phòng khách vừa điểm bảy giờ thì con nghe ông chủ ho trong phòng.", en: "The parlour clock had just struck seven when I heard the master cough in his room." },
    { who: "lai", face: "frightened", vi: "Ông chủ lúc nào cũng để chìa cắm trong ổ, phía trong.", en: "The master always leaves his key in the lock, on the inside." },
  ],
  laiAgain: [{ who: "lai", face: "crying", vi: "Con thấy cậu ra cổng trước mà… con thấy qua cửa sổ bếp…", en: "I saw you go out the front gate… through the kitchen window…" }],
  thimnam: [
    { who: "thimnam", face: "worried", vi: "Cậu Đông, cậu ăn gì chưa? …Thôi, để thím nói chuyện chính.", en: "Master Đông, have you eaten? …No, let me tell you what matters." },
    { who: "thimnam", vi: "Đồng hồ bếp chỉ sáu giờ ba mươi lăm thì thím để khay trà ngoài bàn đây, rồi ra đầu ngõ mua đá. Về thì bảy giờ năm, khay trà mất rồi.", en: "The kitchen clock said six thirty-five when I put the tray out here and went to the corner for ice. I came back at five past seven and the tray was gone." },
    { who: "thimnam", face: "worried", vi: "Ông Tây có hỏi, thím khai rồi, mà ổng đâu có để tâm.", en: "The Frenchman asked, I told him, but he didn't care." },
  ],
  thimnamAgain: [{ who: "thimnam", face: "smile", vi: "Lát thím nấu cháo cho cậu. Đừng có bỏ bữa.", en: "I'll make you some rice porridge later. Don't skip meals." }],
  tu: [
    { who: "tu", face: "concerned", vi: "Mấy tuần nay anh tao lo lắm. Cứ nhắc “sổ sách”. Có lần còn chửi “lũ chó Mật thám”.", en: "My brother had been worried for weeks. Kept saying “the books”. Once he cursed “those Sûreté dogs”." },
    { who: "tu", vi: "Tối qua tao ở Chợ Lớn.", en: "I was in Chợ Lớn last night." },
  ],
  tuLetter: [
    { who: "tu", face: "scowl", vi: "Đưa tao coi. …Giấy lạ thì đem hỏi Dì Ba, như hồi nhỏ mày vẫn làm.", en: "Let me see that. …Strange paper, take it to Auntie Ba, like you always did as a boy." },
  ],
  tuAgain: [{ who: "tu", face: "scowl", vi: "Còn đứng đó làm gì? Đi làm việc của mày đi.", en: "What are you standing there for? Go and do your job." }],
  table: [{ who: "dong", face: "thinking", vi: "Cái bàn nhỏ cuối hành lang. Sáu giờ ba mươi lăm khay trà nằm ở đây. Bảy giờ năm thì không còn.", en: "The little table at the end of the corridor. At 6:35 the tray was here. By 7:05 it was gone." }],
  // 1.7 — the garden
  gardenIntro: [{ who: "dong", face: "thinking", vi: "(Vườn sau. Đất còn ướt mưa. Ông Khiêm nói tôi chạy ra lối này.)", en: "(The back garden. The ground's still wet. Khiêm says I ran out this way.)" }],
  prints: [
    { who: "dong", face: "thinking", vi: "Dấu chân dưới mái hiên cửa bếp. Mưa không tạt tới nên còn nguyên, khớp với bản vẽ của cảnh sát.", en: "Footprints under the kitchen eaves. The rain didn't reach them, so they match the police sketch." },
    { who: "dong", face: "thinking", vi: "Bước rất ngắn. Gót lún sâu, mũi nông. Bùn bắn ra phía sau gót. Đế cao su.", en: "Very short strides. Deep heels, shallow toes. Mud kicked out behind the heel. Rubber soles." },
    { who: "dong", face: "thinking", give: "footprints", vi: "Mũi giày hướng ra vườn, như có người từ trong nhà chạy ra.", en: "Toes pointing out to the garden, as if someone ran out of the house." },
  ],
  well: [
    { who: "dong", face: "thinking", vi: "Nắp giếng bị xê dịch. Thành giếng có một vết trầy mới.", en: "The well cover has been shifted. A fresh scrape on the rim." },
    { who: "dong", vi: "Đại uý, cho người xuống giếng xem.", en: "Captain, send someone down the well." },
    { who: "vasseur", face: "skeptical", vi: "Tôi không cho người lặn giếng chỉ vì một vết trầy.", en: "I'm not sending a man down a well over a scratch." },
    { who: "dong", face: "thinking", vi: "(Ghi vào mục nghi vấn.)", en: "(Noted under Doubts.)" },
  ],
  vasseurGarden: [{ who: "vasseur", face: "stern", vi: "Tôi để cậu xem vì luật cho phép. Đừng có đụng vào cái gì.", en: "I'm letting you look because the law allows it. Don't touch anything." }],
  // 1.8 — reconstruction
  reconIntro: [{ who: "dong", face: "thinking", vi: "(Dựng lại từng bước. Cha ngã lúc nào, ai vào bằng lối nào, cửa khoá từ phía nào.)", en: "(Step by step. When Father fell, who came in which way, which side the door was locked from.)" }],
  recon1: [{ who: "dong", face: "thinking", vi: "(Đồng hồ vỡ trong túi gi-lê, đúng bên cha ngã xuống. Nó dừng lúc cha ngã: 6 giờ 50.)", en: "(The watch broke in his waistcoat pocket, on the side he fell on. It stopped when he fell: 6:50.)" }],
  recon2: [{ who: "dong", face: "thinking", vi: "(Khay trà để ngoài hành lang lúc 6:35, giờ nằm trên bàn cha. Nó vào bằng cửa ngách, và chỉ cha mới mở then được.)", en: "(The tray was in the corridor at 6:35; now it's on Father's desk. It came through the side door, and only Father could draw that bolt.)" }],
  recon3: [{ who: "dong", face: "thinking", vi: "(Chìa rơi khỏi ổ lúc phá cửa thì phải nằm sát chân cửa. Chìa này trượt vào gần một mét: nó bị luồn qua khe cửa, từ bên ngoài.)", en: "(A key knocked out when the door was broken would land at its foot. This one slid almost a metre: it was pushed under the door, from outside.)" }],
  reconWrong: [{ who: "dong", face: "thinking", vi: "(Không… cái này không trả lời được câu đó.)", en: "(No… that doesn't answer it.)" }],
  reconDone: [
    { who: "dong", face: "thinking", vi: "(Cha chết lúc 6 giờ 50, sau khi tự mở then cho một người mang khay trà vào. Người đó khoá cửa từ ngoài rồi luồn chìa vào.)", en: "(Father died at 6:50, after drawing the bolt for someone who brought the tray in. That person locked the door from outside and slid the key back in.)" },
    { who: "dong", face: "angry", vi: "(Mà giờ đó mình đang ở bờ sông. Gọi mọi người ra phòng khách.)", en: "(And at that hour I was by the river. Get everyone into the parlour.)" },
  ],
  // 1.9 — cross-examination
  crossIntro: [
    { who: "vasseur", face: "skeptical", vi: "Cậu muốn nói gì thì nói nhanh. Tôi cho cậu mười phút.", en: "Say what you have to say, and quickly. You get ten minutes." },
    { who: "dong", face: "thinking", vi: "(Bốn lời khai. Bốn chỗ không khớp. Nghe từng câu, rồi đưa vật chứng.)", en: "(Four statements. Four things that don't fit. Hear each one, then present the evidence.)" },
  ],
  statements: [
    {
      who: "lai",
      vi: "Đồng hồ phòng khách vừa điểm bảy giờ thì con nghe ông chủ ho trong phòng.",
      en: "The parlour clock had just struck seven when I heard the master cough in his room.",
      answer: ["watch", "autopsy"],
      press: [
        { who: "dong", vi: "Em chắc là tiếng của cha không?", en: "Are you sure it was Father?" },
        { who: "lai", face: "frightened", vi: "Dạ… tiếng ho của ông chủ mà, con nghe quen lắm…", en: "Yes… it was the master's cough, I know it well…" },
      ],
      solve: [
        { who: "dong", vi: "Sáu rưỡi cha vừa chỉnh đồng hồ theo đồng hồ phòng khách. Nó đúng giờ. Nó vỡ trong túi gi-lê lúc cha ngã, và dừng ở 6 giờ 50.", en: "At half past six Father set his watch by the parlour clock. It was right. It broke in his waistcoat pocket when he fell, and it stopped at 6:50." },
        { who: "dong", face: "angry", vi: "Bảy giờ, cha đã chết rồi. Người ho lúc bảy giờ không phải là cha.", en: "At seven, Father was already dead. Whoever coughed at seven wasn't Father." },
        { who: "lai", face: "frightened", vi: "Vậy… vậy con nghe ai…?", en: "Then… then who did I hear…?" },
      ],
    },
    {
      who: "khiem",
      vi: "Tôi ở trong bếp suốt buổi tối. Không ai đi qua hành lang bếp.",
      en: "I was in the kitchen all evening. Nobody went down the kitchen corridor.",
      answer: ["tea", "statements"],
      press: [
        { who: "dong", vi: "Suốt buổi tối? Không rời bếp lần nào?", en: "All evening? You never left the kitchen?" },
        { who: "khiem", face: "tense", vi: "Không lần nào, thưa cậu.", en: "Not once, sir." },
      ],
      solve: [
        { who: "dong", vi: "Thím Năm để khay trà ngoài bàn hành lang lúc 6 giờ 35. Bảy giờ năm thì nó mất. Sáng nay nó nằm trên bàn giấy của cha.", en: "Thím Năm left the tray on the corridor table at 6:35. By 7:05 it was gone. This morning it's on Father's desk." },
        { who: "dong", face: "angry", vi: "Có người đã bưng nó dọc hành lang, vào bằng cửa ngách. Và cửa ngách chỉ có then phía trong: chính cha đã mở cho người đó vào.", en: "Someone carried it down the corridor and in through the side door. That door only has a bolt on the inside: Father drew it himself, for them." },
        { who: "khiem", face: "tense", vi: "…", en: "…" },
      ],
    },
    {
      who: "vasseur",
      vi: "Khoá từ bên trong, chìa của ông ấy nằm ngay sau cánh cửa.",
      en: "Locked from the inside, his key right behind the door.",
      answer: ["key2"],
      press: [
        { who: "dong", vi: "Ngay sau cánh cửa là cách bao xa?", en: "How far behind the door, exactly?" },
        { who: "vasseur", face: "irritated", vi: "Trên sàn. Sau cửa. Cậu muốn tôi đo bằng thước à?", en: "On the floor. Behind the door. Do you want me to measure it?" },
      ],
      solve: [
        { who: "dong", vi: "Gần một mét. Chìa bị văng ra lúc phá cửa thì phải nằm sát chân cửa.", en: "Almost a metre. A key knocked out when the door was broken would land at its foot." },
        { who: "dong", face: "angry", vi: "Vệt trầy chạy thẳng từ khe cửa tới chỗ chìa. Nó đã bị luồn qua khe cửa, từ ngoài hành lang. Có người khoá cửa từ bên ngoài, rồi trả chìa của cha vào trong.", en: "The scratch runs straight from the gap under the door to the key. It was slid under the door from the hall. Someone locked it from outside and pushed Father's key back in." },
        { who: "vasseur", face: "skeptical", vi: "Khoá từ bên ngoài thì phải có chìa thứ hai.", en: "Locking it from outside takes a second key." },
        { who: "khiem", face: "tense", vi: "Chìa chủ số 1 chưa hề rời thắt lưng tôi.", en: "Master key No. 1 never left my belt." },
        { who: "dong", face: "thinking", vi: "(Ông lại giơ chiếc chìa đeo thẻ “1”. Mình chưa có cách thử. Ghi vào mục nghi vấn.)", en: "(He holds up the key tagged “1” again. I can't test it yet. Noted under Doubts.)" },
      ],
    },
    {
      who: "khiem",
      vi: "Tôi thấy cậu Đông chạy ra qua vườn.",
      en: "I saw Master Đông run off through the garden.",
      answer: ["footprints"],
      press: [
        { who: "dong", vi: "Ông thấy tận mắt?", en: "You saw it with your own eyes?" },
        { who: "khiem", face: "sorrow", vi: "Thấy dáng người chạy, và dấu chân còn đó. Tôi đã chỉ cho ông đại uý.", en: "I saw someone running, and the prints are still there. I showed them to the captain." },
      ],
      solve: [
        { who: "dong", vi: "Người chạy thì bước dài, mũi giày lún sâu. Đây là bước ngắn, gót lún, bùn bắn ra sau gót. Có người đã đi giật lùi vào nhà, để dựng dấu vết một người chạy ra.", en: "A runner takes long strides and digs in his toes. These are short strides, deep heels, mud kicked behind the heel. Someone walked backwards into the house to fake the trail of a man running out." },
        { who: "dong", face: "angry", vi: "Lại là đế cao su. Tôi đi giày da. Và Lài thấy tôi ra bằng cổng trước.", en: "And they're rubber soles. I wear leather shoes. And Lài saw me leave by the front gate." },
        { who: "lai", face: "frightened", vi: "Dạ… con thấy cậu ra cổng trước thật.", en: "Yes… I did see you go out the front gate." },
      ],
    },
  ],
  wrong: [{ who: "vasseur", face: "irritated", vi: "Cái đó thì liên quan gì? Đừng phí thời gian của tôi.", en: "What does that have to do with anything? Don't waste my time." }],
  fail: [
    { who: "vasseur", face: "irritated", vi: "Đủ rồi. Cậu đang đoán mò.", en: "Enough. You're guessing." },
    { who: "dong", face: "thinking", vi: "(Bình tĩnh. Nghe lại từ đầu.)", en: "(Calm down. Start again from the top.)" },
  ],
  allSolved: [
    { who: "vasseur", face: "skeptical", vi: "…Đồng hồ dừng trước bảy giờ. Khay trà đi qua hành lang. Chìa luồn qua khe cửa. Dấu chân đi giật lùi.", en: "…A watch that stopped before seven. A tray that went down the corridor. A key slid under the door. Footprints walked backwards." },
  ],
  // 1.10 — ending
  ending: [
    { who: "vasseur", vi: "Được rồi. Cậu không còn là nghi phạm chính nữa. Nhưng tôi vẫn để mắt tới cậu.", en: "All right. You're no longer the main suspect. But I'm still watching you." },
  ],
  endingStudy: [
    { who: "narr", vi: "Đông một mình trong phòng làm việc của cha. Chiếc phong bì rỗng trong tay.", en: "Đông, alone in his father's study. The empty envelope in his hands." },
    { who: "dong", face: "sad", vi: "Thủ Dầu Một… Cha chết vì thứ từng nằm trong này. Ai đã lấy nó?", en: "Thủ Dầu Một… Father died because of what was in here. Who took it?" },
  ],
};
