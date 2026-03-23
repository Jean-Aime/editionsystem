"use client";

import { Link } from 'react-router-dom';
import { Key, Shield, Star, MapPin } from 'lucide-react';
import FadeIn from '../components/FadeIn'

const features = [
  { icon: Shield, title: 'Absolute Privacy', desc: 'Secluded estates with private entrances and dedicated security.' },
  { icon: Star, title: 'Bespoke Service', desc: 'A dedicated butler, private chef, and housekeeping team at your disposal.' },
];

export default function PrivateHomesPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&h=900&fit=crop"
          alt="Mpho Editions Private Homes"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              The Ultimate Sanctuary
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Private Homes
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-xl mx-auto">
              A collection of the world's most extraordinary private estates, offering unparalleled space, service, and serenity.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-8 uppercase tracking-wide">Your Home, Anywhere</h2>
        <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto">
          Mpho Editions Private Homes are more than just residences; they are gateways to a life lived without compromise.
        </p>
      </section>

      {/* Features Grid */}
      <section className="bg-stone-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {features.map((f) => (
            <div key={f.title} className="text-center space-y-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                <f.icon size={24} className="text-stone-400" />
              </div>
              <h3 className="font-cormorant text-2xl font-light text-gray-900 uppercase tracking-widest">{f.title}</h3>
              <p className="text-xs font-montserrat text-stone-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}