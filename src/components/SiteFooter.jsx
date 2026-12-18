import { Link } from 'react-router-dom'
import { useLang, t } from '../context/LangContext'
import { LINE_ID, INSTAGRAM_URL, isProdHost } from '../config'
import { FOOTER, tx, infoLinkLive, SERVICES } from '../content/site'

const link = { padding:'10px 0', fontSize:'13px', letterSpacing:'1.5px', color:'rgba(255,255,255,0.7)', textDecoration:'none' }

// 頁尾：每一頁底部同一份基本資料（品牌、服務城市、說明頁、聯絡方式）
export default function SiteFooter() {
  const { lang } = useLang()
  return (
    <footer style={{ marginTop:'110px', paddingTop:'36px', borderTop:'1px solid rgba(255,255,255,0.14)',
      display:'flex', flexDirection:'column', alignItems:'center', gap:'14px', textAlign:'center' }}>
      <p style={{ fontSize:'13px', letterSpacing:'5px', color:'rgba(255,255,255,0.88)' }}>SIA TATTOOIST</p>
      <p style={{ maxWidth:'30em', fontSize:'14px', lineHeight:1.9, fontStyle:'italic', color:'rgba(255,255,255,0.66)' }}>
        {tx(FOOTER.tagline, lang)}
      </p>
      <p style={{ fontSize:'13px', letterSpacing:'2px', color:'rgba(255,255,255,0.66)' }}>
        {t('serviceCities', lang) + '：' + FOOTER.cities.join('・')}
      </p>
      <nav aria-label={t('footerNav', lang)} style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'0 22px' }}>
        {infoLinkLive('booking-notes', isProdHost()) && <Link to="/info/booking-notes" style={link}>{t('bookingNotes', lang)}</Link>}
        {SERVICES && <Link to="/services" style={link}>{t('services', lang)}</Link>}
        <Link to="/faq" style={link}>{t('faq', lang)}</Link>
        {infoLinkLive('privacy', isProdHost()) && <Link to="/info/privacy" style={link}>{t('privacy', lang)}</Link>}
        {infoLinkLive('ai-statement', isProdHost()) && <Link to="/info/ai-statement" style={link}>{t('aiStatement', lang)}</Link>}
        {infoLinkLive('accessibility', isProdHost()) && <Link to="/info/accessibility" style={link}>{t('a11y', lang)}</Link>}
      </nav>
      <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'0 22px' }}>
        <a href={'https://line.me/R/ti/p/' + encodeURIComponent(LINE_ID)} target="_blank" rel="noopener noreferrer"
          style={{ ...link, color:'var(--ocean)' }}>{'LINE ' + LINE_ID}</a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
          style={{ ...link, color:'var(--ocean)' }}>Instagram</a>
      </div>
      <p style={{ marginTop:'6px', fontSize:'12px', letterSpacing:'2px', color:'rgba(255,255,255,0.5)' }}>
        © Sia Tattooist・沃土 Wotu Studio
      </p>
    </footer>
  )
}
