import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { SERVICES, infoLinkLive } from '../content/site'
import { isProdHost } from '../config'

const LOGO_URL =
  'https://pub-3710d2f605bf433c8902b146670ddf3d.r2.dev/Sia_logo_%E6%96%87%E5%AD%97%EF%BC%88%E7%99%BD%EF%BC%89.png'

const WARM     = '#c8916e'
const DIM      = 'rgba(255,255,255,0.32)'
const ACTIVE   = 'rgba(255,255,255,0.88)'

// ── 頂部 bar：Logo + 語系切換 + 選單 ───────────────
const MENU_MAIN = [
  ['/works', 'works'], ['/flash', 'flash'], ['/projects', 'projects'], ['/journal', 'journal'],
  ['/about', 'about'], ['/faq', 'faq'], ['/booking', 'booking'],
]
const MENU_INFO_ALL = [
  ['/services', 'services'], ['/info/booking-notes', 'bookingNotes'], ['/info/privacy', 'privacy'],
  ['/info/ai-statement', 'aiStatement'], ['/info/accessibility', 'a11y'],
]
// 正式站只列出已公開的頁面
const MENU_INFO = MENU_INFO_ALL.filter(([to]) => to === '/services'
  ? !!SERVICES : infoLinkLive(to.replace('/info/', ''), isProdHost()))

function MobileMenu({ onClose }) {
  const { lang } = useLang()
  const { pathname } = useLocation()
  const closeRef = useRef(null)
  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={t('menu', lang)} style={{
      position:'fixed', inset:0, zIndex:400, background:'rgba(14,14,14,0.97)',
      display:'flex', flexDirection:'column', overflowY:'auto',
      padding:'env(safe-area-inset-top, 0px) 28px calc(36px + env(safe-area-inset-bottom, 0px))',
    }}>
      <div style={{ height:'52px', flex:'none', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:'13px', letterSpacing:'4px', color:'rgba(255,255,255,0.88)', fontFamily:'var(--serif)' }}>SIA TATTOOIST</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t('close', lang)}
          style={{ width:'44px', height:'44px', marginRight:'-10px', display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:'26px', lineHeight:1, color:'rgba(255,255,255,0.85)', cursor:'pointer' }}>×</button>
      </div>
      <nav aria-label="Main" style={{ marginTop:'26px', display:'flex', flexDirection:'column' }}>
        {MENU_MAIN.map(([to, key]) => {
          const active = pathname === to || pathname.startsWith(to + '/')
          return (
            <Link key={to} to={to} onClick={onClose} aria-current={active ? 'page' : undefined}
              style={{ padding:'11px 0', fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
                fontSize:'27px', lineHeight:1.4, textDecoration:'none',
                color: key === 'booking' ? WARM : active ? '#fff' : 'rgba(255,255,255,0.78)' }}>
              {t(key, lang)}
            </Link>
          )
        })}
      </nav>
      <div style={{ marginTop:'30px', paddingTop:'20px', borderTop:'1px solid rgba(255,255,255,0.12)',
        display:'flex', flexWrap:'wrap', gap:'0 22px' }}>
        {MENU_INFO.map(([to, key]) => (
          <Link key={to} to={to} onClick={onClose} style={{ padding:'10px 0', fontSize:'13px', letterSpacing:'1.5px',
            color:'rgba(255,255,255,0.66)', textDecoration:'none' }}>{t(key, lang)}</Link>
        ))}
      </div>
    </div>
  )
}

export function MobileTopBar() {
  const { lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const close = useCallback(() => { setOpen(false); setTimeout(() => btnRef.current?.focus(), 0) }, [])

  return (
    <>
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        height: 'var(--topbar)', boxSizing: 'border-box',
        background: '#0e0e0e',
        boxShadow: '0 -12px 0 #0e0e0e',
        borderBottom: '0.5px solid rgba(255,255,255,0.07)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: 'env(safe-area-inset-top, 0px) 8px 0 18px',
        zIndex: 200,
      }}>
        <Link to="/" style={{ display:'flex', alignItems:'center', textDecoration:'none' }}>
          <span style={{
            fontSize: '13px', letterSpacing: '4px',
            color: 'rgba(255,255,255,0.88)', fontFamily: 'var(--serif)',
            fontWeight: 300,
          }}>SIA TATTOOIST</span>
        </Link>

        <div style={{ display:'flex', gap:'4px', alignItems:'center' }}>
          {[['zh','中','中文'],['en','EN','English'],['ko','한','한국어']].map(([l, label, full]) => (
            <button
              key={l} type="button" onClick={() => setLang(l)}
              aria-label={full} aria-pressed={lang === l}
              style={{
                fontSize: '11px', letterSpacing: '1.5px', cursor: 'pointer',
                color: lang === l ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.45)',
                transition: 'color 0.2s',
                padding: '6px 6px', minWidth: '32px', minHeight: '40px',
              }}
            >{label}</button>
          ))}
          <button ref={btnRef} type="button" onClick={() => setOpen(true)}
            aria-label={t('menu', lang)} aria-expanded={open} aria-controls="mobile-menu"
            style={{ width:'44px', height:'44px', display:'flex', flexDirection:'column', alignItems:'center',
              justifyContent:'center', gap:'5px', cursor:'pointer', marginLeft:'2px' }}>
            <span aria-hidden="true" style={{ width:'18px', height:'1px', background:'rgba(255,255,255,0.85)' }} />
            <span aria-hidden="true" style={{ width:'18px', height:'1px', background:'rgba(255,255,255,0.85)' }} />
            <span aria-hidden="true" style={{ width:'18px', height:'1px', background:'rgba(255,255,255,0.85)' }} />
          </button>
        </div>
      </div>
      <MobileWorkSwitch />
      {open && <MobileMenu onClose={close} />}
    </>
  )
}

// ── 底部 Tab Bar ──────────────────────────────────
// 作品、認領圖、計畫合併成一格「作品」，進去後上方可以切換
const WORK_PATHS = ['/works', '/flash', '/projects']

export function MobileTabBar() {
  const { pathname } = useLocation()
  const { lang } = useLang()
  const tabs = [
    { to: '/works',   key: 'works',   active: WORK_PATHS.some(p => pathname.startsWith(p)) },
    { to: '/journal', key: 'journal', active: pathname.startsWith('/journal') },
    { to: '/about',   key: 'about',   active: pathname.startsWith('/about') },
    { to: '/faq',     key: 'faq',     active: pathname.startsWith('/faq') },
  ]
  const isBooking = ['/booking', '/info', '/services'].some(x => pathname.startsWith(x))

  const tabStyle = {
    flex: 1,
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    gap: '5px',
    textDecoration: 'none',
    paddingBottom: 'env(safe-area-inset-bottom, 0px)',
    position: 'relative',
  }
  const labelStyle = (active) => ({
    fontSize: '10px',
    letterSpacing: '2.5px',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    color: active ? ACTIVE : DIM,
    fontFamily: active ? 'var(--serif)' : 'inherit',
    fontStyle: active ? 'italic' : 'normal',
    fontWeight: active ? 300 : 400,
    transition: 'color 0.25s, font-style 0.25s',
  })
  const dot = (
    <div style={{ width:'3px', height:'3px', borderRadius:'50%',
      background:'rgba(255,255,255,0.55)', position:'absolute',
      bottom:'calc(env(safe-area-inset-bottom, 0px) + 8px)' }} />
  )

  return (
    <nav aria-label="Main" style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      height: 'calc(62px + env(safe-area-inset-bottom, 0px))',
      background: '#0e0e0e',
      boxShadow: '0 120px 0 #0e0e0e',
      borderTop: '0.5px solid rgba(255,255,255,0.07)',
      display: 'flex',
      zIndex: 200,
    }}>
      {tabs.map(tab => (
        <Link key={tab.to} to={tab.to} style={tabStyle} aria-current={tab.active ? 'page' : undefined}>
          <span style={labelStyle(tab.active)}>{t(tab.key, lang)}</span>
          {tab.active && dot}
        </Link>
      ))}
      <Link to="/booking" style={tabStyle} aria-current={isBooking ? 'page' : undefined}>
        <span style={{
          fontSize:'10px', letterSpacing:'2.5px', textTransform:'uppercase',
          color: WARM, fontFamily: isBooking ? 'var(--serif)' : 'inherit',
          fontStyle: isBooking ? 'italic' : 'normal', whiteSpace:'nowrap',
        }}>{t('booking', lang)}</span>
      </Link>
    </nav>
  )
}

// ── 作品分頁上方的切換：作品・認領圖・計畫 ──────────
// 一條細線上的一顆星點，標示現在在哪一頁；換頁時星點沿著細線滑過去
let lastWorkIdx = null
const WORK_TABS = [['/works', 'works'], ['/flash', 'flash'], ['/projects', 'projects']]
const SWITCH_STYLE = `
@keyframes starBreath { 0%,100% { opacity:.75; transform:translate(-50%,50%) scale(1) } 50% { opacity:1; transform:translate(-50%,50%) scale(1.35) } }
.work-switch a:focus-visible { outline:1px solid rgba(255,255,255,.7); outline-offset:2px }
`

export function MobileWorkSwitch() {
  const { pathname } = useLocation()
  const { lang } = useLang()
  const idx = WORK_TABS.findIndex(([to]) => to === pathname)
  const [pos, setPos] = useState(lastWorkIdx ?? idx)
  useEffect(() => {
    if (idx < 0) return
    const r = requestAnimationFrame(() => setPos(idx))
    lastWorkIdx = idx
    return () => cancelAnimationFrame(r)
  }, [idx])
  if (idx < 0) return null
  return (
    <nav aria-label={t('works', lang)} className="work-switch" style={{
      position:'fixed', top:'var(--topbar)', left:0, right:0, zIndex:150, height:'64px',
      display:'flex', justifyContent:'center', alignItems:'flex-start', pointerEvents:'none',
      background:'linear-gradient(to bottom, rgba(14,14,14,0.78), rgba(14,14,14,0))',
    }}>
      <style>{SWITCH_STYLE}</style>
      <div style={{ position:'relative', width:'280px', display:'flex', pointerEvents:'auto' }}>
        {WORK_TABS.map(([to, key], i) => {
          const active = i === idx
          return (
            <Link key={to} to={to} aria-current={active ? 'page' : undefined} style={{
              flex:1, textAlign:'center', padding:'12px 0 20px', textDecoration:'none', whiteSpace:'nowrap',
              letterSpacing:'3px', textShadow:'0 1px 10px rgba(0,0,0,0.7)',
              fontSize: active ? '16px' : '14px',
              fontFamily: active ? 'var(--serif)' : 'inherit', fontStyle: active ? 'italic' : 'normal',
              color: active ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.62)',
              transition:'color 0.5s, font-size 0.5s',
            }}>{t(key, lang)}</Link>
          )
        })}
        <div aria-hidden="true" style={{ position:'absolute', left:'4%', right:'4%', bottom:'9px', height:'1px',
          background:'linear-gradient(to right, transparent, rgba(255,255,255,0.32) 18%, rgba(255,255,255,0.32) 82%, transparent)' }} />
        <div aria-hidden="true" style={{ position:'absolute', bottom:'9px', width:'5px', height:'5px', borderRadius:'50%',
          left: ((pos + 0.5) / WORK_TABS.length * 100) + '%',
          background:'#fff', boxShadow:'0 0 6px 1px rgba(255,255,255,0.9), 0 0 16px 4px rgba(200,145,110,0.55)',
          transform:'translate(-50%,50%)', transition:'left 0.8s cubic-bezier(.22,.61,.36,1)',
          animation:'starBreath 3.2s ease-in-out infinite' }} />
      </div>
    </nav>
  )
}
