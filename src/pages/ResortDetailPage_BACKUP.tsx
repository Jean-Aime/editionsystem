import { useParams, Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useResortBySlug, useResorts } from '../hooks/useResorts'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

export default function ResortDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { resort, loading, error, refetch } = useResortBySlug(slug || '')
  const { resorts: allResorts } = useResorts()

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} onRetry={refetch} />
  if (!resort) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-serif text-5xl font-light text-gray-400 mb-4">Resort Not Found</h1>
        <Link to="/resorts" className="text-xs tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all">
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
      {/* Minimal Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          <Link to="/resorts" className="text-[10px] tracking-[0.2em] text-gray-600 hover:text-gray-900 uppercase transition-colors">
            ← All Resorts
          </Link>
          <div className="text-[10px] tracking-[0.2em] text-gray-400 uppercase">{resort.region}</div>
        </div>
      </nav>

      {/* Hero Section - Full Screen with Image */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src={resort.image.replace('w=600&h=420', 'w=1600&h=900')}
          alt={resort.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative z-10 flex flex-col items-start justify-end h-full pb-16 px-10 md:px-20 max-w-4xl">
          <p className="text-xs tracking-widest text-white/70 mb-3 uppercase">
            {resort.category} · {resort.region}
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-light text-white leading-none mb-4">
            {resort.name}
          </h1>
          <p className="text-sm text-white/80 mb-8 max-w-xl">
            {resort.location}
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link
              to="#rooms"
              className="text-xs tracking-widest bg-white text-gray-900 px-8 py-3 hover:bg-gray-100 transition-all duration-200 uppercase"
            >
              Explore Accommodations
            </Link>
            <Link
              to="/contact"
              className="text-xs tracking-widest border border-white text-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-200 uppercase"
            >
              Make Reservation
            </Link>
          </div>
        </div>
      </section>

      {/* Three Column Image Grid - Editorial Pattern */}
      {gallery && gallery.length >= 3 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {gallery.slice(0, 3).map((img: string, i: number) => (
              <div key={i} className="space-y-4">
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={img} 
                    alt={`${resort.name} ${i + 1}`} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs tracking-[0.2em] text-gray-900 uppercase">
                    {i === 0 ? 'Natural Beauty' : i === 1 ? 'Authentic Experiences' : 'Timeless Design'}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {i === 0 ? 'Surrounded by pristine landscapes that inspire wonder and tranquility.' : 
                     i === 1 ? 'Immerse yourself in local culture and unforgettable moments.' : 
                     'Architecture that honors tradition while embracing modern luxury.'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Asymmetric Two Column Section */}
      {gallery && gallery.length >= 5 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="space-y-6 order-2 md:order-1">
              <p className="text-[10px] tracking-[0.3em] text-gray-500 uppercase">Discover</p>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-gray-900 leading-tight">
                A Sanctuary of Serenity
              </h2>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Here, the line between the resort and the natural world dissolves entirely. Architecture merges with landscape. 
                Every space has been designed to frame the extraordinary beauty that surrounds it — to make you feel not merely 
                present in nature, but part of it.
              </p>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                From sunrise to sunset, each moment reveals new perspectives. The interplay of light, shadow, and natural elements 
                creates an ever-changing canvas of beauty and inspiration.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={gallery[3]} 
                  alt={resort.name} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Full Width Image Break */}
      {gallery && gallery.length >= 6 && (
        <section className="w-full">
          <div className="aspect-[21/9] overflow-hidden">
            <img 
              src={gallery[4]} 
              alt={resort.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      )}

      {/* Accommodations Section - Editorial Grid */}
      {suites && suites.length > 0 && (
        <section id="rooms" className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="mb-16 md:mb-24">
            <p className="text-[10px] tracking-[0.3em] text-gray-500 uppercase mb-4">Accommodations</p>
            <h2 className="font-serif text-4xl md:text-6xl font-light text-gray-900">Suites & Villas</h2>
          </div>
          
          <div className="space-y-24 md:space-y-32">
            {suites.map((suite: any, index: number) => (
              <div 
                key={suite.id} 
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={suite.image} 
                      alt={suite.name} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className={`space-y-6 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-serif text-3xl md:text-4xl font-light text-gray-900">{suite.name}</h3>
                    <span className="text-[10px] tracking-[0.2em] text-gray-500 uppercase">{suite.size}</span>
                  </div>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {suite.description}
                  </p>
                  {suite.features && suite.features.length > 0 && (
                    <div className="flex flex-wrap gap-4 pt-4">
                      {suite.features.slice(0, 4).map((feature: string) => (
                        <span key={feature} className="text-[10px] tracking-[0.2em] text-gray-500 uppercase">
                          {feature}
                        </span>
                      ))}
                    </div>
                  )}
                  <Link 
                    to={`/resorts/${resort.slug}/rooms/${suite.id}`}
                    className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] text-gray-900 border-b border-gray-900 pb-1 hover:opacity-60 transition-opacity uppercase mt-6"
                  >
                    View Details <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Dining Section - Asymmetric Layout */}
      {dining && dining.length > 0 && (
        <section className="bg-stone-50 py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="mb-16 md:mb-24">
              <p className="text-[10px] tracking-[0.3em] text-gray-500 uppercase mb-4">Gastronomy</p>
              <h2 className="font-serif text-4xl md:text-6xl font-light text-gray-900">Culinary Journeys</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
              {dining.map((item: any) => (
                <div key={item.id} className="space-y-6">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] tracking-[0.2em] text-gray-500 uppercase">{item.type || 'Dining'}</p>
                    <h3 className="font-serif text-2xl md:text-3xl font-light text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experiences Section */}
      {experiences && experiences.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="mb-16 md:mb-24 text-center">
            <p className="text-[10px] tracking-[0.3em] text-gray-500 uppercase mb-4">Experiences</p>
            <h2 className="font-serif text-4xl md:text-6xl font-light text-gray-900">Moments to Remember</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {experiences.slice(0, 3).map((exp: any) => (
              <div key={exp.id} className="space-y-4">
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={exp.image} 
                    alt={exp.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] tracking-[0.2em] text-gray-500 uppercase">{exp.category || 'Experience'}</p>
                  <h3 className="font-serif text-xl md:text-2xl font-light text-gray-900">{exp.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Full Width Panoramic Image */}
      {gallery && gallery.length >= 7 && (
        <section className="w-full">
          <div className="aspect-[21/9] overflow-hidden">
            <img 
              src={gallery[5]} 
              alt={resort.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      )}

      {/* Related Resorts */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="mb-16 md:mb-24">
            <p className="text-[10px] tracking-[0.3em] text-gray-500 uppercase mb-4">Also in {resort.region}</p>
            <h2 className="font-serif text-4xl md:text-6xl font-light text-gray-900">Continue Exploring</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {related.map((r) => (
              <Link key={r.id} to={`/resorts/${r.slug}`} className="group space-y-4">
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={r.image} 
                    alt={r.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] tracking-[0.2em] text-gray-500 uppercase">{r.category}</p>
                  <h3 className="font-serif text-xl md:text-2xl font-light text-gray-900">{r.name}</h3>
                  <p className="text-xs tracking-[0.1em] text-gray-500 uppercase">{r.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Footer CTA */}
      <section className="bg-stone-900 py-20 md:py-32 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-[10px] tracking-[0.3em] text-stone-500 uppercase mb-6">Reserve Your Stay</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-8 leading-tight">
            Begin Your {resort.name} Journey
          </h2>
          <p className="text-sm text-stone-400 leading-relaxed mb-10 max-w-xl mx-auto">
            Our dedicated reservations team is available to help craft your perfect escape.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/contact" 
              className="text-xs tracking-[0.2em] bg-white text-gray-900 px-10 py-4 hover:bg-stone-100 transition-colors uppercase"
            >
              Make a Reservation
            </Link>
            <Link 
              to="/contact" 
              className="text-xs tracking-[0.2em] border border-stone-600 text-stone-300 px-10 py-4 hover:border-white hover:text-white transition-colors uppercase"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
