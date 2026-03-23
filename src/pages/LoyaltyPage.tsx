"use client";

import { Link } from 'react-router-dom';
import { Star, Shield, Crown } from 'lucide-react';
import FadeIn from '../components/FadeIn'

const tiers = [
  {
    icon: Star,
    title: 'Silver Circle',
    desc: 'The beginning of your journey with Mpho Editions. Enjoy priority check-in, late check-out, and exclusive member-only offers.',
    benefits: ['Priority Check-in', 'Late Check-out', 'Member-only Offers', 'Welcome Amenity']
  },
  {
    icon: Shield,
    title: 'Gold Circle',
    desc: 'Elevate your experience with complimentary room upgrades, spa credits, and personalized concierge services.',
    benefits: ['Room Upgrades', 'Spa Credits', 'Personalized Concierge', 'All Silver Benefits']
  },
];

export default function LoyaltyPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop"
          alt="Editions Circle Loyalty Programme"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Editions Circle
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              The Circle of Extraordinary
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-xl mx-auto">
              A loyalty programme designed to reward your curiosity and celebrate your journey with Mpho Editions.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-8 uppercase tracking-wide">Rewarding Your Curiosity</h2>
        <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto">
          The Editions Circle is more than a loyalty programme; it is an invitation to a deeper connection with the world's most extraordinary places.
        </p>
      </section>

      {/* Tiers */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {tiers.map((tier) => (
            <div key={tier.title} className="bg-stone-50 p-10 border border-stone-100 flex flex-col h-full">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-8 shadow-sm">
                <tier.icon size={24} className="text-stone-400" />
              </div>
              <h3 className="font-cormorant text-3xl font-light text-gray-900 uppercase tracking-wide mb-4">{tier.title}</h3>
              <p className="text-xs font-montserrat text-stone-500 leading-relaxed mb-8 flex-1">{tier.desc}</p>
              <ul className="space-y-3 mb-10">
                {tier.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-[10px] font-montserrat tracking-widest text-gray-900 uppercase font-bold">
                    <div className="w-1 h-1 bg-stone-400 rounded-full" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="w-full bg-gray-900 text-white py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all text-center">
                Join the Circle
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}