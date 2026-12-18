import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePageMeta } from '../hooks/usePageTitle'
import AtmosPage from '../components/AtmosPage'
import { Reveal } from '../components/Atmosphere'
import SiteFooter from '../components/SiteFooter'
import { INFO_PAGES, SERVICES, tx } from '../content/site'
import { isProdHost } from '../config'
import { UI_FONT } from '../lib/photo'

// 預約前須知：四個段落用方塊切換，一次看一段；每條規則一行，好掃讀。
const WARM = '#c8916e'
const STYLE = `
@keyframes bnIn { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:none } }
.bn-tab:focus-visible { outline:1px solid rgba(255,255,255,.8); outline-offset:3px }
`
const serif = (size, extra = {}) => ({ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize:size, ...extra })
const eyebrow = { fontSize:'12px', letterSpacing:'4.5px', textTransform:'uppercase', color:'var(--ocean)' }

function RuleList({ items, m }) {
  return (
    <ul style={{ listStyle:'none', padding:0, margin:0, textAlign:'left', border:'1px solid rgba(255,255,255,0.12)',
      background:'rgba(255,255,255,0.02)' }}>
      {items.map((x, i) => (
        <li key={i} style={{ position:'relative', padding: m ? '14px 16px 14px 38px' : '16px 22px 16px 44px', whiteSpace:'pre-line',
          fontSize: m ? '14.5px' : '15px', lineHeight:1.85, color:'rgba(255,255,255,0.86)', fontFamily: UI_FONT,
          borderTop: i ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
          <span aria-hidden="true" style={{ position:'absolute', left: m ? '17px' : '21px', top: m ? '25px' : '28px', width:'5px', height:'5px',
            borderRadius:'50%', background: WARM, boxShadow:'0 0 6px 1px rgba(200,145,110,0.6)' }} />
          {x}
        </li>
      ))}
    </ul>
  )
}

export default function BookingNotes() {
  const { lang } = useLang()
  const m = useIsMobile()
  const page = INFO_PAGES.find(p => p.slug === 'booking-notes' && (!isProdHost() || !p.draft))
  const [params] = useSearchParams()
  const [cur, setCur] = useState(() => Math.max(0, (parseInt(params.get('s'), 10) || 1) - 1))
  usePageMeta({ title: page ? tx(page.title, lang) : t('notFound', lang), description: page ? page.intro.join('').replace(/\n/g, '') : '' })
  if (!page || !page.sections) return <Navigate to="/booking" replace />

  const secs = page.sections
  const sec = secs[Math.min(cur, secs.length - 1)]
  const go = (i) => setCur(Math.max(0, Math.min(secs.length - 1, i)))
  const onKey = (e) => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1) }
  const small = { fontSize:'12px', letterSpacing:'2.5px', padding:'12px 2px', minHeight:'44px', cursor:'pointer' }

  return (
    <AtmosPage width={640}>
      <style>{STYLE}</style>
      <Reveal delay={100}><Link to="/booking" style={{ display:'inline-block', fontSize:'12px', letterSpacing:'3px',
        color:'rgba(255,255,255,0.6)', padding:'10px 0', marginBottom:'10px' }}>{'← ' + t('booking', lang)}</Link></Reveal>
      <Reveal delay={200} as="p" style={{ ...eyebrow, marginBottom:'12px' }}>{page.en}</Reveal>
      <Reveal delay={300} as="h1" style={serif('clamp(30px, 3.2vw, 44px)', { lineHeight:1.3, color:'rgba(255,255,255,0.95)', marginBottom:'22px' })}>
        {tx(page.title, lang)}
      </Reveal>
      <Reveal delay={420}>
        {page.intro.map((x, i) => <p key={i} style={{ whiteSpace:'pre-line', fontSize: m ? '14.5px' : '15px', lineHeight:2,
          color:'rgba(255,255,255,0.72)', marginBottom:'14px' }}>{x}</p>)}
      </Reveal>

      {/* 四個段落 */}
      <Reveal delay={550} role="tablist" aria-label={tx(page.title, lang)} onKeyDown={onKey}
        style={{ display:'grid', gridTemplateColumns: m ? '1fr 1fr' : 'repeat(4, 1fr)', gap: m ? '10px' : '12px', margin: m ? '30px 0 30px' : '40px 0 40px' }}>
        {secs.map((s, i) => {
          const active = i === cur
          return (
            <button key={i} type="button" role="tab" className="bn-tab" id={'bn-tab-' + i} aria-selected={active} aria-controls="bn-panel"
              tabIndex={active ? 0 : -1} onClick={() => go(i)}
              style={{ position:'relative', textAlign:'left', padding: m ? '14px 14px 16px' : '16px 16px 18px', minHeight:'76px', cursor:'pointer',
                border: active ? '1px solid rgba(255,255,255,0.75)' : '1px solid rgba(255,255,255,0.16)',
                background: active ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.015)', transition:'all 0.35s ease' }}>
              <span style={{ display:'block', fontSize:'11px', letterSpacing:'3px', color: active ? WARM : 'var(--ocean)', marginBottom:'8px',
                fontVariantNumeric:'lining-nums' }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ display:'block', fontSize: m ? '15px' : '15px', letterSpacing:'1.5px', lineHeight:1.5,
                color: active ? '#fff' : 'rgba(255,255,255,0.75)' }}>{s.short}</span>
              {active && <span aria-hidden="true" style={{ position:'absolute', top:'14px', right:'14px', width:'5px', height:'5px', borderRadius:'50%',
                background:'#fff', boxShadow:'0 0 6px 1px rgba(255,255,255,0.9), 0 0 14px 3px rgba(200,145,110,0.55)' }} />}
            </button>
          )
        })}
      </Reveal>

      {/* 目前的段落 */}
      <div role="tabpanel" id="bn-panel" aria-labelledby={'bn-tab-' + cur} key={cur} style={{ animation:'bnIn 0.45s ease both' }}>
        <h2 style={serif(m ? '24px' : '28px', { color:'rgba(255,255,255,0.95)', lineHeight:1.45, marginBottom: sec.lead ? '14px' : '22px' })}>{sec.title}</h2>
        {sec.lead && <p style={{ whiteSpace:'pre-line', fontSize:'14px', lineHeight:1.95, color:'rgba(255,255,255,0.65)', marginBottom:'22px' }}>{sec.lead}</p>}
        <RuleList items={sec.items} m={m} />
        {(sec.subs || []).map(sub => (
          <div key={sub.title} style={{ marginTop:'28px' }}>
            <h3 style={{ fontWeight:400, fontSize:'16px', letterSpacing:'2px', color:'var(--gold)', marginBottom:'12px' }}>{sub.title}</h3>
            <RuleList items={sub.items} m={m} />
          </div>
        ))}
        {sec.note && (
          <blockquote style={{ margin:'28px 0 0', padding: m ? '20px 20px' : '24px 28px', borderLeft:`2px solid ${WARM}`, textAlign:'left',
            background:'rgba(200,145,110,0.06)', fontSize: m ? '14.5px' : '15px', lineHeight:2, color:'rgba(255,255,255,0.82)' }}>{sec.note}</blockquote>
        )}
        <div style={{ display:'flex', justifyContent:'space-between', marginTop:'18px' }}>
          <button type="button" onClick={() => go(cur - 1)} disabled={cur === 0}
            style={{ ...small, color:'rgba(255,255,255,0.65)', opacity: cur === 0 ? 0 : 1 }}>{'← ' + secs[Math.max(0, cur - 1)].short}</button>
          <button type="button" onClick={() => go(cur + 1)} disabled={cur === secs.length - 1}
            style={{ ...small, color: WARM, opacity: cur === secs.length - 1 ? 0 : 1 }}>{secs[Math.min(secs.length - 1, cur + 1)].short + ' →'}</button>
        </div>
      </div>

      {/* 讀完之後 */}
      <Reveal style={{ marginTop: m ? '50px' : '64px' }}>
        <span aria-hidden="true" style={{ display:'block', fontSize:'18px', color:'rgba(255,255,255,0.5)', marginBottom:'20px' }}>☾</span>
        <p style={{ whiteSpace:'pre-line', fontSize: m ? '15px' : '16px', lineHeight:2.05, color:'rgba(255,255,255,0.8)', marginBottom:'24px' }}>{page.outro}</p>
        {SERVICES && <Link to={page.cta.to} style={{ display:'inline-block', padding:'13px 34px', textDecoration:'none', fontSize:'12px',
          letterSpacing:'3.5px', border:`1px solid ${WARM}`, color: WARM }}>{page.cta.text + ' →'}</Link>}
      </Reveal>
      <SiteFooter />
    </AtmosPage>
  )
}
