import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const experienceCategories = [
  {
    id: 1,
    title: 'Spa & Wellness',
    subtitle: 'SPA',
    description:
      'Step inside our extraordinary spas and let the world drift away. Drawing on ancient healing traditions and modern therapeutic science, our wellness sanctuaries offer a gateway to deep, restorative renewal.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&h=700&fit=crop',
    slug: '#',
    items: [
      { name: 'ONE SPA', desc: 'Our signature wellness philosophy, expressed through bespoke treatments that honour local traditions.', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=400&fit=crop' },
      { name: 'YOGA & MEDITATION', desc: 'Dawn sessions on private terraces, guided by masters with decades of practice.', img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=400&fit=crop' },
      { name: 'HYDROTHERAPY', desc: 'Ocean-infused treatments harnessing the regenerative power of mineral-rich sea water.', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&h=400&fit=crop' },
    ],
  },
  {
    id: 2,
    title: 'Adventure & Discovery',
    subtitle: 'DISCOVER',
    description:
      'Every Mpho Editions resort is a gateway to extraordinary natural and cultural worlds. From gorilla trekking in Rwandan rainforests to freediving in pristine atolls — the adventure begins the moment you arrive.',
    image: 'https://images.unsplash.com/photo-1682695794816-b60ce00fa33d?w=1200&h=700&fit=crop',
    slug: '#',
    items: [
      { name: 'MARINE DISCOVERY', desc: 'Guided dives, snorkelling expeditions, and marine biology experiences.', img: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=500&h=400&fit=crop' },
      { name: 'WILDLIFE ENCOUNTERS', desc: 'Intimate wildlife experiences guided by the world\'s leading naturalists.', img: 'https://images.unsplash.com/photo-1547483238-f400e65ccd56?w=500&h=400&fit=crop' },
      { name: 'WILDERNESS TRAILS', desc: 'Private guided hikes through landscapes of extraordinary natural beauty.', img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=500&h=400&fit=crop' },
    ],
  },
  {
    id: 3,
    title: 'Culinary Arts',
    subtitle: 'CANVAS',
    description:
      'At Mpho Editions, cuisine is an art form. Our celebrated chefs transform the finest local ingredients into unforgettable culinary stories — whether in a cliff-top restaurant or a private beach dining experience.',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1200&h=700&fit=crop',
    slug: '#',
    items: [
      { name: 'SIGNATURE RESTAURANTS', desc: 'Michelin-acclaimed chefs curating experiences that redefine fine dining.', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=400&fit=crop' },
      { name: 'PRIVATE DINING', desc: 'Bespoke private dinners in extraordinary locations — beaches, clifftops, private villas.', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&h=400&fit=crop' },
      { name: 'COOKING MASTERCLASSES', desc: 'Learn the secrets of local cuisine from the masters who guard them.', img: 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?w=500&h=400&fit=crop' },
    ],
  },
  {
    id: 4,
    title: 'Family & KidsOnly',
    subtitle: 'FAMILY',
    description:
      'KidsOnly at Mpho Editions is a world of discovery designed exclusively for younger guests. Educational, adventurous, and utterly magical — here, children\'s horizons expand alongside their parents\'.',
    image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1200&h=700&fit=crop',
    slug: '#',
    items: [
      { name: 'KIDSONLY CLUB', desc: 'Age-appropriate adventures, creative workshops, and nature discovery programmes.', img: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=500&h=400&fit=crop' },
      { name: 'FAMILY ADVENTURES', desc: 'Shared experiences that create lifelong memories across generations.', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=500&h=400&fit=crop' },
      { name: 'TEEN PROGRAMME', desc: 'Curated experiences designed for teenage travellers seeking genuine adventure.', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=400&fit=crop' },
    ],
  },
]

export default function ExperiencesPage() {
  return (
    <div className="w-full">
      {/* Page Hero */}
      <section className="relative w-full h-[60vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=900&fit=crop"
          alt="Experiences"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/25 to-black/65" />
        <div className="relative z-10 flex flex-col items-center justify-end h-full text-center text-white pb-16 px-6">
          <p
            className="text-xs font-montserrat tracking-widest mb-3 opacity-75 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            At Mpho Editions
          </p>
          <h1
            className="font-cormorant text-5xl md:text-7xl font-light leading-none mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Exceptional Experiences
          </h1>
          <p
            className="text-sm font-montserrat text-white/80 leading-relaxed max-w-xl"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Every moment at Mpho Editions is an invitation to discover, to feel, and to be transformed.
          </p>
        </div>
      </section>

      {/* Experience Category Sections */}
      {experienceCategories.map((cat, idx) => (
        <section key={cat.id}>
          {/* Category header banner */}
          <div className={`flex flex-col md:flex-row ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
            <div className="md:w-1/2 h-80 overflow-hidden">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:w-1/2 bg-stone-50 flex flex-col justify-center px-10 md:px-16 py-14">
              <p
                className="text-xs font-montserrat tracking-widest text-stone-400 mb-3 uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {cat.subtitle}
              </p>
              <h2
                className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-5 leading-tight"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {cat.title}
              </h2>
              <p
                className="text-sm font-montserrat text-stone-600 leading-relaxed mb-7"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {cat.description}
              </p>
              <Link
                to={cat.slug}
                className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300 w-fit"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                DISCOVER MORE
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* 3 sub-items */}
          <div className="max-w-7xl mx-auto px-6 py-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {cat.items.map((item) => (
                <div key={item.name} className="group">
                  <div className="overflow-hidden mb-4">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <h4
                    className="font-cormorant text-xl font-light text-gray-900 mb-2 tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {item.name}
                  </h4>
                  <p
                    className="text-xs font-montserrat text-stone-600 leading-relaxed mb-3"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {item.desc}
                  </p>
                  <Link
                    to="#"
                    className="text-xs font-montserrat tracking-widest text-gray-900 hover:opacity-60 transition-opacity border-b border-gray-900 pb-0.5"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    EXPLORE
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {idx < experienceCategories.length - 1 && (
            <div className="border-t border-gray-100" />
          )}
        </section>
      ))}

      {/* Bottom CTA */}
      <section className="relative w-full h-[400px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=1600&h=600&fit=crop"
          alt="Begin your journey"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <h2
            className="font-cormorant text-5xl font-light mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Begin Your Journey
          </h2>
          <Link
            to="/resorts"
            className="text-xs font-montserrat tracking-widest border border-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            DISCOVER OUR RESORTS
          </Link>
        </div>
      </section>
    </div>
  )
}
