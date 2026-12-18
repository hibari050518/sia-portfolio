import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { usePageMeta } from '../hooks/usePageTitle'
import AtmosPage from '../components/AtmosPage'
import SiteFooter from '../components/SiteFooter'
import { Reveal, TagChip, ContentBlocks } from '../components/Atmosphere'
import { FAQ, FAQ_STAGES } from '../content/site'
import { PROD_HOSTS, LINE_ID } from '../config'

function Item({ item, id, lang }) {
  const [open, setOpen] = useState(false)
  const empty = !item.blocks || item.blocks.length === 0
  return (
    <div style={{ borderTop:'1px solid rgba(255,255,255,0.14)' }}>
      <h3 style={{ margin:0 }}>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}
          style={{ width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center', gap:'16px',
            padding:'20px 2px', minHeight:'56px', textAlign:'left', cursor:'pointer',
            fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize:'19px', lineHeight:1.6,
            color:'rgba(255,255,255,0.92)' }}>
          <span>
            {item.q}
            {item.draft && (
              <span style={{ marginLeft:'10px', fontFamily:'inherit', fontStyle:'normal', fontSize:'11px',
                letterSpacing:'2px', color:'var(--gold)', border:'1px solid rgba(205,180,142,0.5)',
                padding:'1px 8px', verticalAlign:'middle' }}>{t('draftLabel', lang)}</span>
            )}
          </span>
          <span aria-hidden="true" style={{ flex:'none', fontSize:'20px', color:'var(--ocean)',
            transform: open ? 'rotate(45deg)' : 'none', transition:'transform 0.3s ease' }}>+</span>
        </button>
      </h3>
      <div id={id} hidden={!open} style={{ padding:'0 2px 18px', textAlign:'left' }}>
        {empty
          ? <p style={{ fontSize:'14px', color:'rgba(255,255,255,0.6)' }}>{t('draftAnswer', lang)}</p>
          : <ContentBlocks blocks={item.blocks} lang={lang} compact />}
      </div>
    </div>
  )
}

// 常見問題：依客人所在的階段分類；手風琴展開；正式站只顯示已公開的題目
export default function Faq() {
  const { lang } = useLang()
  const [params, setParams] = useSearchParams()
  const isProd = PROD_HOSTS.includes(window.location.hostname)
  const list   = FAQ.filter(f => !isProd || !f.draft)
  const stages = FAQ_STAGES.filter(s => list.some(f => f.stage === s))
  const active = stages.includes(params.get('stage')) ? params.get('stage') : ''
  const pick   = (s) => setParams(s ? { stage: s } : {}, { replace: true })

  usePageMeta({ title: t('faq', lang), description: list.map(f => f.q).join(' ') })

  // 給搜尋引擎的結構化資料：只放已公開、有答案的題目
  useEffect(() => {
    const answered = FAQ.filter(f => !f.draft && f.blocks && f.blocks.length)
    if (!answered.length) return
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.text = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: answered.map(f => ({ '@type': 'Question', name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.blocks.filter(b => b.t === 'p').map(b => b.text.replace(/\n/g, '')).join('') } })),
    })
    document.head.appendChild(el)
    return () => el.remove()
  }, [])

  const shown = active ? [active] : stages

  return (
    <AtmosPage width={720}>
      <Reveal delay={200} as="p" style={{ fontSize:'13px', letterSpacing:'5px', textTransform:'uppercase',
        color:'var(--ocean)', marginBottom:'16px' }}>FAQ</Reveal>
      <Reveal delay={450} as="h1" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
        fontSize:'clamp(32px, 3.2vw, 46px)', lineHeight:1.3, color:'rgba(255,255,255,0.94)' }}>
        {t('faq', lang)}
      </Reveal>
      <Reveal delay={650} aria-hidden="true" style={{ width:'1px', height:'56px', margin:'30px auto 26px',
        background:'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />
      {list.length > 0 && <Reveal delay={800} role="group" aria-label={t('filterTags', lang)}
        style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'10px', marginBottom:'34px' }}>
        <TagChip label={t('allTags', lang)} active={!active} onClick={() => pick('')} />
        {stages.map(s => <TagChip key={s} label={s} active={active === s} onClick={() => pick(s)} />)}
      </Reveal>}

      {list.length === 0 && (
        <Reveal delay={800} style={{ textAlign:'center', marginBottom:'40px' }}>
          <p style={{ fontSize:'15px', lineHeight:2, color:'rgba(255,255,255,0.75)', marginBottom:'22px' }}>{t('faqEmpty', lang)}</p>
          <a href={`https://line.me/R/ti/p/${LINE_ID}`} target="_blank" rel="noopener noreferrer" style={{
            display:'inline-block', padding:'13px 26px', border:'1px solid rgba(255,255,255,0.35)',
            fontSize:'13px', letterSpacing:'3px', color:'rgba(255,255,255,0.9)', textDecoration:'none' }}>
            LINE {LINE_ID} →</a>
        </Reveal>
      )}
      {shown.map((s, gi) => (
        <Reveal key={active + s} delay={900 + gi * 150} as="section" style={{ marginTop: gi ? '46px' : 0 }}>
          <h2 style={{ fontSize:'13px', fontWeight:400, letterSpacing:'4px', color:'var(--gold)', marginBottom:'8px' }}>{s}</h2>
          <div style={{ borderBottom:'1px solid rgba(255,255,255,0.14)' }}>
            {list.filter(f => f.stage === s).map((f, i) => (
              <Item key={f.q} item={f} id={'faq-' + gi + '-' + i} lang={lang} />
            ))}
          </div>
        </Reveal>
      ))}
      <SiteFooter />
    </AtmosPage>
  )
}
