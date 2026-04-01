import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter, Youtube, Mail } from 'lucide-react'

const footerColumns = [
  {
    heading: 'Discover',
    links: [
      { label: 'All Resorts', path: '/resorts' },
      { label: 'Experiences', path: '/experiences' },
      { label: 'Dining', path: '/dining' },
      { label: 'Accommodation', path: '/accommodation' },
      { label: 'Search', path: '/search' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Contact', path: '/contact' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'FAQs', path: '/faqs' },
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Terms & Conditions', path: '/terms-conditions' },
      { label: 'Cookie Policy', path: '/cookie-policy' },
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
      setTimeout(() => {
        setEmail('')
        setIsSubscribed(false)
      }, 3000)
    }
  }

  return (
    <footer className="bg-stone-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-stone-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-cormorant text-3xl lg:text-4xl tracking-wide mb-4">
              Stay Connected
            </h3>
            <p className="font-montserrat text-sm text-stone-400 mb-8 max-w-2xl mx-auto">
              Subscribe to receive exclusive offers, travel inspiration, and updates from the world's most extraordinary destinations.
            </p>
            
            {isSubscribed ? (
              <div className="inline-flex items-center gap-3 bg-stone-800/50 px-6 py-4 rounded">
                <Mail size={20} className="text-stone-400" />
                <span className="font-montserrat text-sm text-stone-300">Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
                <div className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-stone-800 border border-stone-700 px-5 py-3.5 font-montserrat text-sm text-white placeholder-stone-500 outline-none focus:border-stone-500 transition-colors rounded"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-white text-stone-900 px-8 py-3.5 font-montserrat text-sm font-medium tracking-wider uppercase hover:bg-stone-100 transition-colors rounded"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="font-cormorant text-3xl lg:text-4xl font-light tracking-wider">
                Mpho Editions
              </span>
            </Link>
            <p className="font-montserrat text-sm text-stone-400 leading-relaxed max-w-sm mb-6">
              Curating extraordinary experiences in the world's most exceptional destinations.
            </p>
            <div className="flex items-center gap-5">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram" 
                className="text-stone-500 hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook" 
                className="text-stone-500 hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Twitter" 
                className="text-stone-500 hover:text-white transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="YouTube" 
                className="text-stone-500 hover:text-white transition-colors"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Footer Columns */}
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h4 className="font-montserrat text-xs tracking-[0.15em] text-stone-400 uppercase mb-6 font-semibold">
                {col.heading}
              </h4>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="font-montserrat text-sm text-stone-300 hover:text-white transition-colors inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-800/50 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-montserrat text-xs text-stone-500 tracking-wide">
              {new Date().getFullYear()} Mpho Editions. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="font-montserrat text-xs text-stone-500 hover:text-stone-300 transition-colors">
                Privacy
              </Link>
              <Link to="/terms-conditions" className="font-montserrat text-xs text-stone-500 hover:text-stone-300 transition-colors">
                Terms
              </Link>
              <Link to="/cookie-policy" className="font-montserrat text-xs text-stone-500 hover:text-stone-300 transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}