import { useSearchParams } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { usePageMeta } from '../hooks/usePageTitle'
import { useIsMobile } from '../hooks/useIsMobile'
import AtmosPage from '../components/AtmosPage'
import { Reveal, ArticleCard, TagChip } from '../components/Atmosphere'
import SiteFooter from '../components/SiteFooter'
import { ARTICLES, tx } from '../content/site'

// 文章列表：首頁第二屏的氛圍，文章以卡片呈現，可用標籤篩選（網址 ?tag=）
export default function Journal() {
  const { lang } = useLang()
  const isMobile = useIsMobile()
  const [params, setParams] = useSearchParams()
  const list   = ARTICLES.filter(a => !a.draft)
  const tags   = [...new Set(list.flatMap(a => a.tags || []))]
  const active = tags.includes(params.get('tag')) ? params.get('tag') : ''
  const shown  = active ? list.filter(a => (a.tags || []).includes(active)) : list

  usePageMeta({ title: active ? t('journal', lang) + '：' + active : t('journal', lang),
    description: list.map(a => tx(a.title, lang)).join('、') })

  const pick = (tag) => setParams(tag ? { tag } : {}, { replace: true })

  return (
    <AtmosPage width={980}>
      <Reveal delay={200} as="p" style={{ fontSize:'13px', letterSpacing:'5px', textTransform:'uppercase',
        color:'var(--ocean)', marginBottom:'16px' }}>Journal</Reveal>
      <Reveal delay={450} as="h1" style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300,
        fontSize:'clamp(32px, 3.2vw, 46px)', lineHeight:1.3, color:'rgba(255,255,255,0.94)' }}>
        {t('journal', lang)}
      </Reveal>
      <Reveal delay={650} aria-hidden="true" style={{ width:'1px', height:'56px', margin:'30px auto 26px',
        background:'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />

      <Reveal delay={800} role="group" aria-label={t('filterTags', lang)}
        style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'10px', marginBottom:'40px' }}>
        <TagChip label={t('allTags', lang)} active={!active} onClick={() => pick('')} />
        {tags.map(tag => (
          <TagChip key={tag} label={'＃' + tag} active={active === tag} onClick={() => pick(tag)} />
        ))}
      </Reveal>

      <p aria-live="polite" style={{ position:'absolute', width:'1px', height:'1px', overflow:'hidden', clip:'rect(0 0 0 0)' }}>
        {shown.length + ' ' + t('journal', lang)}
      </p>

      <div style={{ display:'grid', gap: isMobile ? '16px' : '22px',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {shown.map((a, i) => (
          <Reveal key={active + a.slug} delay={950 + i * 160} style={{ height:'100%' }}>
            <ArticleCard a={a} index={list.indexOf(a)} lang={lang} />
          </Reveal>
        ))}
      </div>
      <SiteFooter />
    </AtmosPage>
  )
}
