import { Link } from 'react-router-dom'
import { useWorks, useFlash } from '../hooks/useSheets'
import { useLang, t } from '../context/LangContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePageTitle } from '../hooks/usePageTitle'
import AtmosPage from '../components/AtmosPage'
import { Reveal } from '../components/Atmosphere'
import SiteFooter from '../components/SiteFooter'
import { LINE_ID, isProdHost } from '../config'
import { infoLinkLive, SERVICES, FOOTER, INFO_PAGES } from '../content/site'
import { focusMap, UI_FONT } from '../lib/photo'

// 預約：入口頁。每條路一張卡片（圖在上、字在下，不疊在作品上），
// 點進去是各自的服務與流程；下面是工作城市與須知。
const WARM = '#c8916e'
const STYLE = `
.bk-card { transition: border-color .4s ease, background .4s ease }
.bk-card img { transition: transform 1.4s cubic-bezier(.22,.61,.36,1) }
.bk-card:hover { border-color: rgba(255,255,255,.32) !important; background: rgba(255,255,255,.035) !important }
.bk-card:hover img { transform: scale(1.04) }
.bk-card:focus-visible { outline: 1px solid rgba(255,255,255,.8); outline-offset: 3px }
`
const serif = (size, extra = {}) => ({ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize:size, ...extra })
const eyebrow = { fontSize:'12px', letterSpacing:'4.5px', textTransform:'uppercase', color:'var(--ocean)' }

function MiniLifeKV({ title }) {
  const [, a, b] = title.match(/^(.{2})(.{2})/) || [null, title, '']
  const corner = (v, h) => ({ position:'absolute', width:'16px', height:'16px', [v]:'12px', [h]:'12px',
    [v === 'top' ? 'borderTop' : 'borderBottom']:'1px solid rgba(255,255,255,0.6)',
    [h === 'left' ? 'borderLeft' : 'borderRight']:'1px solid rgba(255,255,255,0.6)' })
  return (
    <div aria-hidden="true" style={{ position:'absolute', inset:0,
      background:'radial-gradient(circle at 50% 50%, rgba(200,145,110,0.3) 0%, rgba(200,145,110,0) 50%), radial-gradient(ellipse at 50% 45%, #1d1a17 0%, #0a0a0a 75%)' }}>
      {[['top','left'],['top','right'],['bottom','left'],['bottom','right']].map(([v, h]) => <span key={v + h} style={corner(v, h)} />)}
      <span style={{ position:'absolute', left:'50%', top:'50%', height:'72%', aspectRatio:'1', transform:'translate(-50%,-50%)',
        borderRadius:'50%', border:'1px solid rgba(255,255,255,0.16)' }} />
      <p style={{ position:'absolute', left:0, right:0, top:'50%', transform:'translateY(-50%)', textAlign:'center',
        ...serif('40px', { color:'#fff', lineHeight:1.05, letterSpacing:'8px' }) }}>{a}<br />{b}</p>
    </div>
  )
}

function PathCard({ p, m, i }) {
  const inner = (
    <>
      <div style={{ position:'relative', overflow:'hidden', aspectRatio: m ? '16 / 9' : '4 / 5', background:'#111' }}>
        {p.kv ? <MiniLifeKV title={p.title} />
          : p.img && <img src={p.img} alt="" loading="lazy" style={{ width:'100%', height:'100%', objectFit:'cover',
              objectPosition: p.pos || 'center', display:'block', filter:'brightness(0.92)' }} />}
        <div aria-hidden="true" style={{ position:'absolute', left:0, right:0, bottom:0, height:'40%',
          background:'linear-gradient(to bottom, rgba(14,14,14,0), rgba(14,14,14,0.85))' }} />
        <p style={{ position:'absolute', left:'18px', bottom:'12px', fontSize:'11px', letterSpacing:'3px', color:'rgba(255,255,255,0.8)' }}>
          {String(i + 1).padStart(2, '0')}</p>
      </div>
      <div style={{ flex:1, display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:'14px',
        padding: m ? '16px 18px 18px' : '18px 20px 22px', textAlign:'left' }}>
        <div>
          <p style={{ ...eyebrow, fontSize:'11px', letterSpacing:'3.5px', marginBottom:'8px' }}>{p.en}</p>
          <h2 style={serif(m ? '22px' : '23px', { color:'rgba(255,255,255,0.95)', lineHeight:1.4 })}>{p.title}</h2>
          {p.tag && <p style={{ display:'inline-block', marginTop:'8px', fontSize:'11px', letterSpacing:'2px', color:'var(--gold)',
            border:'1px solid rgba(205,180,142,0.5)', padding:'2px 10px' }}>{p.tag}</p>}
          {p.line && <p style={{ marginTop:'10px', fontSize:'14px', lineHeight:1.8, color:'rgba(255,255,255,0.72)' }}>{p.line}</p>}
        </div>
        <span aria-hidden="true" style={{ flex:'none', fontSize:'18px', color: WARM, paddingBottom:'2px' }}>→</span>
      </div>
    </>
  )
  const style = { display:'flex', flexDirection:'column', height:'100%', textDecoration:'none', border:'1px solid rgba(255,255,255,0.14)', background:'rgba(255,255,255,0.02)' }
  return p.to
    ? <Link to={p.to} className="bk-card" style={style}>{inner}</Link>
    : <a href={p.href} target="_blank" rel="noopener noreferrer" className="bk-card" style={style}>{inner}</a>
}

export default function Booking() {
  const { works } = useWorks()
  const { flash } = useFlash()
  const { lang }  = useLang()
  const m = useIsMobile()
  usePageTitle(t('booking', lang))

  const focus = { ...focusMap(works), ...focusMap(flash) }
  const flashImg = (flash || []).find(f => f.image_url)?.image_url || ''
  const workImgs = (works || []).filter(w => w.image_url).map(w => w.image_url)
  const customImg = workImgs[Math.min(4, workImgs.length - 1)] || ''
  const lineUrl = `https://line.me/R/oaMessage/${LINE_ID}/?${encodeURIComponent(t('customLineMsg', lang))}`
  const item = (k) => SERVICES?.items.find(i => i.key === k)
  const firstLine = (x) => (x?.lead || '').split('\n')[0]

  // 有服務與流程（預覽）時三條路；正式站還沒公開時，先是認領圖與客製兩條
  const paths = SERVICES ? [
    item('life') && { key:'life', to:'/services/life', kv:true, en: item('life').en, title: item('life').title, line: item('life').tagline },
    item('flash') && { key:'flash', to:'/services/flash', img: flashImg, pos: focus[flashImg], en: item('flash').en, title: item('flash').title, line: firstLine(item('flash')) },
    item('custom') && { key:'custom', to:'/services/custom', img: customImg, pos: focus[customImg], en: item('custom').en, title: item('custom').title, tag: item('custom').tag, line: firstLine(item('custom')) },
  ].filter(Boolean) : [
    { key:'flash', to:'/flash', img: flashImg, pos: focus[flashImg], en:'Available Flash', title: t('flash', lang), line: t('bookingText', lang) },
    { key:'custom', href: lineUrl, img: customImg, pos: focus[customImg], en:'Custom Design', title: t('customTitle', lang), line: t('customText', lang) },
  ]
  const avail = SERVICES?.availability
  const notesLive = infoLinkLive('booking-notes', isProdHost())
  const notes = notesLive ? INFO_PAGES.find(p => p.slug === 'booking-notes') : null
  const link = { fontSize:'12px', letterSpacing:'2.5px', color:'rgba(255,255,255,0.7)', padding:'12px 2px', textDecoration:'none' }

  return (
    <AtmosPage width={m ? 560 : 980}>
      <style>{STYLE}</style>
      <Reveal delay={150} as="p" style={{ ...eyebrow, marginBottom:'12px' }}>Booking</Reveal>
      <Reveal delay={300} as="h1" style={serif('clamp(28px, 3vw, 42px)', { lineHeight:1.35, color:'rgba(255,255,255,0.95)', marginBottom:'16px' })}>
        {SERVICES ? SERVICES.waysTitle : t('bookingTitle', lang)}
      </Reveal>
      {SERVICES && SERVICES.items.length >= 3 ? (
        <Reveal delay={450} as="p" style={{ whiteSpace:'pre-line', fontSize: m ? '15px' : '16px', lineHeight:2,
          color:'rgba(255,255,255,0.75)', marginBottom: m ? '34px' : '48px' }}>{SERVICES.waysIntro}</Reveal>
      ) : <div style={{ height: m ? '18px' : '30px' }} />}

      <div style={{ display:'grid', gridTemplateColumns: m ? '1fr' : `repeat(${paths.length}, 1fr)`, gap: m ? '16px' : '20px' }}>
        {paths.map((p, i) => <Reveal key={p.key} delay={550 + i * 120} style={{ height:'100%' }}><PathCard p={p} m={m} i={i} /></Reveal>)}
      </div>

      {/* 預約前須知：選好路之後、行動之前要先知道的事 */}
      {notes?.keyPoints && (
        <Reveal style={{ marginTop: m ? '44px' : '64px', textAlign:'left', border:'1px solid rgba(200,145,110,0.45)',
          background:'rgba(200,145,110,0.05)', padding: m ? '24px 20px 14px' : '30px 34px 18px' }}>
          <p style={{ ...eyebrow, color: WARM, marginBottom:'8px' }}>{notes.en}</p>
          <h2 style={serif(m ? '23px' : '26px', { color:'rgba(255,255,255,0.95)', marginBottom:'16px' })}>{t('bookingNotes', lang)}</h2>
          <ul style={{ listStyle:'none', padding:0, margin:0 }}>
            {notes.keyPoints.map((k, i) => (
              <li key={i}>
                <Link to={'/info/booking-notes?s=' + k.s} style={{ position:'relative', display:'flex', justifyContent:'space-between', gap:'12px',
                  padding:'13px 0 13px 18px', textDecoration:'none', fontFamily: UI_FONT, fontSize: m ? '14.5px' : '15px', lineHeight:1.8,
                  color:'rgba(255,255,255,0.86)', borderTop: i ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                  <span aria-hidden="true" style={{ position:'absolute', left:0, top:'24px', width:'5px', height:'5px', borderRadius:'50%',
                    background: WARM, boxShadow:'0 0 6px 1px rgba(200,145,110,0.6)' }} />
                  <span>{k.text}</span>
                  <span aria-hidden="true" style={{ flex:'none', color:'rgba(255,255,255,0.35)' }}>›</span>
                </Link>
              </li>
            ))}
          </ul>
          <div style={{ textAlign:'center', marginTop:'12px' }}>
            <Link to="/info/booking-notes" style={{ display:'inline-block', padding:'12px 4px', fontSize:'12px', letterSpacing:'3px',
              color: WARM, borderBottom:`1px solid ${WARM}` }}>{t('readNotes', lang) + ' →'}</Link>
          </div>
        </Reveal>
      )}

      {/* 工作城市 */}
      <Reveal style={{ marginTop: m ? '56px' : '80px' }}>
        <p style={{ ...eyebrow, marginBottom:'12px' }}>{avail ? avail.en : 'Cities'}</p>
        {avail && <h2 style={serif(m ? '22px' : '26px', { color:'rgba(255,255,255,0.94)', marginBottom:'18px' })}>{avail.title}</h2>}
        <div style={{ display:'flex', justifyContent:'center', flexWrap:'wrap', gap:'10px', marginBottom:'20px' }}>
          {FOOTER.cities.map(c => (
            <span key={c} style={{ padding:'7px 16px', border:'1px solid rgba(255,255,255,0.22)', fontSize:'14px',
              letterSpacing:'3px', color:'rgba(255,255,255,0.85)' }}>{c}</span>
          ))}
        </div>
        {avail && avail.text.slice(0, 2).map((x, i) => (
          <p key={i} style={{ whiteSpace:'pre-line', fontSize:'14px', lineHeight:1.95, color:'rgba(255,255,255,0.68)', marginBottom:'12px' }}>{x}</p>
        ))}
      </Reveal>

      <Reveal style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'4px 26px', marginTop:'18px' }}>
        {notesLive && !notes?.keyPoints && <Link to="/info/booking-notes" style={link}>{t('bookingNotes', lang)}</Link>}
        <Link to="/faq" style={link}>{t('faq', lang)}</Link>
        <a href={`https://line.me/R/ti/p/${LINE_ID}`} target="_blank" rel="noopener noreferrer" style={{ ...link, color: WARM }}>
          {'LINE ' + LINE_ID + ' →'}</a>
      </Reveal>
      <SiteFooter />
    </AtmosPage>
  )
}
