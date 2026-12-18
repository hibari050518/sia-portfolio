import { Link } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { usePageTitle } from '../hooks/usePageTitle'
import ReadingShell from '../components/ReadingShell'
import { ARTICLES, INFO_PAGES, tx } from '../content/site'

function Row({ to, title, summary, last }) {
  return (
    <Link to={to} style={{ display:'block', padding:'22px 0', textDecoration:'none',
      borderTop:'1px solid rgba(255,255,255,0.14)',
      borderBottom: last ? '1px solid rgba(255,255,255,0.14)' : 'none' }}>
      <span style={{ display:'flex', justifyContent:'space-between', gap:'16px', alignItems:'baseline' }}>
        <span style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
          fontSize:'clamp(19px, 2.4vw, 24px)', lineHeight:1.5, color:'rgba(255,255,255,0.92)' }}>{title}</span>
        <span aria-hidden="true" style={{ color:'var(--ocean)' }}>→</span>
      </span>
      {summary && (
        <span style={{ display:'block', marginTop:'6px', fontSize:'14px', lineHeight:1.9,
          color:'rgba(255,255,255,0.66)' }}>{summary}</span>
      )}
    </Link>
  )
}

// 文章列表：我在意的事
export default function Journal() {
  const { lang } = useLang()
  usePageTitle(t('journalTitle', lang))

  return (
    <ReadingShell>
      <p style={{ fontSize:'12px', letterSpacing:'5px', textTransform:'uppercase',
        color:'var(--ocean)', marginBottom:'18px' }}>{t('journal', lang)}</p>
      <h1 style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
        fontSize:'clamp(28px, 4vw, 44px)', color:'rgba(255,255,255,0.94)',
        lineHeight:1.3, marginBottom:'40px' }}>{t('journalTitle', lang)}</h1>

      <div style={{ marginBottom:'64px' }}>
        {ARTICLES.map((a, i) => (
          <Row key={a.slug} to={'/journal/' + a.slug}
            title={tx(a.title, lang)} summary={tx(a.summary, lang)}
            last={i === ARTICLES.length - 1} />
        ))}
      </div>

      <h2 style={{ fontSize:'12px', fontWeight:400, letterSpacing:'5px', textTransform:'uppercase',
        color:'var(--ocean)', marginBottom:'14px' }}>{t('infoTitle', lang)}</h2>
      <div style={{ display:'flex', flexWrap:'wrap', gap:'4px 26px' }}>
        {INFO_PAGES.map(p => (
          <Link key={p.slug} to={'/info/' + p.slug} style={{ fontSize:'14px', letterSpacing:'1px',
            color:'rgba(255,255,255,0.72)', padding:'10px 0' }}>{tx(p.title, lang)}</Link>
        ))}
      </div>
    </ReadingShell>
  )
}
