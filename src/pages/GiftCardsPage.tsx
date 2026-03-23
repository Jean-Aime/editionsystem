"use client";

import { Gift, CreditCard, Mail, Sparkles, Globe } from 'lucide-react';
import FadeIn from '../components/FadeIn'

export default function GiftCardsPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1600&h=900&fit=crop"
          alt="Mpho Editions Gift Cards"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              The Gift of Extraordinary
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Gift Cards
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-xl mx-auto">
              Give the gift of a lifetime. Mpho Editions gift cards can be used for stays, dining, and spa experiences across our global collection.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Options */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-stone-50 p-12 border border-stone-100 flex flex-col items-center text-center">
            <Mail size={32} className="text-stone-400 mb-6" />
            <h2 className="font-cormorant text-4xl font-light text-gray-900 uppercase tracking-wide mb-4">Digital Gift Card</h2>
            <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-8">Delivered instantly via email.</p>
            <button className="bg-gray-900 text-white px-10 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all">Purchase Digital</button>
          </div>
          <div className="bg-stone-50 p-12 border border-stone-100 flex flex-col items-center text-center">
            <Sparkles size={32} className="text-stone-400 mb-6" />
            <h2 className="font-cormorant text-4xl font-light text-gray-900 uppercase tracking-wide mb-4">Physical Gift Card</h2>
            <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-8">Beautifully packaged and delivered by mail.</p>
            <button className="bg-gray-900 text-white px-10 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all">Purchase Physical</button>
          </div>
        </div>
      </section>
    </div>
  );
}