import { Link } from 'react-router-dom'
import ResortCard from '../components/ResortCard'
import { resorts } from '../data/resorts'

export default function NoResultsPage() {
  return (
    <div className="w-full">
      {/* Hero banner — tropical beach */}
      <section className="relative w-full h-[420px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=1600&h=700&fit=crop"
          alt="Tropical escape"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/35" />
        {/* We Are Sorry */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <h1
            className="font-cormorant text-5xl md:text-6xl font-light mb-5 leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            We Are Sorry
          </h1>
          <p
            className="text-sm font-montserrat text-white/85 leading-relaxed mb-8 max-w-lg"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            There are no resorts that match your search terms. Try expanding your search criteria or filter
            selection, or explore other resort categories below.
          </p>
          <Link
            to="/resorts"
            className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            BROWSE HERE
          </Link>
        </div>
      </section>

      {/* Interstitial text block */}
      <section className="max-w-2xl mx-auto text-center px-6 py-16">
        <h2
          className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Think of it as a Wild Escape
        </h2>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed mb-8"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Let serendipity be your guide. Sometimes the most extraordinary journeys begin precisely when
          plans dissolve and the spirit of adventure takes over. Allow us to suggest somewhere remarkable.
        </p>
        <Link
          to="/curated"
          className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          EXPLORE
        </Link>
      </section>

      {/* Region filter sub-nav */}
      <div className="border-t border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-6 py-4 overflow-x-auto">
          {['ALL', 'AFRICA', 'ASIA', 'CARIBBEAN', 'INDIAN OCEAN', 'MIDDLE EAST', 'EUROPE', 'AMERICAS'].map(
            (region) => (
              <Link
                key={region}
                to={`/resorts?region=${region.toLowerCase()}`}
                className="text-xs font-montserrat tracking-widest text-stone-500 hover:text-gray-900 whitespace-nowrap transition-colors"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {region}
              </Link>
            )
          )}
        </div>
      </div>

      {/* Suggested resorts grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p
            className="text-xs font-montserrat tracking-widest text-stone-500 mb-3 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            You Might Also Love
          </p>
          <h2
            className="font-cormorant text-4xl font-light text-gray-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Our Extraordinary Resorts
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-14">
          {resorts.map((resort) => (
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
      </section>
    </div>
  )
}
