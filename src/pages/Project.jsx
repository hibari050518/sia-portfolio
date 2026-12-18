import { Link, useParams } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { usePageMeta } from '../hooks/usePageTitle'
import { useIsMobile } from '../hooks/useIsMobile'
import AtmosPage from '../components/AtmosPage'
import SiteFooter from '../components/SiteFooter'
import { Reveal, ContentBlocks } from '../components/Atmosphere'
import { StatusChip } from './Projects'
import { PROJECTS, projectDates } from '../content/site'
import { PROD_HOSTS } from '../config'

// 計畫內頁：首頁第二屏的閱讀形制，上方是日期、地點、合作對象
export default function Project() {
  const { slug } = useParams()
  const { lang } = useLang()
  const isMobile = useIsMobile()
  const isProd = PROD_HOSTS.includes(window.location.hostname)
  const p = PROJECTS.find(x => x.slug === slug && (!isProd || !x.draft))
  usePageMeta({ title: p ? p.title : t('notFound', lang), description: p?.summary || '' })

  const rows = p ? [
    [t('dateLabel', lang), projectDates(p)],
    [t('placeLabel', lang), p.place],
    [t('partnersLabel', lang), p.partners],
  ].filter(r => r[1]) : []

  return (
    <AtmosPage width={620}>
      <Reveal delay={100}>
        <Link to="/projects" style={{ display:'inline-block', fontSize:'12px', letterSpacing:'3px',
          color:'rgba(255,255,255,0.6)', padding:'10px 0', marginBottom:'26px' }}>{'← ' + t('projects', lang)}</Link>
      </Reveal>
      {!p ? (
        <Reveal as="h1" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize:'32px' }}>{t('notFound', lang)}</Reveal>
      ) : (
        <article>
          <Reveal delay={250} as="p" style={{ fontSize:'12px', letterSpacing:'4px', color:'var(--ocean)', marginBottom:'16px' }}>
            {p.type}{p.draft && <span style={{ marginLeft:'10px', color:'var(--gold)' }}>{t('draftLabel', lang)}</span>}
          </Reveal>
          <Reveal delay={450} as="h1" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
            fontSize:'clamp(30px, 3.2vw, 46px)', lineHeight:1.3, color:'rgba(255,255,255,0.94)' }}>{p.title}</Reveal>
          <Reveal delay={600} style={{ marginTop:'16px' }}><StatusChip p={p} lang={lang} /></Reveal>
          {rows.length > 0 && (
            <Reveal delay={700} as="dl" style={{ margin:'30px auto 0', display:'grid', gridTemplateColumns:'auto auto',
              justifyContent:'center', gap:'8px 18px', textAlign:'left', fontSize:'14px' }}>
              {rows.map(([k, v]) => [
                <dt key={k + 'k'} style={{ letterSpacing:'2px', color:'rgba(255,255,255,0.55)' }}>{k}</dt>,
                <dd key={k + 'v'} style={{ margin:0, color:'rgba(255,255,255,0.85)' }}>{v}</dd>,
              ])}
            </Reveal>
          )}
          <Reveal delay={800} aria-hidden="true" style={{ width:'1px', height:'56px', margin:'30px auto 30px',
            background:'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />
          {p.summary && (
            <Reveal as="p" style={{ fontSize:'16px', lineHeight:2.1, fontStyle:'italic', color:'rgba(255,255,255,0.82)',
              marginBottom:'26px' }}>{p.summary}</Reveal>
          )}
          <ContentBlocks blocks={p.blocks} lang={lang} compact={isMobile} />
          <Reveal style={{ marginTop:'40px' }}>
            <Link to={p.type === '認領圖檔期' ? '/flash' : '/booking'} style={{ display:'inline-block', padding:'13px 36px',
              border:'1px solid var(--warm)', color:'var(--warm)', fontSize:'12px', letterSpacing:'3.5px', textDecoration:'none' }}>
              {(p.type === '認領圖檔期' ? t('seeFlash', lang) : t('booking', lang)) + ' →'}
            </Link>
          </Reveal>
        </article>
      )}
      <SiteFooter />
    </AtmosPage>
  )
}
