"use client";

import { Link } from 'react-router-dom'
import FadeIn from '../components/FadeIn'

export default function OurStoryPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=900&fit=crop&crop=top"
          alt="Our Story Hero"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              About Mpho Editions
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Our Story
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-xl mx-auto">
              For over half a century, Mpho Editions has been crafting extraordinary encounters — those rare and precious moments when the world reveals itself in all its wonder.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-3xl mx-auto px-6 py-24">
        <div className="flex items-center gap-2 mb-8">
          <Link to="/" className="text-xs font-montserrat tracking-widest text-stone-400 hover:text-gray-700 transition-colors">About Mpho Editions</Link>
          <span className="text-stone-300 text-xs">|</span>
          <span className="text-xs font-montserrat tracking-widest text-gray-900">Our Story</span>
        </div>
        <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-6">
          Each resort is genuinely one of a kind. Each is set in an extraordinary location. And each is characterised by a rare calibre of thoughtful, personalised care — the hallmark of everything we do.
        </p>
        <p className="text-sm font-montserrat text-stone-600 leading-relaxed">
          We built not hotels, but sanctuaries. Places designed from the inside out around the needs and desires of the few fortunate enough to experience them.
        </p>
      </section>

      {/* Stats row */}
      <section className="bg-stone-50 py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { number: '16', label: 'Resorts Worldwide' },
            { number: '50+', label: 'Years of Excellence' },
            { number: '6', label: 'Continents' },
            { number: '1', label: 'Standard: The Extraordinary' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-cormorant text-5xl font-light text-gray-900 mb-2">{stat.number}</p>
              <p className="text-xs font-montserrat tracking-widest text-stone-500 uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}