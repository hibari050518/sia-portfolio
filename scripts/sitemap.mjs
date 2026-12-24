// 建置後產生 dist/sitemap.xml 與 dist/robots.txt
// 作品與認領圖的網址從 Google 試算表讀取；讀不到時只輸出固定頁面，不讓建置失敗
import { writeFileSync, existsSync } from 'node:fs'
import Papa from 'papaparse'
import { SHEET_ID, WORKS_SHEET, FLASH_SHEET, SITE_URL } from '../src/config.js'
import { ARTICLES, INFO_PAGES, PROJECTS } from '../src/content/site.js'
import PUB from '../src/content/published.js'

const DIST = new URL('../dist/', import.meta.url)
if (!existsSync(DIST)) { console.error('sitemap: dist/ not found, run vite build first'); process.exit(1) }

async function sheet(name) {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(name)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`)
  const { data } = Papa.parse(await res.text(), {
    header: true, skipEmptyLines: true,
    transformHeader: h => {
      const t = h.trim(); const i = t.indexOf(' ')
      return i !== -1 && t.slice(0, i) === t.slice(i + 1) ? t.slice(0, i) : t
    },
    transform: v => (typeof v === 'string' ? v.trim() : v),
  })
  return data.filter(r => r.visible === 'TRUE')
}

const seg = s => encodeURIComponent(String(s))
const paths = new Set([
  '/', '/works', '/flash', '/about', '/journal', '/booking', '/faq', '/projects',
  ...PROJECTS.filter(p => !p.draft).map(p => '/projects/' + seg(p.slug)),
  ...ARTICLES.filter(a => !a.draft).map(a => '/journal/' + seg(a.slug)),
  ...INFO_PAGES.filter(p => !p.draft).map(p => '/info/' + seg(p.slug)),
  ...PUB.services.items.map(i => '/services/' + seg(i.key)),
])

try {
  const works = await sheet(WORKS_SHEET)
  for (const w of works) {
    if (!w.theme) continue
    paths.add('/works/' + seg(w.theme))
    if (w.id) paths.add('/works/' + seg(w.theme) + '/' + seg(w.id))
  }
  const flash = await sheet(FLASH_SHEET)
  for (const f of flash) {
    if (!f.series) continue
    paths.add('/flash/' + seg(f.series))
    if (f.id) paths.add('/flash/' + seg(f.series) + '/' + seg(f.id))
  }
} catch (err) {
  console.warn('sitemap: could not read the sheet, writing fixed pages only:', err.message)
}

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + [...paths].map(p => `  <url><loc>${esc(SITE_URL + p)}</loc></url>`).join('\n')
  + '\n</urlset>\n'
writeFileSync(new URL('sitemap.xml', DIST), xml)

writeFileSync(new URL('robots.txt', DIST),
  `User-agent: *\nAllow: /\nDisallow: /loading\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

console.log(`sitemap: ${paths.size} URLs → dist/sitemap.xml, dist/robots.txt`)
