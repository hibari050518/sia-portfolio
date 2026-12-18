// 還不能公開的內容（草稿）
// 這個檔案只會放進「預覽網址」的網站；正式站建置時會被換成空的，網站程式碼裡完全不會有這些文字
// 要公開某一筆：把它移到 site.js，並拿掉 draft: true（之後接上 Notion 就改由 Notion 的「狀態」欄控制）

export default {
  articles: [
    { slug: 'scar-tattoo', title: '疤痕可以刺青嗎？', draft: true, blocks: [] },
    { slug: 'fine-line-aftercare', title: '細線刺青怎麼照顧？', draft: true, blocks: [] },
    { slug: 'finished-when-healed', title: '為什麼我說「恢復後才算完成」？', draft: true, blocks: [] },
  ],

  info: [
    { slug: 'booking-notes', title: { zh: '預約須知', en: 'Before you book', ko: '예약 전 안내' }, draft: true, blocks: [] },
    { slug: 'faq', title: { zh: '常見問題', en: 'FAQ', ko: '자주 묻는 질문' }, draft: true, blocks: [] },
    { slug: 'privacy', title: { zh: '隱私政策', en: 'Privacy policy', ko: '개인정보 처리방침' }, draft: true, blocks: [] },
    { slug: 'ai-statement', title: { zh: 'AI 使用聲明', en: 'How AI is used here', ko: 'AI 사용 안내' }, draft: true, blocks: [] },
    { slug: 'accessibility', title: { zh: '無障礙聲明', en: 'Accessibility', ko: '접근성 안내' }, draft: true, blocks: [] },
  ],

  faq: [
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
  ],

  projects: [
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
  ],
}
