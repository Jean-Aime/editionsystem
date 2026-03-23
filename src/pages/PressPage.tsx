"use client";

import { FileText, Download, Mail, ExternalLink } from 'lucide-react';
import FadeIn from '../components/FadeIn'

const news = [
  {
    date: 'March 15, 2026',
    title: 'Mpho Editions Reethi Rah Named World\'s Best Island Resort',
    category: 'Awards',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=420&fit=crop'
  },
];

export default function PressPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1600&h=900&fit=crop"
          alt="Press & News"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Media Center
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Press & News
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-xl mx-auto">
              The latest stories, announcements, and media assets from the world of Mpho Editions.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Latest News */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="font-cormorant text-4xl font-light text-gray-900 mb-12 uppercase tracking-wide">Latest Announcements</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {news.map((item) => (
            <div key={item.title} className="group cursor-pointer">
              <div className="aspect-[16/10] overflow-hidden mb-6">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">{item.category} • {item.date}</p>
              <h3 className="font-cormorant text-2xl text-gray-900 uppercase tracking-wide mb-4 group-hover:text-stone-600 transition-colors">{item.title}</h3>
              <button className="flex items-center gap-2 text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 uppercase">
                Read More <ExternalLink size={12} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}