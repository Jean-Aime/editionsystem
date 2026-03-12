import { useState } from 'react'
import { Link } from 'react-router-dom'
import ResortCard from '../components/ResortCard'
import { resorts } from '../data/resorts'

const regions = ['ALL', 'AFRICA', 'ASIA', 'CARIBBEAN', 'INDIAN OCEAN', 'MIDDLE EAST', 'EUROPE', 'AMERICAS']

export default function CuratedPage() {
  const [activeRegion, setActiveRegion] = useState('ALL')

  const filtered = activeRegion === 'ALL'
    ? resorts
    : resorts.filter((r) => r.region === activeRegion)

  return (
    <div className="w-full">
      {/* Region filter tabs — right at the top, matches Image 1 layout */}
      <div className="w-full border-b border-gray-200 bg-white sticky top-[104px] z-30">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-6 py-4 overflow-x-auto">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className={`text-xs font-montserrat tracking-widest whitespace-nowrap pb-1 transition-all ${
                activeRegion === region
                  ? 'text-gray-900 border-b-2 border-gray-900'
                  : 'text-stone-400 hover:text-gray-800'
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Page heading */}
      <div className="py-10 text-center px-6 max-w-3xl mx-auto">
        <p
          className="text-xs font-montserrat tracking-widest text-stone-500 mb-3 uppercase"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Handpicked for You
        </p>
        <h1
          className="font-cormorant text-5xl md:text-6xl font-light text-gray-900 mb-5 leading-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Curated Just for You
        </h1>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Each Mpho Editions resort is a destination unto itself — a rare convergence of spectacular nature,
          extraordinary architecture, and unmatched personal service. These are the places we have selected just for you.
        </p>
      </div>

      {/* Hero banner image */}
      <section className="w-full h-[480px] overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=1600&h=700&fit=crop"
          alt="Mpho Editions Winter Escape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-10 left-10 text-white">
          <p
            className="text-xs font-montserrat tracking-widest mb-2 opacity-80 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Featured Escape
          </p>
          <h2
            className="font-cormorant text-4xl font-light leading-tight mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Unmissable Winter &amp;<br />Snow Weekends
          </h2>
          <Link
            to="#"
            className="text-xs font-montserrat tracking-widest border border-white px-6 py-2 hover:bg-white hover:text-gray-900 transition-all duration-200 inline-block"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            EXPLORE MORE
          </Link>
        </div>
      </section>

      {/* Resort grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-14">
            {filtered.map((resort) => (
              <ResortCard
                key={resort.id}
                image={resort.image}
                category={resort.category}
                name={resort.name}
                location={resort.location}
                description={resort.description}
                slug={`/resorts/${resort.slug}`}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p
              className="font-cormorant text-3xl font-light text-gray-400 mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              No resorts found in this region yet
            </p>
            <button
              onClick={() => setActiveRegion('ALL')}
              className="text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              VIEW ALL RESORTS
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
