import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';

const BookingHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white border-b border-stone-200 shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left Section - Contact Icons & Links */}
          <div className="flex items-center gap-4 md:gap-6">
            <button className={`transition-colors ${
              isScrolled ? 'text-stone-600 hover:text-stone-900' : 'text-white hover:text-stone-200'
            }`}>
              <span className="text-xs font-montserrat tracking-widest uppercase">EN</span>
            </button>
            <a href="tel:+" className={`transition-colors ${
              isScrolled ? 'text-stone-600 hover:text-stone-900' : 'text-white hover:text-stone-200'
            }`}>
              <Phone size={16} />
            </a>
            <a href="mailto:" className={`transition-colors ${
              isScrolled ? 'text-stone-600 hover:text-stone-900' : 'text-white hover:text-stone-200'
            }`}>
              <Mail size={16} />
            </a>
            <Link
              to="/newsletter"
              className={`hidden md:block text-[10px] font-montserrat tracking-widest uppercase transition-colors ${
                isScrolled ? 'text-stone-600 hover:text-stone-900' : 'text-white hover:text-stone-200'
              }`}
            >
              NEWSLETTER
            </Link>
            <Link
              to="/resorts"
              className={`hidden md:block text-[10px] font-montserrat tracking-widest uppercase transition-colors ${
                isScrolled ? 'text-stone-600 hover:text-stone-900' : 'text-white hover:text-stone-200'
              }`}
            >
              RESORTS
            </Link>
          </div>

          {/* Center Logo */}
          <Link to="/" className={`absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center transition-colors ${
            isScrolled ? 'text-stone-900' : 'text-white'
          }`}>
            <span className="font-cormorant text-xl md:text-2xl font-light tracking-wider">
              MPHO EDITION
            </span>
          </Link>

          {/* Right Section - Book Button */}
          <div className="flex items-center gap-4">
            <Link
              to="/resorts"
              className={`text-[10px] font-montserrat tracking-widest uppercase px-6 py-2 border transition-all ${
                isScrolled 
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
  );
};

export default BookingHeader;
