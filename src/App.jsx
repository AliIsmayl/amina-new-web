import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Loader from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import ScrollManager from './components/ScrollManager'
import PageTransition from './components/PageTransition'

// Hər səhifə ayrıca paketə düşür — keçid zamanı Loader görünür.
const Home = lazy(() => import('./pages/Home'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const HistoryPage = lazy(() => import('./pages/HistoryPage'))
const LeadershipPage = lazy(() => import('./pages/LeadershipPage'))
const CommitteePage = lazy(() => import('./pages/CommitteePage'))
const SportsPage = lazy(() => import('./pages/SportsPage'))
const SportDetailPage = lazy(() => import('./pages/SportDetailPage'))
const PeoplePage = lazy(() => import('./pages/PeoplePage'))
const CalendarPage = lazy(() => import('./pages/CalendarPage'))
const AwardsPage = lazy(() => import('./pages/AwardsPage'))
const NewsPage = lazy(() => import('./pages/NewsPage'))
const NewsDetailPage = lazy(() => import('./pages/NewsDetailPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollProgress />
      <ScrollManager />
      <Header />
      <main id="mezmun">
        <Suspense fallback={<Loader />}>
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/haqqimizda" element={<AboutPage />} />
              <Route path="/tariximiz" element={<HistoryPage />} />
              <Route path="/rehberlik" element={<LeadershipPage />} />
              <Route path="/icraiyye-komitesi" element={<CommitteePage />} />
              <Route path="/idman-novleri" element={<SportsPage />} />
              <Route path="/idman-novleri/:slug" element={<SportDetailPage />} />
              <Route path="/idmancilar" element={<PeoplePage kind="athletes" />} />
              <Route path="/mesqciler" element={<PeoplePage kind="coaches" />} />
              <Route path="/hakimler" element={<PeoplePage kind="referees" />} />
              <Route path="/teqvim" element={<CalendarPage />} />
              <Route path="/mukafatlar" element={<AwardsPage />} />
              <Route path="/xeberler" element={<NewsPage />} />
              <Route path="/xeberler/:slug" element={<NewsDetailPage />} />
              <Route path="/qalereya" element={<GalleryPage />} />
              <Route path="/elaqe" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
