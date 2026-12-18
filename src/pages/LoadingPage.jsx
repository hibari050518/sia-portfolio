import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import OpeningAnimation from '../components/OpeningAnimation'
import { fetchWorks, fetchFlash } from '../utils/sheets'

// 從首頁進入作品前的開場：手寫的 Sia tattooist 寫完、資料也準備好，就進站。
// ・不再固定等 5 秒：標誌寫得比較快（約 2.3 秒），同時預先載好下一頁的資料和第一張照片
// ・同一次瀏覽只播一次，之後從首頁進入會直接換頁
// ・點一下畫面（或按 Enter）可以直接進入
const SPEED   = 2.9    // 標誌書寫速度（原本 1.35）
const MIN_MS  = 2300   // 讓標誌寫完
const MAX_MS  = 6000   // 網路很慢時，最多等這麼久
const HOLD_MS = 200
const FADE_MS = 450
const SEEN    = 'sia-intro-seen'

const seenBefore = () => { try { return sessionStorage.getItem(SEEN) === '1' } catch { return false } }

export default function LoadingPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const target   = params.get('to') || '/works'
  const [skip]   = useState(seenBefore)
  const [pct, setPct] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const done = useRef(false)

  const leave = () => {
    if (done.current) return
    done.current = true
    try { sessionStorage.setItem(SEEN, '1') } catch { /* 無痕模式等情況可忽略 */ }
    setLeaving(true)
    setTimeout(() => navigate(target, { replace: true }), FADE_MS)
  }

  useEffect(() => {
    if (skip) { navigate(target, { replace: true }); return }
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const minMs  = reduce ? 600 : MIN_MS
    let ready = false
    // 預先載好下一頁的資料和第一張照片，進站後不用再等
    ;(target.startsWith('/flash') ? fetchFlash() : fetchWorks())
      .then(rows => {
        const first = (rows || []).find(r => r.image_url)?.image_url
        if (!first) return
        return new Promise(res => { const im = new Image(); im.onload = im.onerror = res; im.src = first })
      })
      .catch(() => {})
      .finally(() => { ready = true })

    const start = performance.now()
    let raf
    const tick = (now) => {
      const t = now - start
      const p = Math.min(t / minMs, 1)
      setPct(ready ? p : Math.min(p, 0.9))
      if ((ready && t >= minMs) || t >= MAX_MS) { setPct(1); setTimeout(leave, HOLD_MS); return }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (skip) return <div style={{ position:'fixed', inset:0, background:'#0e0e0e' }} />

  return (
    <div role="button" tabIndex={0} aria-label="進入網站"
      onClick={leave} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); leave() } }}
      style={{
        position:'fixed', inset:0, background:'#0e0e0e', cursor:'pointer', outline:'none',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'30px',
        opacity: leaving ? 0 : 1, transition:`opacity ${FADE_MS / 1000}s ease`, zIndex:999,
      }}>
      <OpeningAnimation speed={SPEED} style={{ width:'min(520px,88vw)' }} />
      {/* 進度：細線上一顆星點，和作品分頁的切換同一個語言 */}
      <div aria-hidden="true" style={{ position:'relative', width:'150px', height:'1px',
        background:'linear-gradient(to right, transparent, rgba(255,255,255,0.22) 15%, rgba(255,255,255,0.22) 85%, transparent)' }}>
        <div style={{ position:'absolute', left: (pct * 100) + '%', top:'50%', width:'4px', height:'4px', borderRadius:'50%',
          background:'#fff', transform:'translate(-50%,-50%)',
          boxShadow:'0 0 6px 1px rgba(255,255,255,0.85), 0 0 14px 3px rgba(200,145,110,0.5)' }} />
      </div>
    </div>
  )
}
