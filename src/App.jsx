import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import WorksHome from './pages/WorksHome'
import WorksTheme from './pages/WorksTheme'
import WorkDetail from './pages/WorkDetail'
import FlashHome from './pages/FlashHome'
import FlashSeries from './pages/FlashSeries'
import FlashDetail from './pages/FlashDetail'
import LoadingPage from './pages/LoadingPage'
import Services from './pages/Services'
import BookingNotes from './pages/BookingNotes'
import About from './pages/About'
import Booking from './pages/Booking'
import Journal from './pages/Journal'
import Article from './pages/Article'
import Faq from './pages/Faq'
import Projects from './pages/Projects'
import Project from './pages/Project'
import { LangProvider } from './context/LangContext'
import './styles/global.css'

function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  return (
    <>
      {!isHome && pathname !== '/works' && pathname !== '/flash' && pathname !== '/loading' && !/^\/works\//.test(pathname) && !/^\/flash\//.test(pathname) && !/^\/(about|booking|journal|info|faq|projects|services)(\/|$)/.test(pathname) && <Navbar />}
      <Routes>
        <Route path="/"                    element={<Home />} />
        <Route path="/works"               element={<WorksHome />} />
        <Route path="/works/:theme"        element={<WorksTheme />} />
        <Route path="/works/:theme/:id"    element={<WorkDetail />} />
        <Route path="/flash"               element={<FlashHome />} />
        <Route path="/flash/:series"       element={<FlashSeries />} />
        <Route path="/flash/:series/:id"   element={<FlashDetail />} />
        <Route path="/loading"             element={<LoadingPage />} />
        <Route path="/info/booking-notes"  element={<BookingNotes />} />
        <Route path="/services"            element={<Services />} />
        <Route path="/services/:key"       element={<Services />} />
        <Route path="/about"               element={<About />} />
        <Route path="/booking"             element={<Booking />} />
        <Route path="/journal"             element={<Journal />} />
        <Route path="/journal/:slug"       element={<Article kind="journal" />} />
        <Route path="/info/:slug"          element={<Article kind="info" />} />
        <Route path="/faq"                 element={<Faq />} />
        <Route path="/projects"            element={<Projects />} />
        <Route path="/projects/:slug"      element={<Project />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </LangProvider>
  )
}
