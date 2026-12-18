import { Link, useParams } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { usePageMeta } from '../hooks/usePageTitle'
import { useJsonLd } from '../hooks/useJsonLd'
import { SITE_URL } from '../config'
import { useIsMobile } from '../hooks/useIsMobile'
import AtmosPage from '../components/AtmosPage'
import { Reveal, ContentBlocks } from '../components/Atmosphere'
import SiteFooter from '../components/SiteFooter'
import { ARTICLES, INFO_PAGES, tx, firstText } from '../content/site'

// 文章與說明頁：首頁第二屏的形制，內容往下捲動逐段浮現
export default function Article({ kind = 'journal' }) {
  const { slug } = useParams()
  const { lang } = useLang()
  const isMobile = useIsMobile()
  const list  = kind === 'info' ? INFO_PAGES : ARTICLES
  const item  = list.find(x => x.slug === slug)
  const title = item ? tx(item.title, lang) : t('notFound', lang)
  usePageMeta({ title, description: item ? firstText(item.blocks) : '' })

  // 文章的結構化資料：告訴搜尋引擎與 AI 這是 Sia 寫的文章
  const url = SITE_URL + '/journal/' + slug
  useJsonLd(kind === 'journal' && item && !item.draft ? {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: tx(item.title, 'zh'),
    ...(item.subtitle ? { alternativeHeadline: item.subtitle } : {}),
    description: firstText(item.blocks).replace(/\n/g, '').slice(0, 160),
    inLanguage: 'zh-Hant-TW',
    ...(item.tags?.length ? { keywords: item.tags.join(', ') } : {}),
    ...(item.date ? { datePublished: item.date } : {}),
    url, mainEntityOfPage: url,
    author: { '@type': 'Person', name: 'Sia', alternateName: '夏子', url: SITE_URL + '/about' },
    publisher: { '@type': 'Organization', name: 'Sia Tattooist', url: SITE_URL },
  } : null)

  const published = ARTICLES.filter(a => !a.draft)
  const idx  = kind === 'journal' ? published.findIndex(a => a.slug === slug) : -1
  const next = idx >= 0 && idx < published.length - 1 ? published[idx + 1] : null

  // 閱讀時間：中文約每分鐘 400 字
  const chars   = (item?.blocks || []).reduce((n, b) => n + String(tx(b.text, lang) || '').replace(/\s/g, '').length, 0)
  const minutes = Math.max(1, Math.round(chars / 400))
  const minText = lang === 'en' ? minutes + ' min read' : lang === 'ko' ? minutes + '분' : '約 ' + minutes + ' 分鐘'
  // 段落目錄：兩個以上段落標題才顯示
  const sections = (item?.blocks || []).map((b, i) => ({ b, i })).filter(x => x.b.t === 'h2')
  const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const jumpTo = (i) => {
    const el = document.getElementById('sec-' + i)
    if (el) el.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' })
  }
  const toTop = () => {
    const main = document.querySelector('main')
    if (main) main.scrollTo({ top: 0, behavior: reduce() ? 'auto' : 'smooth' })
  }

  return (
    <AtmosPage progress>
      <Reveal delay={100}>
        <Link to={kind === 'info' ? '/booking' : '/journal'} style={{ display:'inline-block', fontSize:'12px', letterSpacing:'3px',
          textTransform:'uppercase', color:'rgba(255,255,255,0.6)', padding:'10px 0', marginBottom:'26px' }}>
          {'← ' + t(kind === 'info' ? 'booking' : 'journal', lang)}
        </Link>
      </Reveal>
      <article>
        {item?.subtitle && (
          <Reveal delay={250} as="p" style={{ fontSize:'12px', letterSpacing:'3px', textTransform:'uppercase',
            color:'var(--ocean)', marginBottom:'16px', lineHeight:1.8 }}>{item.subtitle}</Reveal>
        )}
        <Reveal delay={450} as="h1" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
          fontSize:'clamp(32px, 3.2vw, 46px)', lineHeight:1.3, color:'rgba(255,255,255,0.94)' }}>
          {title}
        </Reveal>
        {item?.tags && item.tags.length > 0 && (
          <Reveal delay={550} style={{ marginTop:'18px', display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'4px 16px' }}>
            {item.tags.map(tag => (
              <Link key={tag} to={'/journal?tag=' + encodeURIComponent(tag)} style={{ padding:'8px 0',
                fontSize:'13px', letterSpacing:'1.5px', color:'var(--gold)', textDecoration:'none' }}>{'＃' + tag}</Link>
            ))}
          </Reveal>
        )}
        {item && !item.draft && (
          <Reveal delay={600} as="p" style={{ marginTop:'10px', fontSize:'12px', letterSpacing:'2px',
            color:'rgba(255,255,255,0.55)' }}>{minText}</Reveal>
        )}
        <Reveal delay={650} aria-hidden="true" style={{ width:'1px', height:'64px', margin:'30px auto 34px',
          background:'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />
        {sections.length >= 2 && (
          <Reveal delay={750} as="nav" aria-label={t('tocTitle', lang)} style={{ marginBottom:'30px' }}>
            <p style={{ fontSize:'12px', letterSpacing:'4px', color:'var(--ocean)', marginBottom:'10px' }}>{t('tocTitle', lang)}</p>
            {sections.map(({ b, i }) => (
              <button key={i} type="button" onClick={() => jumpTo(i)} style={{ display:'block', margin:'0 auto',
                padding:'8px 4px', minHeight:'40px', fontSize:'15px', letterSpacing:'1px', lineHeight:1.6,
                color:'rgba(255,255,255,0.78)', cursor:'pointer', whiteSpace:'pre-line' }}>
                {String(tx(b.text, lang)).replace(/\n/g, ' ')}
              </button>
            ))}
          </Reveal>
        )}
        <ContentBlocks blocks={item?.blocks} lang={lang} compact={isMobile} />
        {item && item.draft && (!item.blocks || item.blocks.length === 0) && (
          <Reveal as="p" style={{ fontSize:'14px', letterSpacing:'2px', color:'rgba(255,255,255,0.6)' }}>
            {t('drafting', lang)}
          </Reveal>
        )}
      </article>
      <Reveal style={{ marginTop:'90px', display:'flex', flexDirection:'column', alignItems:'center', gap:'6px' }}>
        {next && (
          <Link to={'/journal/' + next.slug} style={{ padding:'12px 0', textDecoration:'none' }}>
            <span style={{ display:'block', fontSize:'12px', letterSpacing:'3px', color:'rgba(255,255,255,0.5)' }}>NEXT</span>
            <span style={{ display:'block', marginTop:'6px', fontFamily:'var(--serif)', fontStyle:'italic',
              fontSize:'22px', color:'rgba(255,255,255,0.9)' }}>{tx(next.title, lang) + ' →'}</span>
          </Link>
        )}
        <button type="button" onClick={toTop} style={{ marginTop:'26px', padding:'10px 4px', fontSize:'12px',
          letterSpacing:'3px', color:'rgba(255,255,255,0.6)', cursor:'pointer' }}>{t('backToTop', lang) + ' ↑'}</button>
      </Reveal>
      <SiteFooter />
    </AtmosPage>
  )
}
