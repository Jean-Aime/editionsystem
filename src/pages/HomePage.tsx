import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { useResorts } from '../hooks/useResorts'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import AvailabilityCheckerNew from '../components/AvailabilityCheckerNew'
import { useEffect } from 'react'

export default function HomePage() {
  const { resorts, loading, error, refetch } = useResorts()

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
  }, [resorts])

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />
  }

  if (!resorts || resorts.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-serif text-5xl font-light text-gray-400 mb-4">
          No Resort Found
        </h1>
        <p className="text-gray-600 mb-8">
          Please add a resort in the admin panel to get started.
        </p>
        <a
          href="/admin"
          className="text-xs tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all"
        >
          GO TO ADMIN PANEL
        </a>
      </div>
    )
  }

  // Get the first resort
  const resort = resorts[0]
  const related = resorts.filter((r) => r.region === resort.region && r.id !== resort.id).slice(0, 3)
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
  
  // Calculate base price - use the highest price (biggest/most expensive room)
  const basePrice = suites.length > 0 ? Math.max(...suites.map((s: any) => s.price || 500)) : 500

  return (
    <div className="w-full bg-white">
      {/* Hero Section - Minimal & Elegant */}
      <section className="relative w-full h-screen">
        <img
          src={resort.image.replace('w=600&h=420', 'w=1600&h=900')}
          alt={resort.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative z-10 flex flex-col items-start justify-end h-full pb-16 px-10 md:px-20 max-w-4xl">
          <p className="text-xs font-montserrat tracking-widest text-white/70 mb-3 uppercase">
            {resort.category} · {resort.region}
          </p>
          <h1 className="font-cormorant text-5xl md:text-7xl font-light text-white leading-none mb-4">
            {resort.name}
          </h1>
          <div className="flex items-center gap-2 text-white/80 mb-8">
            <MapPin size={14} />
            <span className="text-sm font-montserrat tracking-wide">
              {resort.location}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#availability"
              className="text-xs font-montserrat tracking-widest bg-white text-gray-900 px-8 py-3 hover:bg-gray-100 transition-all duration-200"
            >
              CHECK AVAILABILITY
            </a>
            <Link
              to="#"
              className="text-xs font-montserrat tracking-widest border border-white text-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-200"
            >
              VIEW OFFERS
            </Link>
          </div>
        </div>
      </section>

      {/* Availability Checker Section */}
      <div id="availability" className="relative z-20 w-full -mt-32 bg-white border-t border-stone-200">
        <AvailabilityCheckerNew basePrice={Number(basePrice)} resortId={resort.id} />
      </div>

      {/* Introduction Section - Centered with Heading */}
      <section className="animate-on-scroll relative z-20 bg-white max-w-4xl mx-auto px-6 py-16 md:py-20 text-center">
        <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 uppercase tracking-[0.15em] mb-8 leading-tight">
          {resort.heroTagline || 'A SANCTUARY OF ELEGANCE'}
        </h2>
        <p className="text-sm font-montserrat text-gray-600 leading-relaxed max-w-3xl mx-auto">
          {resort.heroDescription || `Surrounded by breathtaking natural beauty, ${resort.name} awakens a spirit of adventure and tranquility. A place that encourages you to connect with nature through extraordinary experiences, our exceptional resort reveals the captivating secrets of ${resort.location}.`}
        </p>
      </section>

      {/* Three-Column Feature Cards */}
      <section className="animate-on-scroll relative z-20 bg-white max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {[
            resort.experienceCard1Title && {
              id: 1,
              name: resort.experienceCard1Title,
              description: resort.experienceCard1Description || '',
              image: resort.experienceCard1Image || 'https://images.unsplash.com/photo-1682695794816-b60ce00fa33d?w=600&h=500&fit=crop&q=80',
              cta: resort.experienceCard1Cta || 'EXPLORE'
            },
            resort.experienceCard2Title && {
              id: 2,
              name: resort.experienceCard2Title,
              description: resort.experienceCard2Description || '',
              image: resort.experienceCard2Image || 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=500&fit=crop&q=80',
              cta: resort.experienceCard2Cta || 'DISCOVER'
            },
            resort.experienceCard3Title && {
              id: 3,
              name: resort.experienceCard3Title,
              description: resort.experienceCard3Description || '',
              image: resort.experienceCard3Image || 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=500&fit=crop&q=80',
              cta: resort.experienceCard3Cta || 'LEARN MORE'
            }
          ].filter(Boolean).map((exp: any, i: number) => (
            <div key={exp.id || i} className="group">
              <div className="aspect-[4/3] overflow-hidden mb-6">
                <img 
                  src={exp.image || 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=500&fit=crop&q=80'} 
                  alt={exp.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="space-y-4">
                <h3 className="font-cormorant text-xl font-light text-gray-900 uppercase tracking-wide leading-tight">
                  {exp.name}
                </h3>
                <p className="text-xs font-montserrat text-gray-600 leading-relaxed">
                  {exp.description}
                </p>
                <Link 
                  to={`/resorts/${resort.slug}/experiences`}
                  className="inline-block text-xs font-montserrat tracking-widest text-gray-900 uppercase border-b border-gray-900 pb-1 hover:opacity-60 transition-opacity"
                >
                  {exp.cta || 'EXPLORE'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Two-Column Layout - Feature Sections */}
      {resort.featureSection1Heading && (
        <section className="animate-on-scroll relative z-20 bg-white max-w-5xl mx-auto px-6 md:px-12 py-16 md:py-24">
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
                <h3 className="font-cormorant text-xl font-light text-gray-900 uppercase tracking-wide leading-tight">
                  {resort.featureSection1Heading}
                </h3>
                <p className="text-xs font-montserrat text-gray-600 leading-relaxed">
                  {resort.featureSection1Text}
                </p>
                <Link 
                  to={`/resorts/${resort.slug}/experiences`}
                  className="inline-block text-xs font-montserrat tracking-widest text-gray-900 uppercase border border-gray-900 px-5 py-2 hover:bg-gray-900 hover:text-white transition-all duration-300 mt-2"
                >
                  {resort.featureSection1Cta || 'DISCOVER'}
                </Link>
              </div>
            </div>

            {/* Right Column: Feature Section 2 + Large Portrait Image */}
            {resort.featureSection2Heading && (
              <div className="flex flex-col">
                <h3 className="font-cormorant text-xl font-light text-gray-900 uppercase tracking-wide leading-tight mb-6">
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
      <section className="animate-on-scroll relative z-20 bg-stone-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="space-y-6 md:pr-8">
              <div className="w-16 h-px bg-gray-900 mb-8"></div>
              <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 uppercase tracking-wide leading-tight">
                AWE-INSPIRING DESTINATION
              </h2>
              <div className="space-y-4 text-sm font-montserrat text-gray-600 leading-relaxed">
                <p>
                  From the moment you arrive, fragrant fauna and flora greet you. A hidden oasis of calm and tranquility, this is a place where a world of roses and eucalyptus trees grow all year round in the fertile Rwandan soil. Not only does the plant-life contribute to everything from your welcome drink to your dinner and the logs
                </p>
                <p>
                  leaning on the fire – every plant and tree is chosen to encourage flourishing conservation. Nature is not just your backdrop, constantly growing – your hideaway and your palette.
                </p>
              </div>
              <Link 
                to="#destination"
                className="inline-block text-xs font-montserrat tracking-widest text-gray-900 uppercase border border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all duration-300 mt-4"
              >
                DISCOVER
              </Link>
            </div>

            {/* Right Column: Large Landscape Image */}
            <div className="aspect-[4/3] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&q=80" 
                alt={resort.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Spaces Built for Adventure Section */}
      <section className="animate-on-scroll relative z-20 bg-white py-0">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-[1.8fr_1.2fr_0.2fr] gap-0 items-stretch">
            {/* Left: Large Landscape Image - 60% Width */}
            <div className="min-h-[500px] md:min-h-[600px] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1000&h=800&fit=crop&q=80" 
                alt={resort.name} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Middle: Text Content - 35% Width */}
            <div className="bg-white p-8 md:p-12 lg:p-16 flex items-center justify-center min-h-[500px] md:min-h-[600px]">
              <div className="space-y-6 w-full">
                <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 uppercase tracking-wide leading-tight text-center">
                  SPACES BUILT FOR ADVENTURE
                </h2>
                <div className="space-y-4 text-sm font-montserrat text-gray-600 leading-relaxed text-center">
                  <p>
                    Individual free-standing <span className="underline">treehouses</span> and <span className="underline">suites</span> sit suspended over sprawling gardens at eye level with the tall eucalyptus trees and volcanic surroundings. Feel the call of the trees from your secluded sanctuary where binoculars, a library of books and local Imigongo art await.
                  </p>
                </div>
                <div className="flex justify-center">
                  <Link 
                    to={`/resorts/${resort.slug}/accommodation`}
                    className="text-xs font-montserrat tracking-widest bg-white text-gray-900 px-8 py-3 hover:bg-gray-100 transition-all duration-200"
                  >
                    EXPLORE ACCOMMODATION
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Narrow Image Strip - 5% Width, Barely Visible */}
            <div className="min-h-[500px] md:min-h-[600px] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=800&fit=crop&q=80" 
                alt={resort.name} 
                className="w-full h-full object-cover object-left"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Authentic & Local Dining Section */}
      <section className="animate-on-scroll relative z-20 bg-white py-20 md:py-24">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          {/* Heading */}
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 uppercase tracking-wide mb-12">
            AUTHENTIC & LOCAL
          </h2>
          
          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left Column: Large Portrait Image */}
            <div className="w-full">
              <div className="aspect-[3/4] overflow-hidden bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=800&fit=crop&q=80" 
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
                  src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=600&fit=crop&q=80" 
                  alt="Fresh Ingredients" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Content */}
              <div className="space-y-4">
                <h3 className="font-cormorant text-xl font-light text-gray-900 uppercase tracking-wide leading-tight">
                  SEASONAL GARDEN TO PLATE DINING
                </h3>
                <p className="text-xs font-montserrat text-gray-600 leading-relaxed">
                  Feel connected to the natural turn of life in Rwanda, with cuisine crafted and inspired by local seasonal produce. Meet with and feel inspired by the uncertainty of not knowing what your next meal will be but knowing that you will love it.
                </p>
                <Link 
                  to={`/resorts/${resort.slug}/dining`}
                  className="inline-block text-xs font-montserrat tracking-widest text-gray-900 uppercase border border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  EXPLORE DINING
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A Living, Breathing Garden Section */}
      <section className="animate-on-scroll relative z-20 bg-white py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-8 md:gap-12 items-center">
            {/* Left Column: Large Landscape Image */}
            <div className="aspect-[4/3] overflow-hidden bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=600&fit=crop&q=80" 
                alt="Living Garden" 
                className="w-full h-full object-cover grayscale"
              />
            </div>

            {/* Right Column: Text Content */}
            <div className="space-y-6">
              <div className="w-16 h-px bg-gray-900 mb-8"></div>
              <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 uppercase tracking-wide leading-tight text-center">
                A LIVING, BREATHING GARDEN
              </h2>
              <p className="text-sm font-montserrat text-gray-600 leading-relaxed text-center">
                Be taken away by the vibrant colours and buzz of life that surrounds, where a burst of rain, peaceful blanket of mist and flutter of East African birds transport you into the moment. Overlooking the rainforest and volcanic surroundings, a world of spa treatments await at our MPHO EDITION Spa, drawing from traditional African wisdom.
              </p>
              <div className="flex justify-center">
                <Link 
                  to={`/resorts/${resort.slug}/experiences`}
                  className="inline-block text-xs font-montserrat tracking-widest text-gray-900 uppercase border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  EXPLORE EXPERIENCES
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Landscape Image with Parallax Effect */}
      <section 
        className="relative w-full h-[600px] md:h-[700px] bg-fixed bg-center bg-cover"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1600&h=900&fit=crop&q=80)'
        }}
      >
        <div className="absolute inset-0 bg-black/10"></div>
      </section>


    </div>
  )
}
