import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Tag } from 'lucide-react'

const offerTypes = ['ALL OFFERS', 'EARLY BOOKING', 'LONG STAY', 'SEASONAL', 'WELLNESS', 'HONEYMOON']

const offers = [
  {
    id: 1,
    tag: 'EARLY BOOKING',
    title: 'Stay More, Save More',
    subtitle: 'Book 90 days in advance and save up to 30%',
    description:
      'Reward your foresight. When you plan ahead and book your Mpho Editions escape at least 90 days in advance, we reward you with savings of up to 30% across our entire portfolio of extraordinary resorts.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=520&fit=crop',
    validUntil: '31 December 2026',
    resorts: 'All Resorts',
    slug: '#',
  },
  {
    id: 2,
    tag: 'HONEYMOON',
    title: 'The Honeymoon Collection',
    subtitle: 'Begin forever in extraordinary style',
    description:
      'Every love story deserves an extraordinary beginning. Our Honeymoon Collection weaves together private dining experiences, complimentary spa treatments, romantic in-suite amenities, and personal concierge care.',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=520&fit=crop',
    validUntil: '31 December 2026',
    resorts: 'Select Resorts',
    slug: '#',
  },
  {
    id: 3,
    tag: 'LONG STAY',
    title: 'The Extended Escape',
    subtitle: 'Stay 7 nights, pay for 5',
    description:
      'Some destinations deserve more than a fleeting visit. Immerse yourself fully in the world of Mpho Editions with our extended stay offer — seven nights of extraordinary living, with two nights complimentary.',
    image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&h=520&fit=crop',
    validUntil: '30 June 2026',
    resorts: 'Select Resorts',
    slug: '#',
  },
  {
    id: 4,
    tag: 'SEASONAL',
    title: 'Indian Ocean Summer',
    subtitle: 'Exclusive summer rates across the Indian Ocean',
    description:
      'The Indian Ocean at its most magnificent. Warm trade winds, crystal lagoons, and long golden days — experience the full splendour of our Maldives, Mauritius, and Seychelles resorts at exceptional seasonal rates.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=520&fit=crop',
    validUntil: '30 September 2026',
    resorts: 'Indian Ocean Resorts',
    slug: '#',
  },
  {
    id: 5,
    tag: 'WELLNESS',
    title: 'The Wellness Retreat',
    subtitle: 'A dedicated programme of restoration and renewal',
    description:
      'A minimum five-night immersive programme combining daily spa treatments, personalised wellness consultations, nutrition-forward cuisine, and carefully curated movement sessions for total transformation.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=520&fit=crop',
    validUntil: '31 March 2026',
    resorts: 'Select Resorts',
    slug: '#',
  },
  {
    id: 6,
    tag: 'EARLY BOOKING',
    title: 'Africa Awaits',
    subtitle: 'Early bird rates for Rwanda and South Africa',
    description:
      'Plan your journey to the African continent — where ancient rainforests, volcanic mountains, and vibrant cityscapes await. Early booking rates apply to both our Cape Town and Rwanda properties.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&h=520&fit=crop',
    validUntil: '31 August 2026',
    resorts: 'African Resorts',
    slug: '#',
  },
]

export default function OffersPage() {
  const [activeFilter, setActiveFilter] = useState('ALL OFFERS')

  const filtered =
    activeFilter === 'ALL OFFERS'
      ? offers
      : offers.filter((o) => o.tag === activeFilter)

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[50vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=700&fit=crop"
          alt="Special Offers"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <p
            className="text-xs font-montserrat tracking-widest mb-3 opacity-75 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Exclusive
          </p>
          <h1
            className="font-cormorant text-5xl md:text-7xl font-light leading-none mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Offers &amp; Escapes
          </h1>
          <p
            className="text-sm font-montserrat text-white/80 leading-relaxed max-w-md"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Carefully crafted opportunities to experience the very best of Mpho Editions at exceptional value.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <div className="w-full bg-white border-b border-gray-100 sticky top-[104px] z-30">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-6 py-4 overflow-x-auto">
          {offerTypes.map((type) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`text-xs font-montserrat tracking-widest whitespace-nowrap pb-1 transition-all shrink-0 ${
                activeFilter === type
                  ? 'text-gray-900 border-b-2 border-gray-900'
                  : 'text-stone-400 hover:text-gray-800'
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Featured offer — large card */}
      {filtered.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pt-14 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden">
            <div className="overflow-hidden">
              <img
                src={filtered[0].image}
                alt={filtered[0].title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                style={{ minHeight: '420px' }}
              />
            </div>
            <div className="bg-stone-50 flex flex-col justify-center px-10 py-14">
              <div className="flex items-center gap-2 mb-4">
                <Tag size={12} className="text-stone-400" />
                <p
                  className="text-xs font-montserrat tracking-widest text-stone-400 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {filtered[0].tag}
                </p>
              </div>
              <h2
                className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-2 leading-tight"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {filtered[0].title}
              </h2>
              <p
                className="text-sm font-montserrat text-stone-500 mb-5 italic"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {filtered[0].subtitle}
              </p>
              <p
                className="text-sm font-montserrat text-stone-600 leading-relaxed mb-6"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {filtered[0].description}
              </p>
              <div className="flex items-center gap-6 mb-7">
                <div>
                  <p className="text-xs font-montserrat tracking-widest text-stone-400 uppercase mb-0.5" style={{ fontFamily: "'Montserrat', sans-serif" }}>Valid Until</p>
                  <p className="text-xs font-montserrat text-gray-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>{filtered[0].validUntil}</p>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div>
                  <p className="text-xs font-montserrat tracking-widest text-stone-400 uppercase mb-0.5" style={{ fontFamily: "'Montserrat', sans-serif" }}>Available At</p>
                  <p className="text-xs font-montserrat text-gray-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>{filtered[0].resorts}</p>
                </div>
              </div>
              <Link
                to={filtered[0].slug}
                className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300 w-fit"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                ENQUIRE NOW
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Remaining offers grid */}
      {filtered.length > 1 && (
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filtered.slice(1).map((offer) => (
              <div key={offer.id} className="group">
                <div className="overflow-hidden mb-4 relative">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className="text-xs font-montserrat tracking-widest bg-white text-gray-900 px-3 py-1"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {offer.tag}
                    </span>
                  </div>
                </div>
                <h3
                  className="font-cormorant text-2xl font-light text-gray-900 mb-1 leading-snug"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {offer.title}
                </h3>
                <p
                  className="text-xs font-montserrat text-stone-500 mb-3 italic"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {offer.subtitle}
                </p>
                <p
                  className="text-xs font-montserrat text-stone-600 leading-relaxed mb-4 line-clamp-3"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {offer.description}
                </p>
                <div className="flex items-center justify-between">
                  <Link
                    to={offer.slug}
                    className="text-xs font-montserrat tracking-widest text-gray-900 hover:opacity-60 border-b border-gray-900 pb-0.5 transition-opacity"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    VIEW OFFER
                  </Link>
                  <span
                    className="text-xs font-montserrat text-stone-400"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Until {offer.validUntil}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-28">
          <p
            className="font-cormorant text-4xl font-light text-gray-400 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            No offers in this category
          </p>
          <button
            onClick={() => setActiveFilter('ALL OFFERS')}
            className="text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            VIEW ALL OFFERS
          </button>
        </div>
      )}
    </div>
  )
}
