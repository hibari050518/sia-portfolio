// ═══════════════════════════════════════════════════
// 網站文字內容 — 「關於」「文章」「說明頁」都在這裡改
//
// 關於與文章的文字，搬自 Sia 原本 Wix 網站的原文（2026/12/18），未改寫。
// 目前只有中文；英文、韓文版本沒填時會顯示中文。
//
// 內容區塊寫法：
//   { t: 'p',    text: '一段文字，\n換行用 \\n' }
//   { t: 'h2',   text: '段落標題', en: 'English subtitle' }
//   { t: 'h3',   text: '＃小標', en: 'English subtitle' }
//   { t: 'mark', text: '☾' }              裝飾符號
//   { t: 'link', to: '/journal/xxx', text: '連結文字' }
//
// 文章的 tags 是篩選用的標籤，可以自由增減
//
// draft: true 代表內容還沒寫好：不會出現在文章列表，也不會進 sitemap
// ═══════════════════════════════════════════════════

// 取出對應語言的文字，沒有就退回中文
export function tx(field, lang) {
  if (!field) return ''
  if (typeof field === 'string') return field
  return field[lang] || field.zh || ''
}

// ── 關於（原 Wix「About Sia」頁）──
export const ABOUT = {
  eyebrow: 'About Sia',
  title: '我是 Sia，夏子',
  intro: [
    '刺青是我工作八年的語言。\n我用針與墨，記錄你走過的時間，\n也記錄你此刻正在成為的樣子。',
    '我長時間待在刺青現場，\n與人對話、觀察身體反應，\n也陪伴許多想法，在語言尚未抵達之處，\n逐漸清晰。',
  ],
  blocks: [
    { t: 'mark', text: '☾' },
    { t: 'p', text: '對我來說，刺青從來不只是完成一個圖像。\n它是一段與自己好好對齊的過程——\n對齊此刻的狀態，也對齊正在成為的自己。' },
    { t: 'p', text: '當刺青在這樣的節奏裡發生，\n它會自然地落在身體上，不急著被定義，\n卻能長久地被帶著走。' },
    { t: 'p', text: '而我所做的，是在這個過程中，\n為人與刺青之間留出空間，\n帶出節奏，讓這份對齊慢慢發生。' },
    { t: 'p', text: '讓我陪你一起，\n緩緩走這段關於刺青的旅程。' },

    { t: 'h2', text: '對我來說，\n刺青就是這些簡單信念' },
    { t: 'p', text: '這是我在刺青發生的過程中，\n會一直放在心裡的陪伴方式。' },
    { t: 'p', text: '在沉澱與前進之間，\n找到屬於你自己的節奏，\n讓刺青在適合的狀態裡出現。' },
  ],
  // 四個信念：電腦版排成兩欄
  beliefs: [
    { title: '＃陪你對齊此刻', text: '在刺青開始之前，\n我們先對齊想法與感受。\n遲疑與思考都能被討論，\n讓共識慢慢浮現。\n\n刺青，\n從對齊開始。' },
    { title: '＃與時間一起走', text: '有些想法，\n需要走一段路才會清楚。\n我不趕著完成，\n讓想法沉澱，\n讓刺青在時間裡，\n慢慢找到它的樣子。' },
    { title: '＃聽見身體的聲音', text: '刺青的過程中，\n我留意皮膚的反應與\n身體需要的中場休息。\n每一次感受，\n都值得被好好對待。' },
    { title: '＃在相遇的場域中發生', text: '不同的城市、\n空間與相遇，\n都會成為刺青的一部分。\n讓創作在當下，自然發生。' },
  ],
  // 頁尾「繼續閱讀」：列出這個標籤的文章
  moreTag: '關於 Sia',
}

// ── 文章 ──
export const ARTICLES = [
  {
    slug: 'body-and-boundaries',
    title: '身體語言與界線',
    subtitle: 'My Philosophy of Tattooing',
    tags: ['關於 Sia', '理念'],
    blocks: [
      { t: 'p', text: '刺青是身體的工作，\n「界線與尊重」是我最在乎的事。' },
      { t: 'p', text: '這是一場雙方的合作——\n需要彼此的覺察、傾聽與信任。\n我的角色，除了技術與專業，\n也包含引導與陪伴，\n讓你在過程中感受自己的身體，\n知道自己可以在任何時刻，提出你的需要。' },
      { t: 'p', text: '每一個呼吸、每一次暫停，\n都是創作的一部分。\n這份互動，是信任的開始，\n也是我從事刺青工作時的語言。' },
    ],
  },
  {
    slug: 'how-i-work',
    title: '我選擇的工作方式',
    tags: ['關於 Sia'],
    blocks: [
      { t: 'p', text: '我選擇沒有固定的工作室。\n我在不同的城市、空間與場域工作——\n每一次移動，都帶來新的碰撞；\n每一個合作的空間，\n都有它自己的氣息與可能。' },
      { t: 'p', text: '我喜歡這種狀態。\n每個城市的客人帶著不同的節奏走進來，\n刺青在那個當下發生，有它獨特的質地。' },
      { t: 'p', text: '把刺青帶出一間店的框架，\n讓它在不同的場域被看見、被談論——\n我也相信，\n這讓更多人對刺青有了不一樣的認識。' },
    ],
  },
  {
    slug: 'wotu',
    title: '「沃土」',
    tags: ['關於 Sia'],
    blocks: [
      { t: 'p', text: '「沃土」是我的品牌名稱。\n是我的刺青理念，\n也是我的創作狀態。' },
      { t: 'p', text: '它象徵著能讓生命緩緩生長的地方——\n不催促、不奪取，只靜靜承載、滋養、等待。' },
      { t: 'p', text: '刺青的過程，對我而言也一樣。\n我在皮膚上播下記憶的種子，\n以針為筆、以身體為土，\n讓信念在時間中發芽。' },
      { t: 'p', text: '我希望在這個過程裡，\n你能感受到自己的節奏，\n並看見信念在身體裡被溫柔地留存。\n我希望每一次因創作而來的相遇，\n都不只是留下圖像，\n而是讓信念在生命裡繼續生長。' },
      { t: 'mark', text: '☾' },
      { t: 'p', text: '我選擇的方式，\n是讓每一步都留有空氣與覺察。' },
      { t: 'p', text: '在下一個章節裡，我想和你分享，\n我為什麼這樣設計刺青的流程。' },
    ],
  },
  {
    slug: 'philosophy',
    title: '刺青理念',
    subtitle: 'How I design each process with awareness and care.',
    tags: ['理念', '流程'],
    blocks: [
      { t: 'p', text: '對我而言，每次刺青，不僅只是完成一張圖－－\n它是一段需要時間去互相理解、\n進而彼此信任的合作。' },
      { t: 'p', text: '我所設計的流程，\n是為了讓每一個階段都能被好好看見——' },
      { t: 'p', text: '讓想法、設計，\n到身體與恢復照護，\n都在同一條溫柔的時間線上，\n一起前進。' },

      { t: 'h2', text: '為什麼我這樣設計流程？', en: 'Why I design this way' },
      { t: 'p', text: '在刺青的世界裡，每個人對「開始」的定義都不同。\n對我來說，真正的開始，是理解。' },
      { t: 'p', text: '我希望每位客人都能在進入刺青前，\n先釐清自己的想法－－\n一步步確認：\n這是不是你真正想留在身上的信念。' },
      { t: 'p', text: '因此，我將流程設計成一場對話——\n它包含傾聽、選擇、創造與照顧，\n讓每一個環節，都在覺察中發生。' },
      { t: 'h3', text: '＃在理解中學習照顧', en: 'Healing & Continuity' },
      { t: 'p', text: '在刺青前，我會和你講解皮膚與刺青的原理。' },
      { t: 'p', text: '理解針與皮膚如何互動、色料如何被皮膚吸收，讓你在照顧過程中更安心，也讓後續的補色建立在清楚的認識上。' },
      { t: 'p', text: '照顧，是這段過程的延伸，也是你和刺青的開始。' },
      { t: 'h3', text: '＃退場與自由', en: 'Pause & Choice' },
      { t: 'p', text: '我希望你在過程中，有選擇暫停的自由。' },
      { t: 'p', text: '無論是身體的疲憊，或心裡的猶豫，這份暫停，都是被允許的。' },
      { t: 'p', text: '這不是中斷－－而是尊重身體、尊重當下、尊重自己的節奏。\n刺青，會發生在全然舒適的節奏裡。' },

      { t: 'h2', text: '我工作的方式', en: 'The Principles Behind My Process' },
      { t: 'p', text: '這是一場關係到刺青恆久性的合作。\n我在意的不只是作品，也在意我們如何一起經歷這個過程。' },
      { t: 'h3', text: '＃在互相理解下前進', en: 'Clarity & Awareness' },
      { t: 'p', text: '我會在填寫表單、諮詢或討論的每個階段，都清楚地與你確認我們有共識——不只是設計上的，更是關於這個刺青，你真正想承載的是什麼。' },
      { t: 'p', text: '只有在共識之上，\n刺青才會真正開始✴︎' },
      { t: 'h3', text: '＃尊重與合作', en: 'Respect & Collaboration' },
      { t: 'p', text: '刺青是一場雙方的合作。' },
      { t: 'p', text: '我重視溝通，也相信在合作中，藉由好的對話，我們能創造出最有共鳴的作品。' },
      { t: 'h3', text: '＃節奏與空間', en: 'Rhythm & Space' },
      { t: 'p', text: '在流程中，我預留了充分的考慮時間。每個環節我都設計了緩衝，希望你能有空間與時間確認自己的想法與心意。' },
      { t: 'p', text: '這份緩慢，是刻意的－－\n清晰需要空間才能長出來。\n我相信流程不是限制，而是保護。' },
      { t: 'p', text: '它讓創作有秩序、有節奏，\n也讓我們都能在過程中感受到安全與信任。\n這套節奏，是我在多年工作裡慢慢建立的－－\n讓刺青不只是一個完成的圖案，\n而是一次完整而珍貴的生命體驗。' },
    ],
  },
  {
    slug: 'dialogue-with-cards',
    title: '與卡牌對話',
    subtitle: 'A Dialogue of Intentions',
    tags: ['卡牌', '理念'],
    blocks: [
      { t: 'p', text: '🌙 在刺青之前，聽見你靈魂的聲音' },
      { t: 'p', text: '刺青對我而言，\n是在和身體一同生長的日常裡，\n放入一段與自己對話的入口。' },
      { t: 'p', text: '刺青不只是圖案，\n而是一個會陪伴你走很久的意念。' },
      { t: 'p', text: '在每次合作的開始，\n我都會用卡牌做一個很簡單的聚焦儀式。\n不是為了預測，而是照見靈魂的想法——\n讓我們透過潛意識選出的符號，\n看見關於這個刺青的「現在」。' },
      { t: 'p', text: '卡牌能帶出我們此刻的狀態、想法、渴望、\n或尚未說出口的方向。\n透過訊息，我們從貼近靈魂之處啟航，\n直達你心中想要的那個刺青。' },

      { t: 'h2', text: '卡牌在服務中的位置' },
      { t: 'p', text: '卡牌分別在「諮詢」與「設計」兩種服務裡，\n扮演著不同的角色。' },
      { t: 'p', text: '在「諮詢」裡，它是幫你找到方向的鑰匙。\n在「設計」裡，它對齊你的意念，讓設計找到真正的根。' },
      { t: 'p', text: '每次抽卡前，都會使用一段簡單的祈禱式提問，\n讓注意力回到自己身上，也讓意識裡的訊息更清晰。' },
      { t: 'p', text: '這樣的對齊，是我在每一次客製圖前都堅持的起點。' },

      { t: 'h2', text: '藉由卡牌\n讓我試著更接近\n你走進刺青的理由' },
      { t: 'p', text: '每一張牌，都是此刻的鏡子。\n它映照出的，是此刻需要被看見的部分。' },
      { t: 'p', text: '藉由卡牌，它開啟你內心的入口，\n讓我們得以從一個更真實的地方開始共同創作。' },
      { t: 'p', text: '它照亮你的意念，也照亮我能提供的方向，\n讓我們在創作的入口，站在更接近的位置上。' },
    ],
  },
  // ── 還沒寫的文章（不會公開）──
  { slug: 'scar-tattoo', title: '疤痕可以刺青嗎？', draft: true, blocks: [] },
  { slug: 'fine-line-aftercare', title: '細線刺青怎麼照顧？', draft: true, blocks: [] },
  { slug: 'finished-when-healed', title: '為什麼我說「恢復後才算完成」？', draft: true, blocks: [] },
]

// ── 說明頁（還沒寫，先保留位置）──
export const INFO_PAGES = [
  { slug: 'booking-notes', title: { zh: '預約須知', en: 'Before you book', ko: '예약 전 안내' }, draft: true, blocks: [] },
  { slug: 'faq', title: { zh: '常見問題', en: 'FAQ', ko: '자주 묻는 질문' }, draft: true, blocks: [] },
  { slug: 'privacy', title: { zh: '隱私政策', en: 'Privacy policy', ko: '개인정보 처리방침' }, draft: true, blocks: [] },
  { slug: 'ai-statement', title: { zh: 'AI 使用聲明', en: 'How AI is used here', ko: 'AI 사용 안내' }, draft: true, blocks: [] },
  { slug: 'accessibility', title: { zh: '無障礙聲明', en: 'Accessibility', ko: '접근성 안내' }, draft: true, blocks: [] },
]

// 第一段文字（用在搜尋結果的頁面說明）
export function firstText(blocks) {
  const b = (blocks || []).find(x => x.t === 'p')
  return b ? String(b.text).replace(/\n+/g, '') : ''
}

// ── 頁尾（每一頁底部的同一份基本資料）──
// 品牌句取自 Notion「官方網站製作 › 沃土 x Sia Tattooist」；服務城市取自舊 Wix 網站，請確認是否仍正確
export const FOOTER = {
  tagline: {
    zh: '由沃土製作的刺青計畫，持續探索土地、身體與信念之間的關係。',
    en: 'A tattoo project by Wotu Studio, exploring the connection between land, body, and belief.',
  },
  cities: ['台北', '台中', '台南', '高雄'],
}

// ── 常見問題 ──
// 依客人所在的階段分類（取自 Notion「Ask Kelly」筆記：構思中／要預約／已有刺青）
// 內容來源：Notion「網站常見問題」資料庫。draft: true 的題目只在預覽網址顯示
export const FAQ_STAGES = ['構思中', '準備預約', '已經刺青']
export const FAQ = [
  { q: '我還不確定要刺什麼，可以先聊聊嗎？', stage: '構思中', draft: true, blocks: [] },
  { q: '疤痕可以刺青嗎？', stage: '構思中', draft: true, blocks: [] },
  { q: '你的服務一定要抽卡嗎？可以跳過嗎？', stage: '構思中', draft: true, blocks: [] },
  { q: '為什麼是「以宇宙最高之愛之名」？我的信仰不同，可以嗎？', stage: '構思中', draft: true, blocks: [] },
  { q: '會抽到「不好的牌」嗎？', stage: '構思中', draft: true, blocks: [] },
  { q: '在解讀完卡牌後，我可以決定不要把卡牌的訊息放到刺青裡嗎？', stage: '構思中', draft: true, blocks: [] },
  { q: '認領圖要怎麼預約？', stage: '準備預約', draft: true, blocks: [] },
  { q: '訂金怎麼付？可以改期嗎？', stage: '準備預約', draft: true, blocks: [] },
  { q: '你會在哪些城市刺青？', stage: '準備預約', draft: true, blocks: [] },
  { q: '幾歲可以刺青？', stage: '準備預約', draft: true, blocks: [] },
  {
    q: '刺青過程中可以暫停嗎？', stage: '準備預約', draft: true,
    // 取自〈刺青理念〉＃退場與自由
    blocks: [
      { t: 'p', text: '我希望你在過程中，有選擇暫停的自由。' },
      { t: 'p', text: '無論是身體的疲憊，或心裡的猶豫，這份暫停，都是被允許的。' },
      { t: 'p', text: '這不是中斷－－而是尊重身體、尊重當下、尊重自己的節奏。\n刺青，會發生在全然舒適的節奏裡。' },
    ],
  },
  { q: '刺完要怎麼照顧？', stage: '已經刺青', draft: true, blocks: [] },
  { q: '有補色嗎？', stage: '已經刺青', draft: true, blocks: [] },
  { q: '我之前有請 Sia 刺青過，這次也需要抽牌嗎？', stage: '已經刺青', draft: true, blocks: [] },
]

// ── 計畫（有日期的事：認領圖檔期、攝影計畫、VJ 演出、策展、活動）──
// 內容來源：Notion「網站計畫」資料庫。日期用 YYYY-MM-DD；狀態（即將舉行／進行中／已結束）依日期自動判斷
// 以下三筆是範例草稿，只在預覽網址顯示，請在 Notion 改成真的內容
export const PROJECTS = [
  {
    slug: 'tudigong-flash', title: '土地公專案認領圖', type: '認領圖檔期',
    start: '', end: '2026-05-15', place: '', partners: '',
    summary: '傳遞土地公守護能量的認領圖，元素包含鳥、麒麟、龍、星月花草。',
    draft: true, cover: '', blocks: [],
  },
  {
    slug: 'life-photography', title: '生命攝影計畫', type: '攝影計畫',
    start: '', end: '', place: '[地點]', partners: 'Jimmy哥',
    summary: '[計畫介紹]', draft: true, cover: '', blocks: [],
  },
  {
    slug: 'vj-live', title: '[VJ 演出名稱]', type: 'VJ 演出',
    start: '', end: '', place: '[地點]', partners: '',
    summary: '[演出介紹]', draft: true, cover: '', blocks: [],
  },
]

// 依日期判斷計畫狀態
export function projectStatus(p, today = new Date().toISOString().slice(0, 10)) {
  if (!p.start && !p.end) return 'planning'
  if (p.end && p.end < today) return 'past'
  if (p.start && p.start > today) return 'upcoming'
  return 'ongoing'
}
export function projectDates(p) {
  const f = d => d ? d.replace(/-/g, '/') : ''
  if (p.start && p.end) return f(p.start) + ' – ' + f(p.end)
  return f(p.start || p.end)
}

// 說明頁連結：正式站只連到已公開的頁面，避免點進去只看到「撰寫中」
export const infoLinkLive = (slug, isProd) => !isProd || !INFO_PAGES.find(p => p.slug === slug)?.draft
