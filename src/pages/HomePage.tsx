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
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&h=900&fit=crop&q=80"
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
          {resort.category === 'Beach Resort' ? 'WHERE OCEAN MEETS LUXURY' : 
           resort.category === 'Mountain Resort' ? 'THE CALL OF THE WILD' : 
           'A SANCTUARY OF ELEGANCE'}
        </h2>
        <p className="text-sm font-montserrat text-gray-600 leading-relaxed max-w-3xl mx-auto">
          {resort.category === 'Mountain Resort' 
            ? `Surrounded by sweeping eucalyptus trees, MPHO EDITION awakens a wild spirit of adventure. A place that encourages you to gaze into the mirror through awe-opening encounters with majestic mountain gorillas, our exceptional one-off resort on the edge of Volcanoes National Park reveals the captivating secrets of Rwanda.`
            : resort.category === 'Beach Resort'
            ? `Set across one of the largest private islands in the Maldives, this is a destination of incomparable beauty. Surrounded by pristine turquoise waters, ${resort.name} awakens a spirit of adventure and tranquility, revealing the captivating secrets of paradise.`
            : `Surrounded by breathtaking natural beauty, ${resort.name} awakens a spirit of adventure and tranquility. A place that encourages you to connect with nature through extraordinary experiences, our exceptional resort reveals the captivating secrets of ${resort.location}.`}
        </p>
      </section>

      {/* Three-Column Feature Cards */}
      <section className="animate-on-scroll relative z-20 bg-white max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {(experiences && experiences.length >= 3 ? experiences.slice(0, 3) : [
            {
              id: 1,
              name: resort.category === 'Mountain Resort' ? 'JOYFUL GORILLA TREKS' : resort.category === 'Beach Resort' ? 'PRISTINE BEACHES' : 'LUXURY EXPERIENCES',
              description: resort.category === 'Mountain Resort' 
                ? 'Our team and guests agree: gorilla trekking in Rwanda is a once-in-a-lifetime experience, guaranteed to enrich your soul and connect you to nature. Discover what to expect from your trek, with fascinating insights from an expert guide.'
                : resort.category === 'Beach Resort'
                ? 'Discover the natural beauty and unique experiences that make this destination truly unforgettable. From pristine beaches to crystal-clear waters.'
                : `Discover the natural beauty and unique experiences that make ${resort.name} an unforgettable destination.`,
              image: 'https://images.unsplash.com/photo-1682695794816-b60ce00fa33d?w=600&h=500&fit=crop&q=80'
            },
            {
              id: 2,
              name: resort.category === 'Mountain Resort' ? 'GEM-BRIGHT BIRDLIFE' : 'CULINARY EXCELLENCE',
              description: resort.category === 'Mountain Resort'
                ? 'Rwanda is home to Africa\'s best montane birdwatching, with many native birds unique to the country. Assisted by our passionate and knowledgeable guides, seek out shimmering species such as the great blue turaco.'
                : 'Savor world-class cuisine crafted from the finest local ingredients, paired with breathtaking views and exceptional service.',
              image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=500&fit=crop&q=80'
            },
            {
              id: 3,
              name: resort.category === 'Mountain Resort' ? 'MPHO EDITION X LEMLEM' : 'WELLNESS & RELAXATION',
              description: resort.category === 'Mountain Resort'
                ? 'From soaking up mountain views to relaxing after a spa treatment, a bespoke MPHO EDITION x lemlem scarf is the perfect resort accessory. A celebration of African craftsmanship and inspired by the Rwandan rainforest, each sports a hand-embroidered gorilla motif and supports local makers.'
                : 'Rejuvenate your body and mind with our signature spa treatments and wellness programs designed for ultimate relaxation.',
              image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=500&fit=crop&q=80'
            }
          ]).map((exp: any, i: number) => (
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
                  to={`#${exp.id}`}
                  className="inline-block text-xs font-montserrat tracking-widest text-gray-900 uppercase border-b border-gray-900 pb-1 hover:opacity-60 transition-opacity"
                >
                  {i % 3 === 0 ? 'EXPLORE' : i % 3 === 1 ? 'DISCOVER' : 'LEARN MORE'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Two-Column Layout - Small Portrait Left, Large Portrait Right */}
      <section className="animate-on-scroll relative z-20 bg-white max-w-5xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">
          {/* Left Column: Small Portrait Image + Text Below */}
          <div className="flex flex-col">
            <div className="w-full aspect-[3/4] overflow-hidden mb-6">
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=800&fit=crop&q=80" 
                alt={resort.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <h3 className="font-cormorant text-xl font-light text-gray-900 uppercase tracking-wide leading-tight">
                AN EXCLUSIVE FRONT-ROW SEAT TO THE MOUNTAIN GORILLA SANCTUARY
              </h3>
              <p className="text-xs font-montserrat text-gray-600 leading-relaxed">
                Cushioned in the foothills of the breathtaking Volcanoes National Park, MPHO EDITION makes the magical possible as you enjoy a once-in-a-lifetime, personal encounter with the rare and majestic mountain gorillas roaming free in its own natural habitat.
              </p>
              <Link 
                to="#experiences"
                className="inline-block text-xs font-montserrat tracking-widest text-gray-900 uppercase border border-gray-900 px-5 py-2 hover:bg-gray-900 hover:text-white transition-all duration-300 mt-2"
              >
                DISCOVER
              </Link>
            </div>
          </div>

          {/* Right Column: "FEEL THE THRILL" + Large Portrait Image */}
          <div className="flex flex-col">
            <h3 className="font-cormorant text-xl font-light text-gray-900 uppercase tracking-wide leading-tight mb-6">
              FEEL THE THRILL
            </h3>
            <div className="w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=900&fit=crop&q=80" 
                alt={resort.name} 
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '2/3' }}
              />
            </div>
          </div>
        </div>
      </section>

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
                    to="#accommodations"
                    className="inline-block text-xs font-montserrat tracking-widest text-gray-900 uppercase border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
                  >
                    EXPLORE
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
                  to="#dining"
                  className="inline-block text-xs font-montserrat tracking-widest text-gray-900 uppercase border border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  EXPLORE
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
                  to="#wellness"
                  className="inline-block text-xs font-montserrat tracking-widest text-gray-900 uppercase border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  EXPLORE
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

      {/* Related resorts */}
      {related.length > 0 && (
        <section className="relative z-20 bg-white max-w-7xl mx-auto px-6 pb-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-xs font-montserrat tracking-widest text-stone-500 mb-2 uppercase">
                Also in {resort.region}
              </p>
              <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900">
                You Might Also Love
              </h2>
            </div>
            <Link
              to="/resorts"
              className="hidden md:flex items-center gap-2 text-xs font-montserrat tracking-widest text-gray-700 hover:text-gray-900 border-b border-gray-700 pb-0.5"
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
                <p className="text-xs font-montserrat tracking-widest text-stone-500 mb-1 uppercase">
                  {r.category}
                </p>
                <h3 className="font-cormorant text-xl font-light text-gray-900 mb-0.5 uppercase tracking-wide">
                  {r.name}
                </h3>
                <p className="text-xs font-montserrat text-stone-500 tracking-wide uppercase mb-2">
                  {r.location}
                </p>
                <span className="text-xs font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-0.5">
                  EXPLORE MORE
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Booking CTA */}
      <section className="relative z-20 bg-stone-900 py-20 px-6 text-center">
        <p className="text-xs font-montserrat tracking-widest text-stone-400 mb-4 uppercase">
          Reserve Your Stay
        </p>
        <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-5">
          Begin Your {resort.name} Journey
        </h2>
        <p className="text-sm font-montserrat text-stone-400 leading-relaxed mb-8 max-w-md mx-auto">
          Our dedicated reservations team is available to help craft your perfect escape.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="#availability"
            className="text-xs font-montserrat tracking-widest bg-white text-gray-900 px-8 py-3 hover:bg-stone-100 transition-all duration-200"
          >
            BOOK NOW
          </a>
          <Link
            to="#"
            className="text-xs font-montserrat tracking-widest border border-stone-600 text-stone-300 px-8 py-3 hover:border-white hover:text-white transition-all duration-200"
          >
            ENQUIRE
          </Link>
        </div>
      </section>
    </div>
  )
}
