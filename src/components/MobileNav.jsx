import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'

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
const MENU_INFO = [
  ['/info/booking-notes', 'bookingNotes'], ['/info/privacy', 'privacy'],
  ['/info/ai-statement', 'aiStatement'], ['/info/accessibility', 'a11y'],
]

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
      padding:'0 28px calc(36px + env(safe-area-inset-bottom, 0px))',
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
        height: '52px',
        background: 'rgba(14,14,14,0.96)',
        borderBottom: '0.5px solid rgba(255,255,255,0.07)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 8px 0 18px',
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
      {open && <MobileMenu onClose={close} />}
    </>
  )
}

// ── 底部 Tab Bar ──────────────────────────────────
export function MobileTabBar() {
  const { pathname } = useLocation()
  const { lang } = useLang()
  const isWorks = pathname.startsWith('/works')
  const isFlash = pathname.startsWith('/flash')
  const isAbout = pathname.startsWith('/about')
  const isJournal = pathname.startsWith('/journal') || pathname.startsWith('/info')
  const isBooking = pathname.startsWith('/booking')

  const tabStyle = (active) => ({
    flex: 1,
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    gap: '5px',
    textDecoration: 'none',
    paddingBottom: 'env(safe-area-inset-bottom, 0px)',
    position: 'relative',
  })

  const labelStyle = (active) => ({
    fontSize: '10px',
    letterSpacing: '2.5px',
    textTransform: 'uppercase',
    color: active ? ACTIVE : DIM,
    fontFamily: active ? 'var(--serif)' : 'inherit',
    fontStyle: active ? 'italic' : 'normal',
    fontWeight: active ? 300 : 400,
    transition: 'color 0.25s, font-style 0.25s',
  })

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      height: 'calc(62px + env(safe-area-inset-bottom, 0px))',
      background: 'rgba(10,10,10,0.88)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderTop: '0.5px solid rgba(255,255,255,0.07)',
      display: 'flex',
      zIndex: 200,
    }}>
      <Link to="/works" style={tabStyle(isWorks)}>
        <span style={labelStyle(isWorks)}>{t('works', lang)}</span>
        {isWorks && (
          <div style={{ width:'3px', height:'3px', borderRadius:'50%',
            background:'rgba(255,255,255,0.55)', position:'absolute',
            bottom:'calc(env(safe-area-inset-bottom, 0px) + 8px)' }} />
        )}
      </Link>

      <Link to="/flash" style={tabStyle(isFlash)}>
        <span style={labelStyle(isFlash)}>{t('flash', lang)}</span>
        {isFlash && (
          <div style={{ width:'3px', height:'3px', borderRadius:'50%',
            background:'rgba(255,255,255,0.55)', position:'absolute',
            bottom:'calc(env(safe-area-inset-bottom, 0px) + 8px)' }} />
        )}
      </Link>

      <Link to="/about" style={tabStyle(isAbout)}>
        <span style={labelStyle(isAbout)}>{t('about', lang)}</span>
        {isAbout && (
          <div style={{ width:'3px', height:'3px', borderRadius:'50%',
            background:'rgba(255,255,255,0.55)', position:'absolute',
            bottom:'calc(env(safe-area-inset-bottom, 0px) + 8px)' }} />
        )}
      </Link>

      <Link to="/journal" style={tabStyle(isJournal)}>
        <span style={labelStyle(isJournal)}>{t('journal', lang)}</span>
        {isJournal && (
          <div style={{ width:'3px', height:'3px', borderRadius:'50%',
            background:'rgba(255,255,255,0.55)', position:'absolute',
            bottom:'calc(env(safe-area-inset-bottom, 0px) + 8px)' }} />
        )}
      </Link>

      <Link to="/booking" style={tabStyle(isBooking)}>
        <span style={{
          fontSize:'10px', letterSpacing:'2.5px', textTransform:'uppercase',
          color: WARM, fontFamily: isBooking ? 'var(--serif)' : 'inherit',
          fontStyle: isBooking ? 'italic' : 'normal', whiteSpace:'nowrap',
        }}>{t('booking', lang)}</span>
      </Link>
    </div>
  )
}
