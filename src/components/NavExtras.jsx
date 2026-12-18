import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'

function ExtraLink({ to, label, active }) {
  const [hov, setHov] = useState(false)
  return (
    <Link to={to} aria-current={active ? 'page' : undefined}
      style={{ fontSize:'12px', letterSpacing:'3px', textTransform:'uppercase',
        color: active || hov ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.5)',
        transition:'color 0.25s', textDecoration:'none' }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      {label}
    </Link>
  )
}

// 桌機版導覽列共用的三個入口：關於、文章、預約
// 原本每一頁的「預約」都連到舊的主站網址，現在統一連到站內的預約頁
export default function NavExtras() {
  const { pathname } = useLocation()
  const { lang } = useLang()
  return (
    <>
      <ExtraLink to="/projects" label={t('projects', lang)} active={pathname.startsWith('/projects')} />
      <ExtraLink to="/journal" label={t('journal', lang)} active={pathname.startsWith('/journal')} />
      <ExtraLink to="/about"   label={t('about', lang)}   active={pathname.startsWith('/about')} />
      <ExtraLink to="/faq"     label={t('faq', lang)}     active={pathname.startsWith('/faq')} />
      <Link to="/booking" aria-current={pathname.startsWith('/booking') ? 'page' : undefined}
        style={{ fontSize:'12px', letterSpacing:'2px', color:'var(--warm)', textDecoration:'none' }}>
        {t('booking', lang)}
      </Link>
    </>
  )
}
