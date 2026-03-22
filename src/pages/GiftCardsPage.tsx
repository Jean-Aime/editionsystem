"use client";

import { Gift, CreditCard, Mail, Sparkles, Globe } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import RevealImage from '../components/RevealImage';

export default function GiftCardsPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <RevealImage
          src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1600&h=900&fit=crop"
          alt="Mpho Editions Gift Cards"
          aspectRatio="aspect-auto"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.4}>
            <p className="text-[10px] font-montserrat tracking-[0.3em] mb-4 uppercase">The Gift of Extraordinary</p>
            <h1 className="font-cormorant text-6xl md:text-8xl font-light leading-none mb-6">Gift Cards</h1>
            <p className="text-sm font-montserrat text-white/80 leading-relaxed max-w-xl">
              Give the gift of a lifetime. Mpho Editions gift cards can be used for stays, dining, and spa experiences across our global collection.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Options */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <FadeIn direction="right" className="bg-stone-50 p-12 border border-stone-100 flex flex-col items-center text-center">
            <Mail size={32} className="text-stone-400 mb-6" />
            <h2 className="font-cormorant text-4xl font-light text-gray-900 uppercase tracking-wide mb-4">Digital Gift Card</h2>
            <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-8">
              Delivered instantly via email. Perfect for last-minute gifts or those who prefer a digital experience.
            </p>
            <button className="bg-gray-900 text-white px-10 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all">
              Purchase Digital
            </button>
          </FadeIn>
          <FadeIn direction="left" className="bg-stone-50 p-12 border border-stone-100 flex flex-col items-center text-center">
            <Sparkles size={32} className="text-stone-400 mb-6" />
            <h2 className="font-cormorant text-4xl font-light text-gray-900 uppercase tracking-wide mb-4">Physical Gift Card</h2>
            <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-8">
              Beautifully packaged and delivered by mail. A tangible token of an extraordinary journey to come.
            </p>
            <button className="bg-gray-900 text-white px-10 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all">
              Purchase Physical
            </button>
          </FadeIn>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-24 px-6 border-t border-stone-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            { icon: Globe, title: 'Global Use', desc: 'Redeemable at any Mpho Editions resort worldwide.' },
            { icon: CreditCard, title: 'Flexible Value', desc: 'Choose any amount from $100 to $10,000.' },
            { icon: Gift, title: 'No Expiry', desc: 'Our gift cards never expire, allowing for perfect timing.' },
          ].map((f, idx) => (
            <FadeIn key={f.title} delay={idx * 0.1} className="space-y-4">
              <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center mx-auto">
                <f.icon size={24} className="text-stone-400" />
              </div>
              <h3 className="font-cormorant text-2xl font-light text-gray-900 uppercase tracking-widest">{f.title}</h3>
              <p className="text-xs font-montserrat text-stone-500 leading-relaxed">{f.desc}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-stone-900 py-24 px-6 text-center">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-6">Check Your Balance</h2>
          <p className="text-sm font-montserrat text-stone-400 leading-relaxed max-w-md mx-auto mb-10">
            Already have a gift card? Enter your card number to check your remaining balance.
          </p>
          <div className="max-w-md mx-auto flex gap-2">
            <input 
              type="text" 
              placeholder="CARD NUMBER" 
              className="flex-1 bg-transparent border border-stone-700 px-4 py-3 text-xs font-montserrat text-white outline-none focus:border-white"
            />
            <button className="bg-white text-gray-900 px-6 py-3 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-100 transition-all">
              Check
            </button>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}