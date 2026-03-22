import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    id: 1,
    title: 'All at Sea',
    subtitle: 'MARITIME ADVENTURES',
    description:
      'Set sail across shimmering horizons. From the turquoise lagoons of the Maldives to the ancient trading routes of the Arabian Gulf, the ocean is our most elemental playground.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&h=900&fit=crop',
    slug: '#',
    textColor: 'text-white',
    overlay: 'bg-black/40',
  },
  {
    id: 2,
    title: 'Wander',
    subtitle: 'THE ART OF TRAVEL',
    description:
      'True wanderers don\'t follow paths — they forge them. Stories of exploration, discovery, and the singular joy of arriving somewhere entirely unexpected. These are the journeys that redefine what it means to travel.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&h=900&fit=crop',
    slug: '#',
    textColor: 'text-white',
    overlay: 'bg-black/50',
  },
  {
    id: 3,
    title: 'Tides',
    subtitle: 'OCEAN & COASTLINE',
    description:
      "The ocean has always called to those who seek something beyond the horizon. We explore the world's most extraordinary coastlines, the creatures that inhabit them, and the tides that govern all living things.",
    image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1600&h=900&fit=crop',
    slug: '#',
    textColor: 'text-white',
    overlay: 'bg-black/45',
  },
  {
    id: 4,
    title: 'Canvas',
    subtitle: 'ART & CREATIVITY',
    description:
      'Every landscape is a canvas. Every meal is a composition. Every encounter, an artwork in progress. We celebrate the creative spirit that animates every corner of the Mpho Editions world — from our chefs and artists to our designers and storytellers.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1600&h=900&fit=crop',
    slug: '#',
    textColor: 'text-white',
    overlay: 'bg-black/55',
    grayscale: true,
  },
  {
    id: 5,
    title: 'Bonvivus',
    subtitle: 'THE GOOD LIFE',
    description:
      'A life lived with intention, savoured in every detail. The finest cuisine, the most extraordinary wines, the conversations that linger long after the last glass is poured. Bonvivus is our celebration of the art of living beautifully.',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1600&h=900&fit=crop',
    slug: '#',
    textColor: 'text-white',
    overlay: 'bg-black/55',
    grayscale: true,
  },
  {
    id: 6,
    title: 'Celebrate',
    subtitle: 'WEDDINGS & MILESTONES',
    description:
      'Life\'s most significant moments deserve the most extraordinary settings. From intimate ceremonies on private beaches to grand celebrations beneath tropical skies, we create the backdrop for memories that last a lifetime.',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1600&h=900&fit=crop',
    slug: '#',
    textColor: 'text-white',
    overlay: 'bg-black/50',
    grayscale: true,
  },
]

export default function JournalPage() {
  return (
    <div className="w-full">
      {/* Stacked full-viewport editorial sections */}
      {categories.map((cat, index) => (
        <section
          key={cat.id}
          className="relative w-full h-screen overflow-hidden"
        >
          <img
            src={cat.image}
            alt={cat.title}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[1200ms] hover:scale-105 ${cat.grayscale ? 'grayscale' : ''}`}
          />
          <div className={`absolute inset-0 ${cat.overlay}`} />

          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
            <p
              className={`text-xs font-montserrat tracking-widest mb-4 opacity-70 uppercase ${cat.textColor}`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {cat.subtitle}
            </p>
            <h2
              className={`font-cormorant text-6xl md:text-7xl font-light mb-6 leading-none ${cat.textColor}`}
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {cat.title}
            </h2>
            <p
              className={`text-sm font-montserrat leading-relaxed mb-8 max-w-md opacity-90 ${cat.textColor}`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {cat.description}
            </p>
            <Link
              to={cat.slug}
              className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white text-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-300"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              EXPLORE
              <ArrowRight size={12} />
            </Link>
          </div>

          {/* Section number indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {categories.map((_, i) => (
              <div
                key={i}
                className={`rounded-full transition-all duration-300 ${
                  i === index
                    ? 'w-6 h-1.5 bg-white'
                    : 'w-1.5 h-1.5 bg-white/40'
                }`}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
