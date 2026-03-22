import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ResortsPage from './pages/ResortsPage'
import CuratedPage from './pages/CuratedPage'
import NoResultsPage from './pages/NoResultsPage'
import OurStoryPage from './pages/OurStoryPage'
import JournalPage from './pages/JournalPage'
import ExperiencesPage from './pages/ExperiencesPage'
import OffersPage from './pages/OffersPage'
import ResortDetailPage from './pages/ResortDetailPage'
import ArticleDetailPage from './pages/ArticleDetailPage'
import ContactPage from './pages/ContactPage'
import AdminDashboardPage from './pages/AdminDashboardPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const NO_SPACER_ROUTES = ['/', '/journal']

function PageWrapper({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const needsSpacer = !NO_SPACER_ROUTES.includes(pathname)
  return (
    <>
      {/* Spacer to push content below fixed navbar on standard pages */}
      {needsSpacer && <div className="h-[104px]" aria-hidden="true" />}
      {children}
    </>
  )
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <PageWrapper>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/resorts" element={<ResortsPage />} />
            <Route path="/resorts/:slug" element={<ResortDetailPage />} />
            <Route path="/curated" element={<CuratedPage />} />
            <Route path="/no-results" element={<NoResultsPage />} />
            <Route path="/our-story" element={<OurStoryPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/journal/:slug" element={<ArticleDetailPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="*" element={<NoResultsPage />} />
          </Routes>
        </PageWrapper>
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <AppRoutes />
      </div>
    </BrowserRouter>
  )
}

export default App