// All player-facing text, in Vietnamese and English. Edit wording here only.
const UI = {
  series: { vi: "Đông Tóc Đỏ", en: "The Red-Haired Detective" },
  title: { vi: "HUYẾT ÁN PHỐ CATINAT", en: "BLOOD ON RUE CATINAT" },
  subtitle: { vi: "Sài Gòn · 1930", en: "Saigon · 1930" },
  start: { vi: "Bắt đầu", en: "Start" },
  demoNote: { vi: "Bản demo — Mở đầu", en: "Demo build — Prologue" },
  caseFile: { vi: "Hồ sơ", en: "Case File" },
  close: { vi: "Đóng", en: "Close" },
  present: { vi: "Đưa vật chứng", en: "Present" },
  press: { vi: "Hỏi thêm", en: "Press" },
  examine: { vi: "Xem xét", en: "Examine" },
  talk: { vi: "Nói chuyện", en: "Talk" },
  newEvidence: { vi: "Vật chứng mới: ", en: "New evidence: " },
  pickEvidence: { vi: "Chọn vật chứng để đưa ra", en: "Choose evidence to present" },
  noEvidence: { vi: "Chưa có vật chứng nào.", en: "No evidence yet." },
  clickAnItem: { vi: "Nhấp vào một vật chứng để xem.", en: "Click an item to read it." },
  goUpstairs: { vi: "Lên căn hộ bà Duval", en: "Go up to Mme Duval's flat" },
  questionDuval: { vi: "Hỏi lại bà Duval", en: "Question Mme Duval again" },
  pressure: { vi: "Áp lực", en: "Pressure" },
  testimony: { vi: "Lời khai — Bà Duval", en: "Testimony — Madame Duval" },
  solved: { vi: "✓ đã vạch ra", en: "✓ exposed" },
  prologue: { vi: "Mở đầu", en: "Prologue" },
  prologueTitle: { vi: "Con mèo của bà Duval", en: "Madame Duval's Cat" },
  clickToContinue: { vi: "Nhấp để tiếp tục", en: "Click to continue" },
  enlarge: { vi: "Nhấp để phóng to", en: "Click to enlarge" },
  clickToClose: { vi: "Nhấp để đóng", en: "Click to close" },
  endKicker: { vi: "Hết phần Mở đầu", en: "End of the Prologue" },
  toBeContinued: { vi: "Còn tiếp…", en: "To be continued…" },
  nextChapter: { vi: "Chương 1 — Người chết trong phòng khoá", en: "Chapter 1 — The Dead Man in the Locked Room" },
  backToTitle: { vi: "Màn hình chính", en: "Title screen" },
  fatherNote: { vi: "Tối nay về nhà ăn cơm.\nCó chuyện hệ trọng.\n— Cha", en: "Come home for dinner tonight.\nIt is important.\n— Father" },
  ballStamp: { vi: "ĐỒN ĐIỀN ĐẤT ĐỎ", en: "RED EARTH PLANTATION" },
};

const NAMES = {
  dong: { vi: "Đông", en: "Đông" },
  duval: { vi: "Bà Duval", en: "Madame Duval" },
  cubi: { vi: "Cu Bi", en: "Cu Bi" },
  sang: { vi: "Anh Sang", en: "Sang" },
  lemaire: { vi: "Ông Lemaire", en: "Monsieur Lemaire" },
};

// img: file in assets/ shown on the evidence card.
const EVIDENCE = {
  photo: {
    img: "ev_photo.jpg",
    name: { vi: "Ảnh con Bijou", en: "Photo of Bijou" },
    desc: {
      vi: "Mèo Xiêm lông kem, mặt và tai sẫm màu. Bà Duval đưa cho Đông.",
      en: "A cream Siamese with a dark face and ears. Given to Đông by Madame Duval.",
    },
  },
  fur: {
    img: "ev_fur.jpg",
    name: { vi: "Lông mèo trên ống máng", en: "Cat fur on the drainpipe" },
    desc: {
      vi: "Nhúm lông màu kem mắc trên đinh tán ống máng, sát ban công tầng hai nhà bà Duval. Ống máng chạy tiếp lên tầng trên.",
      en: "A tuft of cream fur caught on a drainpipe rivet beside Madame Duval's second-floor balcony. The pipe runs on up to the floor above.",
    },
  },
  cubi: {
    img: "ev_cubi.jpg",
    name: { vi: "Lời khai của Cu Bi", en: "Cu Bi's statement" },
    desc: {
      vi: "Sáu giờ sáng, anh Sang xách giỏ không đi chợ. Lúc đó con mèo kem vẫn ngồi liếm lông trên ban công. Sau đó ông Tây tầng trên thò tay đặt đĩa cá ra lan can.",
      en: "At six this morning Sang left for the market with an empty basket. The cream cat was still on the balcony, washing itself. Later the Frenchman upstairs set a saucer of fish out on his railing.",
    },
  },
  sang: {
    img: "ev_sang.jpg",
    name: { vi: "Lời khai của anh Sang", en: "Sang's statement" },
    desc: {
      vi: "Đi chợ Bến Thành từ sáu giờ, về lúc gần chín giờ với giỏ rau đầy. Không hề thấy con Bijou trên đường.",
      en: "Went to Bến Thành market at six, came back near nine with a full basket of vegetables. Never saw Bijou on the way.",
    },
  },
  fish: {
    img: "ev_fish.jpg",
    name: { vi: "Đĩa cá trên ban công", en: "Fish saucer on the balcony" },
    desc: {
      vi: "Đĩa sứ mẻ, còn xương cá và đuôi cá. Tìm thấy dưới chân ống máng ngoài ban công. Không phải đĩa nhà bà Duval.",
      en: "A chipped porcelain saucer with fish bones and a tail, found at the foot of the drainpipe on the balcony. Not one of Madame Duval's dishes.",
    },
  },
  ball: {
    img: "ev_ball.jpg",
    name: { vi: "Quả bóng cao su", en: "Rubber ball" },
    desc: {
      vi: "Bóng cao su nguyên chất, có con dấu tròn: «Đồn điền Đất Đỏ». Ông Lemaire bảo là quà của «ông bạn Delmas trên đồn điền».",
      en: "A ball of raw rubber with a round stamp: “Red Earth Plantation”. Monsieur Lemaire said it was a gift from “my friend Delmas at the plantation”.",
    },
  },
  note: {
    img: "ev_note.jpg",
    name: { vi: "Thư tay của cha", en: "Father's note" },
    desc: {
      vi: "«Tối nay về nhà ăn cơm. Có chuyện hệ trọng. — Cha»",
      en: "“Come home for dinner tonight. It is important. — Father”",
    },
  },
};

// who: dong | duval | cubi | sang | lemaire | narr | sfx
// face: Đông (smile, neutral, angry, surprised, thinking, sad, bust) ·
//       Cu Bi (grin, proud, scared, crying, whisper, surprised) ·
//       Lemaire (charm, polite, smirk, cold, irritated, panic)
// give: evidence id handed to the player on this line.
const SCRIPT = {
  /* ---------- office ---------- */
  officeIntro: [
    { who: "dong", face: "thinking", vi: "Ba tháng. Văn phòng mở được đúng ba tháng, và chưa có nổi một khách hàng.", en: "Three months. This office has been open exactly three months, and not one client." },
    { who: "dong", face: "sad", vi: "Cha bảo nghề thám tử là trò chơi của cậu ấm. Có khi cha nói đúng.", en: "Father calls detective work a rich boy's hobby. Maybe he's right." },
    { who: "narr", vi: "(Nhấp vào đồ vật trong phòng để xem xét.)", en: "(Click on objects in the room to examine them.)" },
  ],
  officeSpots: {
    board: [{ who: "dong", face: "neutral", vi: "Bảng ghim. Trống trơn. Thám tử gì mà chưa ghim nổi một manh mối.", en: "The corkboard. Empty. Some detective — not a single clue pinned." }],
    phone: [{ who: "dong", face: "smile", vi: "Cái điện thoại này chưa reo lần nào. Mua về chủ yếu cho ra dáng.", en: "This telephone has never rung. I mostly bought it to look the part." }],
    window: [{ who: "dong", face: "neutral", vi: "Đường Catinat. Cả Sài Gòn đi ngang qua dưới kia, mà chẳng ai ngước lên.", en: "Rue Catinat. All of Saigon walks by down there, and nobody looks up." }],
    hat: [{ who: "dong", face: "smile", vi: "Mũ phớt. Thám tử nào cũng phải có một cái.", en: "A fedora. Every detective needs one." }],
  },
  knock: [
    { who: "sfx", vi: "Cốc! Cốc! Cốc! — có người đập cửa dồn dập.", en: "Knock! Knock! Knock! — someone is pounding on the door." },
    { who: "dong", face: "surprised", vi: "Khách hàng? Thật à?", en: "A client? Really?" },
    { who: "duval", enter: true, vi: "Cậu là thám tử đấy à? Trẻ thế này… Thôi, mặc kệ. Con mèo của tôi — con Bijou mất rồi!", en: "You are the detective? So young… Never mind. My cat — my Bijou is gone!" },
    { who: "dong", face: "neutral", vi: "Bình tĩnh đã, thưa bà. Bà là…?", en: "Please, calm down, madame. And you are…?" },
    { who: "duval", vi: "Bà Duval, tầng hai, số 14 phố này. Con Bijou là mèo Xiêm lông màu kem. Sáng nay nó biến mất khỏi giỏ!", en: "Madame Duval, second floor, number 14, this very street. Bijou is a cream Siamese. This morning she vanished from her basket!" },
    { who: "duval", vi: "Chắc chắn là thằng bồi Sang! Bọn bồi An Nam đứa nào chả tắt mắt. Nó ghét con Bijou, nó bắt mang đi bán rồi!", en: "It must be my boy, Sang! These Annamite boys all have sticky fingers. He hates Bijou — he has taken her to sell!" },
    { who: "duval", vi: "Đây, ảnh con Bijou. Năm đồng bạc nếu cậu tìm được nó. Người An Nam các cậu thì rành mánh khoé người An Nam.", en: "Here — her photograph. Five piastres if you find her. You natives understand native tricks.", give: "photo" },
    { who: "dong", face: "smile", vi: "Một vụ mất mèo, năm đồng bạc. …Nhận.", en: "A missing cat, five piastres. …I'll take it." },
    { who: "dong", face: "thinking", vi: "Nhưng trước khi buộc tội ai, phải xem hiện trường và hỏi han đã. Xuống phố thôi.", en: "But before anyone gets accused, I need to see the scene and ask around. Down to the street." },
  ],

  /* ---------- rue Catinat ---------- */
  streetIntro: [
    { who: "dong", face: "neutral", vi: "Ban công nhà bà Duval ở ngay trên kia. Có ai ở phố này thấy gì không nhỉ?", en: "Madame Duval's balcony is right up there. Did anyone on this street see anything?" },
    { who: "narr", vi: "(Đi bằng ← → hoặc A/D, hoặc nhấp xuống mặt đường. Nhấp vào người và đồ vật để nói chuyện, xem xét.)", en: "(Walk with ← → or A/D, or click the pavement. Click on people and things to talk or examine.)" },
  ],
  streetSpots: {
    pipe: [
      { who: "dong", face: "thinking", vi: "Ống máng chạy thẳng từ mặt đất lên sát ban công tầng hai…", en: "This drainpipe runs straight up from the pavement, right past the second-floor balcony…" },
      { who: "dong", face: "surprised", vi: "Có một nhúm lông màu kem mắc trên đinh tán. Lông mèo!", en: "There's a tuft of cream fur caught on a rivet. Cat fur!", give: "fur" },
      { who: "dong", face: "thinking", vi: "Ống máng còn chạy tiếp… lên tầng trên nữa.", en: "And the pipe keeps going… up to the floor above." },
    ],
    cafe: [{ who: "dong", face: "neutral", vi: "Quán mở từ tờ mờ sáng cho dân đi làm. Giờ đã vãn khách, ghế mây trống trơn, còn mấy cái tách chưa dọn.", en: "The café opens at first light for people on their way to work. The early crowd has gone: empty wicker chairs, a few cups not yet cleared." }],
    rickshaw: [{ who: "dong", face: "neutral", vi: "Xe kéo đậu chờ khách. Phu xe chắc đang uống trà đâu đó.", en: "A rickshaw waiting for a fare. The puller is probably off having tea." }],
    pigeons: [{ who: "dong", face: "smile", vi: "Bồ câu sà xuống tận chân. Con mèo nào sống quanh đây chắc thèm lắm.", en: "The pigeons walk right up to my feet. Any cat around here would be drooling." }],
    bicycle: [{ who: "dong", face: "neutral", vi: "Xe đạp của ai đó, khoá cẩn thận.", en: "Somebody's bicycle, carefully padlocked." }],
  },
  cubiFirst: [
    { who: "cubi", face: "scared", vi: "Ơ… anh là cớm hả? Em đánh giày đàng hoàng mà, không có móc túi ai đâu!", en: "Uh… are you a cop? I just shine shoes, honest — I don't pick anybody's pocket!" },
    { who: "dong", face: "smile", vi: "Không phải cớm. Thám tử tư. Mà giày anh cũng cần đánh thật.", en: "Not a cop. A private detective. And my shoes really do need a shine." },
    { who: "cubi", face: "grin", vi: "Thám tử! Giày da xịn thế kia mà để bụi thì phí lắm. Ngồi đi anh!", en: "A detective! Fancy leather shoes like those, shame to let them get dusty. Sit down, mister!" },
    { who: "dong", face: "smile", vi: "Đánh đi. Một xu — kèm một câu trả lời.", en: "Go on. One cent — and an answer with it." },
    { who: "cubi", face: "proud", vi: "Hỏi gì cũng được! Cả phố Catinat này không có gì qua mắt Cu Bi.", en: "Ask me anything! Nothing on rue Catinat gets past Cu Bi." },
    { who: "dong", face: "neutral", vi: "Sáng nay em có thấy con mèo Xiêm lông kem của bà đầm tầng hai không?", en: "This morning, did you see the cream Siamese cat from the French lady's flat on the second floor?" },
    { who: "cubi", face: "proud", vi: "Thấy chứ! Sáu giờ, anh Sang nhà bà đầm xách giỏ không đi chợ. Lúc ấy con mèo còn ngồi liếm lông trên ban công.", en: "Sure did! At six, her houseboy Sang went off to market with an empty basket. The cat was still up on the balcony, washing itself." },
    { who: "cubi", face: "whisper", vi: "Rồi lát sau, ông Tây tầng trên thò tay ra, đặt một đĩa cá lên lan can nhà ổng…", en: "Then a bit later, the Frenchman on the floor above reached out and put a saucer of fish on his railing…" },
    { who: "cubi", face: "grin", vi: "Xong em mải đánh giày cho ông khách quen ngồi quán cà phê kia nên không nhìn tiếp. Nhưng mèo mà ngửi thấy cá thì…", en: "After that I was busy shining shoes for a regular at the café there, so I didn't watch after that. But a cat that smells fish…" },
    { who: "dong", face: "thinking", vi: "…thì trèo. Cảm ơn, Cu Bi. Đây, hai xu.", en: "…climbs. Thanks, Cu Bi. Here — two cents.", give: "cubi" },
  ],
  cubiAgain: [{ who: "cubi", face: "grin", vi: "Cần gì cứ gọi Cu Bi nha anh thám tử!", en: "Need anything, just shout for Cu Bi, mister detective!" }],
  sangFirst: [
    { who: "sang", vi: "Dạ… cậu là người bà chủ thuê phải không ạ? Bà bảo tôi ăn trộm con Bijou…", en: "Sir… are you the man Madame hired? She says I stole Bijou…" },
    { who: "dong", face: "neutral", vi: "Tôi chỉ muốn nghe anh kể. Sáng nay anh ở đâu?", en: "I just want to hear your side. Where were you this morning?" },
    { who: "sang", vi: "Tôi đi chợ Bến Thành từ sáu giờ, mua rau với cá cho bà. Gần chín giờ mới về tới đây.", en: "I went to Bến Thành market at six, to buy vegetables and fish for Madame. I only got back here near nine." },
    { who: "sang", vi: "Tôi không ghét con Bijou đâu cậu. Nó hay cào tôi thật, nhưng ai lại đi bắt mèo của chủ…", en: "I don't hate Bijou, sir. She scratches me, true, but who would steal his own mistress's cat…" },
    { who: "dong", face: "thinking", vi: "Lời của chính anh thì bà Duval khó tin. Phải có người khác làm chứng.", en: "Madame Duval won't take your word alone. Someone else has to vouch for you.", give: "sang" },
  ],
  sangAgain: [{ who: "sang", vi: "Cậu tin tôi chứ ạ…?", en: "You believe me, don't you, sir…?" }],
  needMore: [{ who: "dong", face: "thinking", vi: "Chưa đủ. Còn ai ở phố này thấy gì không? Và ống máng kia nữa…", en: "Not enough yet. Did anyone else on the street see something? And that drainpipe…" }],
  readyUp: [{ who: "dong", face: "smile", vi: "Được rồi. Giờ lên xem căn hộ bà Duval.", en: "All right. Time to look at Madame Duval's flat." }],

  /* ---------- Madame Duval's flat ---------- */
  flatIntro: [
    { who: "duval", vi: "Cậu đấy à. Bắt được thằng Sang chưa? Tôi đã bắt nó đứng chờ ngoài bếp — không cho lại gần đồ bạc.", en: "Ah, it's you. Have you caught Sang yet? I've made him wait in the kitchen — away from the silver." },
    { who: "dong", face: "neutral", vi: "Cho phép tôi xem qua căn phòng trước đã, thưa bà.", en: "Allow me to look round the room first, madame." },
  ],
  flatSpots: {
    basket: [
      { who: "dong", face: "thinking", vi: "Giỏ mây của Bijou. Nệm còn lõm, đầy lông kem — nhưng không có dấu vật lộn.", en: "Bijou's wicker basket. The cushion is still dented and full of cream fur — but no sign of a struggle." },
      { who: "dong", face: "neutral", vi: "Mèo bị bắt thì phải cào cấu, giãy giụa. Con này tự rời giỏ.", en: "A cat being grabbed scratches and thrashes. This one left on her own." },
    ],
    door: [{ who: "dong", face: "thinking", vi: "Cửa ban công khép hờ, hở một khe vừa đủ. Một con mèo lách qua dễ như không.", en: "The balcony door is ajar, just a narrow gap. Plenty for a cat to slip through." }],
    pipe: [{ who: "dong", face: "neutral", vi: "Cái ống máng có lông mèo — sát mép ban công đến mức chỉ cần một cú nhảy.", en: "The drainpipe with the fur on it — so close to the balcony, it's a single jump." }],
    balcony: [
      { who: "dong", face: "surprised", vi: "Dưới chân ống máng… một cái đĩa sứ mẻ. Còn cả xương cá!", en: "At the foot of the drainpipe… a chipped porcelain saucer. With fish bones on it!", give: "fish" },
      { who: "dong", face: "thinking", vi: "Đĩa này không cùng bộ với chén đĩa trong nhà. Nó rơi từ đâu xuống?", en: "It doesn't match any of the china in this flat. Where did it fall from?" },
    ],
    chair: [{ who: "dong", face: "smile", vi: "Ghế nhung của bà Duval. Lông kem bám đầy — chỗ ngủ thứ hai của Bijou.", en: "Madame Duval's velvet armchair. Covered in cream fur — Bijou's second bed." }],
  },
  duvalWait: [{ who: "duval", vi: "Cậu còn đứng đó làm gì? Tôi không trả tiền để cậu ngắm nhà tôi. Tìm con Bijou đi!", en: "Why are you standing there? I am not paying you to admire my flat. Find Bijou!" }],
  duvalReady: [
    { who: "dong", face: "smile", vi: "Thưa bà, tôi muốn nghe bà kể lại sáng nay — thật chi tiết.", en: "Madame, I'd like you to tell me about this morning again — in every detail." },
    { who: "duval", vi: "Lại kể? Người An Nam các cậu chậm hiểu thật. Thôi được, nghe cho kỹ đây!", en: "Again? You people are slow. Very well — listen carefully!" },
  ],

  /* ---------- cross-examination ---------- */
  testimonyIntro: [
    { who: "narr", vi: "Bà Duval kể lại. Có ba câu mâu thuẫn với vật chứng của bạn: chọn câu đó rồi bấm « Đưa vật chứng ». Bấm « Hỏi thêm » để khai thác. Sai quá bốn lần thì phải nghe lại từ đầu.", en: "Madame Duval tells her story. Three statements contradict your evidence: pick one and press “Present”. Use “Press” to dig for details. Four mistakes and you start over." },
  ],
  statements: [
    {
      vi: "Sáng nay chỉ có thằng Sang ở nhà với con Bijou.",
      en: "This morning only Sang was in the flat with Bijou.",
      answer: "cubi",
      press: [
        { who: "dong", face: "thinking", vi: "Bà chắc Sang ở nhà suốt buổi sáng?", en: "You're sure Sang was home all morning?" },
        { who: "duval", vi: "Thì… tôi ngủ dậy lúc tám giờ. Nhưng nó là bồi, không ở nhà thì ở đâu!", en: "Well… I woke at eight. But he's the houseboy — where else would he be?" },
      ],
      solve: [
        { who: "dong", face: "angry", vi: "Sang không hề ở nhà! Cu Bi thấy anh ấy xách giỏ đi chợ từ sáu giờ — lúc ấy Bijou vẫn còn trên ban công.", en: "Sang wasn't home at all! Cu Bi saw him leave for the market at six — and Bijou was still on the balcony then." },
        { who: "dong", face: "neutral", vi: "Sang về lúc gần chín giờ, giỏ rau đầy. Khi bà ngủ dậy, con mèo đã mất — còn Sang thì đang ở chợ.", en: "Sang got back near nine with a full basket. When you woke, the cat was gone — and Sang was at the market." },
        { who: "duval", vi: "Hừm. Lần này thì nó may. Nhưng bồi thì vẫn là bồi.", en: "Hmph. Lucky for him, this time. But a boy is still a boy." },
      ],
    },
    {
      vi: "Tôi khoá cửa chính kỹ lắm. Ngoài Sang không ai có chìa khoá.",
      en: "I lock the front door carefully. Nobody but Sang has a key.",
      press: [
        { who: "dong", face: "neutral", vi: "Còn cửa ban công thì sao, thưa bà?", en: "And the balcony door, madame?" },
        { who: "duval", vi: "Cửa ban công thì tôi để khép hờ cho mát. Sài Gòn nóng thế cơ mà! Nhưng ai mà trèo lên tận tầng hai?", en: "Oh, I leave that ajar for the breeze. Saigon is so hot! But who could climb up to the second floor?" },
      ],
    },
    {
      vi: "Con Bijou chưa bao giờ ra ngoài. Ban công cao thế, nó trèo đi đâu được!",
      en: "Bijou never goes outside. The balcony is far too high — where could she climb?",
      answer: "fur",
      press: [
        { who: "dong", face: "neutral", vi: "Bà chắc chứ? Mèo leo trèo giỏi lắm.", en: "Are you sure? Cats are excellent climbers." },
        { who: "duval", vi: "Bijou là mèo quý tộc, cậu thám tử ạ. Nó không leo trèo như lũ mèo hoang ngoài chợ của các cậu!", en: "Bijou is an aristocrat, boy. She does not climb like the alley cats in your markets!" },
      ],
      solve: [
        { who: "dong", face: "angry", vi: "Ban công cao thật — nhưng ống máng thì không!", en: "The balcony is high — but the drainpipe isn't!" },
        { who: "dong", face: "smile", vi: "Lông của Bijou mắc trên đinh tán ống máng, ngay sát ban công. Mà cửa ban công thì bà để khép hờ.", en: "Bijou's fur is caught on the drainpipe rivets, right beside the balcony. And you left the balcony door ajar." },
        { who: "duval", vi: "Con Bijou… tự trèo ra ngoài sao?", en: "Bijou… climbed out by herself?" },
      ],
    },
    {
      vi: "Ngoài tôi ra chẳng ai cho Bijou ăn. Nó chỉ uống kem tươi của tôi thôi!",
      en: "Nobody feeds Bijou but me. She drinks only my fresh cream!",
      answer: "fish",
      press: [
        { who: "dong", face: "thinking", vi: "Bijou có thích cá không?", en: "Does Bijou like fish?" },
        { who: "duval", vi: "Mèo nào chả thích cá! Nhưng nhà tôi không bao giờ cho nó ăn cá, hôi lắm.", en: "What cat doesn't! But I never give her fish in this house — it smells dreadful." },
      ],
      solve: [
        { who: "dong", face: "angry", vi: "Vậy đĩa cá này ở đâu ra? Nó nằm dưới chân ống máng, ngoài ban công nhà bà!", en: "Then where did this fish saucer come from? It was lying at the foot of the drainpipe, on your balcony!" },
        { who: "dong", face: "smile", vi: "Cu Bi thấy người tầng trên đặt đĩa cá ra lan can. Bijou ngửi thấy, trèo ống máng lên — và cái đĩa rơi xuống.", en: "Cu Bi saw the neighbour upstairs set a saucer of fish on his railing. Bijou smelled it, climbed the drainpipe — and the saucer fell." },
        { who: "dong", face: "thinking", vi: "Chẳng ai trộm con mèo cả. Nó đi ăn sáng ở nhà hàng xóm.", en: "Nobody stole your cat. She went upstairs for breakfast." },
      ],
    },
  ],
  wrong: [
    { who: "duval", vi: "Cái đó thì liên quan gì đến con Bijou?! Cậu có biết mình đang nói chuyện với ai không?", en: "And what does that have to do with Bijou?! Do you know who you are speaking to?" },
    { who: "dong", face: "sad", vi: "…Không đúng chỗ rồi.", en: "…Wrong moment for that." },
  ],
  wrongSang: [
    { who: "duval", vi: "Lời của thằng bồi? Cậu định bắt tôi tin lời một thằng bồi à?", en: "The word of a houseboy? You expect me to believe a houseboy?" },
    { who: "dong", face: "sad", vi: "…Phải có nhân chứng khác.", en: "…I need a different witness." },
  ],
  fail: [
    { who: "duval", vi: "Đủ rồi! Tôi thuê cậu để tìm mèo, không phải để vặn vẹo tôi!", en: "Enough! I hired you to find my cat, not to cross-examine me!" },
    { who: "narr", vi: "Bà Duval nổi cáu. Nghe lại lời khai từ đầu (những câu đã vạch ra vẫn được giữ).", en: "Madame Duval loses her temper. Hear the testimony again (statements you exposed stay exposed)." },
  ],
  allSolved: [
    { who: "duval", vi: "Tầng trên…? Nhưng tầng trên là nhà ông Lemaire — Chánh Mật thám!", en: "Upstairs…? But upstairs is Monsieur Lemaire — the chief of the Sûreté!" },
    { who: "dong", face: "surprised", vi: "…Chánh Mật thám à.", en: "…The chief of the Sûreté." },
    { who: "sfx", vi: "Cốc, cốc. — Tiếng gõ cửa nhẹ nhàng, lịch sự.", en: "Tap, tap. — A gentle, polite knock at the door." },
  ],

  /* ---------- Lemaire ---------- */
  lemaire: [
    { who: "lemaire", face: "charm", enter: true, vi: "Bonjour, bà Duval. Tôi nghĩ cô bé này là của bà?", en: "Bonjour, Madame Duval. I believe this young lady belongs to you?" },
    { who: "narr", cg: true, vi: "Ông Lemaire ôm con Bijou trên tay. Con mèo kêu rừ rừ, râu còn dính vụn cá.", en: "Monsieur Lemaire holds Bijou in his arms. The cat is purring, whiskers still flecked with fish." },
    { who: "duval", vi: "Bijou! Ôi Bijou của mẹ! Cảm ơn ông, ông Lemaire, cảm ơn!", en: "Bijou! Oh, my Bijou! Merci, Monsieur Lemaire, merci!" },
    { who: "lemaire", face: "polite", vi: "Cô bé trèo sang ban công nhà tôi từ sáng sớm. Tôi chỉ cho nó ít cá, mong bà không phiền.", en: "She climbed onto my balcony early this morning. I only gave her a little fish — I hope you don't mind." },
    { who: "lemaire", face: "smirk", vi: "Và đây hẳn là cậu Đông! Con trai ông bạn Đông Đức của tôi. Cha cậu là một người bạn quý của nước Pháp — chúng tôi nợ ông ấy nhiều lắm.", en: "And this must be young Monsieur Đông! Son of my good friend Đông Đức. Your father is a precious friend of France — we owe him a great deal." },
    { who: "dong", face: "neutral", vi: "…Ông biết cha tôi?", en: "…You know my father?" },
    { who: "lemaire", face: "charm", vi: "Ở Sài Gòn, ai mà không biết ông Đức. Này — con mèo mê quả bóng này cả buổi sáng. Quà của ông bạn Delmas trên đồn điền. Cậu giữ lấy làm kỷ niệm «vụ án» đầu tiên nhé.", en: "In Saigon, who doesn't? Here — the cat played with this ball all morning. A gift from my friend Delmas, at the plantation. Do keep it, a souvenir of your first little “case”.", give: "ball" },
    { who: "dong", face: "thinking", vi: "«Đồn điền Đất Đỏ»… Ông Delmas là ai vậy, thưa ông?", en: "“Red Earth Plantation”… Who is Monsieur Delmas, sir?" },
    { who: "lemaire", face: "irritated", vi: "Một người bạn cũ. Cậu Đông thân mến — tò mò là đức tính của thám tử. Nhưng ở Sài Gòn này, tò mò quá thì không tốt cho sức khoẻ. Cho cả cậu… lẫn cha cậu.", en: "An old friend. My dear Đông — curiosity is a fine quality in a detective. But in Saigon, too much of it is bad for one's health. Yours… and your father's." },
    { who: "lemaire", face: "cold", exit: true, vi: "Chúc bà một ngày tốt lành, bà Duval. Cậu Đông — nhớ gửi lời hỏi thăm thân thiết của tôi tới ông Đức nhé.", en: "Good day, Madame Duval. Monsieur Đông — do give my warmest regards to Monsieur Đức." },
    { who: "dong", face: "thinking", vi: "(Cười thân thiện, nói như dao. Ông ta biết cha — và không muốn ai hỏi về đồn điền kia…)", en: "(A friendly smile, words like a knife. He knows Father — and he wants no questions about that plantation…)" },
    { who: "duval", show: "sang", vi: "Sang! Đứng đực ra đó làm gì? Đi hâm sữa cho con Bijou. Lần sau đi chợ thì phải báo tôi một tiếng!", en: "Sang! Don't just stand there gaping. Go and warm some milk for Bijou. And next time you go to market, you tell me first!" },
    { who: "sang", vi: "Dạ… thưa bà.", en: "Yes… Madame." },
    { who: "duval", vi: "Còn ông Đông… trời ơi, con trai ông Đức! Sao ông không nói sớm? Đây, năm đồng — à không, mười đồng. Cho tôi gửi lời thăm ông nhà nhé!", en: "And Monsieur Đông… mon Dieu, the son of Monsieur Đức! Why didn't you say so? Here, five piastres — no, ten. Do give my regards to your father!" },
    { who: "dong", face: "sad", vi: "(Vừa nãy còn là «cậu An Nam», giờ đã thành «ông Đông». Với con trai ông Đức thì niềm nở — còn anh Sang thì không được nổi một lời xin lỗi.)", en: "(A minute ago I was “you natives”; now I am “Monsieur Đông”. For Đức's son, smiles — for Sang, not one word of apology.)" },
    { who: "dong", face: "neutral", vi: "Anh Sang. Không ai trong căn phòng này sẽ nói ra — nhưng anh vô tội. Tôi biết điều đó.", en: "Sang. Nobody in this room will ever say it — but you are innocent. I know it." },
    { who: "sang", vi: "…Cảm ơn cậu. Lần đầu có người nói với tôi câu đó.", en: "…Thank you, sir. It is the first time anyone has told me that." },
    { who: "dong", face: "smile", vi: "Vụ án đầu tiên. Mười đồng bạc nhờ tên của cha… và một quả bóng cao su.", en: "My first case. Ten piastres thanks to Father's name… and a rubber ball." },
  ],

  /* ---------- epilogue ---------- */
  evening: [
    { who: "narr", vi: "Chiều hôm đó, văn phòng nhỏ trên phố Catinat.", en: "That evening, the little office on rue Catinat." },
    { who: "dong", face: "smile", vi: "Mười đồng bạc — năm đồng nhờ tài, năm đồng nhờ tên cha. Cha mà biết chắc cười cho.", en: "Ten piastres — five for my work, five for Father's name. Father would laugh if he knew." },
    { who: "cubi", face: "grin", enter: true, vi: "Anh thám tử! Có ông bồi nhà anh gửi thư nè. Ổng dặn đưa tận tay!", en: "Mister detective! Your family's servant sent a letter. He said to put it right in your hand!" },
    { who: "dong", face: "surprised", vi: "Thư của cha…?", en: "A letter from Father…?", give: "note" },
  ],
  afterNote: [
    { who: "dong", face: "thinking", vi: "Cha chưa bao giờ viết thư cho mình. Chuyện gì mà «hệ trọng»?", en: "Father has never written to me. What could be “important”?" },
    { who: "cubi", face: "whisper", vi: "Anh có cần trợ lý không? Cu Bi làm không công cũng được… à, một xu một ngày.", en: "Do you need an assistant? Cu Bi works for free… well, one cent a day." },
    { who: "dong", face: "smile", vi: "Mai quay lại đây. Một xu một ngày — nhận.", en: "Come back tomorrow. One cent a day — you're hired." },
    { who: "cubi", face: "surprised", vi: "Thật hả anh?! Mai em tới từ sáu giờ!", en: "Really?! I'll be here at six tomorrow!" },
    { who: "dong", face: "smile", vi: "Còn giờ thì… về nhà ăn cơm đã.", en: "And right now… I'm going home for dinner." },
  ],
};
