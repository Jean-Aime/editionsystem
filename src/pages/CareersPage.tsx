"use client";

import { Link } from 'react-router-dom';
import { Users, Star, Globe, Heart } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import RevealImage from '../components/RevealImage';

const values = [
  { icon: Heart, title: 'Genuine Care', desc: 'We believe true luxury is rooted in kindness and authentic human connection.' },
  { icon: Star, title: 'Excellence', desc: 'We strive for the extraordinary in every detail, no matter how small.' },
  { icon: Globe, title: 'Global Perspective', desc: 'We celebrate diversity and the unique cultures of our sixteen destinations.' },
  { icon: Users, title: 'Community', desc: 'We grow together, supporting each other and the communities we call home.' },
];

export default function CareersPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[60vh] overflow-hidden">
        <RevealImage
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=800&fit=crop"
          alt="Careers at Mpho Editions"
          aspectRatio="aspect-auto"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.4}>
            <p className="text-[10px] font-montserrat tracking-[0.3em] mb-4 uppercase">Join Our Team</p>
            <h1 className="font-cormorant text-6xl md:text-8xl font-light leading-none mb-6">Craft the<br />Extraordinary</h1>
            <p className="text-sm font-montserrat text-white/80 leading-relaxed max-w-xl">
              Discover a career where your passion for hospitality meets the world's most remarkable destinations.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-8 uppercase tracking-wide">The Heart of Our Resorts</h2>
          <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto">
            At Mpho Editions, our people are our most valuable asset. We are a global family of artisans, storytellers, and hosts, united by a shared commitment to creating unforgettable moments for our guests.
          </p>
        </FadeIn>
      </section>

      {/* Values */}
      <section className="bg-stone-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          {values.map((v, idx) => (
            <FadeIn key={v.title} delay={idx * 0.1} className="space-y-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                <v.icon size={24} className="text-stone-400" />
              </div>
              <h3 className="font-cormorant text-2xl font-light text-gray-900 uppercase tracking-widest">{v.title}</h3>
              <p className="text-xs font-montserrat text-stone-500 leading-relaxed">{v.desc}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Open Positions */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <FadeIn className="text-center mb-12">
          <h2 className="font-cormorant text-4xl font-light text-gray-900 uppercase tracking-wide">Current Opportunities</h2>
        </FadeIn>
        <div className="space-y-4">
          {[
            { title: 'General Manager', location: 'Reethi Rah, Maldives', type: 'Full-time' },
            { title: 'Executive Chef', location: 'Portonovi, Montenegro', type: 'Full-time' },
            { title: 'Spa Director', location: 'Aesthesis, Greece', type: 'Full-time' },
            { title: 'Guest Relations Manager', location: 'Cape Town, South Africa', type: 'Full-time' },
          ].map((job, idx) => (
            <FadeIn key={job.title} delay={idx * 0.1} className="group border border-stone-200 p-8 flex flex-col md:flex-row items-center justify-between hover:border-gray-900 transition-all cursor-pointer">
              <div className="text-center md:text-left mb-4 md:mb-0">
                <h3 className="font-cormorant text-2xl text-gray-900 uppercase tracking-wide mb-1">{job.title}</h3>
                <p className="text-xs font-montserrat text-stone-400 uppercase tracking-widest">{job.location} • {job.type}</p>
              </div>
              <button className="text-[10px] font-montserrat tracking-widest text-gray-900 border border-gray-900 px-8 py-3 group-hover:bg-gray-900 group-hover:text-white transition-all uppercase">
                Apply Now
              </button>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-stone-900 py-24 px-6 text-center">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-6">Don't See Your Role?</h2>
          <p className="text-sm font-montserrat text-stone-400 leading-relaxed max-w-md mx-auto mb-10">
            We are always looking for extraordinary talent. Send us your CV and tell us why you'd be a perfect fit for Mpho Editions.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white text-white px-10 py-4 hover:bg-white hover:text-gray-900 transition-all uppercase">
            General Inquiry
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}