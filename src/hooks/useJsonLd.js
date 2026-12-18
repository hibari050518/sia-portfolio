import { useEffect } from 'react'

// 把結構化資料（JSON-LD）放進頁面的 <head>，離開頁面時移除
// Google 會讀取用 JavaScript 加進頁面的 JSON-LD
export function useJsonLd(data) {
  const json = data ? JSON.stringify(data) : ''
  useEffect(() => {
    if (!json) return
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.text = json
    document.head.appendChild(el)
    return () => el.remove()
  }, [json])
}
