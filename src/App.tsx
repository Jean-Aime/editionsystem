import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import BookingHeader from './components/BookingHeader'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ResortsPage from './pages/ResortsPage'
import ExperienceDetailPage from './pages/ExperienceDetailPage'
import BookRoomsPage from './pages/BookRoomsPage'
import DiningPage from './pages/DiningPage'
import AccommodationPage from './pages/AccommodationPage'
import ResortDetailPage from './pages/ResortDetailPage'
import RoomDetailPage from './pages/RoomDetailPage'
import ContactPage from './pages/ContactPage'
import BookingConfirmation from './pages/BookingConfirmation'
import RoomSelectionPage from './pages/RoomSelectionPage'
import BookingPaymentPage from './pages/BookingPaymentPage'
import SearchResultsPage from './pages/SearchResultsPage'
import FAQsPage from './pages/FAQsPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsConditionsPage from './pages/TermsConditionsPage'
import CookiePolicyPage from './pages/CookiePolicyPage'

// Admin Pages
import AdminOverview from './pages/admin/AdminOverview'
import AdminResorts from './pages/admin/AdminResorts'
import AdminResortForm from './pages/admin/AdminResortForm'
import AdminRooms from './pages/admin/AdminRooms'
import AdminRoomForm from './pages/admin/AdminRoomForm'
import AdminBookings from './pages/admin/AdminBookings'
import AdminBookingDetail from './pages/admin/AdminBookingDetail'
import AdminBookingForm from './pages/admin/AdminBookingForm'
import AdminExperiences from './pages/admin/AdminExperiences'
import AdminExperienceForm from './pages/admin/AdminExperienceForm'
import AdminSettings from './pages/admin/AdminSettings'
import AdminLogin from './pages/admin/AdminLogin'
import AdminUsers from './pages/admin/AdminUsers'
import AdminPayments from './pages/admin/AdminPayments'
import AdminCalendar from './pages/admin/AdminCalendar'
import AdminResortPricing from './pages/admin/AdminResortPricing'
import AdminDining from './pages/admin/AdminDining'
import AdminDiningForm from './pages/admin/AdminDiningForm'
import AdminDiningPageContent from './pages/admin/AdminDiningPageContent'
import AdminDiningPageContentForm from './pages/admin/AdminDiningPageContentForm'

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
  '/experiences',
  '/dining',
  '/accommodation',
  '/contact',
  '/curated',
  '/our-story',
  '/journal',
  '/offers',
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
  const isBooking = pathname.includes('/book') || pathname.startsWith('/booking-')
  const isResortDetail = pathname.startsWith('/resorts/') && !isBooking
  const isExperienceDetail = pathname.startsWith('/experiences/')

  const hasHero = HERO_ROUTES.includes(pathname) || isResortDetail || isExperienceDetail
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
  const isBooking = pathname.includes('/book') || pathname.startsWith('/booking-')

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
            <Route path="/booking-payment" element={<BookingPaymentPage />} />
            <Route path="/booking-details" element={<BookingPaymentPage />} />
            <Route path="/booking-confirmation/:id" element={<BookingConfirmation />} />
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/book" element={<BookRoomsPage />} />
            <Route path="/experiences" element={<ExperienceDetailPage />} />
            <Route path="/experiences/:experienceId" element={<ExperienceDetailPage />} />
            <Route path="/dining" element={<DiningPage />} />
            <Route path="/accommodation" element={<AccommodationPage />} />
            <Route path="/resorts/:slug/accommodation" element={<AccommodationPage />} />
            <Route path="/resorts/:slug/dining" element={<DiningPage />} />
            <Route path="/resorts/:slug/experiences/:experienceId" element={<ExperienceDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faqs" element={<FAQsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-conditions" element={<TermsConditionsPage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage />} />

            {/* Admin Routes - Protected */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminOverview /></ProtectedRoute>} />
            <Route path="/admin/resorts" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminResorts /></ProtectedRoute>} />
            <Route path="/admin/resorts/new" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminResortForm /></ProtectedRoute>} />
            <Route path="/admin/resorts/edit/:id" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminResortForm /></ProtectedRoute>} />
            <Route path="/admin/resorts/:resortId/rooms" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminRooms /></ProtectedRoute>} />
            <Route path="/admin/resorts/:resortId/rooms/new" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminRoomForm /></ProtectedRoute>} />
            <Route path="/admin/resorts/:resortId/rooms/:id" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminRoomForm /></ProtectedRoute>} />
            <Route path="/admin/bookings" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'FRONT_DESK']}><AdminBookings /></ProtectedRoute>} />
            <Route path="/admin/bookings/new" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'FRONT_DESK']}><AdminBookingForm /></ProtectedRoute>} />
            <Route path="/admin/bookings/:id" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'FRONT_DESK']}><AdminBookingDetail /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminUsers /></ProtectedRoute>} />
            <Route path="/admin/payments" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminPayments /></ProtectedRoute>} />
            <Route path="/admin/calendar" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminCalendar /></ProtectedRoute>} />
            <Route path="/admin/resort-pricing" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminResortPricing /></ProtectedRoute>} />
            <Route path="/admin/experiences" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminExperiences /></ProtectedRoute>} />
            <Route path="/admin/experiences/new" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminExperienceForm /></ProtectedRoute>} />
            <Route path="/admin/experiences/:id/edit" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminExperienceForm /></ProtectedRoute>} />
            <Route path="/admin/dining" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminDining /></ProtectedRoute>} />
            <Route path="/admin/dining/new" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminDiningForm /></ProtectedRoute>} />
            <Route path="/admin/dining/:id/edit" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminDiningForm /></ProtectedRoute>} />
            <Route path="/admin/dining-page-content" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'MANAGER']}><AdminDiningPageContent /></ProtectedRoute>} />
            <Route path="/admin/dining-page-content/new" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminDiningPageContentForm /></ProtectedRoute>} />
            <Route path="/admin/dining-page-content/:id/edit" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminDiningPageContentForm /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminSettings /></ProtectedRoute>} />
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