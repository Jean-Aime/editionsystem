import { useParams, Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useResortBySlug, useResorts } from '../hooks/useResorts'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

export default function ResortDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { resort, loading, error, refetch } = useResortBySlug(slug || '')
  const { resorts: allResorts } = useResorts()

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />
  }

  if (!resort) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-serif text-5xl font-light text-gray-400 mb-4">
          Resort Not Found
        </h1>
        <Link
          to="/resorts"
          className="text-xs tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all"
        >
          VIEW ALL RESORTS
        </Link>
      </div>
    )
  }

  const related = allResorts.filter((r) => r.region === resort.region && r.id !== resort.id).slice(0, 3)
  const gallery = resort.gallery ? JSON.parse(resort.gallery) : []
  const suites = resort.rooms?.map(room => ({
    id: room.id,
    name: room.name,
    size: room.size,
    description: room.description,
    image: room.image,
    features: room.features ? JSON.parse(room.features) : []
  })) || []
  const dining = resort.dining || []
  const experiences = resort.experiences || []

  return (
    <div className="w-full bg-white">
      {/* Minimal Header Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/resorts" className="text-[10px] tracking-[0.2em] text-gray-600 hover:text-gray-900 uppercase">
            ← All Resorts
          </Link>
          <div className="text-[10px] tracking-[0.2em] text-gray-400 uppercase">
            {resort.region}
          </div>
        </div>
      </nav>

      {/* Hero Section - Minimal & Elegant */}
      <section className="relative w-full pt-20">
        <img
          src={resort.image.replace('w=600&h=420', 'w=1600&h=900')}
          alt={resort.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative z-10 flex flex-col items-start justify-end h-full pb-16 px-10 md:px-20 max-w-4xl">
          <p
            className="text-xs font-montserrat tracking-widest text-white/70 mb-3 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {resort.category} · {resort.region}
          </p>
          <h1
            className="font-cormorant text-5xl md:text-7xl font-light text-white leading-none mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {resort.name}
          </h1>
          <div className="flex items-center gap-2 text-white/80 mb-8">
            <MapPin size={14} />
            <span
              className="text-sm font-montserrat tracking-wide"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {resort.location}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#availability"
              className="text-xs font-montserrat tracking-widest bg-white text-gray-900 px-8 py-3 hover:bg-gray-100 transition-all duration-200"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              CHECK AVAILABILITY
            </a>
            <Link
              to="#"
              className="text-xs font-montserrat tracking-widest border border-white text-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-200"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              VIEW OFFERS
            </Link>
          </div>
        </div>
      </section>

      {/* Availability Checker Section */}
      <div id="availability" className="w-full border-t border-stone-200">
        <AvailabilityChecker basePrice={Number(basePrice)} />
      </div>

      {/* Breadcrumb + intro */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="flex items-center gap-2 mb-10">
          <Link
            to="/resorts"
            className="flex items-center gap-1.5 text-xs font-montserrat tracking-widest text-stone-400 hover:text-gray-700 transition-colors"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <ArrowLeft size={12} />
            ALL RESORTS
          </Link>
          <span className="text-stone-300 text-xs">·</span>
          <span
            className="text-xs font-montserrat tracking-widest text-gray-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {resort.region}
          </span>
        </div>

        <h2
          className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Welcome to {resort.name}
        </h2>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed mb-4 max-w-2xl"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {resort.description}
        </p>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Here, the line between the resort and the natural world dissolves entirely. Architecture merges with landscape. Every space has been designed to frame the extraordinary beauty that surrounds it — to make you feel not merely present in nature, but part of it.
        </p>
      </section>

      {/* Visual Gallery Section */}
      {gallery && gallery.length > 0 && (
        <section className="w-full px-6 pb-24">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {gallery.map((img: string, i: number) => (
                <div key={i} className={`overflow-hidden ${i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}`}>
                  <img
                    src={img}
                    alt={`${resort.name} Gallery ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 aspect-square md:aspect-auto"
                    style={{ minHeight: i === 0 ? '600px' : '292px' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sustainability Highlight */}
      {resort.sustainabilityFocus && (
        <section className="bg-stone-900 py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Leaf size={32} className="text-stone-500 mx-auto mb-6" />
            <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Sustainability Highlight</p>
            <h2 className="font-cormorant text-3xl md:text-4xl font-light text-white mb-8 leading-relaxed italic">
              "{resort.sustainabilityFocus}"
            </h2>
            <Link to="/sustainability" className="text-[10px] font-montserrat tracking-widest text-white border-b border-white pb-1 uppercase hover:opacity-60 transition-opacity">
              Our Global Commitment
            </Link>
          </div>
        </section>
      )}

      {/* Suites & Villas Section */}
      {suites && suites.length > 0 && (
        <section className="bg-stone-50 py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Accommodations</p>
              <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 uppercase tracking-wide">Suites & Villas</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {suites.map((suite: any) => (
                <div key={suite.id} className="group bg-white border border-stone-100 shadow-sm overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={suite.image} alt={suite.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-10">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-cormorant text-3xl font-light text-gray-900 uppercase tracking-wide">{suite.name}</h3>
                      <span className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">{suite.size}</span>
                    </div>
                    <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-8">{suite.description}</p>
                    <div className="flex flex-wrap gap-4 mb-10">
                      {suite.features.map((feature: any) => (
                        <div key={feature} className="flex items-center gap-2 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                          <div className="w-1 h-1 bg-stone-300 rounded-full" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    <Link
                      to={`/resorts/${resort.slug}/rooms/${suite.id}`}
                      className="block w-full border border-gray-900 text-gray-900 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-gray-900 hover:text-white transition-all text-center"
                    >
                      EXPLORE SUITE
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Signature Dining Section */}
      {dining && dining.length > 0 && (
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
              <div className="max-w-xl">
                <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Gastronomy</p>
                <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 uppercase tracking-wide">Signature Dining</h2>
              </div>
              <Link to="/experiences" className="text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 uppercase">View All Dining</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {dining.map((item: any) => (
                <div key={item.id} className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-full md:w-1/2 aspect-square overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="w-full md:w-1/2 space-y-4">
                    <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">{item.type}</p>
                    <h3 className="font-cormorant text-3xl font-light text-gray-900 uppercase tracking-wide">{item.name}</h3>
                    <p className="text-sm font-montserrat text-stone-600 leading-relaxed">{item.description}</p>
                    <button className="flex items-center gap-2 text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 uppercase">
                      Discover More <Utensils size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Key Details Strip */}
      <section className="bg-stone-50 py-14 px-6 border-t border-stone-100">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { label: 'Region', value: resort.region },
            { label: 'Category', value: resort.category },
            { label: 'Location', value: resort.country },
            { label: 'Availability', value: `${availableRooms} Rooms Left` },
          ].map((detail) => (
            <div key={detail.label}>
              <p
                className="text-xs font-montserrat tracking-widest text-stone-400 uppercase mb-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {detail.label}
              </p>
              <p
                className="font-cormorant text-xl font-light text-gray-900"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {detail.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experiences at this resort */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p
            className="text-xs font-montserrat tracking-widest text-stone-500 mb-3 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            At {resort.name}
          </p>
          <h2
            className="font-cormorant text-4xl font-light text-gray-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Exceptional Experiences
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {(resort.experiences || []).slice(0, 4).map((exp: any) => (
            <Link key={exp.id} to="#" className="group block">
              <div className="overflow-hidden mb-3">
                <img
                  src={exp.image}
                  alt={exp.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3
                className="font-cormorant text-xl font-light text-gray-900 mb-1.5 tracking-widest uppercase"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {exp.name}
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

      {/* Related resorts */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p
                className="text-xs font-montserrat tracking-widest text-stone-500 mb-2 uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Also in {resort.region}
              </p>
              <h2
                className="font-cormorant text-3xl font-light text-gray-900"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                You Might Also Love
              </h2>
            </div>
            <Link
              to="/resorts"
              className="hidden md:flex items-center gap-2 text-xs font-montserrat tracking-widest text-gray-700 hover:text-gray-900 border-b border-gray-700 pb-0.5"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              VIEW ALL
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((r) => (
              <Link key={r.id} to={`/resorts/${r.slug}`} className="group block">
                <div className="overflow-hidden mb-4">
                  <img
                    src={r.image}
                    alt={r.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p
                  className="text-xs font-montserrat tracking-widest text-stone-500 mb-1 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {r.category}
                </p>
                <h3
                  className="font-cormorant text-xl font-semibold text-gray-900 mb-0.5 uppercase tracking-wider"
                  style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: '0.08em' }}
                >
                  {r.name}
                </h3>
                <p
                  className="text-xs font-montserrat text-stone-500 tracking-wide uppercase mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {r.location}
                </p>
                <span
                  className="text-xs font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-0.5"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  EXPLORE MORE
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Booking CTA */}
      <section className="bg-stone-900 py-20 px-6 text-center">
        <p
          className="text-xs font-montserrat tracking-widest text-stone-400 mb-4 uppercase"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Reserve Your Stay
        </p>
        <h2
          className="font-cormorant text-4xl md:text-5xl font-light text-white mb-5"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Begin Your {resort.name} Journey
        </h2>
        <p
          className="text-sm font-montserrat text-stone-400 leading-relaxed mb-8 max-w-md mx-auto"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Our dedicated reservations team is available to help craft your perfect escape.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="#availability"
            className="text-xs font-montserrat tracking-widest bg-white text-gray-900 px-8 py-3 hover:bg-stone-100 transition-all duration-200"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            BOOK NOW
          </a>
          <Link
            to="#"
            className="text-xs font-montserrat tracking-widest border border-stone-600 text-stone-300 px-8 py-3 hover:border-white hover:text-white transition-all duration-200"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            ENQUIRE
          </Link>
        </div>
      </section>
    </div>
  )
}