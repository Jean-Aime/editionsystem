"use client";

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Tag } from 'lucide-react'
import FadeIn from '../components/FadeIn'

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
      <section className="relative w-full h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=900&fit=crop"
          alt="Special Offers"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Exclusive
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Offers & Escapes
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-md mx-auto">
              Carefully crafted opportunities to experience the very best of Mpho Editions at exceptional value.
            </p>
          </FadeIn>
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
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Offers grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {filtered.map((offer) => (
            <div key={offer.id} className="group bg-stone-50 border border-stone-100 overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img src={offer.image} alt={offer.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-10">
                <div className="flex items-center gap-2 mb-4">
                  <Tag size={12} className="text-stone-400" />
                  <p className="text-xs font-montserrat tracking-widest text-stone-400 uppercase">{offer.tag}</p>
                </div>
                <h2 className="font-cormorant text-3xl font-light text-gray-900 mb-2 leading-tight">{offer.title}</h2>
                <p className="text-sm font-montserrat text-stone-500 mb-5 italic">{offer.subtitle}</p>
                <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-8">{offer.description}</p>
                <Link
                  to={offer.slug}
                  className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  ENQUIRE NOW
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}