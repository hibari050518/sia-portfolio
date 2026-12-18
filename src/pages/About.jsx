import { useState } from 'react'
import { useWorks } from '../hooks/useSheets'
import { useLang, t } from '../context/LangContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePageMeta } from '../hooks/usePageTitle'
import { MobileTopBar, MobileTabBar } from '../components/MobileNav'
import SiteNav from '../components/SiteNav'
import {
  AtmosphereStyles, StarField, BreathingSides, Reveal, ScrollHint,
  ContentBlocks, useCursorTrail, BG,
} from '../components/Atmosphere'
import { ABOUT } from '../content/site'

// 關於：電腦版首頁的形制 — 左右作品照片呼吸，中間是 Sia 的原文，往下捲動逐段浮現
export default function About() {
  const { works } = useWorks()
  const { lang }  = useLang()
  const isMobile  = useIsMobile()
  const trail     = useCursorTrail()
  const [scrolled, setScrolled] = useState(false)

  usePageMeta({ title: t('about', lang), description: ABOUT.intro.join('') })

  const images = (works || []).filter(w => w.image_url).map(w => w.image_url)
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

  if (isMobile) return (
    <div style={{ position:'fixed', inset:0, background:BG, overflow:'hidden' }}>
      <AtmosphereStyles />
      <MobileTopBar />
      <StarField />
      <main className="atm-scroll" style={{ position:'absolute', top:'52px', left:0, right:0, zIndex:10,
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
          <p style={{ marginTop:'72px', fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.3)' }}>© SIA TATTOOIST</p>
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
          <p style={{ margin:'110px 0 40px', fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.3)' }}>© SIA TATTOOIST</p>
        </div>
      </main>
      <ScrollHint visible={!scrolled} />
    </div>
  )
}
