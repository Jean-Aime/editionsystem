"use client";

import { Link } from 'react-router-dom';
import { Key, Shield, Star, MapPin } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import RevealImage from '../components/RevealImage';

const features = [
  { icon: Shield, title: 'Absolute Privacy', desc: 'Secluded estates with private entrances and dedicated security.' },
  { icon: Star, title: 'Bespoke Service', desc: 'A dedicated butler, private chef, and housekeeping team at your disposal.' },
  { icon: Key, title: 'Full Resort Access', desc: 'Enjoy all the amenities of the adjacent Mpho Editions resort.' },
];

export default function PrivateHomesPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[80vh] overflow-hidden">
        <RevealImage
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&h=900&fit=crop"
          alt="Mpho Editions Private Homes"
          aspectRatio="aspect-auto"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.4}>
            <p className="text-[10px] font-montserrat tracking-[0.3em] mb-4 uppercase">The Ultimate Sanctuary</p>
            <h1 className="font-cormorant text-6xl md:text-8xl font-light leading-none mb-6">Private Homes</h1>
            <p className="text-sm font-montserrat text-white/80 leading-relaxed max-w-xl">
              A collection of the world's most extraordinary private estates, offering unparalleled space, service, and serenity.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-8 uppercase tracking-wide">Your Home, Anywhere</h2>
          <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto">
            Mpho Editions Private Homes are more than just residences; they are gateways to a life lived without compromise. Each home is architecturally unique, designed to harmonize with its natural surroundings while providing every modern luxury imaginable.
          </p>
        </FadeIn>
      </section>

      {/* Features Grid */}
      <section className="bg-stone-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((f, idx) => (
            <FadeIn key={f.title} delay={idx * 0.1} className="text-center space-y-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                <f.icon size={24} className="text-stone-400" />
              </div>
              <h3 className="font-cormorant text-2xl font-light text-gray-900 uppercase tracking-widest">{f.title}</h3>
              <p className="text-xs font-montserrat text-stone-500 leading-relaxed">{f.desc}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Featured Estates */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <FadeIn className="flex items-center justify-between mb-12">
          <h2 className="font-cormorant text-4xl font-light text-gray-900 uppercase tracking-wide">Featured Estates</h2>
          <Link to="#" className="text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 uppercase">View All</Link>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            {
              name: 'The Ocean Estate',
              location: 'Reethi Rah, Maldives',
              image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&h=600&fit=crop',
              beds: '5 Bedrooms'
            },
            {
              name: 'The Mountain Sanctuary',
              location: 'Virunga, Rwanda',
              image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&h=600&fit=crop',
              beds: '4 Bedrooms'
            }
          ].map((estate, idx) => (
            <div key={estate.name} className="group cursor-pointer">
              <RevealImage src={estate.image} alt={estate.name} aspectRatio="aspect-[16/10]" className="mb-6" delay={idx * 0.2} />
              <FadeIn delay={idx * 0.2 + 0.3}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-cormorant text-3xl font-light text-gray-900 uppercase tracking-wide mb-1">{estate.name}</h3>
                    <div className="flex items-center gap-1 text-stone-400">
                      <MapPin size={12} />
                      <span className="text-[10px] font-montserrat uppercase">{estate.location}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">{estate.beds}</span>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="bg-stone-900 py-24 px-6 text-center">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-6">Begin Your Ownership Journey</h2>
          <p className="text-sm font-montserrat text-stone-400 leading-relaxed max-w-md mx-auto mb-10">
            Our private residential team is available to discuss ownership opportunities and bespoke rental arrangements.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white text-white px-10 py-4 hover:bg-white hover:text-gray-900 transition-all uppercase">
            Enquire Now
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}