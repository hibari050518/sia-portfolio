import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useWorks } from '../hooks/useSheets'
import { useLang, t } from '../context/LangContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { useTouchSwipe } from '../hooks/useTouchSwipe'
import { usePageMeta } from '../hooks/usePageTitle'
import { MobileTopBar, MobileTabBar } from '../components/MobileNav'
import SiteNav from '../components/SiteNav'
import { PROJECTS, projectStatus, projectDates } from '../content/site'
import { PROD_HOSTS } from '../config'
import { TEXT_SHADOW, focusMap, MOBILE_PHOTO_FRAME } from '../lib/photo'
import { StarField } from '../components/Atmosphere'

const BG = '#0e0e0e'
const STYLE = '@keyframes kenBurns{0%{transform:scale(1)}100%{transform:scale(1.065) translate(0,-0.4%)}}'
  + '@keyframes projIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}'

function ArrowBtn({ dir, onClick, disabled, label }) {
  const [hov, setHov] = useState(false)
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ position:'absolute', top:'50%', transform:'translateY(-50%)',
        [dir === 'left' ? 'left' : 'right']: '24px', zIndex:20, padding:'16px 12px',
        cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.08 : hov ? 0.9 : 0.38, transition:'opacity 0.25s' }}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        {dir === 'left'
          ? <path d="M20 4 L8 16 L20 28" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          : <path d="M12 4 L24 16 L12 28" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>}
      </svg>
    </button>
  )
}

export function StatusChip({ p, lang }) {
  const st = projectStatus(p)
  const live = st === 'ongoing' || st === 'upcoming'
  return (
    <span style={{ display:'inline-block', fontSize:'12px', letterSpacing:'2px', padding:'3px 12px',
      border: live ? '1px solid var(--ocean)' : '1px solid rgba(255,255,255,0.3)',
      color: live ? 'var(--ocean)' : 'rgba(255,255,255,0.7)', background:'rgba(17,17,17,0.5)' }}>
      {t('st_' + st, lang)}
    </span>
  )
}

// 計畫：作品系列的滿版輪播形制，一個計畫一屏
export default function Projects() {
  const { works } = useWorks()
  const focus = focusMap(works)
  const { lang }  = useLang()
  const isMobile  = useIsMobile()
  const isProd    = PROD_HOSTS.includes(window.location.hostname)
  const list      = PROJECTS.filter(p => !isProd || !p.draft)
  const [activeIdx, setActiveIdx] = useState(0)
  const [imgLoaded, setImgLoaded] = useState(false)
  const prevImgRef = useRef(null)

  usePageMeta({ title: t('projects', lang), description: list.map(p => p.title).join('、') })

  const pool  = (works || []).filter(w => w.image_url).map(w => w.image_url)
  // 計畫頁先不放照片：只有在 Notion 填了封面才顯示
  const bgFor = (i) => list[i]?.cover || ''
  const total = list.length
  const item  = list[activeIdx]
  const bg    = bgFor(activeIdx)

  const jump = (i) => {
    if (i === activeIdx || i < 0 || i >= total) return
    prevImgRef.current = bg
    setImgLoaded(false)
    setActiveIdx(i)
  }
  const go = (d) => jump(activeIdx + d)
  const swipe = useTouchSwipe(() => go(1), () => go(-1))
  useEffect(() => {
    const h = (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [activeIdx, total, pool.length])

  const counter = String(activeIdx + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0')

  const background = (
    <>
      {!bg && <StarField />}
      <div style={isMobile ? MOBILE_PHOTO_FRAME : { position:'absolute', inset:0 }}>
      {prevImgRef.current && <img src={prevImgRef.current} alt="" style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', objectPosition: focus[prevImgRef.current] || 'center', filter:'brightness(0.9)' }} />}
      {bg && <img key={activeIdx} src={bg} alt="" onLoad={() => setImgLoaded(true)} style={{ position:'absolute', inset:0,
        width:'100%', height:'100%', objectFit:'cover', objectPosition: focus[bg] || 'center', filter:'brightness(0.9)', opacity: imgLoaded ? 1 : 0,
        transition:'opacity 1s ease', animation: imgLoaded ? 'kenBurns 6000ms ease-out forwards' : 'none' }} />}
      <div aria-hidden="true" style={{ position:'absolute', inset:0, zIndex:5, pointerEvents:'none',
        background: isMobile
          ? 'linear-gradient(to bottom, rgba(14,14,14,0.55) 0%, rgba(14,14,14,0) 16%, rgba(14,14,14,0) 36%, rgba(14,14,14,0.7) 52%, rgba(14,14,14,0.93) 72%, rgba(14,14,14,0.97) 100%)'
          : 'radial-gradient(ellipse 38% 32% at 50% 54%, rgba(14,14,14,0.6) 0%, rgba(14,14,14,0) 100%), linear-gradient(to bottom, rgba(14,14,14,0.6) 0%, rgba(14,14,14,0) 18%, rgba(14,14,14,0) 72%, rgba(14,14,14,0.85) 100%)' }} />
      </div>
    </>
  )

  const info = item && (
    <div key={activeIdx} aria-live="polite" style={{ animation:'projIn 0.9s ease forwards',
      display:'flex', flexDirection:'column', alignItems:'center', gap: isMobile ? '10px' : '14px', textAlign:'center', textShadow: TEXT_SHADOW }}>
      <p style={{ fontSize:'12px', letterSpacing:'4px', color:'var(--ocean)' }}>
        {item.type}{item.draft && <span style={{ marginLeft:'10px', color:'var(--gold)' }}>{t('draftLabel', lang)}</span>}
      </p>
      <h2 style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, lineHeight:1.3,
        fontSize: isMobile ? 'clamp(26px, 7vw, 32px)' : 'clamp(30px, 3.4vw, 54px)', color:'rgba(255,255,255,0.95)',
        maxWidth:'760px', padding:'0 20px' }}>{item.title}</h2>
      <p style={{ fontSize:'14px', letterSpacing:'1.5px', color:'rgba(255,255,255,0.78)' }}>
        {[projectDates(item), item.place].filter(Boolean).join('・')}
      </p>
      <StatusChip p={item} lang={lang} />
      {item.summary && <p style={{ maxWidth:'34em', padding:'0 24px', fontSize: isMobile ? '14px' : '16px', lineHeight:2,
        fontStyle:'italic', color:'rgba(255,255,255,0.8)' }}>{item.summary}</p>}
      <Link to={'/projects/' + item.slug} style={{ marginTop:'6px', padding:'11px 30px', border:'1px solid rgba(255,255,255,0.45)',
        color:'rgba(255,255,255,0.92)', fontSize:'12px', letterSpacing:'3.5px', textDecoration:'none' }}>
        {t('viewProject', lang) + ' →'}
      </Link>
    </div>
  )

  const thumbs = (size, activeSize) => (
    <div style={{ display:'flex', gap:'6px', alignItems:'flex-end' }}>
      {list.map((p, i) => (
        <button key={p.slug} type="button" onClick={() => jump(i)} aria-label={p.title}
          aria-current={i === activeIdx ? 'true' : undefined}
          style={{ width: i === activeIdx ? activeSize : size, height: i === activeIdx ? activeSize : size,
            minWidth:0, minHeight:0, padding:0, overflow:'hidden', flexShrink:0, cursor:'pointer',
            border: i === activeIdx ? '1.5px solid rgba(255,255,255,0.7)' : '1px solid rgba(255,255,255,0.18)',
            opacity: i === activeIdx ? 1 : 0.45, transition:'all 0.38s cubic-bezier(0.22,1,0.36,1)' }}>
          {bgFor(i) ? <img src={bgFor(i)} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            : <span style={{ display:'block', width:'100%', height:'100%', background:'rgba(255,255,255,0.06)' }} />}
        </button>
      ))}
    </div>
  )

  const empty = (
    <p style={{ fontSize:'15px', letterSpacing:'2px', color:'rgba(255,255,255,0.7)' }}>{t('noProjects', lang)}</p>
  )

  if (isMobile) return (
    <main style={{ position:'fixed', inset:0, background:BG, overflow:'hidden' }}
      onTouchStart={swipe.onTouchStart} onTouchEnd={swipe.onTouchEnd}>
      <style>{STYLE}</style>
      <MobileTopBar />
      {background}
      <h1 style={{ position:'absolute', width:'1px', height:'1px', overflow:'hidden', clip:'rect(0 0 0 0)' }}>{t('projects', lang)}</h1>
      <div style={{ position:'absolute', zIndex:20, left:0, right:0, bottom:'calc(62px + env(safe-area-inset-bottom, 0px))',
        display:'flex', flexDirection:'column', alignItems:'center', gap:'14px', padding:'12px 16px 22px' }}>
        {total ? info : empty}
        {total > 1 && <span style={{ fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.6)' }}>{counter}</span>}
        {total > 1 && thumbs('30px', '42px')}
      </div>
      <MobileTabBar />
    </main>
  )

  return (
    <main style={{ position:'fixed', inset:0, background:BG, overflow:'hidden' }}>
      <style>{STYLE}</style>
      {background}
      <SiteNav />
      <h1 style={{ position:'absolute', top:'96px', left:0, right:0, zIndex:20, textAlign:'center',
        fontSize:'13px', fontWeight:400, letterSpacing:'5px', color:'rgba(255,255,255,0.75)' }}>{t('projects', lang)}</h1>
      <div style={{ position:'absolute', inset:0, zIndex:15, display:'flex', alignItems:'center', justifyContent:'center' }}>
        {total ? info : empty}
      </div>
      {total > 1 && <ArrowBtn dir="left" onClick={() => go(-1)} disabled={activeIdx === 0} label={t('prev', lang)} />}
      {total > 1 && <ArrowBtn dir="right" onClick={() => go(1)} disabled={activeIdx === total - 1} label={t('next', lang)} />}
      <div style={{ position:'absolute', bottom:0, left:0, right:0, zIndex:30, display:'flex', flexDirection:'column',
        alignItems:'center', padding:'0 44px 28px', gap:'14px' }}>
        {total > 1 && <span style={{ fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.6)' }}>{counter}</span>}
        {total > 1 && thumbs('38px', '54px')}
        <span style={{ fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.3)' }}>© SIA TATTOOIST</span>
      </div>
    </main>
  )
}
