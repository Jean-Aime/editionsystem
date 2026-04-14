import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'RESORTS', path: '/resorts' },
  { label: 'DINING', path: '/dining' },
  { label: 'ACCOMMODATION', path: '/accommodation' },
  { label: 'OFFERS', path: '/offers' },
  { label: 'JOURNAL', path: '/journal' },
  { label: 'OUR STORY', path: '/our-story' },
  { label: 'CONTACT', path: '/contact' },
];

const BookingHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const isBookingPage = pathname.startsWith('/booking-') || pathname === '/book';
  const opaque = isScrolled || isBookingPage;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const textColor = opaque ? 'text-stone-700' : 'text-white';
  const hoverColor = opaque ? 'hover:text-stone-900' : 'hover:text-stone-200';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          opaque ? 'bg-white border-b border-stone-200 shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Left — hamburger + utility links */}
            <div className="flex items-center gap-4 md:gap-6 flex-1">
              <button
                onClick={() => setMenuOpen(true)}
                className={`${textColor} ${hoverColor} transition-colors p-1 -ml-1`}
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
              <a href="tel:+" className={`${textColor} ${hoverColor} transition-colors`}>
                <Phone size={15} />
              </a>
              <a href="mailto:" className={`${textColor} ${hoverColor} transition-colors`}>
                <Mail size={15} />
              </a>
              <Link
                to="/newsletter"
                className={`hidden md:block text-[10px] font-montserrat tracking-widest uppercase ${textColor} ${hoverColor} transition-colors`}
              >
                NEWSLETTER
              </Link>
            </div>

            {/* Center — Logo */}
            <Link
              to="/"
              className="absolute left-1/2 -translate-x-1/2"
            >
              <img
                src={opaque ? '/images/logo-dark-clean.svg' : '/images/logo-light-clean.svg'}
                alt="Mpho Editions"
                className="h-9 md:h-11 w-auto object-contain transition-all duration-300"
              />
            </Link>

            {/* Right — Book button */}
            <div className="flex items-center gap-4 justify-end flex-1">
              <Link
                to="/book"
                className={`text-[10px] font-montserrat tracking-widest uppercase px-5 py-2 border transition-all ${
                  opaque
                    ? 'border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white'
                    : 'border-white text-white hover:bg-white hover:text-stone-900'
                }`}
              >
                BOOK
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ── Full-screen overlay menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 bg-stone-950 z-[60] flex flex-col"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-8 py-6">
              <img src="/images/logo-light-clean.svg" alt="Mpho Editions" className="h-9 w-auto object-contain" />
              <button
                onClick={() => setMenuOpen(false)}
                className="text-white hover:opacity-60 transition-opacity p-2"
                aria-label="Close menu"
              >
                <X size={26} />
              </button>
            </div>

            {/* Nav links */}
            <div className="flex-1 flex flex-col items-center justify-center px-6">
              <nav className="flex flex-col items-center gap-6 md:gap-8">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + idx * 0.07 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMenuOpen(false)}
                      className="text-white font-cormorant text-4xl md:text-6xl font-light tracking-wide hover:text-stone-400 transition-colors text-center block"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.75 }}
                  className="mt-10"
                >
                  <Link
                    to="/book"
                    onClick={() => setMenuOpen(false)}
                    className="bg-white text-stone-950 px-10 py-4 text-[10px] font-montserrat tracking-[0.3em] uppercase font-bold block text-center"
                  >
                    Book Now
                  </Link>
                </motion.div>
              </nav>
            </div>

            <div className="p-8 text-center">
              <p className="text-[10px] font-montserrat tracking-widest text-stone-600 uppercase">
                Extraordinary by Nature
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default BookingHeader;
