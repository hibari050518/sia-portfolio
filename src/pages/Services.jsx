import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePageMeta } from '../hooks/usePageTitle'
import { useWorks, useFlash } from '../hooks/useSheets'
import AtmosPage from '../components/AtmosPage'
import { Reveal, ContentBlocks } from '../components/Atmosphere'
import SiteFooter from '../components/SiteFooter'
import { SERVICES as S } from '../content/site'
import { LINE_ID } from '../config'
import { focusMap, UI_FONT } from '../lib/photo'

// 服務與流程：三個服務各自一頁（/services/life、/services/flash、/services/custom）。
// 上方的星點切換固定在畫面上，隨時可以換；流程一次只看一步，不會越拉越長。
const WARM = '#c8916e'
const STYLE = `
@keyframes svcBreath { 0%,100% { opacity:.7; transform:translate(-50%,-50%) scale(1) } 50% { opacity:1; transform:translate(-50%,-50%) scale(1.35) } }
@keyframes svcIn { from { opacity:0; transform:translateY(10px) } to { opacity:1; transform:none } }
@keyframes svcUp { from { transform:translateY(100%) } to { transform:none } }
@keyframes svcFade { from { opacity:0 } to { opacity:1 } }
.svc-switch a:focus-visible, .svc-steps button:focus-visible { outline:1px solid rgba(255,255,255,.7); outline-offset:3px }
`
const eyebrow = { fontSize:'12px', letterSpacing:'4.5px', textTransform:'uppercase', color:'var(--ocean)' }
const serif = (size, extra = {}) => ({ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize:size, ...extra })
const lines = (arr, m, extra = {}) => (arr || []).map((x, i) => (
  <p key={i} style={{ whiteSpace:'pre-line', fontSize: m ? '15px' : '16px', lineHeight:2.1, letterSpacing:'0.5px',
    color:'rgba(255,255,255,0.8)', marginBottom:'20px', ...extra }}>{x}</p>
))
const bleed = (m) => (m ? { margin:'0 -32px' } : {})
const shortName = (item) => item.key === 'life' ? '生命攝影' : item.key === 'flash' ? '認領圖' : '客製圖'

// ── 上方切換：細線上的星點，滑到目前的服務 ──
function ServiceSwitch({ items, current, m }) {
  const idx = items.findIndex(i => i.key === current)
  return (
    <nav aria-label={t('services', 'zh')} className="svc-switch" style={{ position:'sticky', top: m ? 0 : '86px', zIndex:30,
      ...bleed(m), padding: m ? '6px 32px 2px' : '6px 0 2px',
      background:'linear-gradient(to bottom, #0e0e0e 0%, #0e0e0e 78%, rgba(14,14,14,0) 100%)', paddingBottom:'10px' }}>
      <div style={{ position:'relative', display:'flex', maxWidth:'360px', margin:'0 auto' }}>
        {items.map((it, i) => {
          const active = i === idx
          return (
            <Link key={it.key} to={'/services/' + it.key} aria-current={active ? 'page' : undefined} style={{
              flex:1, textAlign:'center', padding:'12px 0 20px', textDecoration:'none', whiteSpace:'nowrap',
              letterSpacing:'3px', fontSize: active ? '16px' : '14px',
              fontFamily: active ? 'var(--serif)' : 'inherit', fontStyle: active ? 'italic' : 'normal',
              color: active ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.6)', transition:'color 0.5s, font-size 0.5s' }}>
              {shortName(it)}
            </Link>
          )
        })}
        <div aria-hidden="true" style={{ position:'absolute', left:'4%', right:'4%', bottom:'9px', height:'1px',
          background:'linear-gradient(to right, transparent, rgba(255,255,255,0.32) 18%, rgba(255,255,255,0.32) 82%, transparent)' }} />
        <div aria-hidden="true" style={{ position:'absolute', bottom:'9px', width:'5px', height:'5px', borderRadius:'50%',
          left: ((idx + 0.5) / items.length * 100) + '%', background:'#fff', transform:'translate(-50%,50%)',
          boxShadow:'0 0 6px 1px rgba(255,255,255,0.9), 0 0 16px 4px rgba(200,145,110,0.55)',
          transition:'left 0.8s cubic-bezier(.22,.61,.36,1)' }} />
      </div>
    </nav>
  )
}

// ── 主視覺 ──
function LifeKV({ item, m }) {
  const [, a, b, rest] = item.title.match(/^(.{2})(.{2})(.*)$/) || [null, item.title, '', '']
  const corner = (v, h) => ({ position:'absolute', width:'26px', height:'26px', [v]:'18px', [h]:'18px',
    [v === 'top' ? 'borderTop' : 'borderBottom']:'1px solid rgba(255,255,255,0.65)',
    [h === 'left' ? 'borderLeft' : 'borderRight']:'1px solid rgba(255,255,255,0.65)' })
  return (
    <div role="img" aria-label={item.title + '・' + item.credit} style={{ ...bleed(m), position:'relative', overflow:'hidden',
      aspectRatio: m ? '4 / 5' : '16 / 9',
      background: item.cover
        ? `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.45)), center / cover no-repeat url("${item.cover}")`
        : 'radial-gradient(circle at 50% 46%, rgba(200,145,110,0.28) 0%, rgba(200,145,110,0) 46%), radial-gradient(ellipse at 50% 40%, #1d1a17 0%, #0a0a0a 74%)' }}>
      {[['top','left'],['top','right'],['bottom','left'],['bottom','right']].map(([v, h]) => <span key={v + h} aria-hidden="true" style={corner(v, h)} />)}
      {[66, 78].map((w, i) => <span key={w} aria-hidden="true" style={{ position:'absolute', left:'50%', top:'46%',
        width: m ? w + '%' : (w * 0.55) + '%', aspectRatio:'1', transform:'translate(-50%,-50%)', borderRadius:'50%',
        border: i ? '1px dashed rgba(255,255,255,0.08)' : '1px solid rgba(255,255,255,0.16)' }} />)}
      <p style={{ position:'absolute', top:'24px', left:'54px', display:'flex', alignItems:'center', gap:'8px',
        fontSize:'11px', letterSpacing:'3px', color:'rgba(255,255,255,0.75)' }}>
        <span aria-hidden="true" style={{ position:'relative', width:'6px', height:'6px' }}>
          <span style={{ position:'absolute', left:'50%', top:'50%', width:'6px', height:'6px', borderRadius:'50%', background: WARM,
            boxShadow:`0 0 8px 2px ${WARM}`, animation:'svcBreath 2.4s ease-in-out infinite' }} />
        </span>
        {item.en.toUpperCase()}
      </p>
      <div style={{ position:'absolute', left:0, right:0, top:'46%', transform:'translateY(-50%)', textAlign:'center' }}>
        <p style={serif(m ? '62px' : '92px', { color:'#fff', lineHeight:1.02, letterSpacing: m ? '10px' : '16px',
          textShadow:'0 2px 24px rgba(0,0,0,0.5)' })}>{a}<br />{b}</p>
        {rest && <p style={{ marginTop:'14px', fontSize: m ? '14px' : '16px', letterSpacing:'8px', color:'rgba(255,255,255,0.85)' }}>{rest}</p>}
      </div>
      <div style={{ position:'absolute', left:'54px', right:'54px', bottom:'24px', display:'flex', justifyContent:'space-between',
        gap:'12px', fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.8)' }}>
        <span>{item.credit}</span><span>{[item.date, item.place].filter(Boolean).join('・')}</span>
      </div>
    </div>
  )
}
function FlashKV({ images, m }) {
  if (!images.length) return null
  return (
    <div style={{ ...bleed(m), display:'grid', gridTemplateColumns:`repeat(${images.length}, 1fr)`, gap:'4px' }}>
      {images.map(src => <img key={src} src={src} alt="" style={{ width:'100%', aspectRatio:'3 / 4', objectFit:'cover', display:'block' }} />)}
    </div>
  )
}
function PhotoKV({ src, focus, m }) {
  if (!src) return null
  return (
    <div style={{ ...bleed(m), position:'relative' }}>
      <img src={src} alt="" style={{ width:'100%', aspectRatio: m ? '4 / 5' : '16 / 9', objectFit:'cover',
        objectPosition: focus[src] || 'center', display:'block', filter:'brightness(0.92)' }} />
      <div aria-hidden="true" style={{ position:'absolute', left:0, right:0, bottom:0, height:'30%',
        background:'linear-gradient(to bottom, rgba(14,14,14,0), #0e0e0e)' }} />
    </div>
  )
}

// ── 完整說明：從下方滑出的面板，不會把頁面拉長 ──
function Sheet({ title, onClose, children, m }) {
  const closeRef = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); prev?.focus?.() }
  }, [])
  // 用 portal 放到 body 底下，才不會被外層的動畫影響位置
  return createPortal(
    <div onClick={onClose} style={{ position:'fixed', inset:0, zIndex:400, background:'rgba(0,0,0,0.6)',
      display:'flex', alignItems: m ? 'flex-end' : 'center', justifyContent:'center', animation:'svcFade 0.3s ease both' }}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={e => e.stopPropagation()}
        style={{ width: m ? '100%' : 'min(600px, 92vw)', maxHeight: m ? '84vh' : '82vh', overflowY:'auto',
          background:'#141414', border:'1px solid rgba(255,255,255,0.12)', borderRadius: m ? '18px 18px 0 0' : '4px',
          padding: m ? '10px 26px calc(30px + env(safe-area-inset-bottom, 0px))' : '18px 40px 36px', textAlign:'left',
          animation: m ? 'svcUp 0.38s cubic-bezier(.22,.61,.36,1) both' : 'svcIn 0.35s ease both' }}>
        {m && <div aria-hidden="true" style={{ width:'40px', height:'4px', borderRadius:'2px', background:'rgba(255,255,255,0.25)', margin:'0 auto 6px' }} />}
        <div style={{ position:'sticky', top: m ? '-10px' : '-18px', background:'#141414', display:'flex', alignItems:'center',
          justifyContent:'space-between', gap:'12px', padding:'10px 0 12px', borderBottom:'1px solid rgba(255,255,255,0.1)', zIndex:1 }}>
          <h4 style={serif('20px', { color:'rgba(255,255,255,0.95)', lineHeight:1.5 })}>{title}</h4>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="關閉" style={{ width:'44px', height:'44px', flex:'none',
            fontSize:'22px', color:'rgba(255,255,255,0.75)', cursor:'pointer' }}>×</button>
        </div>
        <div style={{ paddingTop:'8px', fontFamily: UI_FONT }}>{children}</div>
      </div>
    </div>,
    document.body
  )
}

// ── 流程：一排編號，一次看一步 ──
function Stepper({ flow, m, lang }) {
  const steps = [...flow.steps, ...(flow.closing ? [{ n:'☾', title: flow.closing.title, closing: flow.closing }] : [])]
  const [cur, setCur] = useState(0)
  const [sheet, setSheet] = useState(false)
  const panelRef = useRef(null)
  const st = steps[cur]
  const go = (i) => { setSheet(false); setCur(Math.max(0, Math.min(steps.length - 1, i))) }
  const onKey = (e) => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1) }
  const size = m ? 38 : 44
  return (
    <div>
      <div role="tablist" aria-label={flow.title} className="svc-steps" onKeyDown={onKey}
        style={{ position:'relative', display:'flex', justifyContent:'space-between', maxWidth: steps.length * (size + 22) + 'px',
          margin:'4px auto 26px' }}>
        <div aria-hidden="true" style={{ position:'absolute', left: size / 2, right: size / 2, top:'50%', height:'1px',
          background:'rgba(255,255,255,0.2)' }} />
        <div aria-hidden="true" style={{ position:'absolute', left: size / 2, top:'50%', height:'1px',
          width: `calc((100% - ${size}px) * ${steps.length > 1 ? cur / (steps.length - 1) : 0})`,
          background:'linear-gradient(to right, rgba(255,255,255,0.4), rgba(200,145,110,0.7))', transition:'width 0.6s ease' }} />
        {steps.map((s, i) => {
          const active = i === cur, done = i < cur
          return (
            <button key={i} type="button" role="tab" id={'step-tab-' + i} aria-selected={active} aria-controls="step-panel"
              tabIndex={active ? 0 : -1} onClick={() => go(i)}
              style={{ position:'relative', zIndex:1, width: size + 'px', height: size + 'px', borderRadius:'50%', cursor:'pointer',
                display:'flex', alignItems:'center', justifyContent:'center', background:'#0e0e0e',
                border: active ? '1px solid rgba(255,255,255,0.9)' : `1px solid ${done ? 'rgba(200,145,110,0.6)' : 'rgba(255,255,255,0.25)'}`,
                color: active ? '#fff' : done ? WARM : 'rgba(255,255,255,0.6)', fontSize: s.closing ? '15px' : '16px',
                boxShadow: active ? '0 0 10px 1px rgba(255,255,255,0.35), 0 0 22px 4px rgba(200,145,110,0.3)' : 'none',
                transition:'all 0.4s ease' }}>
              {s.n}
            </button>
          )
        })}
      </div>
      <div ref={panelRef} role="tabpanel" id="step-panel" aria-labelledby={'step-tab-' + cur} key={cur}
        style={{ animation:'svcIn 0.5s ease both', minHeight: m ? '150px' : '170px' }}>
        <h4 style={serif(m ? '20px' : '22px', { color:'rgba(255,255,255,0.95)', lineHeight:1.6, textAlign:'center', marginBottom:'18px' })}>
          {st.title}
        </h4>
        {st.points && (
          <ul style={{ listStyle:'none', padding:0, margin:'0 auto', maxWidth:'460px', textAlign:'left',
            border:'1px solid rgba(255,255,255,0.12)', background:'rgba(255,255,255,0.02)' }}>
            {st.points.map((pt, i) => (
              <li key={i} style={{ position:'relative', padding:'13px 16px 13px 38px', fontSize:'14.5px', lineHeight:1.75, fontFamily: UI_FONT,
                color:'rgba(255,255,255,0.86)', borderTop: i ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                <span aria-hidden="true" style={{ position:'absolute', left:'17px', top:'22px', width:'5px', height:'5px', borderRadius:'50%',
                  background: WARM, boxShadow:'0 0 6px 1px rgba(200,145,110,0.6)' }} />
                {pt}
              </li>
            ))}
          </ul>
        )}
        {st.closing && (
          <div style={{ textAlign:'center' }}>
            {lines([st.closing.text[st.closing.excerpt ?? 0]], m)}
            <p style={serif('24px', { color:'rgba(255,255,255,0.9)' })}>{st.closing.end}</p>
          </div>
        )}
        {(st.blocks || st.closing) && (
          <div style={{ textAlign:'center', marginTop:'14px' }}>
            <button type="button" onClick={() => setSheet(true)} style={{ padding:'12px 4px', minHeight:'44px', cursor:'pointer',
              fontSize:'12px', letterSpacing:'3px', color:'rgba(255,255,255,0.75)', borderBottom:'1px solid rgba(255,255,255,0.3)' }}>
              {t('readFull', lang)}
            </button>
          </div>
        )}
      </div>
      {sheet && (
        <Sheet title={st.title} onClose={() => setSheet(false)} m={m}>
          {st.closing
            ? <>{lines(st.closing.text, m, { textAlign:'center' })}<p style={serif('24px', { color:'rgba(255,255,255,0.9)', textAlign:'center' })}>{st.closing.end}</p></>
            : <ContentBlocks blocks={st.blocks} lang={lang} compact />}
        </Sheet>
      )}
      <div style={{ display:'flex', justifyContent:'space-between', marginTop:'14px' }}>
        <button type="button" onClick={() => go(cur - 1)} disabled={cur === 0} style={{ padding:'12px 2px', minHeight:'44px',
          fontSize:'12px', letterSpacing:'2.5px', color:'rgba(255,255,255,0.65)', opacity: cur === 0 ? 0 : 1, cursor:'pointer' }}>
          {'← ' + t('prevStep', lang)}</button>
        <button type="button" onClick={() => go(cur + 1)} disabled={cur === steps.length - 1} style={{ padding:'12px 2px', minHeight:'44px',
          fontSize:'12px', letterSpacing:'2.5px', color: WARM, opacity: cur === steps.length - 1 ? 0 : 1, cursor:'pointer' }}>
          {t('nextStep', lang) + ' →'}</button>
      </div>
    </div>
  )
}

function Section({ en, title, children, m }) {
  return (
    <section style={{ marginTop: m ? '50px' : '64px' }}>
      <Reveal as="p" style={{ ...eyebrow, marginBottom:'10px' }}>{en}</Reveal>
      <Reveal as="h3" style={serif(m ? '22px' : '26px', { color:'rgba(255,255,255,0.94)', marginBottom:'24px' })}>{title}</Reveal>
      {children}
    </section>
  )
}

export default function Services() {
  const { key } = useParams()
  const { lang } = useLang()
  const m = useIsMobile()
  const { works } = useWorks()
  const { flash } = useFlash()
  const topRef = useRef(null)
  const item = S?.items.find(i => i.key === key)
  usePageMeta({ title: (item ? item.title + '｜' : '') + t('services', lang),
    description: item ? (item.lead || '').replace(/\n/g, '') : '' })

  // 換服務時，回到切換列的位置，從新的主視覺開始看
  useEffect(() => {
    const el = topRef.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block:'start' })
  }, [key])

  if (!S) return <Navigate to="/booking" replace />
  if (!item) return <Navigate to={'/services/' + S.items[0].key} replace />

  const focus = { ...focusMap(works), ...focusMap(flash) }
  const flashImgs = [...new Set((flash || []).map(f => f.image_url).filter(Boolean))].slice(0, 3)
  const workImgs = (works || []).filter(w => w.image_url).map(w => w.image_url)
  const customPhoto = workImgs[Math.min(4, workImgs.length - 1)] || ''
  const lineUrl = `https://line.me/R/oaMessage/${LINE_ID}/?${encodeURIComponent(t('customLineMsg', lang))}`
  const ctaStyle = { display:'inline-block', padding:'13px 34px', textDecoration:'none', fontSize:'12px', letterSpacing:'3.5px' }

  return (
    <AtmosPage width={720}>
      <style>{STYLE}</style>
      <div style={{ textAlign:'center' }}>
        <Reveal delay={100}><Link to="/booking" style={{ display:'inline-block', fontSize:'12px', letterSpacing:'3px',
          color:'rgba(255,255,255,0.6)', padding:'10px 0', marginBottom:'14px' }}>{'← ' + t('booking', lang)}</Link></Reveal>
        <Reveal delay={200} as="p" style={{ ...eyebrow, marginBottom:'12px' }}>Booking Flow</Reveal>
        <Reveal delay={300} as="h1" style={serif('clamp(28px, 3vw, 40px)', { lineHeight:1.35, color:'rgba(255,255,255,0.95)', marginBottom:'26px' })}>
          刺青服務與流程
        </Reveal>
      </div>
      <div ref={topRef} style={{ scrollMarginTop: m ? 0 : '86px' }} />
      <ServiceSwitch items={S.items} current={item.key} m={m} />

      <div key={item.key} style={{ animation:'svcIn 0.6s ease both', marginTop:'14px' }}>
        {item.key === 'life' && <LifeKV item={item} m={m} />}
        {item.key === 'flash' && <FlashKV images={flashImgs} m={m} />}
        {item.key === 'custom' && <PhotoKV src={customPhoto} focus={focus} m={m} />}

        <div style={{ textAlign:'center', marginTop: m ? '30px' : '40px' }}>
          <p style={{ ...eyebrow, marginBottom:'10px' }}>{item.en}</p>
          <h2 style={serif(m ? '28px' : '36px', { lineHeight:1.4, color:'rgba(255,255,255,0.95)' })}>{item.title}</h2>
          {item.tag && <p style={{ display:'inline-block', marginTop:'14px', fontSize:'12px', letterSpacing:'2px', color:'var(--gold)',
            border:'1px solid rgba(205,180,142,0.5)', padding:'3px 12px' }}>{item.tag}</p>}
          {item.tagline && <p style={serif(m ? '20px' : '23px', { color:'rgba(255,255,255,0.9)', marginTop:'18px' })}>{item.tagline}</p>}
          <div style={{ marginTop:'22px' }}>{lines([item.lead], m)}</div>
        </div>

        {/* 介紹 */}
        {(item.intro?.length > 0 || item.types) && (
          <Section en="About" title={'關於' + shortName(item)} m={m}>
            <ContentBlocks blocks={item.intro} lang={lang} compact />
            {item.types && (
              <div style={m
                ? { ...bleed(m), display:'flex', gap:'12px', overflowX:'auto', scrollSnapType:'x mandatory', padding:'0 32px 6px',
                    scrollbarWidth:'none', textAlign:'left', marginTop:'6px' }
                : { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px', textAlign:'left', marginTop:'6px' }}>
                {item.types.map(tp => (
                  <Reveal key={tp.title} style={{ border:'1px solid rgba(255,255,255,0.14)', padding: m ? '22px 20px 6px' : '26px 24px 8px',
                    background:'rgba(255,255,255,0.015)', ...(m ? { flex:'0 0 84%', scrollSnapAlign:'center' } : {}) }}>
                    <h4 style={{ fontWeight:400, fontSize:'17px', letterSpacing:'2px', color:'var(--gold)', marginBottom:'14px', textAlign:'center' }}>{tp.title}</h4>
                    {lines(tp.text, m, { fontSize:'14.5px', lineHeight:2, marginBottom:'16px' })}
                  </Reveal>
                ))}
              </div>
            )}
            {m && item.types && <p aria-hidden="true" style={{ marginTop:'10px', fontSize:'11px', letterSpacing:'3px', color:'rgba(255,255,255,0.45)' }}>← {t('swipeHint', lang)} →</p>}
            {item.outro && <Reveal as="p" style={{ marginTop:'22px', fontSize:'14px', lineHeight:2, color:'rgba(255,255,255,0.68)' }}>{item.outro}</Reveal>}
          </Section>
        )}

        {/* 流程 */}
        {item.flow && (
          <Section en={item.flow.en} title={item.flow.title} m={m}>
            {lines(item.flow.intro, m)}
            <Stepper key={item.key} flow={item.flow} m={m} lang={lang} />
          </Section>
        )}

        {/* 下一步 */}
        <div style={{ textAlign:'center', marginTop: m ? '46px' : '60px', display:'flex', flexDirection:'column', alignItems:'center', gap:'14px' }}>
          <Link to="/info/booking-notes" style={{ display:'flex', alignItems:'center', gap:'10px', padding:'12px 18px', textDecoration:'none',
            border:'1px solid rgba(200,145,110,0.45)', background:'rgba(200,145,110,0.05)', fontSize:'13.5px', letterSpacing:'1px',
            color:'rgba(255,255,255,0.85)', marginBottom:'6px' }}>
            <span aria-hidden="true" style={{ width:'5px', height:'5px', borderRadius:'50%', background: WARM, boxShadow:'0 0 6px 1px rgba(200,145,110,0.6)' }} />
            {t('notesReminder', lang)}<span aria-hidden="true" style={{ color: WARM }}>→</span>
          </Link>
          {item.cta && <Link to={item.cta.to} style={{ ...ctaStyle, border:`1px solid ${WARM}`, color: WARM }}>{item.cta.text + ' →'}</Link>}
          {item.key === 'custom' && <a href={lineUrl} target="_blank" rel="noopener noreferrer"
            style={{ ...ctaStyle, border:`1px solid ${WARM}`, color: WARM }}>{t('customCta', lang) + ' →'}</a>}
          <div style={{ display:'flex', gap:'26px' }}>
            <Link to="/faq" style={{ fontSize:'12px', letterSpacing:'2.5px', color:'rgba(255,255,255,0.65)', padding:'12px 2px' }}>{t('faq', lang)}</Link>
          </div>
        </div>
      </div>
      <SiteFooter />
    </AtmosPage>
  )
}
