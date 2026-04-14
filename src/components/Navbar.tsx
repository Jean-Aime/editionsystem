"use client";

import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Search, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'RESORTS', path: '/resorts' },
  { label: 'EXPERIENCES', path: '/experiences' },
  { label: 'DINING', path: '/dining' },
  { label: 'ACCOMMODATION', path: '/accommodation' },
  { label: 'OFFERS', path: '/offers' },
  { label: 'JOURNAL', path: '/journal' },
  { label: 'OUR STORY', path: '/our-story' },
]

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

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const isResortDetail = location.pathname.startsWith('/resorts/') && !location.pathname.includes('/book')
  const isArticleDetail = location.pathname.startsWith('/journal/')
  const hasHero = HERO_ROUTES.includes(location.pathname) || isResortDetail || isArticleDetail

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const transparent = hasHero && !scrolled
  const textColor = transparent ? 'text-white' : 'text-gray-900'
  const borderColor = transparent ? 'border-white' : 'border-gray-800'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          transparent ? 'bg-transparent' : 'bg-white/95 backdrop-blur-md shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left: Menu Toggle & Curated Link */}
            <div className="flex items-center gap-4 md:gap-6 flex-1">
              <button
                onClick={() => setMenuOpen(true)}
                className={`${textColor} hover:opacity-60 transition-opacity p-2 -ml-2`}
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
              <Link
                to="/curated"
                className={`hidden lg:block text-[10px] font-montserrat tracking-[0.2em] ${textColor} hover:opacity-60 transition-opacity`}
              >
                CURATED FOR YOU
              </Link>
            </div>

            {/* Center: Logo */}
            <Link
              to="/"
              className="flex-shrink-0"
            >
              <img
                src={transparent ? '/images/logo-light-clean.svg' : '/images/logo-dark-clean.svg'}
                alt="Mpho Editions"
                className="h-9 md:h-11 w-auto object-contain transition-all duration-500"
              />
            </Link>

            {/* Right: Search & Book */}
            <div className="flex items-center justify-end gap-3 md:gap-5 flex-1">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`${textColor} hover:opacity-60 transition-opacity p-2`}
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <Link
                to="/resorts"
                className={`hidden sm:block text-[10px] font-montserrat tracking-[0.2em] px-6 py-2.5 border ${borderColor} ${textColor} hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300`}
              >
                BOOK
              </Link>
            </div>
          </div>

          {/* Desktop Sub-nav */}
          <nav className="hidden md:flex items-center justify-center gap-8 pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className={`text-[10px] font-montserrat tracking-[0.2em] transition-all hover:opacity-60 ${textColor} relative group`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-px bg-current transition-all duration-300 group-hover:w-full ${
                  location.pathname === link.path ? 'w-full' : ''
                }`} />
              </Link>
            ))}
          </nav>
        </div>

        {/* Animated Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="bg-white border-t border-stone-100 overflow-hidden shadow-xl"
            >
              <div className="max-w-3xl mx-auto py-6 px-6">
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-4">
                  <Search size={18} className="text-stone-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search resorts, destinations, experiences..."
                    className="flex-1 text-sm md:text-base font-montserrat text-gray-800 outline-none placeholder-stone-300 bg-transparent"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="text-stone-400 hover:text-gray-900 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Animated Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 bg-stone-950 z-[60] flex flex-col"
          >
            <div className="flex items-center justify-between p-6">
              <img src="/images/logo-light-clean.svg" alt="Mpho Editions" className="h-9 w-auto object-contain" />
              <button
                onClick={() => setMenuOpen(false)}
                className="text-white hover:opacity-60 transition-opacity p-2"
                aria-label="Close menu"
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center px-6">
              <nav className="flex flex-col items-center gap-8 md:gap-10">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMenuOpen(false)}
                      className="text-white font-cormorant text-4xl md:text-6xl font-light tracking-wide hover:text-stone-400 transition-colors text-center"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-12 flex flex-col items-center gap-6"
                >
                  <Link
                    to="/curated"
                    onClick={() => setMenuOpen(false)}
                    className="text-[10px] font-montserrat tracking-[0.3em] text-stone-500 hover:text-white transition-colors uppercase"
                  >
                    Curated for You
                  </Link>
                  <Link
                    to="/resorts"
                    onClick={() => setMenuOpen(false)}
                    className="bg-white text-stone-950 px-10 py-4 text-[10px] font-montserrat tracking-[0.3em] uppercase font-bold"
                  >
                    Book Now
                  </Link>
                </motion.div>
              </nav>
            </div>

            <div className="p-10 text-center">
              <p className="text-[10px] font-montserrat tracking-widest text-stone-600 uppercase">
                Extraordinary by Nature
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}