import { useEffect } from 'react'
import { SITE_URL } from '../config'

const BASE_TITLE = 'Sia — 靈性刺青作品集'
const BASE_DESC  = 'Sia 靈性刺青師的作品集與認領圖'

function setMeta(selector, create, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(create.tag)
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v))
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

// 設定每一頁的標題、說明與標準網址（給 Google 和分享預覽用）
export function usePageMeta({ title, description } = {}) {
  useEffect(() => {
    const path = window.location.pathname
    document.title = title ? title + '｜Sia Tattooist' : BASE_TITLE
    const desc = (description || BASE_DESC).replace(/\/br/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160)
    setMeta('meta[name="description"]', { tag: 'meta', attrs: { name: 'description' } }, 'content', desc)
    setMeta('link[rel="canonical"]', { tag: 'link', attrs: { rel: 'canonical' } }, 'href', SITE_URL + path)
    return () => { document.title = BASE_TITLE }
  }, [title, description])
}

// 舊的寫法，保留相容
export function usePageTitle(title) {
  usePageMeta({ title })
}
