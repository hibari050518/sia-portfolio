import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePageMeta } from '../hooks/usePageTitle'
import { useWorks, useFlash } from '../hooks/useSheets'
import AtmosPage from '../components/AtmosPage'
import { Reveal, ContentBlocks } from '../components/Atmosphere'
import SiteFooter from '../components/SiteFooter'
import { SERVICES as S } from '../content/site'
import { LINE_ID } from '../config'
import { focusMap } from '../lib/photo'

// 服務與流程：三個章節 — 生命攝影合作專案、認領圖、客製圖。
// 每章都有一個視覺：生命攝影是活動主視覺（最強），認領圖是三張圖，客製圖是一張作品照片。
// 客製圖的服務流程放在客製圖章節裡，最後一站是「刺青與身體的共同呼吸」。
const WARM = '#c8916e'
const eyebrow = { fontSize:'12px', letterSpacing:'4.5px', textTransform:'uppercase', color:'var(--ocean)' }
const h2Style = (m) => ({ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, whiteSpace:'pre-line',
  fontSize: m ? '28px' : 'clamp(30px, 2.6vw, 38px)', lineHeight:1.4, color:'rgba(255,255,255,0.95)' })
const bodyLines = (arr, m, extra = {}) => arr.map((x, i) => (
  <p key={i} style={{ whiteSpace:'pre-line', fontSize: m ? '15px' : '16px', lineHeight:2.15, letterSpacing:'0.5px',
    color:'rgba(255,255,255,0.8)', marginBottom:'22px', ...extra }}>{x}</p>
))
const bleed = (m) => (m ? { margin:'0 -32px' } : {})

function Toggle({ open, onClick, controls, lang }) {
  return (
    <button type="button" aria-expanded={open} aria-controls={controls} onClick={onClick}
      style={{ display:'inline-flex', alignItems:'center', gap:'10px', padding:'12px 4px', minHeight:'44px',
        fontSize:'12px', letterSpacing:'3px', color:'rgba(255,255,255,0.75)', cursor:'pointer' }}>
      {open ? t('lessDetails', lang) : t('moreDetails', lang)}
      <span aria-hidden="true" style={{ fontSize:'18px', color:'var(--ocean)', lineHeight:1,
        transform: open ? 'rotate(45deg)' : 'none', transition:'transform 0.3s ease' }}>+</span>
    </button>
  )
}

function ChapterHead({ n, item, m }) {
  return (
    <div style={{ textAlign:'center', margin: m ? '30px 0 18px' : '40px 0 22px' }}>
      <Reveal as="p" style={{ ...eyebrow, marginBottom:'12px' }}>{n + '　' + item.en}</Reveal>
      <Reveal as="h2" style={h2Style(m)}>{item.title}</Reveal>
      {item.tag && <Reveal as="p" style={{ display:'inline-block', marginTop:'14px', fontSize:'12px', letterSpacing:'2px',
        color:'var(--gold)', border:'1px solid rgba(205,180,142,0.5)', padding:'3px 12px' }}>{item.tag}</Reveal>}
    </div>
  )
}

function Details({ item, lang }) {
  const [open, setOpen] = useState(false)
  if (!item.blocks?.length) return null
  const id = 'svc-' + item.key
  return (
    <div style={{ textAlign:'center' }}>
      <Toggle open={open} onClick={() => setOpen(o => !o)} controls={id} lang={lang} />
      <div id={id} hidden={!open} style={{ textAlign:'left', paddingTop:'6px', borderTop:'1px solid rgba(255,255,255,0.1)' }}>
        {open && <ContentBlocks blocks={item.blocks} lang={lang} compact />}
      </div>
    </div>
  )
}

// ── 01 生命攝影合作專案：活動主視覺 ──
function LifeKV({ item, m }) {
  const [, a, b, rest] = item.title.match(/^(.{2})(.{2})(.*)$/) || [null, item.title, '', '']
  const corner = (v, h) => ({ position:'absolute', width:'26px', height:'26px', [v]:'18px', [h]:'18px',
    [v === 'top' ? 'borderTop' : 'borderBottom']:'1px solid rgba(255,255,255,0.65)',
    [h === 'left' ? 'borderLeft' : 'borderRight']:'1px solid rgba(255,255,255,0.65)' })
  return (
    <Reveal style={bleed(m)}>
      <div role="img" aria-label={item.title + '・' + item.credit} style={{ position:'relative', overflow:'hidden',
        aspectRatio: m ? '3 / 4' : '16 / 10',
        background: item.cover
          ? `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.45)), center / cover no-repeat url("${item.cover}")`
          : `radial-gradient(circle at 50% 44%, rgba(200,145,110,0.28) 0%, rgba(200,145,110,0) 46%), radial-gradient(ellipse at 50% 40%, #1d1a17 0%, #0a0a0a 74%)` }}>
        {[['top','left'],['top','right'],['bottom','left'],['bottom','right']].map(([v, h]) => <span key={v + h} aria-hidden="true" style={corner(v, h)} />)}
        <span aria-hidden="true" style={{ position:'absolute', left:'50%', top:'45%', width: m ? '66%' : '40%', aspectRatio:'1',
          transform:'translate(-50%,-50%)', borderRadius:'50%', border:'1px solid rgba(255,255,255,0.16)' }} />
        <span aria-hidden="true" style={{ position:'absolute', left:'50%', top:'45%', width: m ? '78%' : '47%', aspectRatio:'1',
          transform:'translate(-50%,-50%)', borderRadius:'50%', border:'1px dashed rgba(255,255,255,0.08)' }} />
        <p style={{ position:'absolute', top:'24px', left:'54px', display:'flex', alignItems:'center', gap:'8px',
          fontSize:'11px', letterSpacing:'3px', color:'rgba(255,255,255,0.75)' }}>
          <span aria-hidden="true" style={{ width:'6px', height:'6px', borderRadius:'50%', background: WARM,
            boxShadow:`0 0 8px 2px ${WARM}`, animation:'starBreath 2.4s ease-in-out infinite' }} />
          {'01　' + item.en.toUpperCase()}
        </p>
        <div style={{ position:'absolute', left:0, right:0, top:'45%', transform:'translateY(-50%)', textAlign:'center' }}>
          <p style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, color:'#fff',
            fontSize: m ? '64px' : '96px', lineHeight:1.02, letterSpacing: m ? '10px' : '16px',
            textShadow:'0 2px 24px rgba(0,0,0,0.5)' }}>{a}<br />{b}</p>
          {rest && <p style={{ marginTop:'16px', fontSize: m ? '14px' : '16px', letterSpacing:'8px', color:'rgba(255,255,255,0.85)' }}>{rest}</p>}
        </div>
        <div style={{ position:'absolute', left:'54px', right:'54px', bottom:'24px', display:'flex', justifyContent:'space-between',
          gap:'12px', fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.8)' }}>
          <span>{item.credit}</span><span>{[item.date, item.place].filter(Boolean).join('・')}</span>
        </div>
      </div>
    </Reveal>
  )
}

function LifeChapter({ item, m, lang }) {
  return (
    <section aria-label={item.title}>
      <LifeKV item={item} m={m} />
      <div style={{ textAlign:'center', marginTop:'30px' }}>
        <Reveal as="h2" style={{ position:'absolute', width:'1px', height:'1px', overflow:'hidden', clip:'rect(0 0 0 0)' }}>{item.title}</Reveal>
        {item.tagline && <Reveal as="p" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
          fontSize: m ? '21px' : '24px', color:'rgba(255,255,255,0.92)', marginBottom:'18px' }}>{item.tagline}</Reveal>}
        <Reveal>{bodyLines([item.lead], m)}</Reveal>
        {item.to && <Reveal><Link to={item.to} style={{ display:'inline-block', padding:'13px 34px', textDecoration:'none',
          border:`1px solid ${WARM}`, color: WARM, fontSize:'12px', letterSpacing:'3.5px' }}>{t('projects', lang) + ' →'}</Link></Reveal>}
      </div>
    </section>
  )
}

// ── 02 認領圖：三張認領圖 ──
function FlashChapter({ item, m, lang, images }) {
  return (
    <section>
      {images.length > 0 && (
        <Reveal style={{ ...bleed(m), display:'grid', gridTemplateColumns:`repeat(${images.length}, 1fr)`, gap:'4px' }}>
          {images.map(src => <img key={src} src={src} alt="" loading="lazy"
            style={{ width:'100%', aspectRatio:'3 / 4', objectFit:'cover', display:'block', filter:'brightness(0.95)' }} />)}
        </Reveal>
      )}
      <ChapterHead n="02" item={item} m={m} />
      <Reveal style={{ textAlign:'center' }}>{bodyLines([item.lead], m)}</Reveal>
      <Details item={item} lang={lang} />
    </section>
  )
}

// ── 03 客製圖：作品照片＋服務流程 ──
function Step({ step, m, lang, closing }) {
  const [open, setOpen] = useState(false)
  const id = 'step-' + (closing ? 'end' : step.n)
  return (
    <div style={{ position:'relative', paddingLeft: m ? '30px' : '40px' }}>
      <span aria-hidden="true" style={{ position:'absolute', left: m ? '7px' : '12px', top:'27px',
        width: closing ? '9px' : '7px', height: closing ? '9px' : '7px', borderRadius:'50%', transform:'translateX(-50%)',
        background: closing ? WARM : open ? '#fff' : 'rgba(255,255,255,0.7)',
        boxShadow: open || closing ? `0 0 8px 2px rgba(255,255,255,0.6), 0 0 18px 4px rgba(200,145,110,0.45)` : 'none',
        transition:'box-shadow 0.5s, background 0.5s' }} />
      <h4 style={{ margin:0 }}>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}
          style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'14px',
            padding:'16px 0', minHeight:'56px', textAlign:'left', cursor:'pointer',
            fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize: m ? '18px' : '20px',
            lineHeight:1.55, color:'rgba(255,255,255,0.93)' }}>
          <span>{!closing && <span style={{ fontStyle:'normal', color:'var(--ocean)', marginRight:'10px' }}>{step.n}</span>}{step.title}</span>
          <span aria-hidden="true" style={{ flex:'none', fontSize:'20px', color:'var(--ocean)',
            transform: open ? 'rotate(45deg)' : 'none', transition:'transform 0.3s ease' }}>+</span>
        </button>
      </h4>
      <div id={id} hidden={!open} style={{ paddingBottom:'18px' }}>
        {open && (closing
          ? <>{bodyLines(step.text, m)}<p style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
              fontSize:'24px', color:'rgba(255,255,255,0.9)' }}>{step.end}</p></>
          : <ContentBlocks blocks={step.blocks} lang={lang} compact />)}
      </div>
    </div>
  )
}

function CustomChapter({ item, m, lang, photo, focus }) {
  const f = item.flow
  const lineUrl = `https://line.me/R/oaMessage/${LINE_ID}/?${encodeURIComponent(t('customLineMsg', lang))}`
  return (
    <section>
      {photo && (
        <Reveal style={{ ...bleed(m), position:'relative' }}>
          <img src={photo} alt="" loading="lazy" style={{ width:'100%', aspectRatio: m ? '4 / 3' : '16 / 8', objectFit:'cover',
            objectPosition: focus[photo] || 'center', display:'block', filter:'brightness(0.92)' }} />
          <div aria-hidden="true" style={{ position:'absolute', left:0, right:0, bottom:0, height:'35%',
            background:'linear-gradient(to bottom, rgba(14,14,14,0), #0e0e0e)' }} />
        </Reveal>
      )}
      <ChapterHead n="03" item={item} m={m} />
      <Reveal style={{ textAlign:'center' }}>{bodyLines([item.lead], m)}</Reveal>
      <Details item={item} lang={lang} />

      {f && (
        <div style={{ marginTop: m ? '46px' : '60px' }}>
          <div style={{ textAlign:'center' }}>
            <Reveal as="p" style={{ ...eyebrow, marginBottom:'12px' }}>{f.en}</Reveal>
            <Reveal as="h3" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize: m ? '22px' : '26px',
              color:'rgba(255,255,255,0.94)', marginBottom:'24px' }}>{f.title}</Reveal>
            <Reveal>{bodyLines(f.intro, m)}</Reveal>
          </div>
          <Reveal style={{ position:'relative' }}>
            <div aria-hidden="true" style={{ position:'absolute', left: m ? '7px' : '12px', top:'30px', bottom:'30px', width:'1px',
              background:'linear-gradient(to bottom, rgba(255,255,255,0.32), rgba(200,145,110,0.4))' }} />
            {f.steps.map(st => <Step key={st.n} step={st} m={m} lang={lang} />)}
            {f.closing && <Step step={f.closing} m={m} lang={lang} closing />}
          </Reveal>
        </div>
      )}
      <Reveal style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'6px 26px', marginTop:'26px' }}>
        <Link to="/info/booking-notes" style={{ fontSize:'12px', letterSpacing:'2.5px', color:'rgba(255,255,255,0.7)', padding:'12px 2px' }}>
          {t('bookingNotes', lang)}</Link>
        <a href={lineUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize:'12px', letterSpacing:'2.5px',
          color: WARM, padding:'12px 2px' }}>{t('customCta', lang) + ' →'}</a>
      </Reveal>
    </section>
  )
}

export default function Services() {
  const { lang } = useLang()
  const m = useIsMobile()
  const { works } = useWorks()
  const { flash } = useFlash()
  usePageMeta({ title: t('services', lang), description: S ? S.intro.join('').replace(/\n/g, '') : '' })
  if (!S) return <Navigate to="/booking" replace />

  const focus = { ...focusMap(works), ...focusMap(flash) }
  // 認領圖：取前三張（不重複）
  const flashImgs = [...new Set((flash || []).map(f => f.image_url).filter(Boolean))].slice(0, 3)
  const workImgs = (works || []).filter(w => w.image_url).map(w => w.image_url)
  const customPhoto = workImgs[Math.min(4, workImgs.length - 1)] || ''
  const [life, flashItem, custom] = ['life', 'flash', 'custom'].map(k => S.items.find(i => i.key === k))
  const gap = <Reveal aria-hidden="true" style={{ width:'1px', height:'64px', margin: m ? '52px auto' : '72px auto',
    background:'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />

  return (
    <AtmosPage width={720}>
      <style>{'@keyframes starBreath { 0%,100% { opacity:.6 } 50% { opacity:1 } }'}</style>
      <div style={{ textAlign:'center' }}>
        <Reveal delay={200} as="p" style={{ ...eyebrow, marginBottom:'14px' }}>Booking Flow</Reveal>
        <Reveal delay={400} as="h1" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
          fontSize:'clamp(32px, 3.4vw, 48px)', lineHeight:1.3, color:'rgba(255,255,255,0.95)', marginBottom:'34px' }}>
          刺青服務與流程
        </Reveal>
        <Reveal delay={600}>{bodyLines(S.intro, m)}</Reveal>
        <Reveal as="p" style={{ ...eyebrow, margin:'40px 0 14px' }}>{S.waysEn}</Reveal>
        <Reveal as="p" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize: m ? '22px' : '26px',
          color:'rgba(255,255,255,0.92)', marginBottom:'20px' }}>{S.waysTitle}</Reveal>
        <Reveal>{bodyLines([S.waysIntro], m)}</Reveal>
      </div>
      {gap}
      {life && <LifeChapter item={life} m={m} lang={lang} />}
      {gap}
      {flashItem && <FlashChapter item={flashItem} m={m} lang={lang} images={flashImgs} />}
      {gap}
      {custom && <CustomChapter item={custom} m={m} lang={lang} photo={customPhoto} focus={focus} />}
      <SiteFooter />
    </AtmosPage>
  )
}
