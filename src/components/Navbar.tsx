import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Search, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'RESORTS', path: '/resorts' },
  { label: 'EXPERIENCES', path: '/experiences' },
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          transparent ? 'bg-transparent' : 'bg-white shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6">
              <button
                onClick={() => setMenuOpen(true)}
                className={`${textColor} hover:opacity-60 transition-opacity`}
                aria-label="Open menu"
              >
                <Menu size={20} />
              </button>
              <Link
                to="/curated"
                className={`hidden md:block text-xs font-montserrat tracking-widest ${textColor} hover:opacity-60 transition-opacity`}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                CURATED FOR YOU
              </Link>
            </div>

            <Link
              to="/"
              className="absolute left-1/2 -translate-x-1/2"
            >
              <span
                className={`font-cormorant text-2xl font-medium tracking-wide ${textColor}`}
                style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: '0.06em' }}
              >
                Mpho Editions
              </span>
            </Link>

            <div className="flex items-center gap-5">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`${textColor} hover:opacity-60 transition-opacity`}
                aria-label="Search"
              >
                <Search size={18} />
              </button>
              <Link
                to="/resorts"
                className={`hidden md:block text-xs font-montserrat tracking-widest px-5 py-2 border ${borderColor} ${textColor} hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-200`}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                BOOK
              </Link>
            </div>
          </div>

          <nav className="hidden md:flex items-center justify-center gap-8 pb-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className={`text-xs font-montserrat tracking-widest transition-opacity hover:opacity-60 ${textColor} ${
                  location.pathname === link.path ? 'border-b border-current pb-0.5' : ''
                }`}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {searchOpen && (
          <div className="bg-white border-t border-gray-200 py-4 px-6 shadow-md animate-in fade-in slide-in-from-top-2 duration-300">
            <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex items-center gap-3">
              <Search size={16} className="text-gray-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search resorts, destinations, experiences..."
                className="flex-1 text-sm font-montserrat text-gray-800 outline-none placeholder-gray-400 bg-transparent"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={16} />
              </button>
            </form>
          </div>
        )}
      </header>

      {menuOpen && (
        <div className="fixed inset-0 bg-stone-900 z-[60] flex flex-col items-center justify-center">
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-white hover:opacity-60 transition-opacity"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="mb-12"
          >
            <span
              className="font-cormorant text-3xl font-medium text-white tracking-wide"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Mpho Editions
            </span>
          </Link>
          <nav className="flex flex-col items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="text-white font-cormorant text-5xl font-light tracking-wide hover:opacity-60 transition-opacity"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/curated"
              onClick={() => setMenuOpen(false)}
              className="mt-4 text-xs font-montserrat tracking-widest text-stone-400 hover:text-white transition-colors"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              CURATED FOR YOU
            </Link>
          </nav>
        </div>
      )}
    </>
  )
}