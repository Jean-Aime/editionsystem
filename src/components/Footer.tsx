import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter, Youtube, ArrowRight, CheckCircle } from 'lucide-react'

const footerColumns = [
  {
    heading: 'Discover',
    links: [
      { label: 'All Resorts', path: '/resorts' },
      { label: 'Experiences', path: '/experiences' },
      { label: 'Curated for You', path: '/curated' },
      { label: 'Journal', path: '/journal' },
      { label: 'Offers', path: '/offers' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Our Story', path: '/our-story' },
      { label: 'Sustainability', path: '/sustainability' },
      { label: 'Careers', path: '/careers' },
      { label: 'Press', path: '/press' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Contact Us', path: '/contact' },
      { label: 'FAQs', path: '/faqs' },
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Terms & Conditions', path: '/terms-conditions' },
      { label: 'Cookie Policy', path: '/cookie-policy' },
    ],
  },
  {
    heading: 'Membership',
    links: [
      { label: 'Private Homes', path: '/private-homes' },
      { label: 'Loyalty Programme', path: '/loyalty' },
      { label: 'Gift Cards', path: '/gift-cards' },
      { label: 'Weddings', path: '/weddings' },
      { label: 'Groups & Events', path: '/weddings' },
    ],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-stone-950 text-white">
      {/* Newsletter strip */}
      <div className="border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p
              className="text-xs font-montserrat tracking-widest text-stone-400 uppercase mb-1"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Stay Inspired
            </p>
            <p
              className="font-cormorant text-2xl font-light text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Receive Stories from the World's Most Extraordinary Places
            </p>
          </div>
          
          {isSubscribed ? (
            <div className="flex items-center gap-3 text-stone-400 animate-in fade-in duration-500">
              <CheckCircle size={18} className="text-stone-500" />
              <span className="text-xs font-montserrat tracking-widest uppercase">Thank you for subscribing</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-center gap-0 border-b border-stone-600 w-full md:w-80 shrink-0">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-transparent text-xs font-montserrat text-white placeholder-stone-500 outline-none py-2 pr-3"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                required
              />
              <button
                type="submit"
                className="text-stone-400 hover:text-white transition-colors py-2"
                aria-label="Subscribe"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main footer links */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h4
                className="text-xs font-montserrat tracking-widest text-stone-400 mb-6 uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm font-montserrat text-stone-500 hover:text-white transition-colors"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-stone-800 pt-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <Link to="/" className="order-1 md:order-2">
              <span
                className="font-cormorant text-3xl font-light text-white tracking-wide"
                style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: '0.08em' }}
              >
                Mpho Editions
              </span>
            </Link>

            {/* Social links */}
            <div className="flex items-center gap-5 order-2 md:order-1">
              <a href="#" aria-label="Instagram" className="text-stone-500 hover:text-white transition-colors">
                <Instagram size={17} />
              </a>
              <a href="#" aria-label="Facebook" className="text-stone-500 hover:text-white transition-colors">
                <Facebook size={17} />
              </a>
              <a href="#" aria-label="Twitter" className="text-stone-500 hover:text-white transition-colors">
                <Twitter size={17} />
              </a>
              <a href="#" aria-label="YouTube" className="text-stone-500 hover:text-white transition-colors">
                <Youtube size={17} />
              </a>
            </div>

            {/* Legal */}
            <p
              className="text-xs font-montserrat text-stone-600 text-center md:text-right order-3"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              © {new Date().getFullYear()} Mpho Editions Resorts. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}