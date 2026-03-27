import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import BookingHeader from './components/BookingHeader'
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
import RoomDetailPage from './pages/RoomDetailPage'
import ArticleDetailPage from './pages/ArticleDetailPage'
import ContactPage from './pages/ContactPage'
import BookingConfirmation from './pages/BookingConfirmation'
import MyBookings from './pages/MyBookings'
import RoomSelectionPage from './pages/RoomSelectionPage'
import BookingDetailsPage from './pages/BookingDetailsPage'
import BookingPaymentPage from './pages/BookingPaymentPage'
import SearchResultsPage from './pages/SearchResultsPage'
import SustainabilityPage from './pages/SustainabilityPage'
import PrivateHomesPage from './pages/PrivateHomesPage'
import WeddingsPage from './pages/WeddingsPage'
import LoyaltyPage from './pages/LoyaltyPage'
import CareersPage from './pages/CareersPage'
import PressPage from './pages/PressPage'
import FAQsPage from './pages/FAQsPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsConditionsPage from './pages/TermsConditionsPage'
import CookiePolicyPage from './pages/CookiePolicyPage'
import GiftCardsPage from './pages/GiftCardsPage'

// Admin Pages
import AdminOverview from './pages/admin/AdminOverview'
import AdminResorts from './pages/admin/AdminResorts'
import AdminResortForm from './pages/admin/AdminResortForm'
import AdminRooms from './pages/admin/AdminRooms'
import AdminRoomForm from './pages/admin/AdminRoomForm'
import AdminRoomPricing from './pages/admin/AdminRoomPricing'
import AdminBookings from './pages/admin/AdminBookings'
import AdminBookingDetail from './pages/admin/AdminBookingDetail'
import AdminBookingForm from './pages/admin/AdminBookingForm'
import AdminJournal from './pages/admin/AdminJournal'
import AdminJournalForm from './pages/admin/AdminJournalForm'
import AdminExperiences from './pages/admin/AdminExperiences'
import AdminSettings from './pages/admin/AdminSettings'
import AdminLogin from './pages/admin/AdminLogin'
import TestLogin from './pages/admin/TestLogin'
import AdminUsers from './pages/admin/AdminUsers'
import AdminPayments from './pages/admin/AdminPayments'
import AdminCalendar from './pages/admin/AdminCalendar'
import AdminResortPricing from './pages/admin/AdminResortPricing'
import AdminTestPage from './pages/admin/AdminTestPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const HERO_ROUTES = [
  '/', 
  '/resorts', 
  '/curated', 
  '/our-story', 
  '/journal', 
  '/experiences', 
  '/offers', 
  '/contact', 
  '/sustainability', 
  '/private-homes', 
  '/weddings', 
  '/loyalty', 
  '/careers', 
  '/press', 
  '/faqs', 
  '/gift-cards'
]

function PageWrapper({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')
  const isBooking = pathname.includes('/book')
  const isResortDetail = pathname.startsWith('/resorts/') && !isBooking
  const isArticleDetail = pathname.startsWith('/journal/')
  
  const hasHero = HERO_ROUTES.includes(pathname) || isResortDetail || isArticleDetail
  const needsSpacer = !hasHero && !isAdmin && !isBooking && pathname !== '/admin/login'
  
  return (
    <>
      {/* Spacer to push content below fixed navbar only on pages WITHOUT a hero */}
      {needsSpacer && <div className="h-[104px]" aria-hidden="true" />}
      {children}
    </>
  )
}

function AppRoutes() {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')
  const isBooking = pathname.includes('/book')

  return (
    <>
      <ScrollToTop />
      {!isAdmin && <BookingHeader />}
      <main className="flex-1">
        <PageWrapper>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/resorts" element={<ResortsPage />} />
            <Route path="/resorts/:slug" element={<ResortDetailPage />} />
            <Route path="/resorts/:slug/rooms/:roomId" element={<RoomDetailPage />} />
            <Route path="/resorts/:slug/book" element={<RoomSelectionPage />} />
            <Route path="/booking-details" element={<BookingDetailsPage />} />
            <Route path="/booking-payment" element={<BookingPaymentPage />} />
            <Route path="/booking-confirmation/:id" element={<BookingConfirmation />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/curated" element={<CuratedPage />} />
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/no-results" element={<NoResultsPage />} />
            <Route path="/our-story" element={<OurStoryPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/journal/:slug" element={<ArticleDetailPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/sustainability" element={<SustainabilityPage />} />
            <Route path="/private-homes" element={<PrivateHomesPage />} />
            <Route path="/weddings" element={<WeddingsPage />} />
            <Route path="/loyalty" element={<LoyaltyPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/press" element={<PressPage />} />
            <Route path="/faqs" element={<FAQsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-conditions" element={<TermsConditionsPage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage />} />
            <Route path="/gift-cards" element={<GiftCardsPage />} />

            {/* Admin Routes - Protected */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/test-login" element={<TestLogin />} />
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminOverview /></ProtectedRoute>} />
            <Route path="/admin/test" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminTestPage /></ProtectedRoute>} />
            <Route path="/admin/resorts" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminResorts /></ProtectedRoute>} />
            <Route path="/admin/resorts/new" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminResortForm /></ProtectedRoute>} />
            <Route path="/admin/resorts/edit/:id" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminResortForm /></ProtectedRoute>} />
            <Route path="/admin/resorts/:resortId/rooms" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminRooms /></ProtectedRoute>} />
            <Route path="/admin/resorts/:resortId/rooms/new" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminRoomForm /></ProtectedRoute>} />
            <Route path="/admin/resorts/:resortId/rooms/:roomId/pricing" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminRoomPricing /></ProtectedRoute>} />
            <Route path="/admin/resorts/:resortId/rooms/:id" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminRoomForm /></ProtectedRoute>} />
            <Route path="/admin/bookings" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'FRONT_DESK']}><AdminBookings /></ProtectedRoute>} />
            <Route path="/admin/bookings/new" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'FRONT_DESK']}><AdminBookingForm /></ProtectedRoute>} />
            <Route path="/admin/bookings/:id" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'FRONT_DESK']}><AdminBookingDetail /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminUsers /></ProtectedRoute>} />
            <Route path="/admin/payments" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminPayments /></ProtectedRoute>} />
            <Route path="/admin/calendar" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminCalendar /></ProtectedRoute>} />
            <Route path="/admin/resort-pricing" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminResortPricing /></ProtectedRoute>} />
            <Route path="/admin/journal" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminJournal /></ProtectedRoute>} />
            <Route path="/admin/journal/new" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminJournalForm /></ProtectedRoute>} />
            <Route path="/admin/journal/edit/:slug" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminJournalForm /></ProtectedRoute>} />
            <Route path="/admin/experiences" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminExperiences /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminSettings /></ProtectedRoute>} />
            
            <Route path="*" element={<NoResultsPage />} />
          </Routes>
        </PageWrapper>
      </main>
      {!isAdmin && !isBooking && <Footer />}
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <AppRoutes />
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App