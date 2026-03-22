"use client";

import { useState } from 'react'
import { Link } from 'react-router-dom'
import ResortCard from '../components/ResortCard'
import { resorts } from '../data/resorts'
import { SlidersHorizontal, X } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import RevealImage from '../components/RevealImage'

const regions = ['ALL', 'AFRICA', 'ASIA', 'CARIBBEAN', 'INDIAN OCEAN', 'MIDDLE EAST', 'EUROPE', 'AMERICAS']
const categories = ['ALL', 'ISLAND ESCAPE', 'BEACHFRONT RESORT', 'WILDERNESS RETREAT', 'CITY & NATURE', 'URBAN OASIS', 'COASTAL HIDEAWAY', 'FOREST RETREAT', 'WILDLIFE SANCTUARY', 'JUNGLE RETREAT']

export default function ResortsPage() {
  const [activeRegion, setActiveRegion] = useState('ALL')
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = resorts.filter((r) => {
    const regionMatch = activeRegion === 'ALL' || r.region === activeRegion
    const categoryMatch = activeCategory === 'ALL' || r.category === activeCategory
    const searchMatch =
      !searchQuery ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.location.toLowerCase().includes(searchQuery.toLowerCase())
    return regionMatch && categoryMatch && searchMatch
  })

  return (
    <div className="w-full">
      <section className="relative w-full h-[55vh] overflow-hidden">
        <RevealImage 
          src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1600&h=700&fit=crop" 
          alt="Mpho Editions Resorts" 
          aspectRatio="aspect-auto"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
        <div className="relative z-10 flex flex-col items-center justify-end h-full text-center text-white pb-14 px-6">
          <FadeIn delay={0.4}>
            <p className="text-xs font-montserrat tracking-widest mb-3 opacity-75 uppercase">Our Collection</p>
            <h1 className="font-cormorant text-5xl md:text-6xl font-light leading-tight mb-3">Extraordinary Resorts</h1>
            <p className="text-sm font-montserrat text-white/80 leading-relaxed max-w-lg">
              Sixteen singular destinations. Six continents. One unwavering standard of excellence.
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="w-full bg-white border-b border-gray-100 sticky top-[104px] z-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-6 overflow-x-auto flex-1">
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => setActiveRegion(region)}
                  className={`text-xs font-montserrat tracking-widest whitespace-nowrap pb-1 transition-all shrink-0 ${
                    activeRegion === region ? 'text-gray-900 border-b-2 border-gray-900' : 'text-stone-400 hover:text-gray-800'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="ml-6 flex items-center gap-2 text-xs font-montserrat tracking-widest text-gray-700 hover:text-gray-900 shrink-0"
            >
              <SlidersHorizontal size={14} />
              FILTER
            </button>
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {filtered.length > 0 ? (
          <>
            <FadeIn>
              <p className="text-xs font-montserrat tracking-widest text-stone-500 mb-10 uppercase">
                {filtered.length} Resort{filtered.length !== 1 ? 's' : ''}
              </p>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-14">
              {filtered.map((resort, idx) => (
                <ResortCard
                  key={resort.id}
                  image={resort.image}
                  category={resort.category}
                  name={resort.name}
                  location={resort.location}
                  description={resort.description}
                  slug={`/resorts/${resort.slug}`}
                  delay={(idx % 3) * 0.1}
                />
              ))}
            </div>
          </>
        ) : (
          <FadeIn className="text-center py-24">
            <p className="font-cormorant text-4xl font-light text-gray-400 mb-4">No resorts match your search</p>
            <button
              onClick={() => { setActiveRegion('ALL'); setActiveCategory('ALL'); setSearchQuery(''); }}
              className="text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all"
            >
              CLEAR ALL FILTERS
            </button>
          </FadeIn>
        )}
      </section>
    </div>
  )
}