import { useState } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'
import { MobileTopBar, MobileTabBar } from './MobileNav'
import SiteNav from './SiteNav'
import { AtmosphereStyles, StarField, Texture, useCursorTrail, BG } from './Atmosphere'

// 首頁第二屏的形制：深色底、底部質感、漂浮星點，內容置中往下捲動浮現
export default function AtmosPage({ children, width = 560, progress = false }) {
  const isMobile = useIsMobile()
  const trail    = useCursorTrail()
  const [ratio, setRatio] = useState(0)
  const onScroll = progress ? (e) => {
    const el = e.currentTarget
    const max = el.scrollHeight - el.clientHeight
    setRatio(max > 0 ? Math.min(1, el.scrollTop / max) : 0)
  } : undefined

  return (
    <div style={{ position:'fixed', inset:0, background:BG, overflow:'hidden' }}
      onMouseMove={isMobile ? undefined : trail.onMouseMove}>
      <AtmosphereStyles />
      {isMobile && <MobileTopBar />}
      <Texture />
      <StarField />
      {!isMobile && <div ref={trail.layerRef} aria-hidden="true" />}
      {!isMobile && <SiteNav />}
      {!isMobile && (
        <div aria-hidden="true" style={{ position:'absolute', top:0, left:0, right:0, height:'110px', zIndex:20,
          pointerEvents:'none', background:`linear-gradient(to bottom, ${BG} 30%, rgba(17,17,17,0))` }} />
      )}
      {progress && (
        <div aria-hidden="true" style={{ position:'absolute', left:0, right:0, top: isMobile ? 'var(--topbar)' : 0,
          height:'2px', zIndex:40, background:'rgba(255,255,255,0.06)', pointerEvents:'none' }}>
          <div style={{ height:'100%', width:(ratio * 100).toFixed(1) + '%', background:'var(--ocean)' }} />
        </div>
      )}
      <main className="atm-scroll" onScroll={onScroll} style={{
        position:'absolute', left:0, right:0, zIndex:10, overflowY:'auto', WebkitOverflowScrolling:'touch',
        top: isMobile ? 'var(--topbar)' : 0,
        bottom: isMobile ? 'calc(62px + env(safe-area-inset-bottom, 0px))' : 0,
      }}>
        <div style={{ maxWidth: width + 'px', margin:'0 auto', textAlign:'center',
          padding: isMobile ? '56px 32px 80px' : '22vh 24px 120px' }}>
          {children}
        </div>
      </main>
      {isMobile && <MobileTabBar />}
    </div>
  )
}
