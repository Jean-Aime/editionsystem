import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { articles, experiences } from '../data/resorts'

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section — full-viewport dark cinematic image */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&h=1000&fit=crop&crop=bottom"
          alt="Mpho Editions Hero"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" />
        {/* Centered hero text */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <p
            className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Mpho Editions Resorts
          </p>
          <h1
            className="font-cormorant text-6xl md:text-8xl font-light leading-none mb-8"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Extraordinary<br />by Nature
          </h1>
          <p
            className="text-sm font-montserrat text-white/75 leading-relaxed max-w-md mb-10"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Sixteen singular destinations. Six continents.<br />One unwavering standard of the extraordinary.
          </p>
          <Link
            to="/resorts"
            className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white px-10 py-3.5 hover:bg-white hover:text-gray-900 transition-all duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            EXPLORE RESORTS
          </Link>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-white/40 animate-pulse" />
        </div>
      </section>

      {/* Wander with Purpose */}
      <section className="max-w-2xl mx-auto text-center px-6 py-20">
        <p
          className="text-xs font-montserrat tracking-widest text-stone-500 mb-4 uppercase"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          From the Journal
        </p>
        <h2
          className="font-cormorant text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Wander with Curiosity
        </h2>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed mb-8 max-w-lg mx-auto"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          At Mpho Editions, travel is more than movement — it is transformation. Across six continents, we invite you to discover the world's most extraordinary places through the eyes of curiosity, wonder, and genuine human connection.
        </p>
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          EXPLORE MORE
        </Link>
      </section>

      {/* Featured Article — large split layout */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
          {/* Left: text content */}
          <div className="bg-stone-50 flex flex-col justify-center px-10 py-14 order-2 md:order-1">
            <p
              className="text-xs font-montserrat tracking-widest text-stone-500 mb-4 uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {articles[0].category}
            </p>
            <h3
              className="font-cormorant text-3xl md:text-4xl font-light text-gray-900 mb-5 leading-tight uppercase tracking-wide"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {articles[0].title}
            </h3>
            <p
              className="text-sm font-montserrat text-stone-600 leading-relaxed mb-6"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {articles[0].description}
            </p>
            <div className="flex items-center justify-between">
              <Link
                to={articles[0].slug}
                className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest text-gray-900 hover:opacity-60 transition-opacity border-b border-gray-900 pb-0.5"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                EXPLORE MORE
              </Link>
              <span
                className="text-xs font-montserrat text-stone-400 tracking-wide"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {articles[0].readTime}
              </span>
            </div>
          </div>
          {/* Right: big image */}
          <div className="overflow-hidden order-1 md:order-2">
            <img
              src={articles[0].image}
              alt={articles[0].title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              style={{ minHeight: '480px' }}
            />
          </div>
        </div>
      </section>

      {/* 3-column Articles Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex items-center gap-6 mb-10">
          <div className="flex-1 h-px bg-gray-100" />
          <span
            className="text-xs font-montserrat tracking-widest text-stone-400 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Latest from the Journal
          </span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.slice(1, 4).map((article) => (
            <div key={article.id} className="group">
              <div className="overflow-hidden mb-4">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p
                className="text-xs font-montserrat tracking-widest text-stone-500 mb-2 uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {article.category}
              </p>
              <h4
                className="font-cormorant text-xl font-light text-gray-900 mb-3 leading-snug uppercase tracking-wide"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {article.title}
              </h4>
              <p
                className="text-xs font-montserrat text-stone-600 leading-relaxed mb-4 line-clamp-3"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {article.description}
              </p>
              <div className="flex items-center justify-between">
                <Link
                  to={article.slug}
                  className="text-xs font-montserrat tracking-widest text-gray-900 hover:opacity-60 transition-opacity border-b border-gray-900 pb-0.5"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  EXPLORE MORE
                </Link>
                <span
                  className="text-xs font-montserrat text-stone-400"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {article.readTime}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Globetrotters Banner */}
      <section className="relative w-full h-[500px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&h=700&fit=crop"
          alt="Globetrotters with the Spirit"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <p
            className="text-xs font-montserrat tracking-widest mb-4 opacity-80 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Mpho Editions Moments
          </p>
          <h2
            className="font-cormorant text-5xl md:text-6xl font-light mb-6 leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Globetrotters with the Spirit
          </h2>
          <p
            className="text-sm font-montserrat text-white/80 leading-relaxed mb-8 max-w-md"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Extraordinary journeys shared by our guests around the world — captured in moments that last a lifetime.
          </p>
          <Link
            to="/curated"
            className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            DISCOVER
            <ArrowRight size={12} />
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="border-t border-gray-100" />
      </div>

      {/* Exceptional Experiences */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p
            className="text-xs font-montserrat tracking-widest text-stone-500 mb-4 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            At Mpho Editions
          </p>
          <h2
            className="font-cormorant text-5xl font-light text-gray-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Exceptional Experiences
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {experiences.map((exp) => (
            <Link key={exp.id} to={exp.slug} className="group block">
              <div className="overflow-hidden mb-4">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3
                className="font-cormorant text-2xl font-light text-gray-900 mb-2 uppercase tracking-widest"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {exp.title}
              </h3>
              <p
                className="text-xs font-montserrat text-stone-600 leading-relaxed"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {exp.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* On the Horizon CTA */}
      <section className="relative w-full h-[520px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=1600&h=700&fit=crop"
          alt="On the Horizon"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <p
            className="text-xs font-montserrat tracking-widest mb-4 opacity-70 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Coming Soon
          </p>
          <h2
            className="font-cormorant text-5xl md:text-6xl font-light mb-6 leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            On the Horizon
          </h2>
          <p
            className="text-sm font-montserrat text-white/80 leading-relaxed mb-8 max-w-md"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            A new generation of extraordinary destinations is taking shape. Discover where Mpho Editions is heading next.
          </p>
          <Link
            to="/resorts"
            className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            LEARN MORE
          </Link>
        </div>
      </section>
    </div>
  )
}
