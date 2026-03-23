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
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-8">
          <div className="text-center lg:text-left">
            <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-500 uppercase mb-3">
              Stay Inspired
            </p>
            <p className="font-cormorant text-2xl md:text-3xl font-light text-white max-w-xl leading-tight">
              Receive Stories from the World's Most Extraordinary Places
            </p>
          </div>
          
          {isSubscribed ? (
            <div className="flex items-center gap-3 text-stone-400 animate-in fade-in duration-500">
              <CheckCircle size={18} className="text-stone-500" />
              <span className="text-xs font-montserrat tracking-widest uppercase">Thank you for subscribing</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-center gap-0 border-b border-stone-700 w-full md:w-96 shrink-0">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-transparent text-xs font-montserrat text-white placeholder-stone-600 outline-none py-3 pr-3"
                required
              />
              <button
                type="submit"
                className="text-stone-500 hover:text-white transition-colors py-3"
                aria-label="Subscribe"
              >
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main footer links */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-20">
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-[10px] font-montserrat tracking-[0.2em] text-stone-500 mb-8 uppercase font-bold">
                {col.heading}
              </h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-xs font-montserrat text-stone-400 hover:text-white transition-colors"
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
        <div className="border-t border-stone-900 pt-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Logo */}
            <Link to="/" className="order-1 lg:order-2">
              <span className="font-cormorant text-3xl font-light text-white tracking-[0.1em]">
                Mpho Editions
              </span>
            </Link>

            {/* Social links */}
            <div className="flex items-center gap-8 order-2 lg:order-1">
              <a href="#" aria-label="Instagram" className="text-stone-600 hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="text-stone-600 hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" aria-label="Twitter" className="text-stone-600 hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" aria-label="YouTube" className="text-stone-600 hover:text-white transition-colors">
                <Youtube size={18} />
              </a>
            </div>

            {/* Legal */}
            <p className="text-[10px] font-montserrat text-stone-700 text-center lg:text-right order-3 tracking-widest uppercase">
              © {new Date().getFullYear()} Mpho Editions Resorts. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}