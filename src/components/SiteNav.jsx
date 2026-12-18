import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import NavExtras from './NavExtras'
import LangSwitcher from './LangSwitcher'

function NavLink({ to, label, active }) {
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

// 桌機版頂部導覽（新頁面共用，樣式和作品頁一致）
export default function SiteNav() {
  const { pathname } = useLocation()
  const { lang } = useLang()
  const [navIn, setNavIn] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setNavIn(true), 300)
    return () => clearTimeout(timer)
  }, [])
  return (
    <nav aria-label="Main" style={{
      position:'absolute', top:0, left:0, right:0, zIndex:30,
      display:'flex', justifyContent:'space-between', alignItems:'center',
      padding:'28px 44px',
      opacity: navIn ? 1 : 0, transition:'opacity 0.6s ease',
    }}>
      <Link to="/" style={{ fontSize:'13px', letterSpacing:'4px',
        color:'rgba(255,255,255,0.85)', fontFamily:'var(--serif)', textDecoration:'none' }}>
        SIA TATTOOIST
      </Link>
      <div style={{ display:'flex', gap:'36px', alignItems:'center' }}>
        <NavLink to="/works" label={t('works', lang)} active={pathname.startsWith('/works')} />
        <NavLink to="/flash" label={t('flash', lang)} active={pathname.startsWith('/flash')} />
        <NavExtras />
        <LangSwitcher />
      </div>
    </nav>
  )
}
