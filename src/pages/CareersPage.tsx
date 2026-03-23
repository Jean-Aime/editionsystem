"use client";

import { Link } from 'react-router-dom';
import { Users, Star, Globe, Heart } from 'lucide-react';
import FadeIn from '../components/FadeIn'

const values = [
  { icon: Heart, title: 'Genuine Care', desc: 'We believe true luxury is rooted in kindness and authentic human connection.' },
  { icon: Star, title: 'Excellence', desc: 'We strive for the extraordinary in every detail, no matter how small.' },
];

export default function CareersPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=800&fit=crop"
          alt="Careers at Mpho Editions"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Join Our Team
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Craft the Extraordinary
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-xl mx-auto">
              Discover a career where your passion for hospitality meets the world's most remarkable destinations.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-8 uppercase tracking-wide">The Heart of Our Resorts</h2>
        <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-2xl mx-auto">
          At Mpho Editions, our people are our most valuable asset. We are a global family of artisans, storytellers, and hosts.
        </p>
      </section>

      {/* Values */}
      <section className="bg-stone-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 text-center">
          {values.map((v) => (
            <div key={v.title} className="space-y-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                <v.icon size={24} className="text-stone-400" />
              </div>
              <h3 className="font-cormorant text-2xl font-light text-gray-900 uppercase tracking-widest">{v.title}</h3>
              <p className="text-xs font-montserrat text-stone-500 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}