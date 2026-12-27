// All player-facing text, in Vietnamese and English. Edit wording here only.
// Prologue text follows the final script: game-script-full.md (EN) and game-script-full.vi.md (VI), P0–P10.
const UI = {
  series: { vi: "Đông Tóc Đỏ", en: "The Red-Haired Detective" },
  title: { vi: "HUYẾT ÁN PHỐ CATINAT", en: "BLOOD ON RUE CATINAT" },
  subtitle: { vi: "Sài Gòn · 1930", en: "Saigon · 1930" },
  tagline: { vi: "Nhân chứng duy nhất là một con mèo.", en: "The only witness is a cat." },
  start: { vi: "Bắt đầu", en: "Start" },
  demoNote: { vi: "Bản demo — Mở đầu và Chương 1", en: "Demo build — Prologue and Chapter 1" },
  caseFile: { vi: "Hồ sơ", en: "Case File" },
  close: { vi: "Đóng", en: "Close" },
  present: { vi: "Đưa vật chứng", en: "Present" },
  press: { vi: "Hỏi thêm", en: "Press" },
  hint: { vi: "Gợi ý", en: "Hint" },
  badKicker: { vi: "Kết cục xấu", en: "Bad ending" },
  badRetry: { vi: "Đối chất lại từ đầu", en: "Replay the cross-examination" },
  badTitle: { vi: "Không ai gõ cửa nữa", en: "Nobody Knocks Any More" },
  badLine: { vi: "Chưa hết tháng Chín, Đông đã phải gỡ tấm biển trước cửa xuống.", en: "Before September was out, Đông took down the sign on his door." },
  examine: { vi: "Xem xét", en: "Examine" },
  lookGutter: { vi: "Xem rãnh nước", en: "Look at the gutter" },
  lookUp: { vi: "Nhìn lên", en: "Look up" },
  lookCloser: { vi: "Nhìn gần", en: "Look closer" },
  talk: { vi: "Nói chuyện", en: "Talk" },
  newEvidence: { vi: "Vật chứng mới: ", en: "New evidence: " },
  lostEvidence: { vi: "Đã trao lại: ", en: "Handed over: " },
  pickEvidence: { vi: "Chọn vật chứng để đưa ra", en: "Choose evidence to present" },
  noEvidence: { vi: "Chưa có vật chứng nào.", en: "No evidence yet." },
  clickAnItem: { vi: "Nhấp vào một vật chứng để xem.", en: "Select an item to examine it." },
  goUpstairs: { vi: "Lên căn hộ bà Duval", en: "Go up to Mme Duval's flat" },
  keepLooking: { vi: "Ở lại xem tiếp", en: "Keep investigating" },
  badRetryStreet: { vi: "Quay lại điều tra dưới phố", en: "Go back and search the street" },
  skipStreet: { vi: "Bỏ qua, lên luôn", en: "Skip it and go up" },
  questionDuval: { vi: "Hỏi lại bà Duval", en: "Question Mme Duval again" },
  toBalcony: { vi: "Ra ban công", en: "Step out onto the balcony" },
  backInside: { vi: "Vào lại trong nhà", en: "Go back inside" },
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
  recall: { vi: "Gọi lại", en: "Recall" },
  nextChapter: { vi: "Chương 1 — Người chết trong phòng khoá", en: "Chapter 1 — Death in a Locked Room" },
  backToTitle: { vi: "Màn hình chính", en: "Title screen" },
  // lettering the game lays over the blank evidence art
  ballStamp: { vi: "ĐỒN ĐIỀN ĐẤT ĐỎ", en: "RED EARTH PLANTATION" },
  ballNumbers: { vi: "0041", en: "0041" }, // Sample 41, one digit pressed in each box beside the stamp
  ballDate: { vi: "9/1930", en: "9/1930" }, // the lot, pressed under the boxes
  bellLetter: { vi: "B", en: "B" },
  deducePrompt: { vi: "Phải điều tra căn hộ nào?", en: "Which flat needs investigating?" },
  // P7: Lemaire asks for the ball
  choiceKeep: { vi: "«Không, thưa ông. Tôi không thấy.»", en: "“No, monsieur. I haven't seen it.”" },
  choiceGive: { vi: "«Có, nó đây.»", en: "“Yes, here it is.”" },
};

// The evening paper (shown full-screen; every headline is about something else).
const PAPER = {
  masthead: { vi: "SÀI THÀNH THỜI BÁO", en: "THE SAIGON EVENING NEWS" },
  date: { vi: "Chủ nhật, 14 tháng Chín 1930 · Số chiều · Giá 3 xu", en: "Sunday, 14 September 1930 · Evening edition · 3 cents" },
  lead: { vi: "Quan Thống đốc Nam Kỳ tiếp phái đoàn các nhà xuất cảng gạo", en: "Governor of Cochinchina receives the rice exporters' delegation" },
  items: [
    { vi: "Giá gạo Chợ Lớn tăng nhẹ sau mùa mưa", en: "Chợ Lớn rice prices edge up after the rains" },
    { vi: "Đoàn cải lương Phước Cương diễn tối thứ Bảy", en: "Phước Cương opera troupe plays Saturday night" },
    { vi: "Sở Mật thám: một tuần bình yên trên địa bàn Sài Gòn", en: "Sûreté reports a quiet week in Saigon" },
    { vi: "Mưa lớn đêm qua, nhiều phố ngập nước", en: "Heavy rain last night floods several streets" },
  ],
};

const NAMES = {
  dong: { vi: "Đông", en: "Đông" },
  duval: { vi: "Bà Duval", en: "Madame Duval" },
  cubi: { vi: "Cu Bi", en: "Cu Bi" },
  sang: { vi: "Anh Sang", en: "Sang" },
  lemaire: { vi: "Ông Lemaire", en: "Monsieur Lemaire" },
  // cold open: voices in the dark, nobody named
  voice: { vi: "Một người đàn ông", en: "A man" },
  brute: { vi: "Một giọng khàn", en: "A gravelly voice" },
  french: { vi: "Một giọng Pháp", en: "A French voice" },
  cat: { vi: "Con mèo", en: "The cat" },
  // Đông, long afterwards, telling the story
  future: { vi: "Đông", en: "Đông" },
};

// img: file in assets/ shown on the evidence card.
const EVIDENCE = {
  photo: {
    img: "ev_photo.jpg",
    name: { vi: "Ảnh con Bijou", en: "Photo of Bijou" },
    desc: {
      vi: "Mèo Xiêm lông kem, mắt xanh biếc. Cổ đeo nơ nhung xanh có cái chuông bạc khắc chữ B. Bà Duval đưa cho Đông.",
      en: "A cream Siamese with sapphire-blue eyes, wearing a blue velvet ribbon with a little silver bell engraved “B”. Madame Duval gave it to Đông.",
    },
  },
  fur: {
    img: "ev_fur.jpg",
    name: { vi: "Lông mèo trên ống máng", en: "Cat fur on the drainpipe" },
    desc: {
      vi: "Nhúm lông màu kem mắc trên đinh tán ống máng số 14, sát ban công tầng hai nhà bà Duval. Ống máng chạy tiếp lên sát lan can tầng ba; mấy cái đai sắt nhô ra như bậc thang.",
      en: "A tuft of cream fur snagged on a rivet of No. 14's drainpipe, beside Madame Duval's second-floor balcony. The pipe carries on up beside the third-floor railing; its iron brackets stick out like rungs.",
    },
  },
  glass: {
    img: "ev_glass.jpg",
    name: { vi: "Mảnh kính vỡ dưới rãnh nước", en: "Glass shards in the gutter" },
    desc: {
      vi: "Mấy mảnh kính cửa sổ dưới rãnh nước trước số 14. Có người đã quét chúng về phía miệng cống, mảnh to không lọt qua song sắt. Mảnh lớn nhất còn dính một dải ma tít cũ dọc theo cạnh.",
      en: "Pieces of window glass in the gutter outside No. 14. Someone swept them to the drain, but the big ones would not fit between the bars. The biggest still has a strip of old putty along one edge.",
    },
  },
  cubi: {
    img: "ev_cubi.jpg",
    name: { vi: "Lời khai của Cu Bi", en: "Cu Bi's statement" },
    desc: {
      vi: "Sáu giờ, anh Sang xách giỏ không đi chợ; con mèo còn chơi với quả bóng nhỏ trên ban công tầng hai. Lát sau ông Tây tầng trên đặt một đĩa cá lên lan can nhà ổng. Cu Bi ngước lên lần nữa thì con mèo đã ngồi trên lan can tầng trên, ngay chỗ đĩa cá — mà anh Sang vẫn còn xách giỏ ở tít đầu đường.",
      en: "At six, Sang went off to market with an empty basket; the cat was still on the second-floor balcony, playing with a little ball. A bit later the Frenchman upstairs put a plate of fish on his railing. Next time Cu Bi looked up, the cat was on the upstairs railing by the plate — and Sang was still way up the street with his basket.",
    },
  },
  night: {
    img: "ev_night.jpg",
    name: { vi: "Điều Cu Bi nghe lúc 3 giờ", en: "What Cu Bi heard at 3 a.m." },
    desc: {
      vi: "Cu Bi ngủ trong góc quán cà phê bên kia đường. Khoảng ba giờ sáng: tiếng kính vỡ trên lầu, cao hơn nhà bà Duval một tầng. Một người đàn ông kêu lên, lắp bắp, rồi tắt ngấm, như bị ai bịt miệng.",
      en: "Cu Bi sleeps in a corner of the café across the street. Around three a.m. he heard glass break upstairs, one floor above Madame Duval's. A man cried out, stammering — then nothing, as if someone had clapped a hand over his mouth.",
    },
  },
  sang: {
    img: "ev_sang.jpg",
    name: { vi: "Lời khai của anh Sang", en: "Sang's statement" },
    desc: {
      vi: "Đi chợ Bến Thành từ sáu giờ, gần chín giờ mới về. «Tôi không ghét con Bijou.» Mắt đỏ hoe: «đêm qua tôi ngủ không được». Lời của chính anh thì bà Duval khó tin.",
      en: "Went to Bến Thành market at six and didn't get back until nearly nine. “I don't hate Bijou.” Red-eyed: “I couldn't sleep last night.” Madame Duval won't take his word for it.",
    },
  },
  fish: {
    img: "ev_fish.jpg",
    name: { vi: "Mảnh đĩa và đầu cá", en: "Piece of plate and fish head" },
    desc: {
      vi: "Một mảnh đĩa sứ viền men xanh và cái đầu cá trơ xương, tìm thấy ở đầu ban công nhà bà Duval, ngay cạnh ống máng. Không cùng bộ với chén đĩa trong nhà. Những mảnh còn lại vỡ tan dưới đường, trước số 14. Mảnh đĩa khô — còn quả bóng nằm gần đó thì ướt sũng.",
      en: "A piece of a china plate with a green rim, and a fish head picked down to the bone, found at the end of Madame Duval's balcony, next to the drainpipe. It doesn't match the china in the flat. The rest of the plate is smashed on the road outside No. 14. The piece is dry — the ball near it is soaked.",
    },
  },
  ball: {
    img: "ev_ball.jpg",
    name: { vi: "Quả bóng cao su", en: "Rubber ball" },
    desc: {
      vi: "Kẹt sát chân lan can ban công, ướt sũng. Con dấu «Đồn điền Đất Đỏ», số dập chìm «Mẫu 41 · 9/1930». Mép có vết khía lưỡi liềm gọn như dao cắt, trong lòng có cái móc nhỏ như ba-via. Vệt nâu đỏ đã khô trong rãnh con dấu. Có vết răng mèo.",
      en: "Wedged against the balcony railing, soaking wet. Stamped “Red Earth Plantation”, with pressed numbers: “Sample 41 · 9/1930”. A crescent-shaped nick on the rim, clean as a knife cut, with a tiny hook of rubber inside like a burr. A dried reddish-brown stain in the grooves of the stamp. Cat's tooth marks.",
    },
  },
  words: {
    img: "ev_words.jpg",
    name: { vi: "Lời Lemaire về quả bóng", en: "Lemaire's words about the ball" },
    desc: {
      vi: "Ông Lemaire hỏi về «quả bóng cao su con Bijou hay chơi»: «Chắc nó lăn từ ban công nhà tôi xuống.» Ông ta muốn lấy lại.",
      en: "Monsieur Lemaire asked after “a rubber ball Bijou likes to play with”: “It must have rolled off my balcony.” He wants it back.",
    },
  },
  paper: {
    img: "ev_paper.jpg",
    name: { vi: "Báo chiều 14/9", en: "14 Sept evening paper" },
    desc: {
      vi: "Sài Thành Thời Báo, số chiều Chủ nhật 14/9/1930. Không một dòng nào về số 14 phố Catinat. «Sở Mật thám: một tuần bình yên trên địa bàn Sài Gòn.»",
      en: "The Saigon Evening News, Sunday 14 September 1930. Not a word about No. 14 rue Catinat. “Sûreté reports a quiet week in Saigon.”",
    },
  },
  note: {
    img: "ev_note.jpg",
    name: { vi: "Thư tay của cha", en: "Father's note" },
    desc: {
      vi: "«Tối nay về nhà ăn cơm. Có chuyện hệ trọng. — Cha»",
      en: "“Come home for dinner tonight. It's important. — Father”",
    },
  },
};

// who: dong | duval | cubi | sang | lemaire | voice | brute | french | cat | future | narr | sfx
// face: Đông (smile, neutral, angry, surprised, thinking, sad, bust) ·
//       Cu Bi (grin, proud, scared, crying, whisper, surprised) ·
//       Lemaire (charm, polite, smirk, cold, irritated, panic)
// give: evidence id handed to the player on this line.
// Cold open only — bg: cutscene picture to show; fx: "crash" (white flash + shake) | "black" (screen goes dark);
// box: "side" moves the dialogue box aside; hold: ms of darkness before the line appears;
// pause: a picture shown with no line for that many ms.
const SCRIPT = {
  /* ---------- a second click on something that has nothing new ---------- */
  investigated: [{ who: "dong", face: "neutral", vi: "Chỗ này mình xem xét rồi.", en: "I've already investigated this." }],
  heard: [{ who: "dong", face: "neutral", vi: "Chuyện này mình nghe rồi.", en: "I've already heard this." }],

  /* ---------- P1 · cold open: 3 a.m., the night before ---------- */
  coldOpen: [
    { who: "narr", bg: "cg_night_street.jpg", vi: "Sài Gòn, tháng Chín năm 1930. Ba giờ sáng.", en: "Saigon, September 1930. Three in the morning." },
    { who: "narr", vi: "Mưa trút xuống phố Catinat. Cả con phố đã ngủ, trừ một ô cửa sổ trên lầu ba.", en: "Rain hammers down on rue Catinat. The whole street is asleep — all but one window on the third floor." },
    { who: "voice", bg: "cg_night_window.jpg", vi: "Kh-khoan! Khoan đã! T-tôi sẽ im, tôi thề—", en: "W-wait! Please! I won't say a word, I swear—" },
    { who: "brute", vi: "Im thì im cho hẳn.", en: "Oh, you'll keep quiet. For good." },
    { who: "sfx", fx: "crash", vi: "XOẢNG! — Một cái bóng bị dúi mạnh vào khung cửa sổ. Kính vỡ tung ra màn mưa, và một vật nhỏ văng qua ô kính vỡ.", en: "CRASH! — A shadow is slammed hard into the window frame. Glass explodes out into the rain, and something small flies through the broken pane." },
    { who: "narr", vi: "Vật nhỏ rơi xuống ban công lầu ba, nảy hai lần — rồi mất hút trong màn mưa.", en: "The small thing lands on the third-floor balcony and bounces twice — then vanishes into the rain." },
    { who: "sfx", fx: "black", vi: "Tiếng người đàn ông nghẹn lại… rồi tắt ngấm. Chỉ còn tiếng mưa.", en: "The man's voice chokes… and stops. Nothing but the rain." },
    { who: "sfx", hold: 1500, vi: "Leng keng. — Một tiếng chuông nhỏ xíu vọng lên từ ban công tầng dưới.", en: "Ting-a-ling. — A tiny bell, somewhere on the balcony below." },
    { who: "brute", bg: "cg_night_window_one.jpg", vi: "Ai? Ai ở dưới đó?", en: "Who's there? Who's down there?" },
    { pause: 2200, bg: "cg_night_watcher.jpg", box: "side" },
    { who: "cat", bg: "cg_night_eyes.jpg", box: "side", vi: "Meo… meo.", en: "Mrrow… mrrow." },
    { who: "french", vi: "«Ce n'est que le chat.» — Hoá ra chỉ là con mèo thôi.", en: "“Ce n'est que le chat.” — Only the cat." },
    { who: "narr", fx: "black", vi: "Sáng hôm sau, con mèo biến mất.", en: "By morning, the cat was gone." },
  ],

  /* ---------- P3 · office ---------- */
  officeIntro: [
    { who: "dong", face: "thinking", vi: "Ba tháng. Văn phòng mở được đúng ba tháng, và chưa có nổi một khách hàng.", en: "Three months. This office has been open three whole months, and not a single client." },
    { who: "dong", face: "sad", vi: "Cha bảo nghề thám tử là trò chơi của cậu ấm. Có khi cha nói đúng.", en: "Father calls detective work a rich boy's hobby. Maybe he's right." },
    { who: "narr", vi: "(Nhấp vào đồ vật trong phòng để xem xét.)", en: "(Click on objects in the room to examine them.)" },
  ],
  officeSpots: {
    board: [{ who: "dong", face: "neutral", vi: "Bảng ghim. Trống trơn. Thám tử gì mà chưa ghim nổi một manh mối.", en: "The corkboard. Bare. Some detective — not one clue on it." }],
    phone: [{ who: "dong", face: "smile", vi: "Cái điện thoại này chưa reo lần nào. Mua về chủ yếu cho ra dáng.", en: "This telephone has never rung. Mostly I bought it to look the part." }],
    window: [{ who: "dong", face: "neutral", vi: "Đường Catinat. Đêm qua mưa như trút, giờ vỉa hè vẫn còn loang nước. Cả Sài Gòn đi ngang dưới kia, mà chẳng ai ngước lên. Xa xa, cuối dãy phố, một ô cửa sổ lầu ba bị chắn tạm bằng tấm ván.", en: "Rue Catinat. It poured all night; the pavement's still glistening. All of Saigon passes by down there, and nobody ever looks up. Far down the block, a third-floor window is boarded over." }],
    hat: [{ who: "dong", face: "smile", vi: "Mũ phớt. Thám tử nào cũng phải có một cái.", en: "A fedora. Every detective needs one." }],
  },
  knock: [
    { who: "sfx", vi: "Cốc! Cốc! Cốc! — có người đập cửa dồn dập.", en: "Knock! Knock! Knock! — someone is hammering on the door." },
    { who: "dong", face: "surprised", vi: "Khách hàng? Thật à?", en: "A client? Really?" },
    { who: "duval", enter: true, vi: "Cậu là thám tử đấy à? Trẻ thế này… Thôi, mặc kệ. Con mèo của tôi — con Bijou mất rồi!", en: "You're the detective? You're just a boy… Oh, never mind. My cat — my Bijou has vanished!" },
    { who: "dong", face: "neutral", vi: "Bình tĩnh đã, thưa bà. Bà là…?", en: "Please, calm yourself, madame. And you are…?" },
    { who: "duval", vi: "Bà Duval, tầng hai, số 14 phố này. Con Bijou là mèo Xiêm lông kem, mắt xanh biếc, cổ đeo nơ nhung xanh có cái chuông bạc khắc chữ B. Sáng nay nó biến mất khỏi giỏ!", en: "Madame Duval. Second floor, number 14, this very street. Bijou is a cream Siamese with sapphire-blue eyes, and a blue velvet ribbon with a little silver bell engraved “B”. This morning she was gone from her basket!" },
    { who: "duval", face: "indignant", vi: "Chắc chắn là thằng bồi Sang! Bọn bồi An Nam đứa nào chả tắt mắt. Nó ghét con Bijou, nó bắt mang đi bán rồi!", en: "It was Sang, my houseboy — I'm certain of it! These Annamite servants are all light-fingered. He hates Bijou. He's taken her off to sell!" },
    { who: "duval", vi: "Đây, ảnh con Bijou. Năm đồng bạc nếu cậu tìm được nó. Người An Nam các cậu thì rành mánh khoé người An Nam.", en: "Here — her photograph. Five piastres if you find her. You natives know how other natives think.", give: "photo" },
    { who: "dong", face: "smile", vi: "Có mỗi con mèo mà được tận năm đồng bạc. …Nhận.", en: "Five whole piastres, for one cat. …Done." },
    { who: "dong", face: "thinking", vi: "Nhưng trước khi buộc tội ai, phải xem hiện trường và hỏi han đã. Xuống phố thôi.", en: "But before anyone gets accused, I need to see where it happened and ask around. To the street." },
  ],

  /* ---------- P4 · rue Catinat ---------- */
  streetIntro: [
    { who: "dong", face: "neutral", vi: "Số 14. Ban công nhà bà Duval ở tầng hai, ngay trên kia. Có ai ở phố này thấy gì không nhỉ?", en: "Number 14. Madame Duval's balcony is the one on the second floor, just up there. Did anyone on this street see anything?" },
    { who: "narr", vi: "(Đi bằng ← → hoặc A/D, hoặc nhấp xuống mặt đường. Nhấp đúp hoặc nhấn giữ để chạy. Nhấp vào người và đồ vật để nói chuyện, xem xét.)", en: "(Walk with ← → or A/D, or click on the pavement. Double-click, or press and hold, to run. Click on people and objects to talk to them or examine them.)" },
  ],
  streetSpots: {
    pipe: [
      { who: "dong", face: "thinking", vi: "Ống máng chạy thẳng từ mặt đất lên sát ban công tầng hai, rồi lên tiếp, sát lan can tầng ba. Mấy cái đai sắt giữ ống máng nhô ra như bậc thang.", en: "This drainpipe runs straight up from the pavement, past the second-floor balcony and on up beside the third-floor railing. Its iron brackets stick out like rungs." },
    ],
    // in the closer view, looking up from the foot of the pipe
    tuft: [
      { who: "dong", face: "surprised", vi: "Có cái gì mắc trên ống máng kìa, ngay cạnh ban công tầng hai.", en: "Something's stuck up there on the pipe, right beside the second-floor balcony." },
      { who: "dong", face: "thinking", vi: "Trăng trắng, bay phất phơ… Cao quá, đứng dưới này không nhìn ra là gì.", en: "Pale, and fluttering a little… It's too high. I can't tell what it is from down here." },
      { who: "dong", face: "neutral", vi: "Tầng hai là nhà bà Duval. Lát nữa lên đó, mình ra ban công xem cho kỹ.", en: "The second floor is Madame Duval's. When I'm up there, I'll step out on her balcony and take a closer look." },
    ],
    pane: [
      { who: "dong", face: "thinking", vi: "Cao hơn nữa là ban công tầng ba. Ô cửa sổ trên đó vỡ một mảng, đã chắn tạm bằng mấy tấm ván.", en: "Further up is the third-floor balcony. Its window is smashed, boarded over for now." },
      { who: "dong", face: "thinking", vi: "Chuyện gì làm vỡ cửa sổ một căn nhà sang trọng như thế, giữa đêm mưa?", en: "What breaks a window in a fine house like this, in the middle of a rainy night?" },
    ],
    cafe: [{ who: "dong", face: "neutral", vi: "Quán cà phê bên kia đường, mái hiên rộng, trú mưa tốt. Trong góc khuất sau chồng ghế có một chiếc chiếu cói cuộn tròn: có người ngủ ở đây đêm qua.", en: "The café across the street — wide awning, good cover from the rain. In a hidden corner behind the stacked chairs there's a rolled-up rush mat. Someone slept here last night." }],
    rickshaw: [{ who: "dong", face: "neutral", vi: "Xe kéo đậu chờ khách, đệm còn ướt nhẹp. Phu xe chắc đang uống trà đâu đó.", en: "A rickshaw waiting for a fare, the seat still soaked. The puller's probably off having tea somewhere." }],
    pigeons: [{ who: "dong", face: "neutral", vi: "Bồ câu mổ lách cách quanh rãnh nước. Dưới rãnh, sát miệng cống, có thứ gì lấp lánh.", en: "Pigeons pecking along the gutter. And down by the drain, something is glinting." }],
    swept: [
      { who: "dong", face: "neutral", vi: "Vệt chổi còn in trên lớp bùn ướt. Có người đã quét dọc theo rãnh, dồn hết về phía miệng cống.", en: "Broom marks in the wet dirt. Somebody swept along the gutter and pushed it all towards the drain." },
      { who: "dong", face: "thinking", vi: "Mảnh nhỏ thì lọt xuống cống. Mảnh to mắc lại trên song sắt, và người ta bỏ đó luôn.", en: "The small bits went down. The big ones wouldn't fit between the bars, so they were left." },
    ],
    glass: [
      { who: "dong", face: "neutral", vi: "Kính cửa sổ, vỡ thành từng mảnh. Mảnh lớn nhất còn dính một dải ma tít cũ dọc theo cạnh.", en: "Window glass, in pieces. The biggest one still has a strip of old putty along one edge." },
      { who: "dong", face: "thinking", vi: "Vậy là nó bật ra khỏi khung cửa. Có thứ gì trên kia đã vỡ đêm qua.", en: "So it came out of a window frame. Something up there broke last night.", give: "glass" },
    ],
    plate: [
      { who: "dong", face: "neutral", vi: "Sứ trắng vỡ tung toé dưới lòng đường, ngay bên dưới ban công số 14. Mấy mảnh vành còn viền men xanh.", en: "White china, smashed all over the road, right below the balconies of No. 14. The bits of rim still have a line of green glaze." },
      { who: "dong", face: "thinking", vi: "Chưa ai quét, cũng chưa bánh xe nào cán qua. Chắc mới rơi xuống đây chưa lâu.", en: "Nobody's swept it up, and no wheel has run over it yet. It can't have been lying here long." },
    ],
    bicycle: [{ who: "dong", face: "neutral", vi: "Xe đạp của ai đó, khoá cẩn thận. Yên xe đọng một vũng nước mưa.", en: "Someone's bicycle, carefully padlocked. Rainwater has pooled on the saddle." }],
  },
  cubiFirst: [
    { who: "cubi", face: "scared", vi: "Ơ… anh là cớm hả? Em đánh giày đàng hoàng mà, không có móc túi ai đâu!", en: "Huh… you a cop? I just shine shoes, honest — I don't pick nobody's pockets!" },
    { who: "dong", face: "smile", vi: "Không phải cớm. Thám tử tư. Mà giày anh cũng cần đánh thật.", en: "Not a cop. Private detective. Though my shoes could use a shine." },
    { who: "cubi", face: "grin", vi: "Thám tử! Giày da xịn thế kia mà để bụi thì phí lắm. Ngồi đi anh!", en: "A detective! Nice leather shoes like those — shame to let 'em get dusty. Sit down, mister!" },
    { who: "dong", face: "smile", shine: true, vi: "Đánh đi. Một xu — kèm một câu trả lời.", en: "Go on, then. One cent — and an answer thrown in." },
    { who: "dong", face: "neutral", vi: "Sáng nay em có thấy con mèo Xiêm lông kem của bà đầm tầng hai không?", en: "Did you see a cream Siamese cat this morning? She belongs to the French lady on the second floor." },
    { who: "cubi", face: "proud", vi: "Thấy chứ! Sáu giờ, anh Sang nhà bà đầm xách giỏ không đi chợ. Lúc ấy con mèo còn đang chơi với quả bóng nhỏ trên ban công tầng hai.", en: "Sure did! At six, the lady's houseboy, Sang, went off to market with an empty basket. The cat was still up on the second-floor balcony, playing with a little ball." },
    { who: "cubi", face: "whisper", vi: "Rồi lát sau, ông Tây tầng trên thò tay ra, đặt một đĩa cá lên lan can nhà ổng.", en: "Then a bit later, the Frenchman upstairs reached out and put a plate of fish on his railing." },
    { who: "cubi", face: "whisper", vi: "Em ngước lên lần nữa thì con mèo đã ngồi chễm chệ trên lan can tầng trên, ngay chỗ đĩa cá — mà anh Sang thì vẫn còn đang xách giỏ ở tít đầu đường, chưa khuất. Nó lên bằng cách nào thì em không thấy.", en: "Next time I looked up, the cat was sitting pretty on the upstairs railing, right by the plate — and Sang was still way up the street with his basket, not out of sight yet. How she got up there, I didn't see.", give: "cubi" },
    { who: "dong", face: "thinking", vi: "Còn đêm qua? Chiếc chiếu cuộn sau lưng em là của em, phải không?", en: "And last night? That rolled-up mat behind you — that's yours, isn't it?" },
    { who: "cubi", face: "scared", vi: "…Dạ. Em ngủ ở góc đó, khuất sau chồng ghế. Khoảng ba giờ, có tiếng kính vỡ trên lầu, cao hơn nhà bà đầm một tầng.", en: "…Yeah. I sleep in that corner, behind the chairs. Around three, I heard glass break upstairs — one floor above the French lady's." },
    { who: "cubi", face: "scared", vi: "Một ông kêu lên, lắp ba lắp bắp… rồi tắt ngấm. Như bị ai bịt miệng.", en: "Some man cried out, stammering away… then nothing. Like someone clapped a hand over his mouth.", give: "night" },
    { who: "cubi", face: "scared", vi: "Em trùm chiếu nằm im re, không dám ngóc đầu dậy nhìn. Ở phố này, nghe thấy gì thì cũng coi như không nghe, anh ạ.", en: "I pulled the mat over my head and kept dead still — didn't dare look up. Round here, mister, what you hear, you didn't hear." },
    { who: "dong", face: "thinking", shineEnd: true, vi: "Ba giờ sáng. Tầng ba. Cảm ơn, Cu Bi. Đây, hai xu.", en: "Three in the morning. Third floor. Thanks, Cu Bi. Here — two cents." },
  ],
  cubiAgain: [{ who: "cubi", face: "whisper", vi: "Chuyện đêm qua… anh đừng nói là em kể nha.", en: "About last night… don't tell nobody you heard it from me." }],
  sangFirst: [
    { who: "sang", vi: "Dạ… cậu là người bà chủ thuê phải không ạ? Bà bảo tôi ăn trộm con Bijou…", en: "Sir… are you the gentleman Madame hired? She says I stole Bijou…" },
    { who: "dong", face: "neutral", vi: "Tôi chỉ muốn nghe anh kể. Sáng nay anh ở đâu?", en: "I'd just like to hear your side. Where were you this morning?" },
    { who: "sang", vi: "Tôi đi chợ Bến Thành từ sáu giờ, mua rau với cá cho bà. Gần chín giờ mới về tới đây.", en: "I went to Bến Thành market at six, for Madame's vegetables and fish. I didn't get back until nearly nine." },
    { who: "sang", vi: "Tôi không ghét con Bijou đâu cậu. Nó hay cào tôi thật, nhưng ai lại đi bắt mèo của chủ…", en: "I don't hate Bijou, sir. She does scratch me, it's true, but I'd never steal Madame's cat…" },
    { who: "sang", vi: "Xin cậu thứ lỗi, mắt tôi đỏ thế này… Đêm qua tôi ngủ không được.", en: "Forgive me, sir — my eyes, I know… I couldn't sleep last night." },
    { who: "dong", face: "thinking", vi: "(Trông anh ấy như người vừa thấy ma.) Lời của chính anh thì bà Duval khó tin. Phải có người khác làm chứng.", en: "(He looks like he's seen a ghost.) Madame Duval won't take your word for it. Someone else has to vouch for you.", give: "sang" },
  ],
  sangAgain: [{ who: "sang", vi: "Cậu tin tôi chứ ạ…?", en: "You do believe me, sir…?" }],
  // going up before the street is done: nothing examined yet / something left
  streetNothingYet: [
    { who: "dong", face: "thinking", vi: "Khoan. Mình chưa xem xét gì dưới phố này cả. Bỏ qua, lên thẳng nhà bà Duval luôn sao?", en: "Hold on. I haven't investigated anything down here yet. Skip it and go straight up to Madame Duval's?" },
  ],
  streetSomeLeft: [
    { who: "dong", face: "thinking", vi: "Khoan. Dưới phố này vẫn còn thứ để điều tra. Bỏ qua luôn sao?", en: "Hold on. There's still something more to investigate down here. Skip it?" },
  ],
  readyUp: [
    { who: "dong", face: "thinking", vi: "Có thứ gì mắc trên ống máng. Ô kính lầu ba vỡ, chắn ván. Ba giờ sáng, Cu Bi nghe kính vỡ trên đó và một người kêu lên rồi tắt ngấm…", en: "Something caught on the drainpipe. A third-floor pane broken and boarded. At three, Cu Bi heard glass break up there and a man cry out, then nothing…" },
    { who: "dong", face: "neutral", vi: "Lên xem căn hộ bà Duval đã.", en: "Time to take a look at Madame Duval's flat." },
  ],

  /* ---------- P5 · Madame Duval's flat ---------- */
  flatIntro: [
    { who: "duval", vi: "Cậu đấy à. Bắt được thằng Sang chưa? Tôi đã bắt nó đứng chờ ngoài bếp — không cho lại gần đồ bạc.", en: "Oh, it's you. Have you caught Sang yet? I've made him wait in the kitchen — well away from the silver." },
    { who: "dong", face: "neutral", vi: "Cho phép tôi xem qua căn phòng trước đã, thưa bà.", en: "Allow me to look around the room first, madame." },
  ],
  flatSpots: {
    basket: [
      { who: "dong", face: "thinking", vi: "Giỏ mây của Bijou. Nệm còn lõm, đầy lông kem — nhưng không có dấu vật lộn.", en: "Bijou's wicker basket. The cushion is still dented and covered in cream fur — but there's no sign of a struggle." },
      { who: "dong", face: "neutral", vi: "Mèo bị bắt thì phải cào cấu, giãy giụa. Con này tự rời giỏ.", en: "A cat that's being grabbed scratches and thrashes. This one left on her own." },
    ],
    door: [{ who: "dong", face: "thinking", vi: "Cửa ban công khép hờ, hở một khe vừa đủ. Một con mèo lách qua dễ như không.", en: "The balcony door is ajar — just a narrow gap. More than enough for a cat to slip through." }],
    pipe: [
      { who: "dong", face: "neutral", when: () => state.flags.streetSeen?.has("tuft"), vi: "Cái ống máng đây rồi. Để xem thứ gì mắc trên đó.", en: "Here's that drainpipe. Now, let's see what's caught on it." },
      { who: "dong", face: "thinking", when: () => !state.flags.streetSeen?.has("tuft"), vi: "Ống máng chạy sát đầu ban công. Có cái gì mắc trên đai sắt…", en: "A drainpipe runs right past the end of the balcony. There's something caught on its bracket…" },
    ],
    // in the closer view of the pipe
    fur: [
      { who: "dong", face: "surprised", vi: "Một nhúm lông màu kem, mắc trên đinh tán. Lông mèo!", en: "A tuft of cream fur, snagged on a rivet. Cat fur!", give: "fur" },
      { who: "dong", face: "thinking", vi: "Ống máng sát mép ban công đến mức chỉ cần một cú nhảy.", en: "The pipe is so close to the balcony, one jump would do it." },
      { who: "dong", face: "thinking", vi: "Nhoài người ra nhìn lên: ống máng chạy tiếp, lên sát lan can ban công tầng ba.", en: "I lean out and look up: the pipe carries on, right up beside the third-floor railing." },
    ],
    plate: [
      { who: "dong", face: "surprised", vi: "Ở đầu ban công, ngay cạnh ống máng… một mảnh đĩa sứ vỡ. Cạnh đó là cái đầu cá, chỉ còn trơ xương!", en: "At the end of the balcony, next to the drainpipe… a piece of a broken china plate. And next to it a fish head, picked down to the bone!", give: "fish" },
      { who: "dong", face: "thinking", vi: "Không cùng bộ với chén đĩa trong nhà này. Viền men xanh thì y như mấy mảnh vỡ dưới đường.", en: "It doesn't match any of the china in this flat. But that green rim is the same as on the pieces down in the road." },
      { who: "dong", face: "thinking", vi: "Vậy là cái đĩa rơi từ trên cao xuống. Một mảnh văng vào đây, còn lại vỡ tan dưới phố.", en: "So the plate fell from somewhere higher up. One piece landed in here, and the rest smashed on the street." },
    ],
    ball: [
      { who: "dong", face: "surprised", vi: "Kẹt sát chân lan can… một quả bóng cao su. Ướt sũng.", en: "Wedged against the railing… a rubber ball. Soaking wet.", give: "ball" },
      { who: "dong", face: "thinking", vi: "Con dấu «Đồn điền Đất Đỏ».", en: "Stamped “Red Earth Plantation”." },
      { who: "dong", face: "thinking", vi: "Mép quả bóng có một vết khía hình lưỡi liềm, gọn như dao cắt. Cạnh con dấu còn một hàng số dập chìm: «Mẫu 41 · 9/1930».", en: "There's a crescent-shaped nick on its rim, clean as a knife cut. And next to the stamp, a line of pressed numbers: “Sample 41 · 9/1930”." },
      { who: "dong", face: "thinking", vi: "Trong lòng vết khía có một cái móc cao su nhỏ nhô lên, như ba-via. Răng nào cắn ra được thế.", en: "Inside the crescent, a tiny raised hook of rubber, like a burr. No tooth did that." },
      { who: "dong", face: "surprised", vi: "Trong rãnh con dấu… một vệt nâu đỏ đã khô. Mưa cả đêm mà vẫn chưa trôi hết.", en: "In the grooves of the stamp… a dried reddish-brown stain. A whole night of rain, and it still hasn't washed out." },
      { who: "dong", face: "thinking", vi: "Còn cả mấy vết răng nhỏ xíu. Răng mèo. Bijou đã ngậm nó về đây.", en: "And tiny tooth marks. A cat's. Bijou carried it here." },
      { who: "dong", face: "thinking", vi: "Bijou đâu có bị thương. Vậy đây là máu của ai?", en: "Bijou isn't hurt. So whose blood is this?" },
    ],
    plateAndBall: [
      { who: "dong", face: "thinking", vi: "Có lẽ quả bóng cũng từ trên lầu rơi xuống, như cái đĩa.", en: "The ball probably came down from upstairs too, like the plate." },
      { who: "dong", face: "thinking", vi: "Mảnh đĩa khô, bóng ướt sũng. Quả bóng đã nằm ngoài mưa, cái đĩa thì không… Có lẽ chúng không rơi xuống cùng một lúc.", en: "Dry china, soaked ball. The ball sat out in the rain; the plate didn't… Maybe they didn't come down at the same time." },
    ],
    chair: [{ who: "dong", face: "smile", vi: "Ghế nhung của bà Duval. Lông kem bám đầy — chỗ ngủ thứ hai của Bijou.", en: "Madame Duval's velvet armchair, covered in cream fur — Bijou's second bed." }],
  },
  duvalWait: [{ who: "duval", face: "indignant", vi: "Cậu còn đứng đó làm gì? Tôi không trả tiền để cậu ngắm nhà tôi. Tìm con Bijou đi!", en: "What are you standing there for? I'm not paying you to admire my flat. Find Bijou!" }],
  duvalReady: [
    { who: "dong", face: "smile", vi: "Thưa bà, tôi muốn nghe bà kể lại đêm qua và sáng nay — thật chi tiết.", en: "Madame, I'd like you to take me through last night and this morning — every detail." },
    { who: "duval", face: "indignant", vi: "Lại kể? Người An Nam các cậu chậm hiểu thật. Thôi được, nghe cho kỹ đây!", en: "Again? You people really are slow. Oh, very well — listen carefully!" },
  ],

  /* ---------- P6 · cross-examination ---------- */
  testimonyIntro: [
    { who: "narr", vi: "Bà Duval kể lại. Có ba câu mâu thuẫn với vật chứng của bạn: chọn câu đó rồi bấm « Đưa vật chứng ». Bấm « Hỏi thêm » để khai thác. Bí thì bấm « Gợi ý », nhưng chỉ được hai lần. Sai bốn lần là hỏng việc.", en: "Madame Duval gives her account. Three of her statements contradict your evidence: select one and click “Present”. Use “Press” to dig deeper. Stuck? Click “Hint”, but you only get two. Four wrong answers and the case is lost." },
  ],
  // solve: lines per evidence id that exposes the statement (no solve: a red herring)
  statements: [
    {
      // Đông mustn't mention the ball here: Lemaire asks her about it in P7, and he may deny having seen it.
      vi: "Sáng nay chỉ có thằng Sang ở nhà với con Bijou.",
      en: "This morning Sang was the only one home with Bijou.",
      press: [
        { who: "dong", face: "thinking", vi: "Bà chắc Sang ở nhà suốt buổi sáng?", en: "You're certain Sang was home all morning?" },
        { who: "duval", vi: "Thì… tôi ngủ dậy lúc tám giờ. Nhưng nó là bồi, không ở nhà thì ở đâu!", en: "Well… I got up at eight. But he's the houseboy — where else would he be?" },
      ],
      solve: {
        cubi: [
          { who: "dong", face: "angry", vi: "Sáu giờ, anh Sang xách giỏ đi chợ. Lúc đó Cu Bi vẫn còn thấy Bijou chơi trên ban công tầng hai, ngay nhà bà đây. Người đi rồi mà mèo còn ở nhà, thì anh ấy bắt trộm kiểu gì?", en: "At six, Sang left for the market. Cu Bi could still see Bijou playing on the second-floor balcony, right here at your flat. He was gone and your cat was still at home — so how did he steal her?" },
          { who: "duval", face: "indignant", vi: "Hừm. Lần này thì nó may. Nhưng bồi thì vẫn là bồi.", en: "Hmph. He got lucky this time. But a servant is still a servant." },
        ],
      },
      wrong: { sang: "wrongSang" },
      hints: [
        { who: "dong", face: "thinking", vi: "(Anh Sang có ở nhà suốt buổi sáng không? Có người thấy anh đi, và thấy cả con mèo.)", en: "(Was Sang really home all morning? Someone saw him leave, and saw the cat too.)" },
        { who: "dong", face: "thinking", vi: "(Cu Bi thấy cả hai cùng một lúc. Bà ấy đổ cho Sang thì mình đưa lời Cu Bi kể ra.)", en: "(Cu Bi saw them both at the same moment. When she blames Sang, show her what Cu Bi told me.)" },
      ],
    },
    {
      vi: "Tôi khoá cửa chính kỹ lắm. Ngoài Sang không ai có chìa khoá.",
      en: "I always lock the front door. Nobody but Sang has a key.",
      press: [
        { who: "dong", face: "neutral", vi: "Còn cửa ban công thì sao, thưa bà?", en: "And the balcony door, madame?" },
        { who: "duval", vi: "Cửa ban công thì tôi để khép hờ cho mát. Sài Gòn nóng thế cơ mà! Nhưng ai mà trèo lên tận tầng hai?", en: "Oh, I leave that ajar for the breeze — Saigon is so dreadfully hot! But who could possibly climb up to the second floor?" },
      ],
    },
    {
      vi: "Con Bijou chưa bao giờ ra ngoài. Ban công cao thế, nó trèo đi đâu được!",
      en: "Bijou never goes outside. The balcony's far too high — where would she climb to?",
      press: [
        { who: "dong", face: "neutral", vi: "Bà chắc chứ? Mèo leo trèo giỏi lắm.", en: "Are you sure? Cats are excellent climbers." },
        { who: "duval", face: "indignant", vi: "Bijou là mèo quý tộc, cậu thám tử ạ. Nó không leo trèo như lũ mèo hoang ngoài chợ của các cậu!", en: "Bijou is an aristocrat, young man. She does not scramble about like the alley cats in your markets!" },
      ],
      solve: {
        cubi: [
          { who: "dong", face: "angry", vi: "Cu Bi thấy tận mắt: Bijou ngồi trên lan can tầng trên! Con mèo nhà bà đâu có ở yên trong nhà.", en: "Cu Bi saw her with his own eyes — Bijou, sitting on the upstairs railing! Your cat doesn't stay indoors." },
          { who: "duval", face: "puzzled", vi: "Con Bijou… tự trèo ra ngoài sao?", en: "Bijou… climbed out all by herself?" },
        ],
        fur: [
          { who: "dong", face: "angry", vi: "Ban công cao thật — nhưng ống máng thì không!", en: "The balcony is high, yes — but the drainpipe is right there!" },
          { who: "dong", face: "smile", vi: "Lông của Bijou mắc trên đinh tán ống máng, ngay sát ban công. Mà cửa ban công thì bà để khép hờ.", en: "Bijou's fur is caught on the drainpipe rivets, right beside the balcony. And you leave the balcony door ajar." },
          { who: "dong", face: "thinking", vi: "Đai sắt ống máng nối hai ban công — có thể là lối đi sẵn cho mèo.", en: "The pipe's brackets link both balconies — a ready-made path for a cat, maybe." },
          { who: "duval", face: "puzzled", vi: "Con Bijou… tự trèo ra ngoài sao?", en: "Bijou… climbed out all by herself?" },
        ],
      },
      hints: [
        { who: "dong", face: "thinking", vi: "(Bà ấy tin Bijou không bao giờ ra ngoài. Nhưng ngoài kia có thứ gì đó của nó mắc lại…)", en: "(She believes Bijou never goes out. But something of hers got caught out there…)" },
        { who: "dong", face: "thinking", vi: "(Lông của nó mắc trên đinh tán ống máng, ngay sát ban công. Đưa nó ra.)", en: "(Her fur is caught on the drainpipe rivets, right beside the balcony. Show that.)" },
      ],
    },
    {
      vi: "Ngoài tôi ra chẳng ai cho Bijou ăn. Nó chỉ uống kem tươi của tôi thôi!",
      en: "Nobody feeds Bijou but me. She drinks nothing but my fresh cream!",
      press: [
        { who: "dong", face: "thinking", vi: "Bijou có thích cá không?", en: "Does Bijou like fish?" },
        { who: "duval", vi: "Mèo nào chả thích cá! Nhưng nhà tôi không bao giờ cho nó ăn cá, hôi lắm.", en: "What cat doesn't? But I never give her fish in this house — the smell is dreadful." },
      ],
      solve: {
        fish: [
          { who: "dong", face: "angry", vi: "Vậy mảnh đĩa với cái đầu cá này ở đâu ra? Nó nằm ngay cạnh ống máng, trên ban công nhà bà!", en: "Then where did this piece of plate and this fish head come from? They were lying next to the drainpipe, on your own balcony!" },
          { who: "dong", face: "smile", when: () => has("cubi"), vi: "Cu Bi thấy người tầng trên đặt đĩa cá ra lan can. Bijou ngửi thấy, trèo ống máng lên ăn.", en: "Cu Bi saw your upstairs neighbour put a plate of fish out on his railing. Bijou smelled it and climbed the drainpipe to eat it." },
          { who: "dong", face: "smile", vi: "Nó ăn xong thì cái đĩa mất thăng bằng, lật khỏi lan can. Một mảnh văng vào ban công nhà bà, còn lại vỡ tan dưới phố.", en: "When she'd finished, the plate lost its balance and tipped off the railing. One piece landed on your balcony; the rest smashed on the street." },
          { who: "dong", face: "thinking", vi: "Chẳng ai trộm con mèo cả. Nó đi ăn sáng ở nhà hàng xóm.", en: "Nobody stole your cat. She went upstairs for breakfast." },
        ],
      },
      hints: [
        { who: "dong", face: "thinking", vi: "(Chỉ uống kem tươi thôi sao? Vậy thứ nằm ngoài ban công là bữa sáng của ai?)", en: "(Nothing but cream? Then whose breakfast was lying out on the balcony?)" },
        { who: "dong", face: "thinking", vi: "(Mảnh đĩa với cái đầu cá nằm trên ban công, cạnh ống máng. Bà ấy nói không ai khác cho Bijou ăn thì mình đưa nó ra.)", en: "(The piece of plate and the fish head lay on the balcony, next to the pipe. When she says nobody else feeds Bijou, show her that.)" },
      ],
    },
  ],
  // the hint for a claim when he holds nothing that answers it (the street was skipped)
  hintNoProof: { who: "dong", face: "sad", vi: "(Bà ấy nói vậy mà mình chẳng có gì trong tay để bác lại. Đáng lẽ phải điều tra kỹ dưới phố trước đã.)", en: "(She says that, and I have nothing in hand to prove her wrong. I should have searched the street properly first.)" },
  wrong: [
    { who: "duval", face: "indignant", vi: "Cái đó thì liên quan gì đến con Bijou?! Cậu có biết mình đang nói chuyện với ai không?", en: "And what has that got to do with Bijou?! Do you know who you're talking to?" },
    { who: "dong", face: "sad", vi: "…Không đúng chỗ rồi.", en: "…That wasn't the right moment." },
  ],
  wrongSang: [
    { who: "duval", face: "indignant", vi: "Lời của thằng bồi? Cậu định bắt tôi tin lời một thằng bồi à?", en: "The word of a houseboy? You expect me to take a servant's word?" },
    { who: "dong", face: "sad", vi: "…Phải có nhân chứng khác.", en: "…I need a different witness." },
  ],
  // four wrong answers: she throws him out …
  fail: [
    { who: "duval", face: "indignant", vi: "Đủ rồi! Bốn lần cậu đưa ra bốn thứ chẳng đâu vào đâu! Tôi thuê cậu tìm mèo, không phải để vặn vẹo tôi!", en: "Enough! Four times now, and four times nonsense! I hired you to find my cat, not to interrogate me!" },
    { who: "dong", face: "sad", vi: "Thưa bà, khoan đã…", en: "Madame, wait…" },
    { who: "duval", face: "indignant", vi: "Ra khỏi nhà tôi. Một xu tôi cũng không trả. Rồi cả phố Catinat này sẽ biết cậu giỏi giang cỡ nào!", en: "Out of my house. You won't get a cent. And all of rue Catinat is going to hear what sort of detective you are!" },
  ],
  // … and the bad ending plays in his office
  badEnd: [
    { who: "narr", vi: "Chiều tối hôm đó. Văn phòng thám tử.", en: "That evening. The detective's office." },
    { who: "dong", face: "sad", vi: "(Từ trưa tới giờ điện thoại reo ba lần. Cả ba lần đều là để huỷ hẹn.)", en: "(The telephone has rung three times since noon. Three clients, all cancelling.)" },
    { who: "sfx", vi: "Cốc, cốc.", en: "Knock, knock." },
    { who: "cubi", face: "scared", enter: true, vi: "Anh ơi… ngoài phố người ta kể anh tìm con mèo không ra, còn dám nói bà đầm khai láo.", en: "Mister… they're saying in the street that you couldn't find one cat, so you called the lady a liar." },
    { who: "dong", face: "sad", vi: "…Còn con mèo thì sao?", en: "…And the cat?" },
    { who: "cubi", vi: "Nó về rồi. Sạch bong, thơm phức, cổ đeo cái nơ mới tinh. Bà đầm mừng quá, chẳng hỏi ai đã tắm cho nó.", en: "She's home. Clean as a whistle, smelling of soap, brand-new ribbon round her neck. The lady's so happy she never asked who washed her." },
    { who: "dong", face: "thinking", when: () => has("night"), vi: "(Ai tắm cho nó? Ai kêu lên lúc ba giờ sáng? …Giờ mình có hỏi, cũng chẳng ai mở cửa.)", en: "(Who washed her? Who cried out at three in the morning? …I could ask. Nobody would open the door to me now.)" },
    { who: "cubi", face: "whisper", vi: "Hôm nay em đánh giày cho anh, không lấy tiền đâu.", en: "I'll do your shoes today, mister. No charge." },
  ],
  allSolved: [
    { who: "duval", vi: "Tầng trên…? Nhưng tầng trên là nhà ông Lemaire — Chánh Mật thám!", en: "Upstairs…? But upstairs is Monsieur Lemaire — the head of the Sûreté!" },
    { who: "dong", face: "surprised", vi: "…Chánh Mật thám.", en: "…The head of the Sûreté." },
    { who: "dong", face: "thinking", vi: "(Tiếng kính vỡ lúc ba giờ. Một người kêu lên rồi tắt ngấm. Và một quả bóng dính máu, có lẽ rơi xuống từ nhà ông ta.)", en: "(Glass breaking at three. A man crying out, then nothing. And a bloodstained ball that probably fell from his flat.)" },
    { who: "sfx", vi: "Cốc, cốc. — Tiếng gõ cửa nhẹ nhàng, lịch sự.", en: "Tap, tap. — A soft, polite knock at the door." },
    { who: "narr", vi: "(Đông nhét vội quả bóng cao su vào túi áo.)", en: "(Đông quickly stuffs the rubber ball into his jacket pocket.)" },
  ],

  /* ---------- P7 · Lemaire returns the cat ---------- */
  lemaire: [
    { who: "lemaire", face: "charm", enter: true, vi: "Bonjour, bà Duval. Tôi nghĩ cô bé này là của bà?", en: "Bonjour, Madame Duval. I believe this young lady belongs to you?" },
    { who: "narr", cg: true, vi: "Ông Lemaire ôm con Bijou trên tay. Con mèo kêu rừ rừ, râu còn dính vụn cá. Cổ nó thắt một chiếc nơ lụa đỏ.", en: "Monsieur Lemaire is holding Bijou in his arms. She's purring, her whiskers still flecked with fish. Around her neck is a red silk ribbon." },
    { who: "duval", face: "joy", vi: "Bijou! Ôi Bijou của mẹ! Cảm ơn ông, ông Lemaire, cảm ơn!", en: "Bijou! Oh, my darling Bijou! Merci, Monsieur Lemaire, merci!" },
    { who: "lemaire", face: "polite", vi: "Cô bé trèo sang ban công nhà tôi từ sáng sớm, như mọi khi. Tôi vẫn để phần cho nó ít cá.", en: "She came over to my balcony early this morning, as she often does. I always save a little fish for her." },
    { who: "dong", face: "thinking", vi: "(Chứ không phải chính ông đặt đĩa cá ở đó để dụ nó lên sao?)", en: "(Or did you put that fish out to lure her up?)" },
    { who: "duval", face: "joy", vi: "Ôi, nơ mới! Ông Lemaire chu đáo quá!", en: "Oh, a new ribbon! Monsieur Lemaire, how thoughtful!" },
    { who: "lemaire", face: "polite", vi: "Cái nơ cũ vướng vào lan can, rách mất, còn cái chuông thì rơi đâu mất rồi. Một món quà nhỏ thôi, thưa bà.", en: "Her old one caught on the railing and tore, and the bell fell off somewhere. Just a small gift, madame." },
    { who: "dong", face: "thinking", vi: "(Nơ đỏ, không chuông. Trong ảnh là nơ nhung xanh, chuông bạc chữ B. Lông cằm nó còn ẩm, thơm mùi xà phòng — mà trời tạnh từ trước sáng.)", en: "(Red ribbon, no bell. In the photo it's blue velvet with a silver “B” bell. And the fur on her chin is still damp and smells of soap — though the rain stopped before dawn.)" },
    { who: "dong", face: "thinking", vi: "(Mèo ghét nước. Một ông Chánh Mật thám lại đi tắm cho mèo nhà hàng xóm… Cái nơ nhung xanh và cái chuông bạc chữ B đã đi đâu?)", en: "(Cats hate water. The head of the Sûreté, bathing his neighbour's cat… Where did the blue velvet ribbon and the silver B bell go?)" },
    { who: "lemaire", face: "smirk", exitCg: true, vi: "Và đây hẳn là cậu Đông! Con trai ông bạn Đông Đức của tôi. Cha cậu là một người bạn quý của nước Pháp.", en: "And you must be young Đông! Son of my good friend Đông Đức. Your father is a dear friend of France." },
    { who: "dong", face: "neutral", vi: "…Ông biết cha tôi?", en: "…You know my father?" },
    { who: "lemaire", face: "charm", vi: "Ở Sài Gòn, ai mà không biết ông Đức.", en: "Who in Saigon doesn't know Monsieur Đức?" },
    { who: "lemaire", to: "duval", face: "polite", show: "sang", vi: "À, bà Duval, tiện đây cho tôi hỏi: bà có thấy quả bóng cao su con Bijou hay chơi không? Chắc nó lăn từ ban công nhà tôi xuống.", en: "Ah, Madame Duval, while I'm here: have you seen a rubber ball Bijou likes to play with? It must have rolled off my balcony.", give: "words" },
    { who: "duval", face: "puzzled", vi: "Bóng nào? Tôi đâu có thấy.", en: "A ball? I haven't seen any ball." },
    { who: "lemaire", to: "dong", face: "polite", vi: "Còn cậu Đông? Cậu có thấy món đồ chơi nhỏ đó của tôi đâu không? Nếu có thì phiền cậu trả lại.", en: "And you, young Đông? Have you seen my little toy anywhere? If you have, I'd be grateful to have it back." },
    { who: "lemaire", face: "polite", vi: "Tất nhiên, nếu thứ đó không phải đồ chơi mà là vật chứng của chuyện gì, Sở Mật thám sẽ phải lập biên bản, và người đầu tiên phải ra Bót khai là người giữ nhà này — cậu bồi.", en: "Of course, if it turns out to be not a toy but evidence of something, the Sûreté will have to open a file — and the first person called in to make a statement would be the one who keeps this house. The houseboy." },
    { who: "dong", face: "thinking", vi: "(Trả lại thì anh Sang khỏi bị lôi ra Bót. Giữ lại thì mình nói dối người có quyền bắt mình khai ra mọi thứ… Ướt, dính máu, có vết răng mèo, có số mẫu. Nếu nó là vật chứng, thì đây là món duy nhất.)", en: "(Hand it back, and Sang won't be hauled down to the Bót. Keep it, and I'm lying to a man who can make me account for everything… Wet, bloodied, cat's tooth marks, a sample number. If it's evidence, it's the only piece there is.)" },
    { who: "dong", face: "thinking", vi: "(Trả lại thì mất luôn quả bóng. Mà giữ thì mình đâu có rút lại được lời nói dối. Biết đâu mấy tháng nữa mình lại ước hồi đó trả lời khác đi.)", en: "(If I give it back, it's gone. And if I keep it, I can't take back the lie. I might be wishing I'd answered differently months from now.)" },
  ],
  // the player's answer (UI.choiceKeep / UI.choiceGive)
  keepBall: [
    { who: "dong", to: "lemaire", face: "neutral", vi: "Không, thưa ông. Tôi không thấy.", en: "No, monsieur. I haven't seen it." },
    { who: "lemaire", face: "cold", vi: "Nếu không thấy thì thật ngại quá… Tôi sẽ cho người tìm quanh khu nhà. Nếu nó còn ở đâu đó trong nhà này, sẽ có người phải giải thích.", en: "If not, how awkward… I'll have my men search around the building. If it's still somewhere in this house, someone will have some explaining to do." },
    { who: "dong", face: "thinking", vi: "(Nếu ông ta biết mình nói dối… thì người tiếp theo phải ra Bót là mình.)", en: "(If he ever finds out I lied… the next one down at the Bót is me.)" },
  ],
  giveBall: [
    { who: "dong", to: "lemaire", face: "neutral", vi: "Có, nó đây.", en: "Yes, here it is." },
    { who: "narr", vi: "(Đông lấy quả bóng trong túi ra. Ông Lemaire cầm lấy, bỏ vào túi áo.)", en: "(Đông takes the ball out of his pocket. Lemaire takes it and pockets it.)", take: "ball" },
    { who: "lemaire", face: "smirk", vi: "Cảm ơn cậu. Cậu thật thà lắm.", en: "Thank you. You're an honest young man." },
    { who: "lemaire", to: "duval", face: "polite", vi: "Vậy là xong, bà Duval. Không ai trong nhà bà phải ra Bót khai gì cả. Tôi bảo đảm.", en: "Then that's the end of it, madame. No one in your household will need to make any statement. You have my word." },
  ],
  // `when`: only if the ball was "kept" or "given". Handed the ball, Lemaire has nothing to threaten Đông over.
  lemaireAfter: [
    { who: "lemaire", to: "duval", face: "smirk", vi: "Chúc bà một ngày tốt lành, bà Duval. Còn cậu Đông — nhắn ông Đức giúp tôi: thoả thuận của chúng tôi vẫn như cũ.", en: "Good day, Madame Duval. And Đông — give your father a message from me: our arrangement still stands." },
    { who: "lemaire", when: "kept", face: "smirk", vi: "Riêng cậu, tò mò là đức tính tốt của thám tử, cậu Đông. Nhưng ở Sài Gòn, tò mò quá thì không tốt cho sức khoẻ. Của cậu… và của cha cậu.", en: "As for you: curiosity is a fine quality in a detective, young man. But in Saigon, it gets men killed. So before your next question, ask yourself one thing: do you feel lucky? And does your father?" },
    { who: "dong", when: "given", face: "thinking", exit: true, vi: "(Thoả thuận? Cha thì dính dáng gì tới Chánh Mật thám… và tới chuyện xảy ra trên đó đêm qua?)", en: "(An arrangement? What does Father have to do with the head of the Sûreté… or with whatever happened up there last night?)" },
    { who: "dong", when: "kept", face: "thinking", exit: true, vi: "(Lời đe doạ? Thoả thuận? Cha thì dính dáng gì tới Chánh Mật thám… và tới chuyện xảy ra trên đó đêm qua?)", en: "(A threat? An arrangement? What does Father have to do with the head of the Sûreté… or with whatever happened up there last night?)" },
    { who: "duval", to: "sang", face: "indignant", vi: "Sang! Đứng đực ra đó làm gì? Đi hâm sữa cho con Bijou. Lần sau đi chợ thì phải báo tôi một tiếng!", en: "Sang! Don't just stand there gawping. Go and warm some milk for Bijou. And next time you go to market, you tell me first!" },
    { who: "sang", vi: "Dạ… thưa bà.", en: "Yes… Madame." },
    { who: "duval", to: "dong", face: "joy", vi: "Còn ông Đông… trời ơi, con trai ông Đức! Sao ông không nói sớm? Đây, năm đồng — à không, mười đồng. Cho tôi gửi lời thăm ông nhà nhé!", en: "And Monsieur Đông… mon Dieu, Monsieur Đức's son! Why didn't you say so? Here, five piastres — no, ten. And do give my regards to your father!" },
    { who: "dong", face: "sad", vi: "(Vừa nãy còn là «cậu An Nam», giờ đã thành «ông Đông». Với con trai ông Đức thì niềm nở — còn anh Sang thì không được nổi một lời xin lỗi.)", en: "(A minute ago I was one of “you natives”. Now I'm “Monsieur Đông”. Smiles for Đức's son — and not one word of apology for Sang.)" },
    { who: "dong", to: "sang", face: "neutral", vi: "Anh Sang, anh vô tội. Tôi luôn tin tưởng anh mà.", en: "Sang, you're innocent. I've always believed you." },
    { who: "sang", vi: "…Cảm ơn cậu. Lần đầu có người nói với tôi câu đó.", en: "…Thank you, sir. No one has ever said that to me before." },
    { who: "dong", face: "thinking", vi: "Vụ mèo đã xong. Nhưng nhân chứng duy nhất của chuyện đêm qua… lại là một con mèo.", en: "The cat case is closed. But the only witness to what happened last night… is a cat." },
  ],

  /* ---------- P8 · that evening ---------- */
  eveningCard: { time: { vi: "Chiều hôm đó", en: "Later that afternoon" }, place: { vi: "Văn phòng nhỏ trên phố Catinat", en: "The little office on rue Catinat" } },
  evening: [
    { who: "dong", face: "thinking", vi: "Mười đồng bạc cho một con mèo. Nhưng lúc ba giờ sáng có người kêu lên rồi tắt ngấm, và quả bóng dính máu ấy, có lẽ rơi xuống từ nhà Lemaire.", en: "Ten piastres for a cat. But at three this morning, a man cried out and went silent — and the ball that probably fell from Lemaire's flat has blood on it." },
    { who: "cubi", face: "grin", enter: true, vi: "Anh thám tử! Báo chiều nè. Với có ông bồi nhà anh gửi thư, dặn đưa tận tay!", en: "Mister detective! Evening paper. And a servant from your family's house dropped off a letter — said to give it to you and nobody else!" },
    { who: "dong", face: "neutral", vi: "Đưa tờ báo đây trước.", en: "The paper first." },
  ],
  afterPaper: [
    { who: "dong", face: "angry", vi: "Không một dòng nào về số 14. Có người kêu lên rồi im bặt, có máu trên quả bóng, mà báo im re.", en: "Not a word about number 14. A man cried out and fell silent, there's blood on that ball, and the paper says nothing." },
    { who: "dong", face: "thinking", vi: "«Sở Mật thám: một tuần bình yên.» Hoặc chưa ai biết chuyện đêm qua… hoặc có người không muốn ai biết.", en: "“Sûreté reports a quiet week.” Either nobody knows about last night yet… or someone doesn't want anybody to know." },
    { who: "narr", vi: "(Phải điều tra căn hộ nào? Đưa ra vật chứng.)", en: "(Which flat needs investigating? Present your evidence.)" },
  ],
  deduceWrong: [{ who: "dong", face: "thinking", vi: "(Không… Cái gì đã rơi xuống từ trên đó đêm qua?)", en: "(No… What came down from up there last night?)" }],
  // only on the route where the ball was handed back, before deduceRight
  deduceGaveBall: [{ who: "dong", face: "sad", vi: "Mình đã đổi quả bóng lấy sự yên ổn của anh Sang. Giờ chỉ còn lời hắn… và trí nhớ của mình.", en: "I traded the ball for Sang's peace of mind. Now all I have is his word… and my memory." }],
  deduceRight: [
    { who: "dong", face: "angry", vi: "Cu Bi nghe kính vỡ và tiếng kêu ở lầu ba lúc ba giờ sáng. Và chính miệng Lemaire nói quả bóng ấy chắc lăn từ ban công nhà ông ta. Căn hộ lầu ba. Nhà Lemaire.", en: "Cu Bi heard glass break and a man cry out on the third floor at three in the morning. And Lemaire said it himself — the ball probably rolled off his balcony. The third-floor flat. Lemaire's." },
    { who: "dong", face: "thinking", vi: "Chánh Mật thám. Muốn đụng tới căn hộ đó, mình cần nhiều hơn những gì mình đang có.", en: "The head of the Sûreté. To touch that flat, I'll need a lot more than I've got." },
  ],
  beforeNote: [
    { who: "cubi", face: "whisper", vi: "Còn thư nè anh.", en: "And here's your letter." },
    { who: "dong", face: "surprised", vi: "Thư của cha…?", en: "A letter from Father…?", give: "note" },
  ],
  afterNote: [
    { who: "dong", face: "thinking", vi: "Cha chưa bao giờ viết thư cho mình. Chuyện gì mà «hệ trọng»?", en: "Father has never written to me. Not once. What's so important?" },
    { who: "dong", face: "thinking", vi: "(«Thoả thuận của chúng tôi vẫn như cũ.» Lemaire… và cha.)", en: "(“Our arrangement still stands.” Lemaire… and Father.)" },
    { who: "cubi", face: "whisper", vi: "Anh mà đụng tới ông chánh mật thám thì phải có người canh phố cho anh. Cu Bi làm cho — một xu một ngày.", en: "If you're taking on the Sûreté chief, you'll need someone watching the street for you. Cu Bi's your man — one cent a day." },
    { who: "dong", face: "smile", vi: "Mai quay lại đây. Một xu một ngày — nhận.", en: "Come back tomorrow. One cent a day — you're hired." },
    { who: "cubi", face: "surprised", vi: "Thật hả anh?! Mai em tới từ sáu giờ!", en: "Honest?! I'll be here at six sharp!" },
    { who: "dong", face: "smile", vi: "Còn giờ thì… về nhà ăn cơm.", en: "But right now… I'm going home for dinner." },
  ],

  /* ---------- P9 · epilogue ---------- */
  // Đông, years later, over a black screen
  future: [
    { who: "future", vi: "Tôi không bao giờ được nghe cha nói điều cha định nói tối hôm ấy.", en: "I never got to hear Father say what he meant to tell me that night." },
  ],
  // the same hour, at the post office
  stinger: [
    { who: "narr", vi: "Cùng lúc ấy, ở Bưu điện Sài Gòn.", en: "At that very hour, in the Saigon Central Post Office." },
    { who: "narr", vi: "Một lá thư bảo đảm. Người gửi: Đông Đức. Người nhận: Đông, con trai ông.", en: "A registered letter. From: Đông Đức. To: Đông, his son." },
    { who: "narr", vi: "Người đưa thư sẽ không bao giờ mang nó tới.", en: "No postman will ever bring it to him." },
  ],
};
