import { Link } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { usePageMeta } from '../hooks/usePageTitle'
import AtmosPage from '../components/AtmosPage'
import { Reveal } from '../components/Atmosphere'
import { ARTICLES, tx, firstText } from '../content/site'

// 文章列表：首頁第二屏的形制，標題一篇一篇浮現
export default function Journal() {
  const { lang } = useLang()
  const list = ARTICLES.filter(a => !a.draft)
  usePageMeta({ title: t('journal', lang), description: list.map(a => tx(a.title, lang)).join('、') })

  return (
    <AtmosPage>
      <Reveal delay={200} as="p" style={{ fontSize:'13px', letterSpacing:'5px', textTransform:'uppercase',
        color:'var(--ocean)', marginBottom:'16px' }}>Journal</Reveal>
      <Reveal delay={450} as="h1" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
        fontSize:'clamp(32px, 3.2vw, 46px)', lineHeight:1.3, color:'rgba(255,255,255,0.94)' }}>
        {t('journal', lang)}
      </Reveal>
      <Reveal delay={650} aria-hidden="true" style={{ width:'1px', height:'64px', margin:'34px auto 18px',
        background:'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />
      {list.map((a, i) => (
        <Reveal key={a.slug} delay={850 + i * 280} style={{ marginTop:'30px' }}>
          <Link to={'/journal/' + a.slug} style={{ display:'block', padding:'14px 0', textDecoration:'none' }}>
            <span style={{ display:'block', fontSize:'12px', letterSpacing:'3px', color:'rgba(255,255,255,0.5)',
              marginBottom:'10px' }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ display:'block', fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
              fontSize:'clamp(24px, 2.4vw, 30px)', lineHeight:1.4, color:'rgba(255,255,255,0.92)' }}>
              {tx(a.title, lang)}
            </span>
            {a.subtitle && (
              <span style={{ display:'block', marginTop:'8px', fontSize:'12px', letterSpacing:'2.5px',
                textTransform:'uppercase', color:'var(--ocean)' }}>{a.subtitle}</span>
            )}
            <span style={{ display:'block', margin:'14px auto 0', maxWidth:'26em', fontSize:'14px', lineHeight:2,
              color:'rgba(255,255,255,0.66)', fontStyle:'italic' }}>
              {firstText(a.blocks).slice(0, 44) + '…'}
            </span>
          </Link>
        </Reveal>
      ))}
    </AtmosPage>
  )
}
