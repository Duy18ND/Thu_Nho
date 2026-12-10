import type { ViewerLocale } from "@/types/letter";

/**
 * Chữ giao diện trang người nhận (/l/[slug], /xem-thu, khung xem trước của trình soạn).
 * Nội dung thư do người gửi tự viết nên không nằm ở đây. Thêm câu mới phải thêm đủ 5 thứ tiếng:
 * kiểu ViewerStrings bắt lỗi khi thiếu.
 *
 * Tiếng Hàn tránh trợ từ đổi theo phụ âm cuối (이/가, 을/를) sau tên riêng; tiếng Nhật và Hàn đặt
 * "gửi" sau tên (Minh Anhへ, Minh Anh에게).
 */
export interface ViewerStrings {
  metaTitle: (recipient: string) => string;
  metaDescription: (sender: string) => string;
  letterNotFound: string;
  letterExpired: string;
  newLetter: string;

  musicOff: string;
  musicOn: string;
  to: (name: string) => string;
  toYou: string;
  toDear: string;
  from: (name: string) => string;
  sealAria: string;
  ribbonAria: string;
  ribbonPull: string;
  tearAria: string;
  tearButton: string;
  heartAria: string;
  hintRibbon: string;
  hintTear: string;
  hintHeart: string;
  hintSeal: string;
  quickOpen: string;
  soundOn: string;

  dayUnit: (count: number) => string;
  daysAria: (count: number) => string;
  memoryLabel: (number: string) => string;
  flipToRead: string;
  flipBack: string;
  addContent: string;
  untitledLetter: string;
  coverAlt: string;
  scrollMore: string;
  firstDay: string;
  memoriesEyebrow: string;
  memoriesTitle: string;
  filmStripLabel: string;
  likesEyebrow: string;
  likesTitle: string;
  milestone: (date: string) => string;
  keepTip: (date: string) => string;
  madeWith: string;
  makeFree: string;
  replyTo: (sender: string) => string;
  reply: string;

  photoAlt: (number: number) => string;
  replayEffect: string;
  scratchPrompt: string;
  scratchTitle: string;
  tapToReveal: string;
  filmStripAria: (label: string) => string;
  decorFrame: string;

  faceFront: string;
  faceBack: string;
  zoomDialog: string;
  zoomOutAria: string;
  zoomInAria: string;
  fit: string;
  zoomIn: string;
  closeZoom: string;
  zoomHintZoomed: string;
  zoomHint: string;
  zoomFaceAria: (label: string) => string;
  cardFront: string;
  cardBack: string;
  tapToZoom: string;

  sendFailed: string;
  copied: string;
  copyForChat: string;
  sentToWriter: string;
  dodgeLines: readonly string[];
  answeredCopy: (answer: string) => string;
  choseYes: (answer: string) => string;
  choseNo: (answer: string) => string;
  noteAria: string;
  notePlaceholder: string;
  rsvpTitle: string;
  directions: string;
  rsvpThanks: string;
  yourName: string;
  attendLegend: string;
  attending: string;
  notAttending: string;
  guests: string;
  wishAria: string;
  wishPlaceholder: string;
  sending: string;
  sendRsvp: string;
  pollCopy: (option: string) => string;
  pollChose: (option: string) => string;
  pollNoteAria: string;
  pollNotePlaceholder: string;
  sendPoll: string;
  replyReadMessage: string;
  replyTitle: string;
  replySentReaction: (reaction: string) => string;
  replySent: string;
  quickReactions: string;
  yourNameOptional: string;
  replyAria: string;
  replyPlaceholder: string;
  sendingReply: string;
  sendReply: string;
  defaultReactions: readonly string[];
}

const vi: ViewerStrings = {
  metaTitle: (r) => (r ? `${r} ơi, bạn có một lá thư` : "Bạn có một lá thư"),
  metaDescription: (s) => (s ? `${s} gửi cho bạn. Chạm để mở thư.` : "Chạm để bóc dấu sáp và mở thư."),
  letterNotFound: "Không tìm thấy lá thư",
  letterExpired: "Lá thư đã hết hạn lưu trữ",
  newLetter: "Làm một lá thư mới",

  musicOff: "Tắt nhạc",
  musicOn: "Bật nhạc",
  to: (n) => `Gửi ${n}`,
  toYou: "Gửi bạn",
  toDear: "Gửi người thương",
  from: (n) => `Từ ${n}`,
  sealAria: "Bóc dấu sáp để mở thư",
  ribbonAria: "Kéo nơ sang phải hoặc nhấn để mở thư",
  ribbonPull: "Kéo nơ →",
  tearAria: "Vuốt ngang dọc mép trên để xé phong bì, hoặc nhấn để mở thư",
  tearButton: "Xé",
  heartAria: "Nhấn giữ trái tim để mở thư, hoặc nhấn Enter để mở ngay",
  hintRibbon: "Kéo nơ sang phải (hoặc chạm) để mở thư",
  hintTear: "Vuốt ngang dọc mép trên để xé phong bì (hoặc chạm)",
  hintHeart: "Nhấn giữ trái tim trong 1 giây để mở thư",
  hintSeal: "Chạm vào con dấu để mở thư",
  quickOpen: "Hoặc bấm nhanh để mở ngay",
  soundOn: "Thư có nhạc, hãy bật âm lượng",

  dayUnit: () => "ngày",
  daysAria: (n) => `${n} ngày`,
  memoryLabel: (n) => `Kỷ niệm ${n}`,
  flipToRead: "Chạm để lật xem lời nhắn",
  flipBack: "Chạm để lật lại",
  addContent: "Chạm để thêm nội dung",
  untitledLetter: "Một lá thư nhỏ",
  coverAlt: "Ảnh bìa",
  scrollMore: "Lướt xuống để đọc tiếp",
  firstDay: "Ngày đầu tiên",
  memoriesEyebrow: "Góc kỷ niệm",
  memoriesTitle: "Những khoảnh khắc mình nhớ mãi",
  filmStripLabel: "Dải ảnh kỷ niệm",
  likesEyebrow: "Từ những điều nhỏ nhất",
  likesTitle: "Điều mình thích ở cậu",
  milestone: (d) => `Mốc ngày: ${d}`,
  keepTip: (d) => `Mẹo nhỏ: quay màn hình lại để giữ làm kỷ niệm. Thư sẽ tự xóa sau ngày ${d}.`,
  madeWith: "Tạo bằng Thư Nhỏ",
  makeFree: "Làm một lá thư miễn phí",
  replyTo: (s) => `Viết thư hồi âm cho ${s}`,
  reply: "Viết thư hồi âm",

  photoAlt: (n) => `Ảnh photobooth ${n}`,
  replayEffect: "Xem lại hiệu ứng",
  scratchPrompt: "Quẹt tay cào để xem bí mật ✨",
  scratchTitle: "Thẻ cào bí mật",
  tapToReveal: "Chạm để mở nhanh",
  filmStripAria: (l) => `${l} (vuốt ngang hoặc dùng phím mũi tên)`,
  decorFrame: "Khung trang trí",

  faceFront: "Mặt trước",
  faceBack: "Mặt sau & QR",
  zoomDialog: "Xem phóng to tấm thiệp",
  zoomOutAria: "Thu về vừa màn hình",
  zoomInAria: "Phóng to thêm",
  fit: "Vừa khung",
  zoomIn: "Phóng to",
  closeZoom: "Đóng xem phóng to",
  zoomHintZoomed: "Kéo để xem chi tiết · Chạm nút Vừa khung hoặc nhấn Esc để đóng",
  zoomHint: "Chạm “Phóng to” để soi rõ từng chi tiết nhỏ",
  zoomFaceAria: (l) => `Phóng to ${l}`,
  cardFront: "mặt trước thiệp",
  cardBack: "mặt sau thiệp",
  tapToZoom: "Chạm để phóng to",

  sendFailed: "Gửi không được, hãy thử lại.",
  copied: "Đã chép câu trả lời",
  copyForChat: "Chép để gửi thêm qua chat",
  sentToWriter: "Câu trả lời đã được gửi thẳng về tài khoản của người viết thư.",
  dodgeLines: [
    "Ơ kìa, bấm nút bên kia cơ mà 😆",
    "Đừng né nữa, bấm Đồng ý đi mà 🥺",
    "Nút này hỏng rồi, chỉ bấm được Đồng ý thôi 💌",
    "Cố nữa nút cũng chạy tiếp á 🏃‍♂️",
    "Thôi mà, gật đầu một cái cho vui lòng người viết đi ❤️",
  ],
  answeredCopy: (a) => `Mình vừa trả lời thư: ${a}`,
  choseYes: (a) => `Tuyệt vời! Bạn đã chọn “${a}”.`,
  choseNo: (a) => `Đã ghi nhận câu trả lời “${a}”.`,
  noteAria: "Lời nhắn kèm theo (không bắt buộc)",
  notePlaceholder: "Nhắn kèm thêm một câu cho người viết (không bắt buộc)...",
  rsvpTitle: "Xác nhận tham dự",
  directions: "Chỉ đường trên Google Maps",
  rsvpThanks: "Đã ghi nhận. Cảm ơn bạn đã phản hồi!",
  yourName: "Tên của bạn",
  attendLegend: "Bạn có tham dự không?",
  attending: "Mình sẽ đến",
  notAttending: "Mình không đến được",
  guests: "Số người đi",
  wishAria: "Lời chúc",
  wishPlaceholder: "Lời chúc (không bắt buộc)",
  sending: "Đang gửi...",
  sendRsvp: "Gửi xác nhận",
  pollCopy: (o) => `Mình đã bình chọn: ${o}`,
  pollChose: (o) => `Bạn đã chọn “${o}”.`,
  pollNoteAria: "Ghi chú thêm (không bắt buộc)",
  pollNotePlaceholder: "Nhắn thêm gì đó (không bắt buộc)...",
  sendPoll: "Gửi bình chọn",
  replyReadMessage: "Mình vừa đọc bức thư của cậu rồi nè 💌",
  replyTitle: "Xác nhận & gửi hồi âm thư",
  replySentReaction: (r) => `Đã gửi xác nhận “${r}”!`,
  replySent: "Đã gửi hồi âm của bạn!",
  quickReactions: "Chọn xác nhận nhanh",
  yourNameOptional: "Tên của bạn (không bắt buộc)",
  replyAria: "Lời hồi âm",
  replyPlaceholder: "Viết vài dòng trả lời hoặc cảm nhận của cậu...",
  sendingReply: "Đang gửi hồi âm...",
  sendReply: "Xác nhận & gửi hồi âm",
  defaultReactions: ["Đã nhận thư ❤️", "Cảm động quá 🥺", "Đồng ý liền 🎉", "Hẹn gặp nhé ☕"],
};

const en: ViewerStrings = {
  metaTitle: (r) => (r ? `${r}, you have a letter` : "You have a letter"),
  metaDescription: (s) => (s ? `From ${s}. Tap to open.` : "Break the wax seal to open your letter."),
  letterNotFound: "This letter could not be found",
  letterExpired: "This letter has expired",
  newLetter: "Make a new letter",

  musicOff: "Mute music",
  musicOn: "Play music",
  to: (n) => `To ${n}`,
  toYou: "For you",
  toDear: "To my dearest",
  from: (n) => `From ${n}`,
  sealAria: "Break the wax seal to open the letter",
  ribbonAria: "Pull the ribbon to the right or tap to open the letter",
  ribbonPull: "Pull the ribbon →",
  tearAria: "Swipe along the top edge to tear the envelope open, or tap to open",
  tearButton: "Tear",
  heartAria: "Press and hold the heart to open, or press Enter to open now",
  hintRibbon: "Pull the ribbon to the right (or tap) to open",
  hintTear: "Swipe along the top edge to tear the envelope (or tap)",
  hintHeart: "Press and hold the heart for 1 second to open",
  hintSeal: "Tap the wax seal to open",
  quickOpen: "Or tap here to open right away",
  soundOn: "This letter has music, turn your sound on",

  dayUnit: (n) => (n === 1 ? "day" : "days"),
  daysAria: (n) => `${n} ${n === 1 ? "day" : "days"}`,
  memoryLabel: (n) => `Memory ${n}`,
  flipToRead: "Tap to flip and read the note",
  flipBack: "Tap to flip back",
  addContent: "Tap to add content",
  untitledLetter: "A little letter",
  coverAlt: "Cover photo",
  scrollMore: "Scroll down to keep reading",
  firstDay: "Our first day",
  memoriesEyebrow: "Memory corner",
  memoriesTitle: "Moments I'll always remember",
  filmStripLabel: "Memory film strip",
  likesEyebrow: "From the smallest things",
  likesTitle: "Things I love about you",
  milestone: (d) => `Date: ${d}`,
  keepTip: (d) => `Tip: screen-record this page to keep it. The letter will be deleted after ${d}.`,
  madeWith: "Made with Thư Nhỏ",
  // Trình soạn hiện chỉ có tiếng Việt: báo trước cho người nhận nước ngoài.
  makeFree: "Make your own letter for free (editor in Vietnamese)",
  replyTo: (s) => `Write ${s} a letter back (editor in Vietnamese)`,
  reply: "Write a letter back (editor in Vietnamese)",

  photoAlt: (n) => `Photobooth photo ${n}`,
  replayEffect: "Replay effect",
  scratchPrompt: "Scratch to reveal the secret ✨",
  scratchTitle: "Secret scratch card",
  tapToReveal: "Tap to reveal now",
  filmStripAria: (l) => `${l} (swipe sideways or use the arrow keys)`,
  decorFrame: "Decorative frame",

  faceFront: "Front",
  faceBack: "Back & QR",
  zoomDialog: "Card close-up",
  zoomOutAria: "Fit to screen",
  zoomInAria: "Zoom in more",
  fit: "Fit",
  zoomIn: "Zoom in",
  closeZoom: "Close the close-up",
  zoomHintZoomed: "Drag to see details · Tap Fit or press Esc to close",
  zoomHint: "Tap “Zoom in” to see every little detail",
  zoomFaceAria: (l) => `Zoom in on ${l}`,
  cardFront: "the card front",
  cardBack: "the card back",
  tapToZoom: "Tap to zoom",

  sendFailed: "Couldn't send. Please try again.",
  copied: "Answer copied",
  copyForChat: "Copy it to send in chat too",
  sentToWriter: "Your answer went straight to the writer's account.",
  dodgeLines: [
    "Hey, the button you want is over there 😆",
    "Stop dodging and just say yes 🥺",
    "This button is broken, only yes works 💌",
    "Keep chasing, it'll keep running 🏃‍♂️",
    "Come on, one little nod for the writer ❤️",
  ],
  answeredCopy: (a) => `I just answered your letter: ${a}`,
  choseYes: (a) => `Wonderful! You chose “${a}”.`,
  choseNo: (a) => `Your answer “${a}” has been noted.`,
  noteAria: "Add a note (optional)",
  notePlaceholder: "Add a line for the writer (optional)...",
  rsvpTitle: "RSVP",
  directions: "Directions on Google Maps",
  rsvpThanks: "Got it. Thank you for replying!",
  yourName: "Your name",
  attendLegend: "Will you attend?",
  attending: "I'll be there",
  notAttending: "I can't make it",
  guests: "Number of guests",
  wishAria: "Your wishes",
  wishPlaceholder: "Your wishes (optional)",
  sending: "Sending...",
  sendRsvp: "Send RSVP",
  pollCopy: (o) => `I voted for: ${o}`,
  pollChose: (o) => `You chose “${o}”.`,
  pollNoteAria: "Extra note (optional)",
  pollNotePlaceholder: "Anything else to add (optional)...",
  sendPoll: "Send vote",
  replyReadMessage: "I just read your letter 💌",
  replyTitle: "Confirm & send a reply",
  replySentReaction: (r) => `Sent “${r}”!`,
  replySent: "Your reply has been sent!",
  quickReactions: "Quick reactions",
  yourNameOptional: "Your name (optional)",
  replyAria: "Your reply",
  replyPlaceholder: "Write a few lines back, or how this letter made you feel...",
  sendingReply: "Sending reply...",
  sendReply: "Confirm & send reply",
  defaultReactions: ["Got your letter ❤️", "So touched 🥺", "Yes, of course 🎉", "See you soon ☕"],
};

const zh: ViewerStrings = {
  metaTitle: (r) => (r ? `${r}，你有一封信` : "你有一封信"),
  metaDescription: (s) => (s ? `来自 ${s}。点一下打开信。` : "揭开火漆印，打开你的信。"),
  letterNotFound: "找不到这封信",
  letterExpired: "这封信已过保存期限",
  newLetter: "写一封新的信",

  musicOff: "关闭音乐",
  musicOn: "播放音乐",
  to: (n) => `致 ${n}`,
  toYou: "致你",
  toDear: "致亲爱的你",
  from: (n) => `来自 ${n}`,
  sealAria: "揭开火漆印打开信",
  ribbonAria: "向右拉丝带或点按打开信",
  ribbonPull: "拉丝带 →",
  tearAria: "沿信封上边缘横向滑动撕开，或点按打开",
  tearButton: "撕开",
  heartAria: "按住爱心打开信，或按 Enter 立即打开",
  hintRibbon: "向右拉丝带（或点按）打开信",
  hintTear: "沿上边缘横向滑动撕开信封（或点按）",
  hintHeart: "按住爱心 1 秒打开信",
  hintSeal: "点一下火漆印打开信",
  quickOpen: "或点这里立即打开",
  soundOn: "这封信有音乐，请打开声音",

  dayUnit: () => "天",
  daysAria: (n) => `${n} 天`,
  memoryLabel: (n) => `回忆 ${n}`,
  flipToRead: "点一下翻面看留言",
  flipBack: "点一下翻回去",
  addContent: "点一下添加内容",
  untitledLetter: "一封小小的信",
  coverAlt: "封面照片",
  scrollMore: "向下滑动继续阅读",
  firstDay: "第一天",
  memoriesEyebrow: "回忆角落",
  memoriesTitle: "那些我永远记得的瞬间",
  filmStripLabel: "回忆胶片",
  likesEyebrow: "从最小的事说起",
  likesTitle: "我喜欢你的地方",
  milestone: (d) => `日期：${d}`,
  keepTip: (d) => `小提示：录屏把这份回忆留下来吧。这封信将在 ${d} 之后自动删除。`,
  madeWith: "由 Thư Nhỏ 制作",
  makeFree: "免费写一封信（编辑器为越南语）",
  replyTo: (s) => `给 ${s} 写回信（编辑器为越南语）`,
  reply: "写回信（编辑器为越南语）",

  photoAlt: (n) => `大头贴照片 ${n}`,
  replayEffect: "重播特效",
  scratchPrompt: "刮一刮，看看秘密 ✨",
  scratchTitle: "秘密刮刮卡",
  tapToReveal: "点一下直接打开",
  filmStripAria: (l) => `${l}（左右滑动或使用方向键）`,
  decorFrame: "装饰框",

  faceFront: "正面",
  faceBack: "背面和二维码",
  zoomDialog: "放大查看卡片",
  zoomOutAria: "缩回适合屏幕",
  zoomInAria: "再放大一些",
  fit: "适合屏幕",
  zoomIn: "放大",
  closeZoom: "关闭放大查看",
  zoomHintZoomed: "拖动查看细节 · 点“适合屏幕”或按 Esc 关闭",
  zoomHint: "点“放大”看清每个小细节",
  zoomFaceAria: (l) => `放大${l}`,
  cardFront: "卡片正面",
  cardBack: "卡片背面",
  tapToZoom: "点一下放大",

  sendFailed: "发送失败，请再试一次。",
  copied: "已复制回答",
  copyForChat: "复制后也可以在聊天里发送",
  sentToWriter: "你的回答已直接发送到写信人的账户。",
  dodgeLines: [
    "哎呀，要点的是另一个按钮啦 😆",
    "别躲了，就答应嘛 🥺",
    "这个按钮坏了，只能点“同意”哦 💌",
    "再追它也会一直跑 🏃‍♂️",
    "好啦，点个头让写信的人开心一下 ❤️",
  ],
  answeredCopy: (a) => `我刚回复了你的信：${a}`,
  choseYes: (a) => `太好了！你选择了“${a}”。`,
  choseNo: (a) => `已记录你的回答“${a}”。`,
  noteAria: "附言（可选）",
  notePlaceholder: "给写信人留一句话（可选）...",
  rsvpTitle: "确认出席",
  directions: "在 Google 地图中查看路线",
  rsvpThanks: "已收到，谢谢你的回复！",
  yourName: "你的名字",
  attendLegend: "你会出席吗？",
  attending: "我会来",
  notAttending: "我来不了",
  guests: "出席人数",
  wishAria: "祝福",
  wishPlaceholder: "祝福（可选）",
  sending: "发送中...",
  sendRsvp: "发送确认",
  pollCopy: (o) => `我投了：${o}`,
  pollChose: (o) => `你选择了“${o}”。`,
  pollNoteAria: "补充说明（可选）",
  pollNotePlaceholder: "还想说点什么（可选）...",
  sendPoll: "提交投票",
  replyReadMessage: "我刚读完你的信啦 💌",
  replyTitle: "确认并写回信",
  replySentReaction: (r) => `已发送“${r}”！`,
  replySent: "你的回信已发送！",
  quickReactions: "快速回应",
  yourNameOptional: "你的名字（可选）",
  replyAria: "回信内容",
  replyPlaceholder: "写几句回复或读后感吧...",
  sendingReply: "回信发送中...",
  sendReply: "确认并发送回信",
  defaultReactions: ["收到信啦 ❤️", "好感动 🥺", "当然同意 🎉", "到时见 ☕"],
};

const ja: ViewerStrings = {
  metaTitle: (r) => (r ? `${r}へ、お手紙が届いています` : "お手紙が届いています"),
  metaDescription: (s) =>
    s ? `${s}より。タップして開いてください。` : "封蝋をはがして手紙を開いてください。",
  letterNotFound: "手紙が見つかりません",
  letterExpired: "この手紙は保存期間が過ぎました",
  newLetter: "新しい手紙を作る",

  musicOff: "音楽を止める",
  musicOn: "音楽を再生",
  to: (n) => `${n}へ`,
  toYou: "あなたへ",
  toDear: "大切なあなたへ",
  from: (n) => `${n}より`,
  sealAria: "封蝋をはがして手紙を開く",
  ribbonAria: "リボンを右に引くか、タップして手紙を開く",
  ribbonPull: "リボンを引く →",
  tearAria: "封筒の上の端を横になぞって破るか、タップして開く",
  tearButton: "破る",
  heartAria: "ハートを長押しして開く、または Enter ですぐ開く",
  hintRibbon: "リボンを右に引いて（またはタップして）開けてね",
  hintTear: "上の端を横になぞって封筒を破ってね（タップでも開きます）",
  hintHeart: "ハートを1秒長押しして開けてね",
  hintSeal: "封蝋をタップして開けてね",
  quickOpen: "すぐ開くにはここをタップ",
  soundOn: "音楽付きの手紙です。音を出してね",

  dayUnit: () => "日",
  daysAria: (n) => `${n}日`,
  memoryLabel: (n) => `思い出 ${n}`,
  flipToRead: "タップして裏のメッセージを見る",
  flipBack: "タップして戻す",
  addContent: "タップして内容を追加",
  untitledLetter: "小さな手紙",
  coverAlt: "カバー写真",
  scrollMore: "スクロールして続きを読む",
  firstDay: "はじまりの日",
  memoriesEyebrow: "思い出コーナー",
  memoriesTitle: "ずっと忘れない瞬間たち",
  filmStripLabel: "思い出のフィルム",
  likesEyebrow: "小さなことから",
  likesTitle: "あなたの好きなところ",
  milestone: (d) => `日付：${d}`,
  keepTip: (d) =>
    `ヒント：画面を録画して思い出に残してね。この手紙は ${d} を過ぎると自動で削除されます。`,
  madeWith: "Thư Nhỏ で作成",
  makeFree: "無料で手紙を作る（編集画面はベトナム語）",
  replyTo: (s) => `${s}へ返事の手紙を書く（編集画面はベトナム語）`,
  reply: "返事の手紙を書く（編集画面はベトナム語）",

  photoAlt: (n) => `フォトブース写真 ${n}`,
  replayEffect: "エフェクトをもう一度",
  scratchPrompt: "こすって秘密を見てね ✨",
  scratchTitle: "ひみつのスクラッチカード",
  tapToReveal: "タップしてすぐ見る",
  filmStripAria: (l) => `${l}（横にスワイプするか矢印キーで移動）`,
  decorFrame: "飾りフレーム",

  faceFront: "表面",
  faceBack: "裏面とQR",
  zoomDialog: "カードを拡大表示",
  zoomOutAria: "画面に合わせる",
  zoomInAria: "さらに拡大",
  fit: "画面に合わせる",
  zoomIn: "拡大",
  closeZoom: "拡大表示を閉じる",
  zoomHintZoomed: "ドラッグして細部を見る · 「画面に合わせる」をタップするか Esc で閉じる",
  zoomHint: "「拡大」をタップして細かいところまで見てね",
  zoomFaceAria: (l) => `${l}を拡大`,
  cardFront: "カードの表面",
  cardBack: "カードの裏面",
  tapToZoom: "タップして拡大",

  sendFailed: "送信できませんでした。もう一度お試しください。",
  copied: "回答をコピーしました",
  copyForChat: "コピーしてチャットでも送る",
  sentToWriter: "回答は手紙を書いた人のアカウントに直接届きました。",
  dodgeLines: [
    "あれ、押すのはもう一つのボタンだよ 😆",
    "逃げないで、OKって言って 🥺",
    "このボタンは壊れてるよ、押せるのはOKだけ 💌",
    "追いかけても逃げ続けるよ 🏃‍♂️",
    "ねえ、書いた人のために一回うなずいて ❤️",
  ],
  answeredCopy: (a) => `手紙に返事したよ：${a}`,
  choseYes: (a) => `やった！「${a}」を選びました。`,
  choseNo: (a) => `「${a}」と回答しました。`,
  noteAria: "ひとこと（任意）",
  notePlaceholder: "書いた人へひとこと（任意）...",
  rsvpTitle: "出欠のご連絡",
  directions: "Google マップで道順を見る",
  rsvpThanks: "受け付けました。ご返信ありがとうございます！",
  yourName: "お名前",
  attendLegend: "ご出席されますか？",
  attending: "出席します",
  notAttending: "欠席します",
  guests: "人数",
  wishAria: "お祝いのメッセージ",
  wishPlaceholder: "お祝いのメッセージ（任意）",
  sending: "送信中...",
  sendRsvp: "送信する",
  pollCopy: (o) => `投票しました：${o}`,
  pollChose: (o) => `「${o}」を選びました。`,
  pollNoteAria: "補足（任意）",
  pollNotePlaceholder: "ほかに伝えたいこと（任意）...",
  sendPoll: "投票する",
  replyReadMessage: "手紙、読んだよ 💌",
  replyTitle: "確認して返事を送る",
  replySentReaction: (r) => `「${r}」を送りました！`,
  replySent: "返事を送りました！",
  quickReactions: "クイック返信",
  yourNameOptional: "お名前（任意）",
  replyAria: "返事",
  replyPlaceholder: "返事や感想を数行書いてね...",
  sendingReply: "返事を送信中...",
  sendReply: "確認して返事を送る",
  defaultReactions: ["手紙届いたよ ❤️", "感動した 🥺", "もちろんOK 🎉", "また会おうね ☕"],
};

const ko: ViewerStrings = {
  metaTitle: (r) => (r ? `${r}에게 편지가 도착했어요` : "편지가 도착했어요"),
  metaDescription: (s) =>
    s ? `보낸 사람: ${s}. 탭해서 열어 보세요.` : "봉랍을 떼고 편지를 열어 보세요.",
  letterNotFound: "편지를 찾을 수 없어요",
  letterExpired: "보관 기간이 지난 편지예요",
  newLetter: "새 편지 만들기",

  musicOff: "음악 끄기",
  musicOn: "음악 켜기",
  to: (n) => `${n}에게`,
  toYou: "당신에게",
  toDear: "사랑하는 당신에게",
  from: (n) => `From. ${n}`,
  sealAria: "봉랍을 떼서 편지 열기",
  ribbonAria: "리본을 오른쪽으로 당기거나 탭해서 편지 열기",
  ribbonPull: "리본 당기기 →",
  tearAria: "봉투 윗부분을 가로로 쓸어 찢거나 탭해서 열기",
  tearButton: "찢기",
  heartAria: "하트를 길게 눌러 열기, 또는 Enter 키로 바로 열기",
  hintRibbon: "리본을 오른쪽으로 당겨서(또는 탭해서) 편지를 열어 보세요",
  hintTear: "윗부분을 가로로 쓸어서 봉투를 찢어 보세요(탭해도 돼요)",
  hintHeart: "하트를 1초 동안 길게 눌러 편지를 열어 보세요",
  hintSeal: "봉랍을 탭해서 편지를 열어 보세요",
  quickOpen: "바로 열려면 여기를 탭하세요",
  soundOn: "음악이 있는 편지예요. 소리를 켜 주세요",

  dayUnit: () => "일",
  daysAria: (n) => `${n}일`,
  memoryLabel: (n) => `추억 ${n}`,
  flipToRead: "탭해서 뒤집어 메시지 보기",
  flipBack: "탭해서 다시 뒤집기",
  addContent: "탭해서 내용 추가",
  untitledLetter: "작은 편지",
  coverAlt: "커버 사진",
  scrollMore: "아래로 스크롤해서 계속 읽기",
  firstDay: "우리의 첫날",
  memoriesEyebrow: "추억 코너",
  memoriesTitle: "영원히 기억할 순간들",
  filmStripLabel: "추억 필름",
  likesEyebrow: "아주 작은 것부터",
  likesTitle: "내가 좋아하는 너의 모습",
  milestone: (d) => `날짜: ${d}`,
  keepTip: (d) => `팁: 화면을 녹화해서 추억으로 간직하세요. 이 편지는 ${d} 이후 자동으로 삭제돼요.`,
  madeWith: "Thư Nhỏ에서 제작",
  makeFree: "무료로 편지 만들기 (편집 화면은 베트남어)",
  replyTo: (s) => `${s}에게 답장 쓰기 (편집 화면은 베트남어)`,
  reply: "답장 쓰기 (편집 화면은 베트남어)",

  photoAlt: (n) => `포토부스 사진 ${n}`,
  replayEffect: "효과 다시 보기",
  scratchPrompt: "긁어서 비밀을 확인하세요 ✨",
  scratchTitle: "비밀 스크래치 카드",
  tapToReveal: "탭해서 바로 보기",
  filmStripAria: (l) => `${l} (옆으로 스와이프하거나 방향키 사용)`,
  decorFrame: "장식 프레임",

  faceFront: "앞면",
  faceBack: "뒷면 & QR",
  zoomDialog: "카드 크게 보기",
  zoomOutAria: "화면에 맞추기",
  zoomInAria: "더 확대하기",
  fit: "화면 맞춤",
  zoomIn: "확대",
  closeZoom: "크게 보기 닫기",
  zoomHintZoomed: "드래그해서 자세히 보기 · '화면 맞춤'을 탭하거나 Esc로 닫기",
  zoomHint: "'확대'를 탭해서 작은 부분까지 자세히 보세요",
  zoomFaceAria: (l) => `${l} 확대`,
  cardFront: "카드 앞면",
  cardBack: "카드 뒷면",
  tapToZoom: "탭해서 확대",

  sendFailed: "보내지 못했어요. 다시 시도해 주세요.",
  copied: "답변을 복사했어요",
  copyForChat: "복사해서 채팅으로도 보내기",
  sentToWriter: "답변이 편지를 쓴 사람의 계정으로 바로 전달됐어요.",
  dodgeLines: [
    "어라, 눌러야 할 건 다른 버튼이에요 😆",
    "그만 피하고 좋다고 해 줘요 🥺",
    "이 버튼은 고장 났어요, 좋다는 버튼만 눌러져요 💌",
    "쫓아가도 계속 도망갈 거예요 🏃‍♂️",
    "에이, 편지 쓴 사람을 위해 한 번만 끄덕여 줘요 ❤️",
  ],
  answeredCopy: (a) => `편지에 답했어요: ${a}`,
  choseYes: (a) => `좋아요! 선택한 답: “${a}”`,
  choseNo: (a) => `답변이 기록됐어요: “${a}”`,
  noteAria: "덧붙일 말 (선택)",
  notePlaceholder: "편지 쓴 사람에게 한마디 남기기 (선택)...",
  rsvpTitle: "참석 여부 확인",
  directions: "Google 지도에서 길찾기",
  rsvpThanks: "접수됐어요. 답해 주셔서 감사합니다!",
  yourName: "이름",
  attendLegend: "참석하시나요?",
  attending: "참석할게요",
  notAttending: "참석이 어려워요",
  guests: "참석 인원",
  wishAria: "축하 메시지",
  wishPlaceholder: "축하 메시지 (선택)",
  sending: "보내는 중...",
  sendRsvp: "참석 여부 보내기",
  pollCopy: (o) => `내가 투표한 답: ${o}`,
  pollChose: (o) => `선택한 답: “${o}”`,
  pollNoteAria: "추가 메모 (선택)",
  pollNotePlaceholder: "더 하고 싶은 말 (선택)...",
  sendPoll: "투표 보내기",
  replyReadMessage: "방금 네 편지를 다 읽었어 💌",
  replyTitle: "확인하고 답장 보내기",
  replySentReaction: (r) => `“${r}” 보냈어요!`,
  replySent: "답장을 보냈어요!",
  quickReactions: "빠른 답장",
  yourNameOptional: "이름 (선택)",
  replyAria: "답장",
  replyPlaceholder: "답장이나 느낀 점을 몇 줄 적어 주세요...",
  sendingReply: "답장 보내는 중...",
  sendReply: "확인하고 답장 보내기",
  defaultReactions: ["편지 잘 받았어요 ❤️", "감동이에요 🥺", "당연히 좋아요 🎉", "곧 만나요 ☕"],
};

export const VIEWER_STRINGS: Record<ViewerLocale, ViewerStrings> = { vi, en, zh, ja, ko };

const DATE_LOCALES: Record<ViewerLocale, string> = {
  vi: "vi-VN",
  en: "en-GB",
  zh: "zh-CN",
  ja: "ja-JP",
  ko: "ko-KR",
};

export const dateLocaleTag = (locale: ViewerLocale): string => DATE_LOCALES[locale];

/** Ngày "YYYY-MM-DD" (giờ máy) hoặc ISO. Tiếng Việt giữ dạng 25/12/2026; tiếng khác ghi tên tháng cho khỏi nhầm ngày/tháng. */
export function formatViewerDate(date: Date, locale: ViewerLocale): string {
  return new Intl.DateTimeFormat(
    DATE_LOCALES[locale],
    locale === "vi"
      ? { day: "2-digit", month: "2-digit", year: "numeric" }
      : { day: "numeric", month: "long", year: "numeric" },
  ).format(date);
}
