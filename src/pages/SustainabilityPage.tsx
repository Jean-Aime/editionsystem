"use client";

import { Link } from 'react-router-dom';
import { Leaf, Globe, Users } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import RevealImage from '../components/RevealImage';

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
  {
    icon: Globe,
    title: 'Conscious Operations',
    description: 'We strive for zero-waste operations and carbon neutrality. Our resorts utilize renewable energy, eliminate single-use plastics, and source ingredients from our own organic gardens and local producers.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop'
  }
];

export default function SustainabilityPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <RevealImage
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&h=900&fit=crop"
          alt="Sustainability at Mpho Editions"
          aspectRatio="aspect-auto"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.4}>
            <p className="text-[10px] font-montserrat tracking-[0.3em] mb-4 uppercase">Our Commitment</p>
            <h1 className="font-cormorant text-6xl md:text-8xl font-light leading-none mb-6">Extraordinary<br />Responsibility</h1>
            <p className="text-sm font-montserrat text-white/80 leading-relaxed max-w-xl">
              Protecting the world's most fragile and beautiful places is not just our duty — it is our purpose.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro Quote */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-8 italic leading-tight">
            "We do not inherit the earth from our ancestors; we borrow it from our children."
          </h2>
          <div className="w-12 h-px bg-stone-300 mx-auto mb-8" />
          <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto">
            At Mpho Editions, sustainability is woven into the very fabric of our hospitality. It informs how we build, how we serve, and how we engage with the world. We believe that luxury and responsibility are not mutually exclusive, but rather deeply interdependent.
          </p>
        </FadeIn>
      </section>

      {/* Pillars */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="space-y-24">
          {pillars.map((pillar, idx) => (
            <div key={pillar.title} className={`flex flex-col md:flex-row items-center gap-12 md:gap-20 ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1">
                <RevealImage src={pillar.image} alt={pillar.title} aspectRatio="aspect-[4/3]" />
              </div>
              <FadeIn direction={idx % 2 === 1 ? 'right' : 'left'} className="flex-1 space-y-6">
                <pillar.icon size={32} className="text-stone-400" />
                <h3 className="font-cormorant text-4xl font-light text-gray-900 uppercase tracking-wide">{pillar.title}</h3>
                <p className="text-sm font-montserrat text-stone-600 leading-relaxed">
                  {pillar.description}
                </p>
                <Link to="#" className="inline-block text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 hover:opacity-60 transition-opacity uppercase">
                  Learn More
                </Link>
              </FadeIn>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-stone-900 py-24 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: 'Coral Colonies Planted', value: '12,000+' },
            { label: 'Single-Use Plastic Free', value: '100%' },
            { label: 'Renewable Energy', value: '65%' },
            { label: 'Local Employment', value: '85%' },
          ].map((stat, idx) => (
            <FadeIn key={stat.label} delay={idx * 0.1}>
              <p className="font-cormorant text-4xl text-white mb-2">{stat.value}</p>
              <p className="text-[10px] font-montserrat tracking-widest text-stone-500 uppercase">{stat.label}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-center bg-stone-50">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-6">Join Our Journey</h2>
          <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-md mx-auto mb-10">
            Discover how you can contribute to our conservation efforts during your next stay.
          </p>
          <Link to="/resorts" className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest bg-gray-900 text-white px-10 py-4 hover:bg-stone-800 transition-all uppercase">
            Explore Resorts
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}