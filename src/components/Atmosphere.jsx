import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { tx, firstText } from '../content/site'

// ═══════════════════════════════════════════════════
// 作品集首頁的氛圍元件：星點、呼吸側圖、游標光點、捲動浮現
// 動畫參數照搬 Home.jsx，讓新頁面和首頁是同一套表現
// ═══════════════════════════════════════════════════

export const BG = '#111'
export const TEXTURE_URL = 'https://pub-3710d2f605bf433c8902b146670ddf3d.r2.dev/%E8%A1%8C%E5%8B%95%E7%89%88%E8%83%8C%E6%99%AF.jpg'
const BREATH_CYCLE  = 4400
const SWAP_INTERVAL = 4000

const CSS = `
@keyframes particleDrift {
  0%   { transform: translate(0, 0)         scale(1);    opacity: 0;    }
  8%   { opacity: 0.75; }
  35%  { transform: translate(9px,  -8vh)   scale(0.92); opacity: 0.65; }
  65%  { transform: translate(-6px, -18vh)  scale(0.78); opacity: 0.35; }
  90%  { opacity: 0.08; }
  100% { transform: translate(4px,  -26vh)  scale(0.6);  opacity: 0;    }
}
@keyframes breatheImg {
  0%,100% { transform:scale(1.0);   opacity:1;    }
  50%      { transform:scale(1.045); opacity:0.85; }
}
@keyframes trailDrift {
  0%   { opacity: 0.50; transform: translate(0, 0) scale(1); }
  15%  { opacity: 0.60; }
  50%  { opacity: 0.35; transform: translate(0, -8px) scale(0.82); }
  85%  { opacity: 0.10; transform: translate(0, -16px) scale(0.65); }
  100% { opacity: 0;    transform: translate(0, -22px) scale(0.5); }
}
@keyframes scrollFlow { 0% { top: -28px; } 100% { top: 56px; } }
.atm-scroll { scrollbar-width: none; -ms-overflow-style: none; }
.atm-scroll::-webkit-scrollbar { display: none; }
.atm-card { transition: border-color 0.3s ease, background 0.3s ease; }
.atm-card:hover { border-color: rgba(255,255,255,0.42) !important; background: rgba(31,48,64,0.55) !important; }
.atm-chip { transition: border-color 0.25s ease, color 0.25s ease, background 0.25s ease; }
.atm-chip:hover { border-color: rgba(255,255,255,0.55) !important; color: rgba(255,255,255,0.95) !important; }
`
export function AtmosphereStyles() {
  return <style>{CSS}</style>
}

// 首頁桌機版的星點位置（同一組數值）
const PARTICLES = [
  { x: 15, y:  4, sz: 2, dur: '18s',   d: '1.2s',  op: 0.40 },
  { x: 38, y:  8, sz: 2, dur: '20s',   d: '3.5s',  op: 0.45 },
  { x: 62, y:  5, sz: 2, dur: '17s',   d: '0.8s',  op: 0.38 },
  { x: 84, y: 12, sz: 2, dur: '21s',   d: '2.6s',  op: 0.42 },
  { x: 22, y: 16, sz: 3, dur: '16s',   d: '4.0s',  op: 0.50 },
  { x: 72, y: 20, sz: 2, dur: '19s',   d: '1.8s',  op: 0.44 },
  { x:  8, y: 28, sz: 2, dur: '17s',   d: '0.4s',  op: 0.48 },
  { x: 48, y: 32, sz: 3, dur: '15.5s', d: '2.0s',  op: 0.55 },
  { x: 90, y: 36, sz: 2, dur: '18s',   d: '5.2s',  op: 0.40 },
  { x: 32, y: 42, sz: 2, dur: '20s',   d: '1.5s',  op: 0.52 },
  { x: 68, y: 46, sz: 3, dur: '16s',   d: '3.2s',  op: 0.58 },
  { x: 14, y: 50, sz: 2, dur: '19s',   d: '0.6s',  op: 0.45 },
  { x: 46, y: 55, sz: 3, dur: '16.5s', d: '0.0s',  op: 0.5  },
  { x: 50, y: 60, sz: 4, dur: '18.0s', d: '3.2s',  op: 1.0  },
  { x: 57, y: 63, sz: 3, dur: '15.5s', d: '1.8s',  op: 0.22 },
  { x: 36, y: 65, sz: 4, dur: '19.2s', d: '0.8s',  op: 0.22 },
  { x: 52, y: 68, sz: 3, dur: '16.8s', d: '4.5s',  op: 1.0  },
  { x: 60, y: 67, sz: 4, dur: '17.6s', d: '2.0s',  op: 0.5  },
  { x: 40, y: 72, sz: 3, dur: '20.0s', d: '1.2s',  op: 0.22 },
  { x: 56, y: 74, sz: 4, dur: '15.8s', d: '5.0s',  op: 0.5  },
  { x: 68, y: 72, sz: 3, dur: '18.4s', d: '0.4s',  op: 1.0  },
  { x: 24, y: 77, sz: 4, dur: '17.2s', d: '3.6s',  op: 0.22 },
  { x: 42, y: 79, sz: 5, dur: '19.5s', d: '1.5s',  op: 0.5  },
  { x: 58, y: 78, sz: 4, dur: '16.2s', d: '0.6s',  op: 1.0  },
  { x: 74, y: 77, sz: 3, dur: '18.8s', d: '2.8s',  op: 0.22 },
  { x: 34, y: 84, sz: 3, dur: '17.8s', d: '4.2s',  op: 0.5  },
  { x: 62, y: 83, sz: 4, dur: '16.6s', d: '1.0s',  op: 0.22 },
  { x: 18, y: 88, sz: 3, dur: '19.0s', d: '2.2s',  op: 0.22 },
  { x: 44, y: 91, sz: 3, dur: '17.4s', d: '0.3s',  op: 1.0  },
  { x: 56, y: 90, sz: 4, dur: '15.8s', d: '3.8s',  op: 0.5  },
  { x: 72, y: 89, sz: 3, dur: '20.4s', d: '5.2s',  op: 0.22 },
  { x: 80, y: 89, sz: 3, dur: '18.2s', d: '1.4s',  op: 0.5  },
]

// 漂浮星點：延遲漸入，避免進場太亮
export function StarField() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setOn(true), 600)
    return () => clearTimeout(timer)
  }, [])
  return (
    <div aria-hidden="true" style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:9,
      opacity: on ? 1 : 0, transition:'opacity 3s ease 0.6s' }}>
      {PARTICLES.map((p, i) => (
        <div key={i} style={{
          position:'fixed', left:`${p.x}vw`, top:`${p.y}vh`,
          width:`${p.sz}px`, height:`${p.sz}px`, borderRadius:'50%',
          background:`radial-gradient(circle, rgba(255,255,255,${(0.95 * p.op).toFixed(2)}) 0%, rgba(255,255,255,${(0.3 * p.op).toFixed(2)}) 60%, transparent 100%)`,
          boxShadow:`0 0 ${p.sz * 2}px ${p.sz}px rgba(255,255,255,${(0.18 * p.op).toFixed(2)})`,
          animation:`particleDrift ${p.dur} ease-in-out infinite`,
          animationDelay:p.d,
        }} />
      ))}
    </div>
  )
}

// 手機版首頁第二屏的底部質感背景
export function Texture() {
  return (
    <div aria-hidden="true" style={{ position:'absolute', inset:0, pointerEvents:'none',
      backgroundImage:`url('${TEXTURE_URL}')`,
      backgroundSize:'cover', backgroundPosition:'center bottom', opacity:0.18,
      maskImage:'linear-gradient(to bottom, transparent 0%, black 40%, black 100%)',
      WebkitMaskImage:'linear-gradient(to bottom, transparent 0%, black 40%, black 100%)',
    }} />
  )
}

// 桌機版首頁的游標光點拖尾（使用者設定減少動態時不出現）
export function useCursorTrail() {
  const layerRef = useRef(null)
  const lastRef  = useRef(0)
  const prevRef  = useRef({ x: 0, y: 0 })
  const onMouseMove = useCallback((e) => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const now = Date.now()
    if (now - lastRef.current < 130) return
    lastRef.current = now
    const layer = layerRef.current
    if (!layer) return
    const dx = e.clientX - prevRef.current.x
    const dy = e.clientY - prevRef.current.y
    const speed = Math.sqrt(dx * dx + dy * dy)
    prevRef.current = { x: e.clientX, y: e.clientY }
    if (speed < 3) return
    const nx = dx / speed, ny = dy / speed
    const offset = 18 + Math.random() * 28
    const x = e.clientX - nx * offset + (Math.random() - 0.5) * 18
    const y = e.clientY - ny * offset + (Math.random() - 0.5) * 18
    const sz = 2.5 + Math.random() * 4
    const dur = 3.5 + Math.random() * 3
    const el = document.createElement('div')
    el.style.cssText = [
      'position:fixed', `left:${x - sz / 2}px`, `top:${y - sz / 2}px`,
      `width:${sz}px`, `height:${sz}px`, 'border-radius:50%',
      'background:radial-gradient(circle,rgba(255,255,255,0.60) 0%,rgba(200,235,245,0.20) 55%,transparent 100%)',
      `box-shadow:0 0 ${sz * 2}px ${sz * 0.8}px rgba(200,235,245,0.18)`,
      `animation:trailDrift ${dur}s ease-out forwards`,
      'pointer-events:none', 'z-index:55',
    ].join(';')
    layer.appendChild(el)
    setTimeout(() => el.remove(), dur * 1000)
  }, [])
  return { layerRef, onMouseMove }
}

// 首頁的呼吸側圖
function SideImage({ src, side, vertPos = 'center', width }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), side === 'left' ? 500 : 1800)
    return () => clearTimeout(timer)
  }, [side])
  const vertMap = { top: '20%', center: '50%', bottom: '80%' }
  return (
    <div aria-hidden="true" style={{
      position:'absolute', top:0, bottom:0, [side]:0, width, overflow:'hidden',
      opacity: visible ? 1 : 0, transition:'opacity 1.8s ease',
    }}>
      <img src={src} alt="" style={{
        width:'100%', height:'100%', objectFit:'cover', objectPosition:`center ${vertMap[vertPos]}`,
        filter:'brightness(0.78)',
        animation:`breatheImg ${BREATH_CYCLE}ms ease-in-out infinite`,
        animationDelay: side === 'left' ? '0ms' : `${BREATH_CYCLE * 0.5}ms`,
      }} />
      <div style={{ position:'absolute', top:0, left:0, right:0, height:'38%',
        background:`linear-gradient(to bottom, ${BG} 0%, transparent 100%)` }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'38%',
        background:`linear-gradient(to top, ${BG} 0%, transparent 100%)` }} />
      <div style={{ position:'absolute', top:0, bottom:0, [side]:0, width:'20%',
        background: side === 'left' ? `linear-gradient(to right, ${BG}, transparent)` : `linear-gradient(to left, ${BG}, transparent)` }} />
      <div style={{ position:'absolute', top:0, bottom:0, [side === 'left' ? 'right' : 'left']:0, width:'35%',
        background: side === 'left' ? `linear-gradient(to left, ${BG}, transparent)` : `linear-gradient(to right, ${BG}, transparent)` }} />
    </div>
  )
}

const VERT = ['top', 'center', 'bottom']

// 左右兩側作品照片輪替並呼吸（和首頁一樣，右側晚半拍）
export function BreathingSides({ images, width = '32%' }) {
  const left  = images.filter((_, i) => i % 2 === 0)
  const right = images.filter((_, i) => i % 2 === 1)
  const [l, setL] = useState({ idx: 0, key: 0, vert: 'center' })
  const [r, setR] = useState({ idx: 0, key: 0, vert: 'bottom' })
  const next = (s, n) => ({ idx: (s.idx + 1) % n, key: s.key + 1, vert: VERT[(VERT.indexOf(s.vert) + 1) % VERT.length] })

  useEffect(() => {
    if (left.length < 2) return
    const timer = setInterval(() => setL(s => next(s, left.length)), SWAP_INTERVAL)
    return () => clearInterval(timer)
  }, [left.length])

  useEffect(() => {
    if (right.length < 2) return
    let timer
    const delay = setTimeout(() => {
      timer = setInterval(() => setR(s => next(s, right.length)), SWAP_INTERVAL)
    }, SWAP_INTERVAL / 2)
    return () => { clearTimeout(delay); clearInterval(timer) }
  }, [right.length])

  return (
    <>
      {left.length > 0 && <SideImage key={'L' + l.key} src={left[l.idx % left.length]} side="left" vertPos={l.vert} width={width} />}
      {right.length > 0 && <SideImage key={'R' + r.key} src={right[r.idx % right.length]} side="right" vertPos={r.vert} width={width} />}
    </>
  )
}

// 捲動到才浮現（首頁第二屏的出場方式）
export function Reveal({ as: Tag = 'div', delay = 0, style, children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { setShown(true); return }
    const io = new IntersectionObserver((entries) => {
      if (entries.some(e => e.isIntersecting)) { setShown(true); io.disconnect() }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} {...rest} style={{
      opacity: shown ? 1 : 0,
      transform: shown ? 'translateY(0)' : 'translateY(18px)',
      transition: `opacity 0.95s ease ${delay}ms, transform 0.95s ease ${delay}ms`,
      ...style,
    }}>{children}</Tag>
  )
}

// 首頁手機版的「scroll down」流動線
export function ScrollHint({ visible }) {
  return (
    <div aria-hidden="true" style={{
      position:'absolute', zIndex:25, bottom:'36px', left:'50%', transform:'translateX(-50%)',
      display:'flex', flexDirection:'column', alignItems:'center', gap:'16px',
      opacity: visible ? 1 : 0, transition:'opacity 0.4s ease', pointerEvents:'none',
    }}>
      <span style={{ fontSize:'11px', letterSpacing:'4px', textTransform:'uppercase', color:'rgba(255,255,255,0.5)' }}>scroll down</span>
      <div style={{ width:'1px', height:'96px', position:'relative', overflow:'hidden', background:'rgba(255,255,255,0.10)' }}>
        <div style={{ position:'absolute', left:0, right:0, height:'32px',
          background:'linear-gradient(to bottom, transparent, rgba(255,255,255,0.60), transparent)',
          animation:'scrollFlow 1.65s ease-in-out infinite' }} />
      </div>
    </div>
  )
}

// 內容區塊（關於與文章共用）
export function ContentBlocks({ blocks, lang, compact }) {
  const body = compact ? '15px' : '16px'
  return (blocks || []).map((b, i) => {
    if (b.t === 'mark') return (
      <Reveal key={i} aria-hidden="true" style={{ margin: compact ? '44px 0' : '64px 0',
        fontSize:'18px', color:'rgba(255,255,255,0.55)' }}>{b.text}</Reveal>
    )
    if (b.t === 'h2') return (
      <Reveal key={i} id={'sec-' + i} style={{ margin: compact ? '64px 0 22px' : '96px 0 28px', scrollMarginTop: compact ? '44px' : '120px' }}>
        {b.en && <p style={{ fontSize:'12px', letterSpacing:'4.5px', textTransform:'uppercase',
          color:'var(--ocean)', marginBottom:'14px' }}>{b.en}</p>}
        <h2 style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, whiteSpace:'pre-line',
          fontSize: compact ? '23px' : 'clamp(24px, 2.2vw, 32px)', lineHeight:1.55,
          color:'rgba(255,255,255,0.94)' }}>{tx(b.text, lang)}</h2>
      </Reveal>
    )
    if (b.t === 'h3') return (
      <Reveal key={i} style={{ margin: compact ? '40px 0 12px' : '52px 0 14px' }}>
        <h3 style={{ fontWeight:400, fontSize: compact ? '17px' : '18px', letterSpacing:'2px',
          color:'var(--gold)', lineHeight:1.6 }}>{tx(b.text, lang)}</h3>
        {b.en && <p style={{ marginTop:'4px', fontSize:'12px', letterSpacing:'3px', textTransform:'uppercase',
          color:'rgba(255,255,255,0.55)' }}>{b.en}</p>}
      </Reveal>
    )
    if (b.t === 'ul') return (
      <Reveal key={i} as="ul" style={{ listStyle:'none', padding:0, margin: compact ? '0 0 22px' : '0 0 26px' }}>
        {b.items.map((it, k) => (
          <li key={k} style={{ position:'relative', paddingLeft:'18px', fontSize: body, lineHeight:2, fontVariantNumeric:'lining-nums',
            letterSpacing:'0.5px', color:'rgba(255,255,255,0.8)', marginBottom:'8px' }}>
            <span aria-hidden="true" style={{ position:'absolute', left:'2px', top:'0.85em', width:'4px', height:'4px',
              borderRadius:'50%', background:'rgba(255,255,255,0.55)' }} />
            {tx(it, lang)}
          </li>
        ))}
      </Reveal>
    )
    if (b.t === 'link') return (
      <Reveal key={i} style={{ marginTop:'28px' }}>
        <Link to={b.to} style={{ display:'inline-block', padding:'14px 40px',
          border:'1px solid rgba(255,255,255,0.35)', color:'rgba(255,255,255,0.85)',
          fontSize:'13px', letterSpacing:'4px', textDecoration:'none' }}>
          {tx(b.text, lang) + ' →'}
        </Link>
      </Reveal>
    )
    return (
      <Reveal key={i} as="p" style={{ fontSize: body, lineHeight:2.2, letterSpacing:'0.5px', fontVariantNumeric:'lining-nums',
        color:'rgba(255,255,255,0.8)', whiteSpace:'pre-line', marginBottom: compact ? '22px' : '26px' }}>
        {tx(b.text, lang)}
      </Reveal>
    )
  })
}

// 文章卡片（文章列表與關於頁共用）
export function ArticleCard({ a, index, lang, compact }) {
  return (
    <Link to={'/journal/' + a.slug} className="atm-card" style={{
      display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center',
      height:'100%', boxSizing:'border-box', textDecoration:'none',
      padding: compact ? '20px 22px' : '30px 26px 26px',
      border:'1px solid rgba(255,255,255,0.14)', background:'rgba(17,17,17,0.6)',
    }}>
      {index != null && (
        <span style={{ fontSize:'12px', letterSpacing:'3px', color:'rgba(255,255,255,0.5)', marginBottom:'12px' }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      )}
      <span style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, lineHeight:1.4,
        fontSize: compact ? '20px' : '25px', color:'rgba(255,255,255,0.94)' }}>{tx(a.title, lang)}</span>
      {a.subtitle && (
        <span style={{ marginTop:'8px', fontSize:'11px', letterSpacing:'2.5px', textTransform:'uppercase',
          lineHeight:1.7, color:'var(--ocean)' }}>{a.subtitle}</span>
      )}
      {!compact && (
        <span style={{ marginTop:'14px', fontSize:'14px', lineHeight:2, fontStyle:'italic',
          color:'rgba(255,255,255,0.68)' }}>{firstText(a.blocks).slice(0, 40) + '…'}</span>
      )}
      {a.tags && a.tags.length > 0 && (
        <span style={{ marginTop: compact ? '10px' : 'auto', paddingTop: compact ? 0 : '18px',
          display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'4px 14px' }}>
          {a.tags.map(tag => (
            <span key={tag} style={{ fontSize:'12px', letterSpacing:'1.5px', color:'var(--gold)' }}>{'＃' + tag}</span>
          ))}
        </span>
      )}
    </Link>
  )
}

// 標籤篩選按鈕
export function TagChip({ label, active, onClick }) {
  return (
    <button type="button" className="atm-chip" onClick={onClick} aria-pressed={active}
      style={{ padding:'9px 18px', minHeight:'40px', fontSize:'13px', letterSpacing:'2px', cursor:'pointer',
        border: active ? '1px solid var(--ocean)' : '1px solid rgba(255,255,255,0.22)',
        color: active ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.7)',
        background: active ? 'rgba(90,170,191,0.14)' : 'rgba(17,17,17,0.5)' }}>
      {label}
    </button>
  )
}
