import { useParams, Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { useResortBySlug, useResorts } from '../hooks/useResorts'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import AvailabilityCheckerNew from '../components/AvailabilityCheckerNew'
import { useEffect, useRef } from 'react'

export default function ResortDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { resort, loading, error, refetch } = useResortBySlug(slug || '')
  const { resorts: allResorts } = useResorts()
  const heroVideoRef = useRef<HTMLVideoElement>(null)

  // Force video play on mobile
  useEffect(() => {
    const v = heroVideoRef.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [resort])

  // Scroll animation setup
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    }, observerOptions)

    const animatedElements = document.querySelectorAll('.animate-on-scroll')
    animatedElements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [resort])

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
  
  // Calculate base price
  const basePrice = suites.length > 0 ? Math.min(...suites.map((s: any) => s.price || 500)) : 500

  return (
    <div className="w-full bg-white">
      {/* Hero Section - Minimal & Elegant */}
      <section className="relative w-full h-screen">
        {/\.(mp4|mov|avi|webm)$/i.test(resort.image) ? (
          <video
            ref={heroVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={resort.image} type="video/mp4" />
          </video>
        ) : (
          <img
            src={resort.image.replace('w=600&h=420', 'w=1600&h=900')}
            alt={resort.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative z-10 flex flex-col items-start justify-end h-full pb-10 px-5 md:pb-16 md:px-20 max-w-4xl">
          <p className="text-xs tracking-widest text-white/70 mb-3 uppercase">
            {resort.category} · {resort.region}
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-light text-white leading-none mb-4">
            {resort.name}
          </h1>
          {resort.heroTagline && (
            <h2 className="font-serif text-2xl md:text-3xl font-light text-white/90 uppercase tracking-wider mb-4">
              {resort.heroTagline}
            </h2>
          )}
          <div className="flex items-center gap-2 text-white/80 mb-8">
            <MapPin size={14} />
            <span className="text-sm tracking-wide">
              {resort.location}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#availability"
              className="text-xs tracking-widest bg-white text-gray-900 px-8 py-3 hover:bg-gray-100 transition-all duration-200"
            >
              CHECK AVAILABILITY
            </a>
            <Link
              to="#"
              className="text-xs tracking-widest border border-white text-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-200"
            >
              VIEW OFFERS
            </Link>
          </div>
        </div>
      </section>

      {/* Availability Checker Section */}
      <div id="availability" className="w-full border-t border-stone-200">
        <AvailabilityCheckerNew basePrice={Number(basePrice)} resortId={resort.id} />
      </div>

      {/* Introduction Section - Centered with Heading */}
      <section className="animate-on-scroll max-w-4xl mx-auto px-6 py-16 md:py-20 text-center">
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 uppercase tracking-[0.15em] mb-8 leading-tight">
          {resort.heroTagline || 'A SANCTUARY OF ELEGANCE'}
        </h2>
        <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-3xl mx-auto">
          {resort.heroDescription || `Surrounded by breathtaking natural beauty, ${resort.name} awakens a spirit of adventure and tranquility. A place that encourages you to connect with nature through extraordinary experiences, our exceptional resort reveals the captivating secrets of ${resort.location}.`}
        </p>
      </section>

      {/* Three-Column Experience Cards — driven by Admin > Experiences */}
      {(resort.experiences || []).length > 0 && (
        <section className="animate-on-scroll max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {(resort.experiences || []).slice(0, 3).map((exp: any) => (
              <div key={exp.id} className="group">
                <div className="aspect-[4/3] overflow-hidden mb-6">
                  <img
                    src={exp.image}
                    alt={exp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">{exp.category}</p>
                  <h3 className="font-cormorant text-xl font-light text-gray-900 uppercase tracking-wide leading-tight">
                    {exp.name}
                  </h3>
                  <p className="text-sm font-montserrat text-gray-600 leading-relaxed line-clamp-3">
                    {exp.shortDescription || (exp.description || '').split('\n')[0]}
                  </p>
                  <Link
                    to={exp.link || `/resorts/${resort.slug}/experiences/${exp.id}`}
                    className="inline-block text-[10px] font-montserrat tracking-[0.25em] text-gray-900 uppercase border-b border-gray-900 pb-1 hover:opacity-60 transition-opacity"
                  >
                    EXPLORE
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Feature Section 1 - Admin Managed */}
      {resort.featureSection1Heading && (
        <section className="animate-on-scroll max-w-5xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">
            {/* Left Column: Small Portrait Image + Text Below */}
            <div className="flex flex-col">
              <div className="w-full aspect-[3/4] overflow-hidden mb-6">
                <img 
                  src={resort.featureSection1Image || gallery[3] || gallery[0] || resort.image} 
                  alt={resort.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <h3 className="font-serif text-xs md:text-sm font-normal text-gray-900 uppercase tracking-[0.15em] leading-tight">
                  {resort.featureSection1Heading}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {resort.featureSection1Text}
                </p>
                <Link 
                  to={`/resorts/${resort.slug}/experiences`}
                  className="inline-block text-[9px] tracking-[0.25em] text-gray-900 uppercase border border-gray-900 px-5 py-2 hover:bg-gray-900 hover:text-white transition-all duration-300 mt-2"
                >
                  {resort.featureSection1Cta || 'DISCOVER'}
                </Link>
              </div>
            </div>

            {/* Right Column: Feature Section 2 + Large Portrait Image */}
            {resort.featureSection2Heading && (
              <div className="flex flex-col">
                <h3 className="font-serif text-xs md:text-sm font-normal text-gray-900 uppercase tracking-[0.15em] leading-tight mb-6">
                  {resort.featureSection2Heading}
                </h3>
                <div className="w-full overflow-hidden">
                  <img 
                    src={resort.featureSection2Image || gallery[4] || gallery[1] || resort.image} 
                    alt={resort.name} 
                    className="w-full h-auto object-cover"
                    style={{ aspectRatio: '2/3' }}
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Awe-Inspiring Destination Section */}
      <section className="animate-on-scroll bg-stone-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="space-y-6 md:pr-8">
              <div className="w-16 h-px bg-gray-900 mb-8"></div>
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-gray-900 uppercase tracking-[0.1em] leading-tight">
                {resort.aweSectionTitle || 'AWE-INSPIRING DESTINATION'}
              </h2>
              <div className="space-y-4 text-xs md:text-sm text-gray-600 leading-relaxed">
                {resort.aweSectionText1 && <p>{resort.aweSectionText1}</p>}
                {resort.aweSectionText2 && <p>{resort.aweSectionText2}</p>}
              </div>
              {resort.aweSectionCta && (
                <Link
                  to="#destination"
                  className="inline-block text-[9px] tracking-[0.25em] text-gray-900 uppercase border border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all duration-300 mt-4"
                >
                  {resort.aweSectionCta}
                </Link>
              )}
            </div>

            {/* Right Column: Large Landscape Image */}
            {(resort.aweSectionImage || gallery[5] || gallery[2]) && (
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={resort.aweSectionImage || gallery[5] || gallery[2] || resort.image} 
                  alt={resort.name} 
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Spaces Built for Adventure Section */}
      {resort.spacesSectionTitle && (
      <section className="animate-on-scroll bg-white py-0">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-[1.8fr_1.2fr_0.2fr] gap-0 items-stretch">
            {/* Left: Large Landscape Image - 60% Width */}
            <div className="min-h-[500px] md:min-h-[600px] overflow-hidden">
              <img 
                src={resort.spacesSectionImage1 || gallery[6] || gallery[3] || resort.image} 
                alt={resort.name} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Middle: Text Content - 35% Width */}
            <div className="bg-white p-8 md:p-12 lg:p-16 flex items-center justify-center min-h-[500px] md:min-h-[600px]">
              <div className="space-y-6 w-full">
                <h2 className="font-serif text-lg md:text-xl lg:text-2xl font-light text-gray-900 uppercase tracking-[0.15em] leading-tight text-center">
                  {resort.spacesSectionTitle}
                </h2>
                {resort.spacesSectionText && (
                  <div className="space-y-4 text-xs md:text-sm text-gray-600 leading-relaxed text-center">
                    <p>{resort.spacesSectionText}</p>
                  </div>
                )}
                <div className="flex justify-center">
                  <Link 
                    to={`/resorts/${resort.slug}/accommodation`}
                    className="inline-block text-[9px] tracking-[0.25em] text-gray-900 uppercase border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
                  >
                    {resort.spacesSectionCta}
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Narrow Image Strip - 5% Width, Barely Visible */}
            <div className="min-h-[500px] md:min-h-[600px] overflow-hidden">
              <img 
                src={resort.spacesSectionImage2 || gallery[7] || gallery[4] || resort.image} 
                alt={resort.name} 
                className="w-full h-full object-cover object-left"
              />
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Authentic & Local Dining Section */}
      {resort.diningSectionTitle && (
      <section className="animate-on-scroll bg-white py-20 md:py-24">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          {/* Heading */}
          <h2 className="font-serif text-xl md:text-2xl font-light text-gray-900 uppercase tracking-[0.15em] mb-12">
            {resort.diningSectionTitle}
          </h2>
          
          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left Column: Large Portrait Image */}
            <div className="w-full">
              <div className="aspect-[3/4] overflow-hidden bg-gray-100">
                <img 
                  src={resort.diningSectionImage1 || resort.image} 
                  alt="Authentic Local Dining" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: Small Image + Text Content */}
            <div className="w-full space-y-6">
              {/* Small Square Image */}
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img 
                  src={resort.diningSectionImage2 || resort.image} 
                  alt="Fresh Ingredients" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Content */}
              <div className="space-y-4">
                <h3 className="font-serif text-sm md:text-base font-normal text-gray-900 uppercase tracking-[0.15em] leading-tight">
                  {resort.diningSectionSubtitle}
                </h3>
                {resort.diningSectionText && (
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    {resort.diningSectionText}
                  </p>
                )}
                <Link 
                  to={`/resorts/${resort.slug}/dining`}
                  className="inline-block text-[9px] tracking-[0.25em] text-gray-900 uppercase border border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  {resort.diningSectionCta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* A Living, Breathing Garden Section */}
      {resort.gardenSectionTitle && (
      <section className="animate-on-scroll bg-white py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-8 md:gap-12 items-center">
            {/* Left Column: Large Landscape Image */}
            <div className="aspect-[4/3] overflow-hidden bg-gray-100">
              <img 
                src={resort.gardenSectionImage || (gallery && gallery[2]) || resort.image} 
                alt="Living Garden" 
                className="w-full h-full object-cover grayscale"
              />
            </div>

            {/* Right Column: Text Content */}
            <div className="space-y-6">
              <div className="w-16 h-px bg-gray-900 mb-8"></div>
              <h2 className="font-serif text-xl md:text-2xl lg:text-3xl font-light text-gray-900 uppercase tracking-[0.15em] leading-tight text-center">
                {resort.gardenSectionTitle}
              </h2>
              {resort.gardenSectionText && (
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed text-center">
                  {resort.gardenSectionText}
                </p>
              )}
              <div className="flex justify-center">
                <Link 
                  to={`/resorts/${resort.slug}/experiences`}
                  className="inline-block text-[9px] tracking-[0.25em] text-gray-900 uppercase border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  {resort.gardenSectionCta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Full-Width Landscape Image with Parallax Effect */}
      {(resort.parallaxImage || (gallery && gallery[4])) && (
        <section 
          className="relative w-full h-[600px] md:h-[700px] bg-fixed bg-center bg-cover"
          style={{
            backgroundImage: `url(${resort.parallaxImage || (gallery && gallery[4]) || resort.image})`
          }}
        >
          <div className="absolute inset-0 bg-black/10"></div>
        </section>
      )}


    </div>
  )
}
