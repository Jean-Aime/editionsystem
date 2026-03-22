"use client";

import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'

const categories = [
  { id: 1, title: 'All at Sea', subtitle: 'MARITIME ADVENTURES', description: 'Set sail across shimmering horizons. From the turquoise lagoons of the Maldives to the ancient trading routes of the Arabian Gulf.', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&h=900&fit=crop' },
  { id: 2, title: 'Wander', subtitle: 'THE ART OF TRAVEL', description: 'True wanderers don\'t follow paths — they forge them. Stories of exploration, discovery, and the singular joy of arriving somewhere unexpected.', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&h=900&fit=crop' },
  { id: 3, title: 'Tides', subtitle: 'OCEAN & COASTLINE', description: "The ocean has always called to those who seek something beyond the horizon. We explore the world's most extraordinary coastlines.", image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1600&h=900&fit=crop' }
]

export default function JournalPage() {
  return (
    <div className="w-full">
      {categories.map((cat, index) => (
        <section key={cat.id} className="relative w-full h-screen overflow-hidden">
          <img
            src={cat.image}
            alt={cat.title}
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[1200ms] hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
            <FadeIn>
              <p className="text-xs font-montserrat tracking-widest mb-4 opacity-70 uppercase text-white">{cat.subtitle}</p>
              <h2 className="font-cormorant text-6xl md:text-7xl font-light mb-6 leading-none text-white">{cat.title}</h2>
              <p className="text-sm font-montserrat leading-relaxed mb-8 max-w-md opacity-90 text-white">{cat.description}</p>
              <Link
                to="#"
                className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white text-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-300"
              >
                EXPLORE <ArrowRight size={12} />
              </Link>
            </FadeIn>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {categories.map((_, i) => (
              <div key={i} className={`rounded-full transition-all duration-300 ${i === index ? 'w-6 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/40'}`} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}