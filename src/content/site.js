// ═══════════════════════════════════════════════════
// 網站文字內容 — 「關於」「文章」「說明頁」都在這裡改
// 每一段文字都有 zh / en / ko 三個版本，沒填的語言會顯示中文
// draft: true 代表內容還沒寫，頁面會顯示「撰寫中」
// ═══════════════════════════════════════════════════

// 取出對應語言的文字，沒有就退回中文
export function tx(field, lang) {
  if (!field) return ''
  if (typeof field === 'string') return field
  return field[lang] || field.zh || ''
}

// ── 關於：我怎麼刺青（四個原則）──
export const PRINCIPLES = [
  {
    id: 'healed',
    title: { zh: '恢復後，才算完成', en: 'It is finished once it has healed', ko: '회복된 뒤에야 완성입니다' },
    text: {
      zh: '一個月後追蹤恢復狀況，半年內補色一次。',
      en: 'I follow up one month later, and offer one touch-up within six months.',
      ko: '한 달 뒤 회복 상태를 확인하고, 6개월 안에 리터치를 한 번 해드립니다.',
    },
  },
  {
    id: 'understand',
    title: { zh: '先懂，再照顧', en: 'Understand first, then care', ko: '먼저 이해하고, 그다음에 관리합니다' },
    text: {
      zh: '開工前先講針、皮膚和色料的原理，你懂了才顧得好。',
      en: 'Before we start, I explain how needle, skin and ink work together, so aftercare makes sense.',
      ko: '시작하기 전에 바늘과 피부, 잉크의 원리를 설명합니다. 이해해야 잘 관리할 수 있습니다.',
    },
  },
  {
    id: 'pause',
    title: { zh: '可以暫停，也可以退場', en: 'You may pause, and you may stop', ko: '멈춰도, 그만두어도 괜찮습니다' },
    text: {
      zh: '累了或猶豫了就停下來。這不算中斷，是尊重身體的節奏。',
      en: 'If you are tired or unsure, we stop. It is not an interruption. It is respect for your body.',
      ko: '지치거나 망설여지면 멈춥니다. 중단이 아니라 몸의 리듬을 존중하는 일입니다.',
    },
  },
  {
    id: 'notyet',
    title: { zh: '不適合，就先不刺', en: 'If it is not right, we wait', ko: '맞지 않으면 기다립니다' },
    text: {
      zh: '疤痕或膚況不適合時我會直說，等緣分到了再來。',
      en: 'If a scar or the skin is not ready, I will say so plainly, and we come back to it later.',
      ko: '흉터나 피부 상태가 맞지 않으면 솔직하게 말씀드립니다. 때가 되면 다시 만나요.',
    },
  },
]

// ── 文章（body 是段落陣列，一個字串一段）──
export const ARTICLES = [
  {
    slug: 'scar-tattoo',
    title: { zh: '疤痕可以刺青嗎？', en: 'Can a scar be tattooed?', ko: '흉터 위에 타투를 할 수 있나요?' },
    summary: { zh: '我怎麼判斷一道疤適不適合，以及什麼時候會建議先不要刺。' },
    draft: true,
    body: [],
  },
  {
    slug: 'fine-line-aftercare',
    title: { zh: '細線刺青怎麼照顧？', en: 'How to care for a fine-line tattoo', ko: '파인라인 타투 관리법' },
    summary: { zh: '細線需要更仔細的術前保養和術後照顧。' },
    draft: true,
    body: [],
  },
  {
    slug: 'finished-when-healed',
    title: { zh: '為什麼我說「恢復後才算完成」？', en: 'Why a tattoo is finished only once it has healed', ko: '왜 회복된 뒤에야 완성이라고 말할까요?' },
    summary: { zh: '追蹤、補色，還有刺青和身體一起變化這件事。' },
    draft: true,
    body: [],
  },
]

// ── 說明頁（預約須知、常見問題、聲明）──
export const INFO_PAGES = [
  {
    slug: 'booking-notes',
    title: { zh: '預約須知', en: 'Before you book', ko: '예약 전 안내' },
    summary: { zh: '檔期、訂金、改期與取消、健康與年齡規定。' },
    draft: true,
    body: [],
  },
  {
    slug: 'faq',
    title: { zh: '常見問題', en: 'FAQ', ko: '자주 묻는 질문' },
    summary: { zh: '依你所在的階段整理：構思中、準備預約、已經有刺青。' },
    draft: true,
    body: [],
  },
  {
    slug: 'ai-statement',
    title: { zh: 'AI 使用聲明', en: 'How AI is used here', ko: 'AI 사용 안내' },
    summary: { zh: '這一頁會說明：網站哪些部分使用了 AI、刺青圖稿是否使用 AI、客人的資料會不會交給 AI。' },
    draft: true,
    body: [],
  },
  {
    slug: 'accessibility',
    title: { zh: '無障礙聲明', en: 'Accessibility', ko: '접근성 안내' },
    summary: { zh: '這一頁會說明：網站遵循的無障礙標準、已知的限制，以及遇到問題時怎麼聯絡我。' },
    draft: true,
    body: [],
  },
]
