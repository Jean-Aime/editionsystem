"use client";

import { Link } from 'react-router-dom';
import { Heart, Users, Star, Calendar } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import RevealImage from '../components/RevealImage';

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
  {
    title: 'Corporate Retreats',
    desc: 'Inspire your team with extraordinary surroundings. Our resorts provide the perfect backdrop for strategic thinking, team building, and executive renewal.',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&h=600&fit=crop'
  }
];

export default function WeddingsPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[75vh] overflow-hidden">
        <RevealImage
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600&h=900&fit=crop"
          alt="Weddings at Mpho Editions"
          aspectRatio="aspect-auto"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.4}>
            <p className="text-[10px] font-montserrat tracking-[0.3em] mb-4 uppercase">Extraordinary Celebrations</p>
            <h1 className="font-cormorant text-6xl md:text-8xl font-light leading-none mb-6">Weddings &<br />Events</h1>
            <p className="text-sm font-montserrat text-white/80 leading-relaxed max-w-xl">
              Where life's most precious moments find their most extraordinary settings.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-8 uppercase tracking-wide">A Canvas for Your Story</h2>
          <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto">
            At Mpho Editions, we believe that every celebration is an art form. Our dedicated events team works with you to curate every detail, ensuring that your vision is realized with the same standard of excellence that defines our resorts.
          </p>
        </FadeIn>
      </section>

      {/* Event Types */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {eventTypes.map((type, idx) => (
            <div key={type.title} className="group">
              <RevealImage src={type.image} alt={type.title} aspectRatio="aspect-[4/5]" className="mb-6" delay={idx * 0.1} />
              <FadeIn delay={idx * 0.1 + 0.3}>
                <h3 className="font-cormorant text-3xl font-light text-gray-900 uppercase tracking-wide mb-4">{type.title}</h3>
                <p className="text-xs font-montserrat text-stone-500 leading-relaxed mb-6">{type.desc}</p>
                <Link to="/contact" className="inline-block text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 hover:opacity-60 transition-opacity uppercase">
                  Enquire Now
                </Link>
              </FadeIn>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-stone-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          {[
            { icon: Heart, title: 'Bespoke Planning', desc: 'A dedicated events manager for every celebration.' },
            { icon: Users, title: 'Exclusive Use', desc: 'The option to buy out entire resorts for total privacy.' },
            { icon: Star, title: 'Culinary Art', desc: 'Custom menus crafted by our Michelin-acclaimed chefs.' },
            { icon: Calendar, title: 'Seamless Logistics', desc: 'From guest arrivals to departure, we handle every detail.' },
          ].map((f, idx) => (
            <FadeIn key={f.title} delay={idx * 0.1} className="space-y-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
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
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-6">Begin Your Celebration</h2>
          <p className="text-sm font-montserrat text-stone-400 leading-relaxed max-w-md mx-auto mb-10">
            Our events team is available to discuss your vision and help you find the perfect destination.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white text-white px-10 py-4 hover:bg-white hover:text-gray-900 transition-all uppercase">
            Enquire Now
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}