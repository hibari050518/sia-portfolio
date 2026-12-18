import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePageMeta } from '../hooks/usePageTitle'
import AtmosPage from '../components/AtmosPage'
import { Reveal, ContentBlocks } from '../components/Atmosphere'
import SiteFooter from '../components/SiteFooter'
import { SERVICES as S } from '../content/site'
import { LINE_ID } from '../config'

// 服務與流程：原文取自 Wix〈服務與流程〉與首頁。
// 長的內容收在「詳細說明」裡，先讀到重點，想看再展開。
const eyebrow = { fontSize:'12px', letterSpacing:'4.5px', textTransform:'uppercase', color:'var(--ocean)', marginBottom:'14px' }
const h2Style = (m) => ({ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, whiteSpace:'pre-line',
  fontSize: m ? '25px' : 'clamp(26px, 2.4vw, 34px)', lineHeight:1.5, color:'rgba(255,255,255,0.94)' })
const bodyLines = (arr, m, extra = {}) => arr.map((x, i) => (
  <p key={i} style={{ whiteSpace:'pre-line', fontSize: m ? '15px' : '16px', lineHeight:2.15, letterSpacing:'0.5px',
    color:'rgba(255,255,255,0.8)', marginBottom:'22px', ...extra }}>{x}</p>
))
const divider = <Reveal aria-hidden="true" style={{ width:'1px', height:'56px', margin:'34px auto',
  background:'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />

function ToggleButton({ open, onClick, controls, lang }) {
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

function ServiceCard({ item, lang, m }) {
  const [open, setOpen] = useState(false)
  const id = 'svc-' + item.key
  return (
    <Reveal style={{ border:'1px solid rgba(255,255,255,0.14)', background:'rgba(255,255,255,0.015)',
      padding: m ? '28px 22px 14px' : '36px 40px 18px', textAlign:'center' }}>
      <p style={{ ...eyebrow, marginBottom:'10px' }}>{item.en}</p>
      <h3 style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize: m ? '24px' : '28px',
        color:'rgba(255,255,255,0.95)', marginBottom: item.tag ? '12px' : '18px' }}>{item.title}</h3>
      {item.tag && <p style={{ display:'inline-block', fontSize:'12px', letterSpacing:'2px', color:'var(--gold)',
        border:'1px solid rgba(205,180,142,0.5)', padding:'3px 12px', marginBottom:'18px' }}>{item.tag}</p>}
      <p style={{ whiteSpace:'pre-line', fontSize: m ? '14.5px' : '15px', lineHeight:2.05,
        color:'rgba(255,255,255,0.78)' }}>{item.lead}</p>
      <ToggleButton open={open} onClick={() => setOpen(o => !o)} controls={id} lang={lang} />
      <div id={id} hidden={!open} style={{ textAlign:'left', padding:'6px 0 14px',
        borderTop:'1px solid rgba(255,255,255,0.1)' }}>
        {open && <ContentBlocks blocks={item.blocks} lang={lang} compact />}
      </div>
    </Reveal>
  )
}

function Step({ step, lang, m }) {
  const [open, setOpen] = useState(false)
  const id = 'step-' + step.n
  return (
    <div style={{ position:'relative', paddingLeft: m ? '30px' : '40px' }}>
      <span aria-hidden="true" style={{ position:'absolute', left: m ? '7px' : '12px', top:'27px', width:'7px', height:'7px',
        borderRadius:'50%', background: open ? '#fff' : 'rgba(255,255,255,0.7)', transform:'translateX(-50%)',
        boxShadow: open ? '0 0 8px 2px rgba(255,255,255,0.7), 0 0 18px 4px rgba(200,145,110,0.45)' : 'none',
        transition:'box-shadow 0.5s, background 0.5s' }} />
      <h3 style={{ margin:0 }}>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}
          style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'14px',
            padding:'16px 0', minHeight:'56px', textAlign:'left', cursor:'pointer',
            fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize: m ? '18px' : '20px',
            lineHeight:1.55, color:'rgba(255,255,255,0.93)' }}>
          <span><span style={{ fontStyle:'normal', color:'var(--ocean)', marginRight:'10px' }}>{step.n}</span>{step.title}</span>
          <span aria-hidden="true" style={{ flex:'none', fontSize:'20px', color:'var(--ocean)',
            transform: open ? 'rotate(45deg)' : 'none', transition:'transform 0.3s ease' }}>+</span>
        </button>
      </h3>
      <div id={id} hidden={!open} style={{ paddingBottom:'18px' }}>
        {open && <ContentBlocks blocks={step.blocks} lang={lang} compact />}
      </div>
    </div>
  )
}

export default function Services() {
  const { lang } = useLang()
  const m = useIsMobile()
  usePageMeta({ title: t('services', lang), description: S ? S.intro.join('').replace(/\n/g, '') : '' })
  if (!S) return <Navigate to="/booking" replace />

  const link = { fontSize:'12px', letterSpacing:'2.5px', color:'rgba(255,255,255,0.7)', padding:'12px 2px', textDecoration:'none' }

  return (
    <AtmosPage width={680}>
      <div style={{ textAlign:'center' }}>
        <Reveal delay={200} as="p" style={eyebrow}>Booking Flow</Reveal>
        <Reveal delay={400} as="h1" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
          fontSize:'clamp(32px, 3.4vw, 48px)', lineHeight:1.3, color:'rgba(255,255,255,0.95)', marginBottom:'34px' }}>
          刺青服務與流程
        </Reveal>
        <Reveal delay={600}>{bodyLines(S.intro, m)}</Reveal>
        {divider}

        {/* 你可以從這些方式開始 */}
        <Reveal as="p" style={eyebrow}>{S.waysEn}</Reveal>
        <Reveal as="h2" style={{ ...h2Style(m), marginBottom:'22px' }}>{S.waysTitle}</Reveal>
        <Reveal>{bodyLines([S.waysIntro], m)}</Reveal>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap: m ? '18px' : '22px', margin:'14px 0 0' }}>
        {S.items.map(item => <ServiceCard key={item.key} item={item} lang={lang} m={m} />)}
      </div>

      {/* 靈性合作計畫 */}
      <div style={{ textAlign:'center', marginTop: m ? '72px' : '96px' }}>
        <Reveal as="p" style={eyebrow}>{S.collab.en}</Reveal>
        <Reveal as="h2" style={{ ...h2Style(m), marginBottom:'26px' }}>{S.collab.title}</Reveal>
        <Reveal>{bodyLines(S.collab.text, m)}</Reveal>
        <Reveal><Link to="/projects" style={{ ...link, display:'inline-block', color:'var(--warm)' }}>{t('projects', lang) + ' →'}</Link></Reveal>
      </div>
      {divider}

      {/* 客製圖服務流程 */}
      <div style={{ textAlign:'center' }}>
        <Reveal as="p" style={eyebrow}>{S.flowEn}</Reveal>
        <Reveal as="h2" style={{ ...h2Style(m), marginBottom:'26px' }}>{S.flowTitle}</Reveal>
        <Reveal>{bodyLines(S.flowIntro, m)}</Reveal>
      </div>
      <Reveal style={{ position:'relative', marginTop:'10px' }}>
        <div aria-hidden="true" style={{ position:'absolute', left: m ? '7px' : '12px', top:'30px', bottom:'30px', width:'1px',
          background:'linear-gradient(to bottom, rgba(255,255,255,0.32), rgba(255,255,255,0.12))' }} />
        {S.steps.map(st => <Step key={st.n} step={st} lang={lang} m={m} />)}
      </Reveal>

      {/* 刺青與身體的共同呼吸 */}
      <div style={{ textAlign:'center', marginTop: m ? '80px' : '110px' }}>
        <Reveal aria-hidden="true" style={{ fontSize:'18px', color:'rgba(255,255,255,0.55)', marginBottom:'30px' }}>☾</Reveal>
        <Reveal as="h2" style={{ ...h2Style(m), marginBottom:'30px' }}>{S.closing.title}</Reveal>
        <Reveal>{bodyLines(S.closing.text, m)}</Reveal>
        <Reveal as="p" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize: m ? '26px' : '32px',
          color:'rgba(255,255,255,0.9)', margin:'20px 0 0' }}>{S.closing.end}</Reveal>
      </div>
      {divider}

      {/* 預約時間與工作地點 */}
      <div style={{ textAlign:'center' }}>
        <Reveal as="p" style={eyebrow}>{S.availability.en}</Reveal>
        <Reveal as="h2" style={{ ...h2Style(m), marginBottom:'26px' }}>{S.availability.title}</Reveal>
        <Reveal>{bodyLines(S.availability.text, m)}</Reveal>
        <Reveal style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'8px 26px', marginTop:'10px' }}>
          <Link to="/flash" style={link}>{t('flash', lang) + ' →'}</Link>
          <Link to="/info/booking-notes" style={link}>{t('bookingNotes', lang)}</Link>
          <Link to="/faq" style={link}>{t('faq', lang)}</Link>
          <a href={`https://line.me/R/ti/p/${LINE_ID}`} target="_blank" rel="noopener noreferrer"
            style={{ ...link, color:'var(--warm)' }}>{'LINE ' + LINE_ID + ' →'}</a>
        </Reveal>
      </div>
      <SiteFooter />
    </AtmosPage>
  )
}
