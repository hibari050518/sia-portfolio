import { Link, useParams } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { usePageTitle } from '../hooks/usePageTitle'
import ReadingShell from '../components/ReadingShell'
import { ARTICLES, INFO_PAGES, tx } from '../content/site'

// 文章與說明頁共用的閱讀版面
// kind = 'journal' 讀 ARTICLES；kind = 'info' 讀 INFO_PAGES
export default function Article({ kind = 'journal' }) {
  const { slug } = useParams()
  const { lang } = useLang()
  const list = kind === 'info' ? INFO_PAGES : ARTICLES
  const item = list.find(x => x.slug === slug)
  const title = item ? tx(item.title, lang) : t('notFound', lang)
  usePageTitle(title)

  const label = kind === 'info' ? t('infoTitle', lang) : t('journal', lang)
  const body  = item ? (item.body_i18n?.[lang] || item.body || []) : []

  return (
    <ReadingShell>
      <Link to="/journal" style={{ display:'inline-block', fontSize:'12px', letterSpacing:'2px',
        textTransform:'uppercase', color:'rgba(255,255,255,0.6)', padding:'10px 0', marginBottom:'18px' }}>
        {'← ' + t('journal', lang)}
      </Link>
      <article>
        <p style={{ fontSize:'12px', letterSpacing:'5px', textTransform:'uppercase',
          color:'var(--ocean)', marginBottom:'18px' }}>{label}</p>
        <h1 style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
          fontSize:'clamp(26px, 4vw, 42px)', color:'rgba(255,255,255,0.94)',
          lineHeight:1.35, marginBottom:'30px' }}>{title}</h1>

        {item && tx(item.summary, lang) && (
          <p style={{ fontSize:'16px', lineHeight:2.1, color:'rgba(255,255,255,0.8)',
            fontStyle:'italic', marginBottom:'34px',
            borderLeft:'1px solid rgba(255,255,255,0.22)', paddingLeft:'18px' }}>
            {tx(item.summary, lang)}
          </p>
        )}

        {body.map((para, i) => (
          <p key={i} style={{ fontSize:'16px', lineHeight:2.1, color:'rgba(255,255,255,0.82)',
            marginBottom:'24px' }}>{para}</p>
        ))}

        {item && item.draft && body.length === 0 && (
          <p style={{ fontSize:'14px', letterSpacing:'2px', color:'rgba(255,255,255,0.6)' }}>
            {t('drafting', lang)}
          </p>
        )}
      </article>
    </ReadingShell>
  )
}
