// ═══════════════════════════════════════════════════
// 設定檔 — 這裡的值可以直接修改，不需要動其他程式碼
// ═══════════════════════════════════════════════════

// Google Sheets ID（網址列 /d/ 之後的那段）
export const SHEET_ID = '1lFlWd4Y-Q4MKpAN01dZwsQ1chBXD78-i7Ih8TPeJod4'

// 工作表名稱（需和 Google Sheets 裡的分頁名稱完全一樣）
export const WORKS_SHEET = '作品'
export const FLASH_SHEET = '認領圖'

// LINE 官方帳號 ID（格式：@your-id）
export const LINE_ID = '@sia_tat'

// 主站網址
export const WIX_URL = 'https://www.sia-tattooist.tw'

// 正式網址（sitemap、canonical 用）。網站搬到 sia-tattooist.tw 時改這一行
export const SITE_URL = 'https://portfolio.sia-tattooist.tw'
export const INSTAGRAM_URL = 'https://www.instagram.com/sia.soul.tat'

// 正式站的網域：在這些網址上，草稿內容一律不顯示（預覽網址才看得到）
export const PROD_HOSTS = ['portfolio.sia-tattooist.tw', 'sia-tattooist.tw', 'www.sia-tattooist.tw', 'sia-portfolio-five.vercel.app']
// 正式站只顯示已公開的內容；預覽網址會連草稿一起顯示
export const isProdHost = () => typeof window !== 'undefined' && PROD_HOSTS.includes(window.location.hostname)
