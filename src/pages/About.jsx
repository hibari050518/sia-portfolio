import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWorks } from '../hooks/useSheets'
import { useLang, t } from '../context/LangContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { useTouchSwipe } from '../hooks/useTouchSwipe'
import { usePageTitle } from '../hooks/usePageTitle'
import { MobileTopBar, MobileTabBar } from '../components/MobileNav'
import SiteNav from '../components/SiteNav'
import { PRINCIPLES, tx } from '../content/site'

const BG = '#111'
const KB_STYLE = '@keyframes kenBurns{0%{transform:scale(1)}100%{transform:scale(1.065) translate(0,-0.4%)}}'
  + '@keyframes aboutIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}'

function ArrowBtn({ dir, onClick, disabled, label }) {
  const [hov, setHov] = useState(false)
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        position:'absolute', top:'50%', transform:'translateY(-50%)',
        [dir === 'left' ? 'left' : 'right']: '24px',
        zIndex:20, cursor: disabled ? 'default' : 'pointer',
        padding:'16px 12px',
        opacity: disabled ? 0.08 : hov ? 0.9 : 0.38,
        transition:'opacity 0.25s',
      }}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        {dir === 'left'
          ? <path d="M20 4 L8 16 L20 28" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          : <path d="M12 4 L24 16 L12 28" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        }
      </svg>
    </button>
  )
}

// 關於：我怎麼刺青 — 四個原則，用和作品系列一樣的滿版輪播呈現
export default function About() {
  const { works } = useWorks()
  const { lang }  = useLang()
  const navigate  = useNavigate()
  const isMobile  = useIsMobile()
  const [activeIdx, setActiveIdx] = useState(0)
  const [imgLoaded, setImgLoaded] = useState(false)
  const prevImgRef = useRef(null)

  usePageTitle(t('howITattoo', lang))

  const total = PRINCIPLES.length
  const item  = PRINCIPLES[activeIdx]

  // 背景用作品照片，每個原則配一張
  const pool = (works || []).filter(w => w.image_url).map(w => w.image_url)
  const bgFor = (i) => (pool.length ? pool[(i * 2) % pool.length] : '')
  const bg = bgFor(activeIdx)

  const jump = (i) => {
    if (i === activeIdx) return
    prevImgRef.current = bg
    setImgLoaded(false)
    setActiveIdx(i)
  }
  const go = (delta) => jump(Math.max(0, Math.min(total - 1, activeIdx + delta)))

  const swipe = useTouchSwipe(() => go(1), () => go(-1))

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft')  go(-1)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [activeIdx, pool.length])

  const counter = String(activeIdx + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0')
  const isLast  = activeIdx === total - 1

  const background = (brightness) => (
    <>
      {prevImgRef.current && (
        <img src={prevImgRef.current} alt=""
          style={{ position:'absolute', inset:0, width:'100%', height:'100%',
            objectFit:'cover', objectPosition:'center', filter:`brightness(${brightness})` }} />
      )}
      {bg && (
        <img key={activeIdx} src={bg} alt=""
          onLoad={() => setImgLoaded(true)}
          style={{ position:'absolute', inset:0, width:'100%', height:'100%',
            objectFit:'cover', objectPosition:'center', filter:`brightness(${brightness})`,
            opacity: imgLoaded ? 1 : 0, transition:'opacity 1s ease',
            animation: imgLoaded ? 'kenBurns 6000ms ease-out forwards' : 'none' }} />
      )}
    </>
  )

  const thumbs = (size, activeSize, vertical) => (
    <div style={{ display:'flex', flexDirection: vertical ? 'column' : 'row',
      gap:'6px', alignItems: vertical ? 'center' : 'flex-end' }}>
      {PRINCIPLES.map((p, i) => {
        const isActive = i === activeIdx
        const src = bgFor(i)
        return (
          <button key={p.id} type="button" onClick={() => jump(i)}
            aria-label={String(i + 1).padStart(2, '0') + ' ' + tx(p.title, lang)}
            aria-current={isActive ? 'true' : undefined}
            style={{
              width: isActive ? activeSize : size, height: isActive ? activeSize : size,
              minWidth:0, minHeight:0, padding:0,
              overflow:'hidden', flexShrink:0, cursor:'pointer',
              border: isActive ? '1.5px solid rgba(255,255,255,0.70)' : '1px solid rgba(255,255,255,0.18)',
              opacity: isActive ? 1 : 0.45,
              transition:'all 0.38s cubic-bezier(0.22,1,0.36,1)',
            }}>
            {src
              ? <img src={src} alt="" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top' }} />
              : <span style={{ display:'block', width:'100%', height:'100%', background:'rgba(255,255,255,0.06)' }} />
            }
          </button>
        )
      })}
    </div>
  )

  if (isMobile) return (
    <main style={{ position:'fixed', inset:0, background:BG, overflow:'hidden' }}
      onTouchStart={swipe.onTouchStart} onTouchEnd={swipe.onTouchEnd}>
      <style>{KB_STYLE}</style>
      <MobileTopBar />
      {background(0.5)}
      <div aria-hidden="true" style={{ position:'absolute', inset:0, pointerEvents:'none', zIndex:5,
        background:'linear-gradient(to bottom, rgba(17,17,17,0.60) 0%, rgba(17,17,17,0) 22%, rgba(17,17,17,0) 38%, rgba(17,17,17,0.85) 68%, rgba(17,17,17,0.97) 100%)' }} />
      <div style={{ position:'absolute', right:'14px', top:'calc(52px + 20px)',
        bottom:'calc(62px + env(safe-area-inset-bottom, 0px) + 190px)', zIndex:20,
        display:'flex', flexDirection:'column', justifyContent:'center' }}>
        {thumbs('28px', '40px', true)}
      </div>
      <div style={{
        position:'absolute', zIndex:20,
        bottom:'calc(62px + env(safe-area-inset-bottom, 0px))', left:0, right:0,
        display:'flex', flexDirection:'column', alignItems:'center',
        gap:'8px', padding:'12px 40px 20px', textAlign:'center',
      }}>
        <h1 style={{ fontSize:'12px', fontWeight:400, letterSpacing:'4px', color:'var(--ocean)' }}>
          {t('howITattoo', lang)}
        </h1>
        <span style={{ fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.6)' }}>{counter}</span>
        <div key={activeIdx} aria-live="polite" style={{ animation:'aboutIn 0.9s ease forwards',
          display:'flex', flexDirection:'column', alignItems:'center', gap:'10px' }}>
          <h2 style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
            fontSize:'clamp(22px, 6vw, 28px)', color:'rgba(255,255,255,0.94)', lineHeight:1.35,
            wordBreak:'keep-all' }}>
            {tx(item.title, lang)}
          </h2>
          <p style={{ fontSize:'14px', lineHeight:1.9, color:'rgba(255,255,255,0.78)',
            fontStyle:'italic', letterSpacing:'0.3px', padding:'0 4px' }}>
            {tx(item.text, lang)}
          </p>
        </div>
        <div style={{ display:'flex', gap:'10px', marginTop:'6px' }}>
          <button type="button" onClick={() => go(-1)} disabled={activeIdx === 0}
            aria-label={t('prev', lang)}
            style={{ border:'1px solid rgba(255,255,255,0.28)', color:'rgba(255,255,255,0.8)',
              fontSize:'12px', letterSpacing:'3px', padding:'8px 18px',
              opacity: activeIdx === 0 ? 0.3 : 1 }}>←</button>
          {isLast
            ? <button type="button" onClick={() => navigate('/booking')}
                style={{ border:'1px solid var(--warm)', color:'var(--warm)',
                  fontSize:'12px', letterSpacing:'3px', padding:'8px 22px' }}>
                {t('booking', lang) + ' →'}
              </button>
            : <button type="button" onClick={() => go(1)} aria-label={t('next', lang)}
                style={{ border:'1px solid rgba(255,255,255,0.28)', color:'rgba(255,255,255,0.8)',
                  fontSize:'12px', letterSpacing:'3px', padding:'8px 18px' }}>→</button>
          }
        </div>
      </div>
      <MobileTabBar />
    </main>
  )

  return (
    <main style={{ position:'fixed', inset:0, background:BG, overflow:'hidden' }}>
      <style>{KB_STYLE}</style>
      {background(0.5)}
      <div aria-hidden="true" style={{ position:'absolute', inset:0, pointerEvents:'none', zIndex:5,
        background:'linear-gradient(to bottom, rgba(17,17,17,0.65) 0%, rgba(17,17,17,0.15) 22%, rgba(17,17,17,0.15) 48%, rgba(17,17,17,0.72) 80%, rgba(17,17,17,0.94) 100%)' }} />
      <SiteNav />
      <div style={{ position:'absolute', inset:0, zIndex:15,
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        textAlign:'center', pointerEvents:'none' }}>
        <h1 style={{ fontSize:'13px', fontWeight:400, letterSpacing:'5px', textTransform:'uppercase',
          color:'var(--ocean)', marginBottom:'22px' }}>
          {t('howITattoo', lang)}
        </h1>
        <div key={activeIdx} aria-live="polite" style={{ animation:'aboutIn 0.9s ease forwards',
          display:'flex', flexDirection:'column', alignItems:'center' }}>
          <h2 style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
            fontSize:'clamp(28px, 3.4vw, 56px)', color:'rgba(255,255,255,0.94)',
            lineHeight:1.25, marginBottom:'22px', wordBreak:'keep-all',
            maxWidth:'760px', padding:'0 20px' }}>
            {tx(item.title, lang)}
          </h2>
          <p style={{ fontSize:'16px', lineHeight:2, color:'rgba(255,255,255,0.8)',
            fontStyle:'italic', maxWidth:'540px', letterSpacing:'0.4px',
            marginBottom:'30px', padding:'0 20px' }}>
            {tx(item.text, lang)}
          </p>
        </div>
        {isLast && (
          <button type="button" onClick={() => navigate('/booking')}
            style={{ pointerEvents:'auto', border:'1px solid var(--warm)', color:'var(--warm)',
              fontSize:'12px', letterSpacing:'3.5px', textTransform:'uppercase',
              padding:'10px 26px', cursor:'pointer' }}>
            {t('booking', lang) + ' →'}
          </button>
        )}
      </div>
      <ArrowBtn dir="left"  onClick={() => go(-1)} disabled={activeIdx === 0} label={t('prev', lang)} />
      <ArrowBtn dir="right" onClick={() => go(1)}  disabled={isLast}          label={t('next', lang)} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, zIndex:30,
        display:'flex', flexDirection:'column', alignItems:'center', padding:'0 44px 28px' }}>
        <span style={{ fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.6)', marginBottom:'16px' }}>
          {counter}
        </span>
        <div style={{ marginBottom:'16px' }}>{thumbs('38px', '54px', false)}</div>
        <span style={{ fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.3)' }}>
          © SIA TATTOOIST
        </span>
      </div>
    </main>
  )
}
