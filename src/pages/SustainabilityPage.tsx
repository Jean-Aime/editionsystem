"use client";

import { Link } from 'react-router-dom';
import { Leaf, Globe, Users } from 'lucide-react';
import FadeIn from '../components/FadeIn'

const pillars = [
  {
    icon: Leaf,
    title: 'Environmental Guardianship',
    description: 'We are committed to protecting the extraordinary ecosystems that surround our resorts. From coral reef restoration in the Maldives to reforestation in Rwanda, our goal is to leave every destination better than we found it.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop'
  },
  {
    icon: Users,
    title: 'Community Empowerment',
    description: 'True luxury is rooted in genuine human connection. We partner with local communities to provide education, healthcare, and sustainable livelihoods, ensuring that our presence brings lasting positive impact.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop'
  },
];

export default function SustainabilityPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&h=900&fit=crop"
          alt="Sustainability at Mpho Editions"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Our Commitment
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Extraordinary Responsibility
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-xl mx-auto">
              Protecting the world's most fragile and beautiful places is not just our duty — it is our purpose.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro Quote */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-8 italic leading-tight">
          "We do not inherit the earth from our ancestors; we borrow it from our children."
        </h2>
        <div className="w-12 h-px bg-stone-300 mx-auto mb-8" />
        <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto">
          At Mpho Editions, sustainability is woven into the very fabric of our hospitality. It informs how we build, how we serve, and how we engage with the world.
        </p>
      </section>

      {/* Pillars */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="space-y-24">
          {pillars.map((pillar, idx) => (
            <div key={pillar.title} className={`flex flex-col md:flex-row items-center gap-12 md:gap-20 ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={pillar.image} alt={pillar.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
              <div className="flex-1 space-y-6">
                <pillar.icon size={32} className="text-stone-400" />
                <h3 className="font-cormorant text-4xl font-light text-gray-900 uppercase tracking-wide">{pillar.title}</h3>
                <p className="text-sm font-montserrat text-stone-600 leading-relaxed">{pillar.description}</p>
                <Link to="#" className="inline-block text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 uppercase">Learn More</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}