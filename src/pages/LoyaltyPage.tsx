"use client";

import { Link } from 'react-router-dom';
import { Star, Shield, Crown } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import RevealImage from '../components/RevealImage';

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
  {
    icon: Crown,
    title: 'Platinum Circle',
    desc: 'The ultimate expression of our gratitude. Enjoy private airport transfers, bespoke dining experiences, and absolute priority.',
    benefits: ['Private Transfers', 'Bespoke Dining', 'Absolute Priority', 'All Gold Benefits']
  }
];

export default function LoyaltyPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[65vh] overflow-hidden">
        <RevealImage
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop"
          alt="Editions Circle Loyalty Programme"
          aspectRatio="aspect-auto"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.4}>
            <p className="text-[10px] font-montserrat tracking-[0.3em] mb-4 uppercase">Editions Circle</p>
            <h1 className="font-cormorant text-6xl md:text-8xl font-light leading-none mb-6">The Circle of<br />Extraordinary</h1>
            <p className="text-sm font-montserrat text-white/80 leading-relaxed max-w-xl">
              A loyalty programme designed to reward your curiosity and celebrate your journey with Mpho Editions.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-8 uppercase tracking-wide">Rewarding Your Curiosity</h2>
          <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto">
            The Editions Circle is more than a loyalty programme; it is an invitation to a deeper connection with the world's most extraordinary places. As a member, you enjoy exclusive benefits, personalized experiences, and the highest standard of care across our entire collection.
          </p>
        </FadeIn>
      </section>

      {/* Tiers */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {tiers.map((tier, idx) => (
            <FadeIn key={tier.title} delay={idx * 0.1} className="bg-stone-50 p-10 border border-stone-100 flex flex-col h-full">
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
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-stone-900 py-24 px-6 text-center">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-6">Your Journey Continues</h2>
          <p className="text-sm font-montserrat text-stone-400 leading-relaxed max-w-md mx-auto mb-10">
            Discover how the Editions Circle can elevate your next extraordinary escape.
          </p>
          <Link to="/resorts" className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white text-white px-10 py-4 hover:bg-white hover:text-gray-900 transition-all uppercase">
            Explore Resorts
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}