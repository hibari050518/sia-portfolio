// 作品圖當底圖時的共用規則：照片保持明亮、只在文字後方加暗、文字加一層柔和陰影

// 文字陰影：讓字在亮的照片上也讀得清楚（會被子元素繼承）
export const TEXT_SHADOW = '0 1px 12px rgba(0,0,0,0.6), 0 0 2px rgba(0,0,0,0.4)'

// 每張照片要對準的位置。試算表加一欄 focus，可以填：
//   上、下、左、右、中、左上、右上、左下、右下
//   或百分比「水平 垂直」，例如「50 30」＝左右置中、往上 30%
const WORDS = {
  '上': 'center 15%', '下': 'center 85%', '左': '15% center', '右': '85% center', '中': 'center',
  '左上': '15% 15%', '右上': '85% 15%', '左下': '15% 85%', '右下': '85% 85%',
  top: 'center 15%', bottom: 'center 85%', left: '15% center', right: '85% center', center: 'center',
}
export function toPos(v, fallback = 'center') {
  if (!v) return fallback
  const s = String(v).trim().replace(/[，,、]/g, ' ').replace(/\s+/g, ' ')
  if (WORDS[s]) return WORDS[s]
  if (WORDS[s.toLowerCase()]) return WORDS[s.toLowerCase()]
  const m = s.match(/^(\d{1,3})%?\s(\d{1,3})%?$/)
  return m ? `${m[1]}% ${m[2]}%` : fallback
}

// 由試算表的每一列，建立「圖片網址 → 對準位置」的對照
export function focusMap(rows) {
  const map = {}
  ;(rows || []).forEach(r => {
    const f = r.focus || r['焦點'] || r['位置']
    if (!f) return
    Object.keys(r).filter(k => /^image_url/.test(k)).forEach(k => { if (r[k]) map[r[k]] = toPos(f) })
  })
  return map
}

// 手機版的照片只放在頂部列和底部列之間。
// iPhone Safari 會把「整頁大小」的背景往上延伸到狀態列下方，照片如果鋪滿整頁，就會在狀態列和頂部列之間露出一條。
// 用 fixed 定位讓照片框跟頂部列、底部列對齊同一個基準，照片就不會跑到兩條列的外面。
export const MOBILE_PHOTO_FRAME = {
  position: 'fixed', left: 0, right: 0,
  top: 'var(--topbar)', bottom: 'calc(62px + env(safe-area-inset-bottom, 0px))',
  overflow: 'hidden',
}

// 規則、重點這類實用資訊用系統字型顯示數字（網站的英文字型數字高低不一，「5-10」「20 歲」會看不清楚）
// 中文字原本就是系統字型，所以看起來不會變
export const UI_FONT = '-apple-system, BlinkMacSystemFont, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif'
