import { useIsMobile } from '../hooks/useIsMobile'
import { MobileTopBar, MobileTabBar } from './MobileNav'
import SiteNav from './SiteNav'

const BG = '#111'

// 閱讀式版面：和作品詳情頁下半部一樣可以捲動，用來放文章與說明頁
export default function ReadingShell({ children }) {
  const isMobile = useIsMobile()

  if (isMobile) return (
    <div style={{ position:'fixed', inset:0, background:BG, overflow:'hidden' }}>
      <MobileTopBar />
      <main className="page-fade" style={{
        position:'absolute', top:'52px',
        bottom:'calc(62px + env(safe-area-inset-bottom, 0px))',
        left:0, right:0, overflowY:'auto', WebkitOverflowScrolling:'touch',
        padding:'40px 28px 64px',
      }}>
        {children}
      </main>
      <MobileTabBar />
    </div>
  )

  return (
    <div style={{ position:'fixed', inset:0, background:BG, overflowY:'auto' }}>
      <SiteNav />
      <main className="page-fade" style={{ maxWidth:'680px', margin:'0 auto', padding:'150px 28px 110px' }}>
        {children}
      </main>
    </div>
  )
}
