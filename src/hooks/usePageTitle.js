import { useEffect } from 'react'

const BASE = 'Sia — 靈性刺青作品集'

// 設定瀏覽器分頁標題；離開頁面時還原
export function usePageTitle(title) {
  useEffect(() => {
    if (!title) return
    document.title = title + '｜Sia Tattooist'
    return () => { document.title = BASE }
  }, [title])
}
