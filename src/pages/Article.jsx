import { Link, useParams } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { usePageMeta } from '../hooks/usePageTitle'
import { useIsMobile } from '../hooks/useIsMobile'
import AtmosPage from '../components/AtmosPage'
import { Reveal, ContentBlocks } from '../components/Atmosphere'
import { ARTICLES, INFO_PAGES, tx, firstText } from '../content/site'

// 文章與說明頁：首頁第二屏的形制，內容往下捲動逐段浮現
export default function Article({ kind = 'journal' }) {
  const { slug } = useParams()
  const { lang } = useLang()
  const isMobile = useIsMobile()
  const list  = kind === 'info' ? INFO_PAGES : ARTICLES
  const item  = list.find(x => x.slug === slug)
  const title = item ? tx(item.title, lang) : t('notFound', lang)
  usePageMeta({ title, description: item ? firstText(item.blocks) : '' })

  const published = ARTICLES.filter(a => !a.draft)
  const idx  = kind === 'journal' ? published.findIndex(a => a.slug === slug) : -1
  const next = idx >= 0 && idx < published.length - 1 ? published[idx + 1] : null

  return (
    <AtmosPage>
      <Reveal delay={100}>
        <Link to="/journal" style={{ display:'inline-block', fontSize:'12px', letterSpacing:'3px',
          textTransform:'uppercase', color:'rgba(255,255,255,0.6)', padding:'10px 0', marginBottom:'26px' }}>
          {'← ' + t('journal', lang)}
        </Link>
      </Reveal>
      <article>
        {item?.subtitle && (
          <Reveal delay={250} as="p" style={{ fontSize:'12px', letterSpacing:'3px', textTransform:'uppercase',
            color:'var(--ocean)', marginBottom:'16px', lineHeight:1.8 }}>{item.subtitle}</Reveal>
        )}
        <Reveal delay={450} as="h1" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
          fontSize:'clamp(32px, 3.2vw, 46px)', lineHeight:1.3, color:'rgba(255,255,255,0.94)' }}>
          {title}
        </Reveal>
        {item?.tags && item.tags.length > 0 && (
          <Reveal delay={550} style={{ marginTop:'18px', display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'4px 16px' }}>
            {item.tags.map(tag => (
              <Link key={tag} to={'/journal?tag=' + encodeURIComponent(tag)} style={{ padding:'8px 0',
                fontSize:'13px', letterSpacing:'1.5px', color:'var(--gold)', textDecoration:'none' }}>{'＃' + tag}</Link>
            ))}
          </Reveal>
        )}
        <Reveal delay={650} aria-hidden="true" style={{ width:'1px', height:'64px', margin:'34px auto 40px',
          background:'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />
        <ContentBlocks blocks={item?.blocks} lang={lang} compact={isMobile} />
        {item && item.draft && (!item.blocks || item.blocks.length === 0) && (
          <Reveal as="p" style={{ fontSize:'14px', letterSpacing:'2px', color:'rgba(255,255,255,0.6)' }}>
            {t('drafting', lang)}
          </Reveal>
        )}
      </article>
      <Reveal style={{ marginTop:'90px', display:'flex', flexDirection:'column', alignItems:'center', gap:'6px' }}>
        {next && (
          <Link to={'/journal/' + next.slug} style={{ padding:'12px 0', textDecoration:'none' }}>
            <span style={{ display:'block', fontSize:'12px', letterSpacing:'3px', color:'rgba(255,255,255,0.5)' }}>NEXT</span>
            <span style={{ display:'block', marginTop:'6px', fontFamily:'var(--serif)', fontStyle:'italic',
              fontSize:'22px', color:'rgba(255,255,255,0.9)' }}>{tx(next.title, lang) + ' →'}</span>
          </Link>
        )}
        <p style={{ marginTop:'40px', fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.3)' }}>© SIA TATTOOIST</p>
      </Reveal>
    </AtmosPage>
  )
}
