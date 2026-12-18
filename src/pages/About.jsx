import { useState } from 'react'
import { focusMap } from '../lib/photo'
import { Link } from 'react-router-dom'
import { useWorks } from '../hooks/useSheets'
import { useLang, t } from '../context/LangContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePageMeta } from '../hooks/usePageTitle'
import { useJsonLd } from '../hooks/useJsonLd'
import { SITE_URL, INSTAGRAM_URL } from '../config'
import { MobileTopBar, MobileTabBar } from '../components/MobileNav'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import {
  AtmosphereStyles, StarField, BreathingSides, Reveal, ScrollHint,
  ContentBlocks, ArticleCard, useCursorTrail, BG,
} from '../components/Atmosphere'
import { ABOUT, ARTICLES } from '../content/site'

// 關於：電腦版首頁的形制 — 左右作品照片呼吸，中間是 Sia 的原文，往下捲動逐段浮現
// 較長的段落（身體語言與界線、工作方式、沃土）放在文章，頁尾用卡片連過去
export default function About() {
  const { works } = useWorks()
  const { lang }  = useLang()
  const isMobile  = useIsMobile()
  const trail     = useCursorTrail()
  const [scrolled, setScrolled] = useState(false)

  usePageMeta({ title: t('about', lang), description: ABOUT.intro.join('') })
  // 關於頁的結構化資料：Sia 是誰
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Sia', alternateName: '夏子', jobTitle: '刺青師',
    url: SITE_URL + '/about', sameAs: [INSTAGRAM_URL],
  })

  const images = (works || []).filter(w => w.image_url).map(w => w.image_url)
  const focus  = focusMap(works)
  const onScroll = (e) => setScrolled(e.currentTarget.scrollTop > 24)

  const intro = (
    <>
      <Reveal delay={300} as="p" style={{ fontSize:'13px', letterSpacing:'5px', textTransform:'uppercase',
        color:'var(--ocean)', marginBottom:'18px' }}>{ABOUT.eyebrow}</Reveal>
      <Reveal delay={600} as="h1" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
        fontSize: isMobile ? '30px' : 'clamp(32px, 3.2vw, 48px)', lineHeight:1.3,
        color:'rgba(255,255,255,0.94)', marginBottom: isMobile ? '0' : '36px' }}>{ABOUT.title}</Reveal>
    </>
  )
  const introText = ABOUT.intro.map((p, i) => (
    <Reveal key={i} as="p" delay={isMobile ? 0 : 900 + i * 300} style={{ fontSize: isMobile ? '15px' : '16px',
      lineHeight:2.2, letterSpacing:'0.5px', color:'rgba(255,255,255,0.8)', whiteSpace:'pre-line',
      marginBottom:'26px' }}>{p}</Reveal>
  ))


  // 理念卡片：照片在上、文字在下，作品和文字不重疊
  const card = (b, i) => {
    const img = images.length ? images[(i * 2 + 1) % images.length] : ''
    return (
      <div style={{ position:'relative', overflow:'hidden', height:'100%', boxSizing:'border-box',
        display:'flex', flexDirection:'column', border:'1px solid rgba(255,255,255,0.12)', textAlign:'center',
        background:'#111' }}>
        {img && (
          <div style={{ position:'relative', height: isMobile ? '210px' : '170px', flexShrink:0 }}>
            <img src={img} alt="" style={{ width:'100%', height:'100%', objectFit:'cover',
              objectPosition: focus[img] || 'center', filter:'brightness(0.92)', display:'block' }} />
            <div aria-hidden="true" style={{ position:'absolute', left:0, right:0, bottom:0, height:'40%',
              background:'linear-gradient(to bottom, rgba(17,17,17,0), #111)' }} />
          </div>
        )}
        <div style={{ flex:1, display:'flex', flexDirection:'column', justifyContent:'center',
          padding: isMobile ? '8px 22px 28px' : '8px 20px 24px' }}>
          <h3 style={{ fontWeight:400, fontSize: isMobile ? '17px' : '16px', letterSpacing: isMobile ? '2px' : '1px', color:'var(--gold)', wordBreak:'keep-all',
            lineHeight:1.6, marginBottom:'10px' }}>{b.title}</h3>
          <p style={{ fontSize:'14.5px', lineHeight:2, letterSpacing:'0.5px',
            color:'rgba(255,255,255,0.86)', whiteSpace:'pre-line' }}>{b.text}</p>
        </div>
      </div>
    )
  }
  const beliefs = isMobile ? (
    <div style={{ marginTop:'22px' }}>
      <div className="atm-scroll" role="region" aria-label={ABOUT.beliefs.map(b => b.title).join('、')} tabIndex={0}
        style={{ display:'flex', gap:'12px', overflowX:'auto', scrollSnapType:'x mandatory',
          margin:'0 -32px', padding:'0 32px 4px', scrollPaddingInline:'32px' }}>
        {ABOUT.beliefs.map((b, i) => (
          <div key={b.title} style={{ flex:'0 0 82%', minWidth:0, scrollSnapAlign:'center' }}>{card(b, i)}</div>
        ))}
      </div>
      <p aria-hidden="true" style={{ marginTop:'12px', fontSize:'12px', letterSpacing:'3px', color:'rgba(255,255,255,0.5)' }}>
        {'← ' + t('swipeHint', lang) + ' →'}
      </p>
    </div>
  ) : (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(2, minmax(0, 1fr))', gap:'14px', marginTop:'26px' }}>
      {ABOUT.beliefs.map((b, i) => (
        <Reveal key={b.title} delay={i * 150} style={{ height:'100%' }}>{card(b, i)}</Reveal>
      ))}
    </div>
  )
  const more = ARTICLES.filter(a => !a.draft && (a.tags || []).includes(ABOUT.moreTag))
  const moreBlock = (
    <div style={{ marginTop: isMobile ? '64px' : '90px' }}>
      <Reveal as="h2" style={{ fontSize:'13px', fontWeight:400, letterSpacing:'5px', textTransform:'uppercase',
        color:'var(--ocean)', marginBottom:'22px' }}>{t('readMore', lang)}</Reveal>
      <div style={{ display:'grid', gap:'12px' }}>
        {more.map((a, i) => (
          <Reveal key={a.slug} delay={i * 140}><ArticleCard a={a} lang={lang} compact /></Reveal>
        ))}
      </div>
      <Reveal style={{ marginTop:'22px' }}>
        <Link to="/journal" style={{ display:'inline-block', padding:'12px 0', fontSize:'13px', letterSpacing:'3px',
          color:'rgba(255,255,255,0.75)' }}>{t('allArticles', lang) + ' →'}</Link>
      </Reveal>
    </div>
  )

  if (isMobile) return (
    <div style={{ position:'fixed', inset:0, background:BG, overflow:'hidden' }}>
      <AtmosphereStyles />
      <MobileTopBar />
      <StarField />
      <main className="atm-scroll" style={{ position:'absolute', top:'var(--topbar)', left:0, right:0, zIndex:10,
        bottom:'calc(62px + env(safe-area-inset-bottom, 0px))', overflowY:'auto', WebkitOverflowScrolling:'touch' }}>
        <section style={{ position:'relative', height:'60vh', overflow:'hidden' }}>
          <BreathingSides images={images} width="50%" />
          <div style={{ position:'absolute', left:0, right:0, bottom:'18px', textAlign:'center', padding:'0 28px' }}>
            {intro}
          </div>
        </section>
        <div style={{ padding:'28px 32px 72px', textAlign:'center' }}>
          {introText}
          <ContentBlocks blocks={ABOUT.blocks} lang={lang} compact />
          {beliefs}
          {moreBlock}
          <SiteFooter />
        </div>
      </main>
      <MobileTabBar />
    </div>
  )

  return (
    <div style={{ position:'fixed', inset:0, background:BG, overflow:'hidden' }} onMouseMove={trail.onMouseMove}>
      <AtmosphereStyles />
      <BreathingSides images={images} width="31%" />
      <StarField />
      <div ref={trail.layerRef} aria-hidden="true" />
      <SiteNav />
      <div aria-hidden="true" style={{ position:'absolute', top:0, left:0, right:0, height:'120px', zIndex:20,
        pointerEvents:'none', background:`linear-gradient(to bottom, ${BG} 30%, rgba(17,17,17,0))` }} />
      <main className="atm-scroll" onScroll={onScroll}
        style={{ position:'absolute', inset:0, zIndex:10, overflowY:'auto' }}>
        <div style={{ width:'36%', minWidth:'360px', maxWidth:'520px', margin:'0 auto', textAlign:'center' }}>
          <section style={{ minHeight:'100vh', display:'flex', flexDirection:'column',
            justifyContent:'center', alignItems:'center', padding:'120px 0 140px', boxSizing:'border-box' }}>
            {intro}
            {introText}
          </section>
          <ContentBlocks blocks={ABOUT.blocks} lang={lang} />
          {beliefs}
          {moreBlock}
          <SiteFooter />
          <div style={{ height:'40px' }} />
        </div>
      </main>
      <ScrollHint visible={!scrolled} />
    </div>
  )
}
