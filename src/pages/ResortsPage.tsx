"use client";

import { useState } from 'react'
import { Link } from 'react-router-dom'
import ResortCard from '../components/ResortCard'
import { SlidersHorizontal, X } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import { useResorts } from '../hooks/useResorts'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

const regions = ['ALL', 'AFRICA', 'ASIA', 'CARIBBEAN', 'INDIAN OCEAN', 'MIDDLE EAST', 'EUROPE', 'AMERICAS']
const categories = ['ALL', 'ISLAND ESCAPE', 'BEACHFRONT RESORT', 'WILDERNESS RETREAT', 'CITY & NATURE', 'URBAN OASIS', 'COASTAL HIDEAWAY', 'FOREST RETREAT', 'WILDLIFE SANCTUARY', 'JUNGLE RETREAT']

export default function ResortsPage() {
  const { resorts, loading, error, refetch } = useResorts()
  const [activeRegion, setActiveRegion] = useState('ALL')
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />
  }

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
      {/* Hero */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1600&h=900&fit=crop"
          alt="Mpho Editions Resorts"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Our Collection
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Extraordinary Resorts
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-lg mx-auto">
              Sixteen singular destinations. Six continents. One unwavering standard of excellence.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Region filter bar */}
      <div className="w-full bg-white border-b border-gray-100 sticky top-[104px] z-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-6 overflow-x-auto flex-1">
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => setActiveRegion(region)}
                  className={`text-xs font-montserrat tracking-widest whitespace-nowrap pb-1 transition-all shrink-0 ${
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
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="ml-6 flex items-center gap-2 text-xs font-montserrat tracking-widest text-gray-700 hover:text-gray-900 shrink-0"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <SlidersHorizontal size={14} />
              FILTER
            </button>
          </div>

          {/* Expanded filters */}
          {showFilters && (
            <div className="pb-4 border-t border-gray-100 pt-4">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="text-xs font-montserrat tracking-widest text-stone-500 mr-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  TYPE:
                </span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-xs font-montserrat tracking-wider px-3 py-1.5 border transition-all ${
                      activeCategory === cat
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'border-gray-300 text-stone-600 hover:border-gray-700 hover:text-gray-900'
                    }`}
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className="text-xs font-montserrat tracking-widest text-stone-500 mr-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  SEARCH:
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Resort name or destination..."
                  className="text-xs font-montserrat border border-gray-300 px-3 py-1.5 outline-none focus:border-gray-700 w-64"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="text-stone-400 hover:text-gray-700">
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Resort grid or no results */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {filtered.length > 0 ? (
          <>
            <p
              className="text-xs font-montserrat tracking-widest text-stone-500 mb-10 uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {filtered.length} Resort{filtered.length !== 1 ? 's' : ''}
            </p>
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
          </>
        ) : (
          <div className="text-center py-24">
            <p
              className="font-cormorant text-4xl font-light text-gray-400 mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              No resorts match your search
            </p>
            <p
              className="text-sm font-montserrat text-stone-500 mb-8"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Try adjusting your filters or search terms
            </p>
            <button
              onClick={() => {
                setActiveRegion('ALL')
                setActiveCategory('ALL')
                setSearchQuery('')
              }}
              className="text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              CLEAR ALL FILTERS
            </button>
          </div>
        )}
      </section>
    </div>
  )
}