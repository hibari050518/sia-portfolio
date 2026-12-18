import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 正式站（Vercel production）建置時，把草稿檔換成空的，草稿文字就不會出現在網站程式碼裡
// 預覽網址和本機照常顯示草稿
const env = process.env.VERCEL_ENV
const SHOW_DRAFTS = env ? env !== 'production' : !process.env.VERCEL

function stripDrafts() {
  return {
    name: 'strip-drafts',
    enforce: 'pre',
    load(id) {
      if (!SHOW_DRAFTS && id.replace(/\\/g, '/').endsWith('/src/content/drafts.js')) {
        return 'export default { articles: [], info: [], faq: [], projects: [] }'
      }
    },
  }
}

export default defineConfig({
  plugins: [stripDrafts(), react()],
})
