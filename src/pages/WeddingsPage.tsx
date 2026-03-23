"use client";

import { Link } from 'react-router-dom';
import { Heart, Users, Star, Calendar } from 'lucide-react';
import FadeIn from '../components/FadeIn'

const eventTypes = [
  {
    title: 'Weddings',
    desc: 'From intimate elopements on private sandbanks to grand celebrations in our tropical gardens, we craft weddings that are as unique as your love story.',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop'
  },
  {
    title: 'Milestones',
    desc: 'Celebrate life\'s most significant moments — anniversaries, birthdays, and reunions — in settings that elevate every encounter into a lasting memory.',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop'
  },
];

export default function WeddingsPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600&h=900&fit=crop"
          alt="Weddings at Mpho Editions"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Extraordinary Celebrations
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Weddings & Events
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-xl mx-auto">
              Where life's most precious moments find their most extraordinary settings.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-8 uppercase tracking-wide">A Canvas for Your Story</h2>
        <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto">
          At Mpho Editions, we believe that every celebration is an art form. Our dedicated events team works with you to curate every detail.
        </p>
      </section>

      {/* Event Types */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {eventTypes.map((type) => (
            <div key={type.title} className="group">
              <div className="aspect-[4/5] overflow-hidden mb-6">
                <img src={type.image} alt={type.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="font-cormorant text-3xl font-light text-gray-900 uppercase tracking-wide mb-4">{type.title}</h3>
              <p className="text-xs font-montserrat text-stone-500 leading-relaxed mb-6">{type.desc}</p>
              <Link to="/contact" className="inline-block text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 uppercase">Enquire Now</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}