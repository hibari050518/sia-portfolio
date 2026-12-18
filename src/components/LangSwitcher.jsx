import { useLang } from '../context/LangContext'

const LANGS = [['zh', '中', '中文'], ['en', 'EN', 'English'], ['ko', '한', '한국어']]

// 語系切換（用真正的按鈕，鍵盤和螢幕閱讀器都能操作）
export default function LangSwitcher() {
  const { lang, setLang } = useLang()
  return (
    <div role="group" aria-label="Language" style={{ display:'flex', gap:'16px', alignItems:'center' }}>
      {LANGS.map(([l, label, full]) => (
        <button key={l} type="button" onClick={() => setLang(l)}
          aria-label={full} aria-pressed={lang === l}
          style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'4px',
            cursor:'pointer', padding:'6px 2px', minHeight:0, minWidth:0 }}>
          <span style={{ fontSize:'12px', letterSpacing:'2px',
            color: lang === l ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.5)',
            transition:'color 0.2s' }}>{label}</span>
          <span aria-hidden="true" style={{ width:'4px', height:'4px', borderRadius:'50%',
            background: lang === l ? 'rgba(255,255,255,0.7)' : 'transparent',
            transition:'background 0.2s' }} />
        </button>
      ))}
    </div>
  )
}
