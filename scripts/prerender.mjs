// 建置後把「已公開」的文字寫進每一頁的 HTML，讓不執行 JavaScript 的讀取工具（GPT、各家 AI 爬蟲）讀得到內文。
// 瀏覽器載入後 React 會整個換掉這段內容，畫面不受影響。另外產生 /llms.txt：全站文字的單一檔案。
// 這裡只放已公開的內容；草稿一律不寫入。
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { ABOUT, ARTICLES, INFO_PAGES, FAQ, FOOTER, tx, firstText } from '../src/content/site.js'
import PUB from '../src/content/published.js'
import { SITE_URL, INSTAGRAM_URL, LINE_ID } from '../src/config.js'

const DIST = new URL('../dist/', import.meta.url)
const shell = readFileSync(new URL('index.html', DIST), 'utf8')

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// 每一段內容是 [標籤, 文字] 或 ['a', 文字, 網址]
const h1 = x => ['h1', x], h2 = x => ['h2', x], h3 = x => ['h3', x], p = x => ['p', x], li = x => ['li', x]
const a = (text, to) => ['a', text, to]

const blocks = list => (list || []).flatMap(b =>
  b.t === 'h2' ? [h2(b.text)] : b.t === 'h3' ? [h3(b.text)] : b.t === 'link' ? [a(b.text, b.to)]
  : b.t === 'ul' ? (b.items || []).map(li) : b.text ? [p(b.text)] : [])

// 服務頁的資料層次比較多：依欄位名稱取出文字
const ORDER = ['tag', 'tagline', 'lead', 'intro', 'flow', 'types', 'outro', 'closing']
function walk(v, key = '') {
  if (typeof v === 'string') {
    if (['title'].includes(key)) return [h2(v)]
    if (['items', 'points'].includes(key)) return [li(v)]
    return [p(v)]
  }
  if (Array.isArray(v)) return v.flatMap(x => walk(x, key))
  if (!v || typeof v !== 'object') return []
  if (v.t) return blocks([v])
  const skip = ['key', 'to', 'cover', 'cta', 'en', 'n', 'slug', 'excerpt', 'draft', 'short', ...(v.blocks ? ['points'] : [])]
  return Object.keys(v).filter(k => !skip.includes(k))
    .sort((x, y) => (ORDER.indexOf(x) + 1) - (ORDER.indexOf(y) + 1))
    .flatMap(k => walk(v[k], k))
}

const articles = ARTICLES.filter(x => !x.draft)
const info = INFO_PAGES.filter(x => !x.draft)
const faq = FAQ.filter(x => !x.draft && x.blocks?.length)
const services = PUB.services.items

const nav = [
  a('首頁', '/'), a('關於', '/about'), a('作品', '/works'), a('認領圖', '/flash'), a('文章', '/journal'),
  a('預約', '/booking'), ...info.map(x => a(tx(x.title, 'zh'), '/info/' + x.slug)),
  ...services.map(x => a(x.title, '/services/' + x.key)), a('常見問題', '/faq'),
  a('Instagram', INSTAGRAM_URL), a('LINE 官方帳號 ' + LINE_ID, `https://line.me/R/ti/p/${LINE_ID}`),
]

const about = [p(ABOUT.title), ...ABOUT.intro.map(p), ...blocks(ABOUT.blocks),
  ...ABOUT.beliefs.flatMap(x => [h3(x.title), p(x.text)])]

const pages = [
  { path: '/', title: null, body: [h1('Sia Tattooist 刺青作品集'), p(tx(FOOTER.tagline, 'zh')),
    p('服務城市：' + FOOTER.cities.join('・')), ...ABOUT.intro.map(p)] },
  { path: '/about', title: '關於', body: [h1('關於 Sia'), ...about] },
  { path: '/journal', title: '文章', body: [h1('文章'), ...articles.map(x => a(tx(x.title, 'zh'), '/journal/' + x.slug))] },
  ...articles.map(x => ({ path: '/journal/' + x.slug, title: tx(x.title, 'zh'), desc: firstText(x.blocks),
    body: [h1(tx(x.title, 'zh')), ...blocks(x.blocks)] })),
  { path: '/booking', title: '預約', body: [h1('預約'), ...services.map(x => a(x.title, '/services/' + x.key)),
    ...info.filter(x => x.keyPoints).flatMap(x => [h2(tx(x.title, 'zh')), ...x.keyPoints.map(k => li(k.text || k))]),
    ...walk(PUB.services.availability)] },
  ...info.map(x => ({ path: '/info/' + x.slug, title: tx(x.title, 'zh'),
    body: [h1(tx(x.title, 'zh')), ...(x.intro || []).map(p),
      ...(x.sections || []).flatMap(s => [h2(s.title), ...walk({ lead: s.lead, items: s.items }),
        ...(s.subs || []).flatMap(u => [h3(u.title), ...(u.items || []).map(li)]), ...(s.note ? [p(s.note)] : [])]),
      ...walk({ outro: x.outro })] })),
  ...services.map(x => ({ path: '/services/' + x.key, title: x.title, body: [h1(x.title), ...walk({ ...x, title: undefined })] })),
  { path: '/faq', title: '常見問題', body: [h1('常見問題'), ...faq.flatMap(x => [h2(x.q), ...blocks(x.blocks)])] },
]

const toHtml = ([tag, text, to]) => tag === 'a' ? `<p><a href="${esc(to)}">${esc(text)}</a></p>`
  : `<${tag}>${esc(text).replace(/\/br|\n/g, '<br>')}</${tag}>`
const toText = ([tag, text, to]) => tag === 'a' ? `- [${text}](${to.startsWith('/') ? SITE_URL + to : to})`
  : tag === 'h1' ? `## ${text.replace(/\n/g, '')}` : tag === 'h2' ? `### ${text.replace(/\n/g, '')}`
  : tag === 'h3' ? `#### ${text.replace(/\n/g, '')}` : tag === 'li' ? `- ${text}` : text

const HIDE = '<style>.prerender{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}</style>'
  + '<noscript><style>.prerender{position:static;width:auto;height:auto;overflow:visible;clip-path:none;max-width:40em;margin:0 auto;padding:24px;color:#eee;background:#0e0e0e}</style></noscript>'

// 沒有預先寫入內容的網址（作品、認領圖內頁等）使用空白外殼
writeFileSync(new URL('app.html', DIST), shell)

for (const page of pages) {
  const title = page.title ? page.title + '｜Sia Tattooist' : null
  let html = shell
  if (title) html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
  if (page.desc) html = html.replace(/(<meta name="description" content=")[^"]*/, (_, s) => s + esc(page.desc.slice(0, 160)))
  html = html.replace('</head>', () => `  <link rel="canonical" href="${SITE_URL + page.path}" />\n    ${HIDE}\n  </head>`)
  const body = [...page.body, h2('網站導覽'), ...nav].map(toHtml).join('\n')
  if (!html.includes('<div id="root"></div>')) throw new Error('prerender: 找不到 #root')
  html = html.replace('<div id="root"></div>', () => `<div id="root"><div class="prerender">\n${body}\n</div></div>`)
  const dir = new URL('.' + page.path.replace(/\/?$/, '/'), DIST)
  mkdirSync(dir, { recursive: true })
  writeFileSync(new URL('index.html', dir), html)
}

const llms = ['# Sia Tattooist 刺青作品集', '', `網站：${SITE_URL}`, '',
  ...pages.flatMap(pg => ['', `<!-- ${SITE_URL + pg.path} -->`, ...pg.body.map(toText)]),
  '', '## 網站導覽', ...nav.map(toText), ''].join('\n')
writeFileSync(new URL('llms.txt', DIST), llms)
console.log(`prerender: ${pages.length} pages + llms.txt`)
