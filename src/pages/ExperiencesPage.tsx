import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import { useResorts } from '../hooks/useResorts'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

export default function ExperiencesPage() {
  const { resorts, loading, error, refetch } = useResorts()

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
          Please add a resort in the admin panel to view experiences.
        </p>
      </div>
    )
  }

  // Get the first resort
  const resort = resorts[0]
  const experiences = resort.experiences || []

  // Categorize experiences or use default categories with resort-specific content
  const experienceCategories = experiences.length > 0 
    ? experiences.map((exp: any) => ({
        id: exp.id,
        title: exp.name,
        subtitle: exp.category?.toUpperCase() || 'EXPERIENCE',
        description: exp.description,
        image: exp.image || 'https://images.unsplash.com/photo-1682695794816-b60ce00fa33d?w=1200&h=700&fit=crop&q=80',
        slug: '#',
        items: []
      }))
    : [
        {
          id: 1,
          title: 'Spa & Wellness',
          subtitle: 'SPA',
          description: `Indulge in world-class spa treatments at ${resort.name}. Our wellness sanctuary offers rejuvenating therapies inspired by local traditions and modern wellness practices.`,
          image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&h=700&fit=crop&q=80',
          slug: '#',
          items: [
            { name: 'SIGNATURE SPA', desc: 'Bespoke treatments combining ancient healing traditions with modern therapeutic techniques.', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=500&fit=crop&q=80' },
            { name: 'YOGA & MEDITATION', desc: 'Daily sessions in serene settings, guided by experienced wellness practitioners.', img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=500&fit=crop&q=80' },
            { name: 'WELLNESS PROGRAMS', desc: 'Personalized wellness journeys designed to restore balance and vitality.', img: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&h=500&fit=crop&q=80' },
          ],
        },
        {
          id: 2,
          title: 'Adventure & Discovery',
          subtitle: 'DISCOVER',
          description: `Explore the natural wonders surrounding ${resort.name}. From guided nature walks to thrilling outdoor activities, every adventure is crafted to create unforgettable memories.`,
          image: 'https://images.unsplash.com/photo-1682695794816-b60ce00fa33d?w=1200&h=700&fit=crop&q=80',
          slug: '#',
          items: [
            { name: 'GUIDED EXCURSIONS', desc: 'Expert-led tours showcasing the region\'s most spectacular landscapes and hidden gems.', img: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&h=500&fit=crop&q=80' },
            { name: 'WATER ACTIVITIES', desc: 'Snorkeling, diving, kayaking, and more in pristine natural waters.', img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=500&fit=crop&q=80' },
            { name: 'CULTURAL EXPERIENCES', desc: 'Immersive encounters with local culture, traditions, and communities.', img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&h=500&fit=crop&q=80' },
          ],
        },
        {
          id: 3,
          title: 'Culinary Excellence',
          subtitle: 'DINING',
          description: `Savor exceptional cuisine at ${resort.name}. Our culinary team creates extraordinary dining experiences using the finest local ingredients and innovative techniques.`,
          image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=700&fit=crop&q=80',
          slug: '#',
          items: [
            { name: 'SIGNATURE DINING', desc: 'Award-winning restaurants featuring innovative menus and stunning ambiance.', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=500&fit=crop&q=80' },
            { name: 'PRIVATE EXPERIENCES', desc: 'Intimate dining in extraordinary locations, from beachfront to private terraces.', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=500&fit=crop&q=80' },
            { name: 'CULINARY CLASSES', desc: 'Learn the secrets of local cuisine from our master chefs.', img: 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?w=600&h=500&fit=crop&q=80' },
          ],
        },
      ]
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=900&fit=crop"
          alt="Experiences"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              At Mpho Editions
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Exceptional Experiences
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-xl mx-auto">
              Every moment at Mpho Editions is an invitation to discover, to feel, and to be transformed.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Experience Category Sections */}
      {experienceCategories.map((cat, idx) => (
        <section key={cat.id}>
          <div className={`flex flex-col md:flex-row ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
            <div className="md:w-1/2 h-80 overflow-hidden">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:w-1/2 bg-stone-50 flex flex-col justify-center px-10 md:px-16 py-14">
              <p className="text-xs font-montserrat tracking-widest text-stone-400 mb-3 uppercase">{cat.subtitle}</p>
              <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-5 leading-tight">{cat.title}</h2>
              <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-7">{cat.description}</p>
              <Link
                to={cat.slug}
                className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300 w-fit"
              >
                DISCOVER MORE
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 py-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {cat.items.map((item) => (
                <div key={item.name} className="group">
                  <div className="overflow-hidden mb-4">
                    <img src={item.img} alt={item.name} className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <h4 className="font-cormorant text-xl font-light text-gray-900 mb-2 tracking-wide">{item.name}</h4>
                  <p className="text-xs font-montserrat text-stone-600 leading-relaxed mb-3">{item.desc}</p>
                  <Link to="#" className="text-xs font-montserrat tracking-widest text-gray-900 hover:opacity-60 transition-opacity border-b border-gray-900 pb-0.5">EXPLORE</Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}