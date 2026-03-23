"use client";

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import FadeIn from '../components/FadeIn'

const faqs = [
  {
    category: 'Reservations',
    questions: [
      { q: 'How do I make a reservation?', a: 'You can book directly through our website by selecting your desired resort and dates.' },
    ]
  },
];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&h=900&fit=crop"
          alt="FAQs"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Support
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Frequently Asked Questions
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <div className="relative max-w-md mx-auto w-full">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
              <input 
                type="text" 
                placeholder="Search for answers..." 
                className="w-full border border-white/20 pl-12 pr-4 py-4 text-xs font-montserrat outline-none focus:border-white bg-white/10 backdrop-blur-sm text-white placeholder:text-white/50"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ List */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <div className="space-y-16">
          {faqs.map((cat) => (
            <div key={cat.category}>
              <h2 className="font-cormorant text-3xl font-light text-gray-900 mb-8 uppercase tracking-widest border-b border-stone-100 pb-4">{cat.category}</h2>
              <div className="space-y-4">
                {cat.questions.map((item, idx) => {
                  const id = `${cat.category}-${idx}`;
                  const isOpen = openIndex === id;
                  return (
                    <div key={id} className="border border-stone-100 bg-white">
                      <button 
                        onClick={() => setOpenIndex(isOpen ? null : id)}
                        className="w-full flex items-center justify-between p-6 text-left hover:bg-stone-50 transition-colors"
                      >
                        <span className="text-sm font-montserrat font-bold text-gray-900 uppercase tracking-wider">{item.q}</span>
                        {isOpen ? <ChevronUp size={18} className="text-stone-400" /> : <ChevronDown size={18} className="text-stone-400" />}
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-6 animate-in fade-in slide-in-from-top-2 duration-300">
                          <p className="text-sm font-montserrat text-stone-600 leading-relaxed">{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}