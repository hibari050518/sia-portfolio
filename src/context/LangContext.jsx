import { createContext, useContext, useState, useEffect } from 'react'

const LangContext = createContext({ lang:'zh', setLang:()=>{} })

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem('sia_lang') || 'zh' } catch { return 'zh' }
  })

  const setLang = (l) => {
    setLangState(l)
    try { localStorage.setItem('sia_lang', l) } catch {}
  }

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

export function gl(item, field, lang) {
  if (!item) return ''
  if (lang === 'zh') return item[field] || ''
  return item[`${field}_${lang}`] || item[field] || ''
}

export function getThemeName(works, themeName, lang) {
  if (lang === 'zh') return themeName
  const first = works.find(w => w.theme === themeName)
  return (first && first[`theme_${lang}`]) || themeName
}

export function getSeriesName(flash, seriesName, lang) {
  if (lang === 'zh') return seriesName
  const first = flash.find(f => f.series === seriesName)
  return (first && first[`series_${lang}`]) || seriesName
}

const UI = {
  works:        { zh:'作品',    en:'Works',       ko:'작품'     },
  flash:        { zh:'認領圖',  en:'Flash',        ko:'플래시'   },
  appointments: { zh:'預約前往主站', en:'Appointments', ko:'예약' },
  bookingTab:   { zh:'預約前往主站', en:'Book',          ko:'예약' },
  viewWorks:    { zh:'查看作品', en:'View Works',  ko:'작품 보기' },
  readStory:    { zh:'閱讀故事', en:'Read Story',  ko:'스토리 읽기' },
  backWorks:    { zh:'作品集',   en:'Works',       ko:'작품집'   },
  pieces:       { zh:'件作品',   en:'works',       ko:'작품'     },
  browseWorks:  { zh:'瀏覽作品', en:'View Works',  ko:'작품 보기' },
  tagline:      { zh:'以刺青為你譜下靈魂深處的聲音', en:'', ko:'타투로 영혼 깊은 곳의 목소리를 담아드립니다' },
  prev:         { zh:'← Prev',  en:'← Prev',      ko:'← 이전'   },
  next:         { zh:'Next →',  en:'Next →',      ko:'다음 →'   },
  backFlash:    { zh:'認領圖',  en:'Flash',        ko:'플래시'   },
  viewDesign:   { zh:'查看設計', en:'View Design', ko:'디자인 보기' },
  available:    { zh:'可認領',  en:'Available',    ko:'가능'     },
  taken:        { zh:'已認領',  en:'Taken',        ko:'완료'     },
  copyInquiry:  { zh:'複製詢問內文', en:'Copy Inquiry', ko:'문의 복사' },
  copied:       { zh:'已複製！', en:'Copied!',     ko:'복사됨!'  },
  goLine:       { zh:'前往 LINE 預約', en:'Book via LINE', ko:'LINE 예약' },
  takenNote:    { zh:'這張認領圖已被認領。如有興趣，歡迎透過 LINE 詢問是否有類似設計。',
                  en:'This design has been claimed. Feel free to inquire via LINE about similar designs.',
                  ko:'이 디자인은 이미 예약되었습니다. 비슷한 디자인은 LINE으로 문의해 주세요.' },
  flashCount:   { zh:'件設計', en:'designs', ko:'디자인' },
  exploreFlash: { zh:'探索系列', en:'Explore Series', ko:'시리즈 탐색' },
  about:        { zh:'關於',    en:'About',       ko:'소개'     },
  journal:      { zh:'文章',    en:'Journal',     ko:'저널'     },
  booking:      { zh:'預約',    en:'Booking',     ko:'예약'     },
  howITattoo:   { zh:'我怎麼刺青', en:'How I tattoo', ko:'작업 방식' },
  journalTitle: { zh:'我在意的事', en:'What I care about', ko:'제가 중요하게 여기는 것' },
  infoTitle:    { zh:'說明',    en:'Information', ko:'안내'     },
  bookingTitle: { zh:'從認領圖開始', en:'Start with a flash design', ko:'플래시 디자인에서 시작하세요' },
  bookingText:  { zh:'每一張認領圖，只有一位主人。', en:'Each flash design has only one owner.', ko:'플래시 디자인은 한 분께만 드립니다.' },
  customTitle:  { zh:'客製採邀請制', en:'Custom work is by invitation', ko:'커스텀 작업은 초대제입니다' },
  customText:   { zh:'如果你有一個很想留在身上的故事，歡迎私訊聊聊。',
                  en:'If there is a story you want to carry on your skin, send me a message.',
                  ko:'몸에 남기고 싶은 이야기가 있다면 메시지를 보내주세요.' },
  customCta:    { zh:'LINE 私訊聊聊', en:'Message me on LINE', ko:'LINE으로 문의하기' },
  customLineMsg:{ zh:'我想聊聊客製刺青', en:'I would like to talk about a custom tattoo', ko:'커스텀 타투에 대해 이야기하고 싶어요' },
  bookingNotes: { zh:'預約前須知', en:'Before you book', ko:'예약 전 안내' },
  faq:          { zh:'常見問題', en:'FAQ',          ko:'자주 묻는 질문' },
  services:     { zh:'服務與流程', en:'Services and process', ko:'서비스와 과정' },
  moreDetails:  { zh:'詳細說明', en:'Details', ko:'자세히 보기' },
  lessDetails:  { zh:'收起', en:'Close', ko:'접기' },
  prevStep:     { zh:'上一步', en:'Previous', ko:'이전' },
  nextStep:     { zh:'下一步', en:'Next', ko:'다음' },
  readFull:     { zh:'閱讀完整說明', en:'Read the full text', ko:'전체 읽기' },
  readNotes:    { zh:'閱讀完整須知', en:'Read everything before you book', ko:'전체 안내 읽기' },
  notesReminder:{ zh:'預約前，請先讀過預約前須知', en:'Please read this before you book', ko:'예약 전에 안내를 먼저 읽어 주세요' },
  drafting:     { zh:'這一頁還在撰寫中。', en:'This page is being written.', ko:'이 페이지는 준비 중입니다.' },
  faqEmpty:     { zh:'常見問題整理中。想先問什麼，歡迎 LINE 私訊。', en:'The FAQ is being written. Feel free to ask on LINE in the meantime.', ko:'자주 묻는 질문을 준비 중입니다. 궁금한 점은 LINE으로 문의해 주세요.' },
  notFound:     { zh:'找不到這一頁', en:'Page not found', ko:'페이지를 찾을 수 없습니다' },
  allTags:      { zh:'全部', en:'All', ko:'전체' },
  filterTags:   { zh:'依標籤篩選', en:'Filter by tag', ko:'태그로 보기' },
  readMore:     { zh:'繼續閱讀', en:'Read more', ko:'더 읽기' },
  allArticles:  { zh:'全部文章', en:'All articles', ko:'모든 글' },
  tocTitle:     { zh:'本篇段落', en:'In this article', ko:'목차' },
  backToTop:    { zh:'回到頂端', en:'Back to top', ko:'맨 위로' },
  serviceCities:{ zh:'服務城市', en:'Cities', ko:'활동 도시' },
  privacy:      { zh:'隱私政策', en:'Privacy', ko:'개인정보' },
  aiStatement:  { zh:'AI 使用聲明', en:'AI use', ko:'AI 사용' },
  a11y:         { zh:'無障礙聲明', en:'Accessibility', ko:'접근성' },
  draftLabel:   { zh:'草稿', en:'Draft', ko:'초안' },
  draftAnswer:  { zh:'這一題還在撰寫中。', en:'This answer is being written.', ko:'답변을 준비 중입니다.' },
  footerNav:    { zh:'頁尾連結', en:'Footer', ko:'바닥글' },
  projects:     { zh:'計畫', en:'Projects', ko:'프로젝트' },
  viewProject:  { zh:'查看計畫', en:'View project', ko:'프로젝트 보기' },
  st_upcoming:  { zh:'即將舉行', en:'Upcoming', ko:'예정' },
  st_ongoing:   { zh:'進行中', en:'Ongoing', ko:'진행 중' },
  st_past:      { zh:'已結束', en:'Past', ko:'종료' },
  st_planning:  { zh:'籌備中', en:'In planning', ko:'준비 중' },
  dateLabel:    { zh:'日期', en:'Date', ko:'날짜' },
  placeLabel:   { zh:'地點', en:'Place', ko:'장소' },
  partnersLabel:{ zh:'合作', en:'With', ko:'함께' },
  noProjects:   { zh:'目前沒有公開的計畫。', en:'No projects to show yet.', ko:'공개된 프로젝트가 없습니다.' },
  seeFlash:     { zh:'看認領圖', en:'See flash designs', ko:'플래시 보기' },
  menu:         { zh:'選單', en:'Menu', ko:'메뉴' },
  close:        { zh:'關閉', en:'Close', ko:'닫기' },
  swipeHint:    { zh:'左右滑動', en:'Swipe', ko:'옆으로 넘기기' },
}

export function formatSize(value, lang) {
  if (!value) return value
  if (lang === 'zh') return value
  return value.replace(/約\s*/g, '~ ')
}

export function t(key, lang) {
  const entry = UI[key]
  if (!entry) return key
  return entry[lang] ?? entry['zh'] ?? key
}
