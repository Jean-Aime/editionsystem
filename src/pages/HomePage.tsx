"use client";

import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import RevealImage from '../components/RevealImage'
import { useArticles } from '../hooks/useArticles'
import LoadingSpinner from '../components/LoadingSpinner'

export default function HomePage() {
  const { articles, loading } = useArticles(true)

  if (loading) {
    return <LoadingSpinner />
  }

  const displayArticles = articles.slice(0, 4)

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&h=1000&fit=crop&crop=bottom"
          alt="Mpho Editions Hero"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" />
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-[10px] md:text-xs font-montserrat tracking-[0.3em] mb-5 opacity-60 uppercase">
              Mpho Editions Resorts
            </p>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] mb-8">
              Extraordinary<br className="hidden md:block" /> by Nature
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.6}>
            <p className="text-xs md:text-sm font-montserrat text-white/75 leading-relaxed max-w-md mb-10 px-4">
              Sixteen singular destinations. Six continents.<br className="hidden sm:block" /> One unwavering standard of the extraordinary.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.8}>
            <Link
              to="/resorts"
              className="inline-flex items-center gap-2 text-[10px] font-montserrat tracking-[0.2em] border border-white px-10 py-4 hover:bg-white hover:text-gray-900 transition-all duration-500 uppercase font-bold"
            >
              EXPLORE RESORTS
            </Link>
          </FadeIn>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-white/40 animate-pulse" />
        </div>
      </section>

      {/* Wander with Purpose */}
      <section className="max-w-4xl mx-auto text-center px-6 py-24 md:py-32">
        <FadeIn>
          <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 mb-6 uppercase">
            From the Journal
          </p>
          <h2 className="font-cormorant text-4xl md:text-6xl font-light text-gray-900 mb-8 leading-tight uppercase tracking-wide">
            Wander with Curiosity
          </h2>
          <p className="text-sm md:text-base font-montserrat text-stone-600 leading-relaxed mb-10 max-w-2xl mx-auto">
            At Mpho Editions, travel is more than movement — it is transformation. Across six continents, we invite you to discover the world's most extraordinary places through the eyes of curiosity, wonder, and genuine human connection.
          </p>
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-[10px] font-montserrat tracking-[0.2em] border border-gray-900 px-10 py-4 hover:bg-gray-900 hover:text-white transition-all duration-500 uppercase font-bold"
          >
            EXPLORE MORE
          </Link>
        </FadeIn>
      </section>

      {/* Featured Article */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-24 md:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
          <FadeIn direction="right" className="bg-stone-50 flex flex-col justify-center px-8 md:px-16 py-16 md:py-24 order-2 lg:order-1">
            {displayArticles[0] && (
              <>
                <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 mb-6 uppercase">
                  {displayArticles[0].category}
                </p>
                <h3 className="font-cormorant text-3xl md:text-5xl font-light text-gray-900 mb-8 leading-tight uppercase tracking-wide">
                  {displayArticles[0].title}
                </h3>
                <p className="text-sm md:text-base font-montserrat text-stone-600 leading-relaxed mb-10">
                  {displayArticles[0].description}
                </p>
                <div className="flex items-center justify-between border-t border-stone-200 pt-8">
                  <Link
                    to={`/journal/${displayArticles[0].slug}`}
                    className="inline-flex items-center gap-2 text-[10px] font-montserrat tracking-[0.2em] text-gray-900 hover:opacity-60 transition-opacity border-b border-gray-900 pb-1 uppercase font-bold"
                  >
                    EXPLORE MORE
                  </Link>
                  <span className="text-[10px] font-montserrat text-stone-400 tracking-widest uppercase">
                    {displayArticles[0].readTime}
                  </span>
                </div>
              </>
            )}
          </FadeIn>
          <div className="order-1 lg:order-2">
            {displayArticles[0] && (
              <RevealImage 
                src={displayArticles[0].image} 
                alt={displayArticles[0].title} 
                aspectRatio="aspect-auto"
                className="h-full min-h-[400px] md:min-h-[600px]"
              />
            )}
          </div>
        </div>
      </section>

      {/* 3-column Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-24 md:pb-32">
        <FadeIn className="flex items-center gap-6 mb-16">
          <div className="flex-1 h-px bg-stone-100" />
          <span className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase">
            Latest from the Journal
          </span>
          <div className="flex-1 h-px bg-stone-100" />
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {displayArticles.slice(1, 4).map((article, idx) => (
            <FadeIn key={article.id} delay={idx * 0.2}>
              <div className="group">
                <RevealImage 
                  src={article.image} 
                  alt={article.title} 
                  aspectRatio="aspect-video"
                  className="mb-8"
                />
                <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 mb-4 uppercase">
                  {article.category}
                </p>
                <h4 className="font-cormorant text-2xl font-light text-gray-900 mb-4 leading-snug uppercase tracking-wide group-hover:text-stone-600 transition-colors">
                  {article.title}
                </h4>
                <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-6 line-clamp-3">
                  {article.description}
                </p>
                <div className="flex items-center justify-between border-t border-stone-100 pt-6">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 hover:opacity-60 transition-opacity border-b border-gray-900 pb-1 uppercase font-bold"
                  >
                    EXPLORE MORE
                  </Link>
                  <span className="text-[10px] font-montserrat text-stone-400 tracking-widest uppercase">
                    {article.readTime}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Globetrotters Banner */}
      <section className="relative w-full h-[500px] md:h-[700px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&h=700&fit=crop"
          alt="Globetrotters with the Spirit"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn>
            <p className="text-[10px] font-montserrat tracking-[0.3em] mb-6 opacity-80 uppercase">
              Mpho Editions Moments
            </p>
            <h2 className="font-cormorant text-4xl md:text-7xl font-light mb-8 leading-tight uppercase tracking-widest">
              Globetrotters with the Spirit
            </h2>
            <p className="text-sm md:text-base font-montserrat text-white/80 leading-relaxed mb-12 max-w-xl mx-auto">
              Extraordinary journeys shared by our guests around the world — captured in moments that last a lifetime.
            </p>
            <Link
              to="/curated"
              className="inline-flex items-center gap-2 text-[10px] font-montserrat tracking-[0.2em] border border-white px-12 py-4 hover:bg-white hover:text-gray-900 transition-all duration-500 uppercase font-bold"
            >
              DISCOVER
              <ArrowRight size={14} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Exceptional Experiences */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-24 md:py-32">
        <FadeIn className="text-center mb-20">
          <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 mb-6 uppercase">
            At Mpho Editions
          </p>
          <h2 className="font-cormorant text-4xl md:text-6xl font-light text-gray-900 uppercase tracking-widest">
            Exceptional Experiences
          </h2>
        </FadeIn>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {[
            { id: 1, title: 'SPA', description: 'Ancient healing rituals meet modern therapies in sanctuaries of sublime serenity.', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&h=600&fit=crop' },
            { id: 2, title: 'REST', description: 'Sleep, restore and renew in some of the world\'s most extraordinary rooms and suites.', image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=600&fit=crop' },
            { id: 3, title: 'CANVAS', description: 'Creative expression flourishes at the intersection of art, nature and cultural discovery.', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&h=600&fit=crop' },
            { id: 4, title: 'DISCOVER', description: 'Adventure begins at your doorstep — from ocean depths to mountain summits.', image: 'https://images.unsplash.com/photo-1682695794816-b60ce00fa33d?w=500&h=600&fit=crop' }
          ].map((exp, idx) => (
            <FadeIn key={exp.id} delay={idx * 0.15}>
              <Link to="/experiences" className="group block">
                <RevealImage 
                  src={exp.image} 
                  alt={exp.title} 
                  aspectRatio="aspect-[3/4]"
                  className="mb-8"
                />
                <h3 className="font-cormorant text-2xl font-light text-gray-900 mb-4 uppercase tracking-[0.2em] group-hover:text-stone-500 transition-colors">
                  {exp.title}
                </h3>
                <p className="text-sm font-montserrat text-stone-600 leading-relaxed">
                  {exp.description}
                </p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* On the Horizon CTA */}
      <section className="relative w-full h-[400px] md:h-[600px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=1600&h=700&fit=crop"
          alt="On the Horizon"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn>
            <p className="text-[10px] font-montserrat tracking-[0.3em] mb-6 opacity-70 uppercase">
              Coming Soon
            </p>
            <h2 className="font-cormorant text-4xl md:text-6xl font-light mb-8 leading-tight uppercase tracking-widest">
              On the Horizon
            </h2>
            <p className="text-sm md:text-base font-montserrat text-white/80 leading-relaxed mb-10 max-w-xl mx-auto">
              A new generation of extraordinary destinations is taking shape. Discover where Mpho Editions is heading next.
            </p>
            <Link
              to="/resorts"
              className="inline-flex items-center gap-2 text-[10px] font-montserrat tracking-[0.2em] border border-white px-12 py-4 hover:bg-white hover:text-gray-900 transition-all duration-500 uppercase font-bold"
            >
              LEARN MORE
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}