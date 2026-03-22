"use client";

import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { articles, experiences } from '../data/resorts'
import FadeIn from '../components/FadeIn'
import RevealImage from '../components/RevealImage'

export default function HomePage() {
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
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Mpho Editions Resorts
            </p>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-6xl md:text-8xl font-light leading-none mb-8">
              Extraordinary<br />by Nature
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-md mb-10">
              Sixteen singular destinations. Six continents.<br />One unwavering standard of the extraordinary.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.8}>
            <Link
              to="/resorts"
              className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white px-10 py-3.5 hover:bg-white hover:text-gray-900 transition-all duration-300"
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
      <section className="max-w-2xl mx-auto text-center px-6 py-24">
        <FadeIn>
          <p className="text-xs font-montserrat tracking-widest text-stone-500 mb-4 uppercase">
            From the Journal
          </p>
          <h2 className="font-cormorant text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-tight">
            Wander with Curiosity
          </h2>
          <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-8 max-w-lg mx-auto">
            At Mpho Editions, travel is more than movement — it is transformation. Across six continents, we invite you to discover the world's most extraordinary places through the eyes of curiosity, wonder, and genuine human connection.
          </p>
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
          >
            EXPLORE MORE
          </Link>
        </FadeIn>
      </section>

      {/* Featured Article */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
          <FadeIn direction="right" className="bg-stone-50 flex flex-col justify-center px-10 py-14 order-2 md:order-1">
            <p className="text-xs font-montserrat tracking-widest text-stone-500 mb-4 uppercase">
              {articles[0].category}
            </p>
            <h3 className="font-cormorant text-3xl md:text-4xl font-light text-gray-900 mb-5 leading-tight uppercase tracking-wide">
              {articles[0].title}
            </h3>
            <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-6">
              {articles[0].description}
            </p>
            <div className="flex items-center justify-between">
              <Link
                to={articles[0].slug}
                className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest text-gray-900 hover:opacity-60 transition-opacity border-b border-gray-900 pb-0.5"
              >
                EXPLORE MORE
              </Link>
              <span className="text-xs font-montserrat text-stone-400 tracking-wide">
                {articles[0].readTime}
              </span>
            </div>
          </FadeIn>
          <div className="order-1 md:order-2">
            <RevealImage 
              src={articles[0].image} 
              alt={articles[0].title} 
              aspectRatio="aspect-auto"
              className="h-full min-h-[480px]"
            />
          </div>
        </div>
      </section>

      {/* 3-column Articles Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <FadeIn className="flex items-center gap-6 mb-12">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-xs font-montserrat tracking-widest text-stone-400 uppercase">
            Latest from the Journal
          </span>
          <div className="flex-1 h-px bg-gray-100" />
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {articles.slice(1, 4).map((article, idx) => (
            <FadeIn key={article.id} delay={idx * 0.2}>
              <div className="group">
                <RevealImage 
                  src={article.image} 
                  alt={article.title} 
                  aspectRatio="aspect-video"
                  className="mb-6"
                />
                <p className="text-xs font-montserrat tracking-widest text-stone-500 mb-2 uppercase">
                  {article.category}
                </p>
                <h4 className="font-cormorant text-xl font-light text-gray-900 mb-3 leading-snug uppercase tracking-wide">
                  {article.title}
                </h4>
                <p className="text-xs font-montserrat text-stone-600 leading-relaxed mb-4 line-clamp-3">
                  {article.description}
                </p>
                <div className="flex items-center justify-between">
                  <Link
                    to={article.slug}
                    className="text-xs font-montserrat tracking-widest text-gray-900 hover:opacity-60 transition-opacity border-b border-gray-900 pb-0.5"
                  >
                    EXPLORE MORE
                  </Link>
                  <span className="text-xs font-montserrat text-stone-400">
                    {article.readTime}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Globetrotters Banner */}
      <section className="relative w-full h-[600px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&h=700&fit=crop"
          alt="Globetrotters with the Spirit"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn>
            <p className="text-xs font-montserrat tracking-widest mb-4 opacity-80 uppercase">
              Mpho Editions Moments
            </p>
            <h2 className="font-cormorant text-5xl md:text-7xl font-light mb-6 leading-tight">
              Globetrotters with the Spirit
            </h2>
            <p className="text-sm font-montserrat text-white/80 leading-relaxed mb-10 max-w-md mx-auto">
              Extraordinary journeys shared by our guests around the world — captured in moments that last a lifetime.
            </p>
            <Link
              to="/curated"
              className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white px-10 py-3.5 hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              DISCOVER
              <ArrowRight size={12} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Exceptional Experiences */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <FadeIn className="text-center mb-16">
          <p className="text-xs font-montserrat tracking-widest text-stone-500 mb-4 uppercase">
            At Mpho Editions
          </p>
          <h2 className="font-cormorant text-5xl font-light text-gray-900">
            Exceptional Experiences
          </h2>
        </FadeIn>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {experiences.map((exp, idx) => (
            <FadeIn key={exp.id} delay={idx * 0.15}>
              <Link to={exp.slug} className="group block">
                <RevealImage 
                  src={exp.image} 
                  alt={exp.title} 
                  aspectRatio="aspect-[3/4]"
                  className="mb-6"
                />
                <h3 className="font-cormorant text-2xl font-light text-gray-900 mb-2 uppercase tracking-widest">
                  {exp.title}
                </h3>
                <p className="text-xs font-montserrat text-stone-600 leading-relaxed">
                  {exp.description}
                </p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* On the Horizon CTA */}
      <section className="relative w-full h-[520px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=1600&h=700&fit=crop"
          alt="On the Horizon"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn>
            <p className="text-xs font-montserrat tracking-widest mb-4 opacity-70 uppercase">
              Coming Soon
            </p>
            <h2 className="font-cormorant text-5xl md:text-6xl font-light mb-6 leading-tight">
              On the Horizon
            </h2>
            <p className="text-sm font-montserrat text-white/80 leading-relaxed mb-8 max-w-md mx-auto">
              A new generation of extraordinary destinations is taking shape. Discover where Mpho Editions is heading next.
            </p>
            <Link
              to="/resorts"
              className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              LEARN MORE
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}