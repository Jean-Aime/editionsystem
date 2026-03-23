"use client";

import { useState } from 'react'
import { Link } from 'react-router-dom'
import ResortCard from '../components/ResortCard'
import { resorts } from '../data/resorts'
import FadeIn from '../components/FadeIn'

const regions = ['ALL', 'AFRICA', 'ASIA', 'CARIBBEAN', 'INDIAN OCEAN', 'MIDDLE EAST', 'EUROPE', 'AMERICAS']

export default function CuratedPage() {
  const [activeRegion, setActiveRegion] = useState('ALL')

  const filtered = activeRegion === 'ALL'
    ? resorts
    : resorts.filter((r) => r.region === activeRegion)

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=1600&h=900&fit=crop"
          alt="Curated for You"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Handpicked for You
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Curated Just for You
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-lg mx-auto">
              Each Mpho Editions resort is a destination unto itself — a rare convergence of spectacular nature, extraordinary architecture, and unmatched personal service.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Region filter tabs */}
      <div className="w-full border-b border-gray-200 bg-white sticky top-[104px] z-30">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-6 py-4 overflow-x-auto">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className={`text-xs font-montserrat tracking-widest whitespace-nowrap pb-1 transition-all ${
                activeRegion === region
                  ? 'text-gray-900 border-b-2 border-gray-900'
                  : 'text-stone-400 hover:text-gray-800'
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Resort grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-14">
            {filtered.map((resort) => (
              <ResortCard
                key={resort.id}
                image={resort.image}
                category={resort.category}
                name={resort.name}
                location={resort.location}
                description={resort.description}
                slug={`/resorts/${resort.slug}`}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p
              className="font-cormorant text-3xl font-light text-gray-400 mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              No resorts found in this region yet
            </p>
            <button
              onClick={() => setActiveRegion('ALL')}
              className="text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              VIEW ALL RESORTS
            </button>
          </div>
        )}
      </section>
    </div>
  )
}