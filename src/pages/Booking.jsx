import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useWorks } from '../hooks/useSheets'
import { useLang, t } from '../context/LangContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePageTitle } from '../hooks/usePageTitle'
import { MobileTopBar, MobileTabBar } from '../components/MobileNav'
import SiteNav from '../components/SiteNav'
import { LINE_ID, isProdHost } from '../config'
import { infoLinkLive, SERVICES } from '../content/site'
import { TEXT_SHADOW, MOBILE_PHOTO_FRAME } from '../lib/photo'

const BG = '#0e0e0e'
const STYLE = '@keyframes kenBurns{0%{transform:scale(1)}100%{transform:scale(1.065) translate(0,-0.4%)}}'
  + '@keyframes bookIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}'

// 預約：一個畫面，兩條路 — 認領圖（主要）與客製邀請制（私訊）
export default function Booking() {
  const { works } = useWorks()
  const { lang }  = useLang()
  const isMobile  = useIsMobile()
  const [imgLoaded, setImgLoaded] = useState(false)

  usePageTitle(t('booking', lang))

  const pool = (works || []).filter(w => w.image_url).map(w => w.image_url)
  const bg   = pool.length ? pool[pool.length > 1 ? 1 : 0] : ''
  const lineUrl = `https://line.me/R/oaMessage/${LINE_ID}/?${encodeURIComponent(t('customLineMsg', lang))}`

  const rise = (delay) => ({ animation: `bookIn 0.9s ease ${delay}s both` })

  const content = (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center',
      gap: isMobile ? '10px' : '14px', padding: isMobile ? '0 34px' : '0 20px', maxWidth:'620px' }}>
      <p style={{ fontSize: isMobile ? '12px' : '13px', letterSpacing:'5px', textTransform:'uppercase',
        color:'var(--ocean)', ...rise(0.1) }}>
        {t('booking', lang)}
      </p>
      <h1 style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
        fontSize: isMobile ? 'clamp(26px, 7vw, 32px)' : 'clamp(30px, 3.4vw, 54px)',
        color:'rgba(255,255,255,0.94)', lineHeight:1.3, wordBreak:'keep-all', ...rise(0.25) }}>
        {t('bookingTitle', lang)}
      </h1>
      <p style={{ fontSize: isMobile ? '14px' : '16px', lineHeight:2, fontStyle:'italic',
        color:'rgba(255,255,255,0.8)', ...rise(0.4) }}>
        {t('bookingText', lang)}
      </p>
      <Link to="/flash" style={{ display:'inline-block', marginTop:'6px', padding:'12px 34px',
        border:'1px solid rgba(255,255,255,0.45)', color:'rgba(255,255,255,0.9)',
        fontSize:'12px', letterSpacing:'3.5px', textTransform:'uppercase', textDecoration:'none',
        ...rise(0.55) }}>
        {t('exploreFlash', lang) + ' →'}
      </Link>
      <span aria-hidden="true" style={{ display:'block', width:'48px', height:'1px',
        background:'rgba(255,255,255,0.22)', margin: isMobile ? '14px 0 6px' : '22px 0 8px', ...rise(0.7) }} />
      <h2 style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
        fontSize: isMobile ? '20px' : '24px', color:'var(--gold)', ...rise(0.8) }}>
        {t('customTitle', lang)}
      </h2>
      <p style={{ fontSize:'14px', lineHeight:1.9, color:'rgba(255,255,255,0.72)', ...rise(0.9) }}>
        {t('customText', lang)}
      </p>
      <a href={lineUrl} target="_blank" rel="noopener noreferrer"
        style={{ display:'inline-block', padding:'10px 4px', color:'var(--warm)',
          fontSize:'12px', letterSpacing:'3px', textDecoration:'none', ...rise(1.0) }}>
        {t('customCta', lang) + ' →'}
      </a>
      <div style={{ display:'flex', gap:'22px', marginTop: isMobile ? '2px' : '10px', ...rise(1.1) }}>
        {infoLinkLive('booking-notes', isProdHost()) && <Link to="/info/booking-notes" style={{ fontSize:'12px', letterSpacing:'2px',
          color:'rgba(255,255,255,0.6)', padding:'10px 0' }}>{t('bookingNotes', lang)}</Link>}
        {SERVICES && <Link to="/services" style={{ fontSize:'12px', letterSpacing:'2px',
          color:'rgba(255,255,255,0.6)', padding:'10px 0' }}>{t('services', lang)}</Link>}
        <Link to="/faq" style={{ fontSize:'12px', letterSpacing:'2px',
          color:'rgba(255,255,255,0.6)', padding:'10px 0' }}>{t('faq', lang)}</Link>
      </div>
      {SERVICES?.availability && (
        <div style={{ marginTop: isMobile ? '26px' : '34px', ...rise(1.25) }}>
          <span aria-hidden="true" style={{ display:'block', width:'48px', height:'1px', background:'rgba(255,255,255,0.22)', margin:'0 auto 22px' }} />
          <p style={{ fontSize:'11px', letterSpacing:'4px', textTransform:'uppercase', color:'var(--ocean)', marginBottom:'10px' }}>{SERVICES.availability.en}</p>
          <h2 style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize: isMobile ? '19px' : '22px',
            color:'rgba(255,255,255,0.9)', marginBottom:'14px' }}>{SERVICES.availability.title}</h2>
          {SERVICES.availability.text.map((x, i) => (
            <p key={i} style={{ whiteSpace:'pre-line', fontSize:'13.5px', lineHeight:1.95, color:'rgba(255,255,255,0.68)', marginBottom:'12px' }}>{x}</p>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <main style={{ position:'fixed', inset:0, background:BG, overflow:'hidden' }}>
      <style>{STYLE}</style>
      {isMobile && <MobileTopBar />}
      <div style={isMobile ? MOBILE_PHOTO_FRAME : { position:'absolute', inset:0 }}>
      {bg && (
        <img src={bg} alt="" onLoad={() => setImgLoaded(true)}
          style={{ position:'absolute', inset:0, width:'100%', height:'100%',
            objectFit:'cover', objectPosition:'center', filter: isMobile ? 'brightness(0.9)' : 'brightness(0.62)',
            opacity: imgLoaded ? 1 : 0, transition:'opacity 1.2s ease',
            animation: imgLoaded ? 'kenBurns 9000ms ease-out forwards' : 'none' }} />
      )}
      <div aria-hidden="true" style={{ position:'absolute', inset:0, pointerEvents:'none', zIndex:5,
        background: isMobile
          ? 'linear-gradient(to bottom, rgba(14,14,14,0.5) 0%, rgba(14,14,14,0) 14%, rgba(14,14,14,0) 30%, rgba(14,14,14,0.78) 50%, rgba(14,14,14,0.95) 70%, rgba(14,14,14,0.97) 100%)'
          : 'linear-gradient(to right, rgba(14,14,14,0) 8%, rgba(14,14,14,0.6) 34%, rgba(14,14,14,0.6) 66%, rgba(14,14,14,0) 92%), linear-gradient(to bottom, rgba(14,14,14,0.6) 0%, rgba(14,14,14,0) 20%, rgba(14,14,14,0) 75%, rgba(14,14,14,0.85) 100%)' }} />
      </div>
      {!isMobile && <SiteNav />}
      <div style={{ position:'absolute', zIndex:15, left:0, right:0,
        top: isMobile ? 'var(--topbar)' : 0,
        bottom: isMobile ? 'calc(62px + env(safe-area-inset-bottom, 0px))' : 0,
        overflowY:'auto', display:'flex', flexDirection:'column' }}>
        <div style={{ margin: isMobile ? 'auto 0 0' : 'auto', padding: isMobile ? '20px 0 28px' : '110px 0 60px', textShadow: TEXT_SHADOW,
          display:'flex', justifyContent:'center' }}>
          {content}
        </div>
      </div>
      {isMobile && <MobileTabBar />}
    </main>
  )
}
