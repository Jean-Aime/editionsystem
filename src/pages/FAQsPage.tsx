"use client";

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import FadeIn from '../components/FadeIn';

const faqs = [
  {
    category: 'Reservations',
    questions: [
      { q: 'How do I make a reservation?', a: 'You can book directly through our website by selecting your desired resort and dates, or by contacting our global reservations team at +1 (800) 123-4567.' },
      { q: 'What is your cancellation policy?', a: 'Cancellation policies vary by resort and rate type. Generally, cancellations made 30 days prior to arrival are fully refundable. Please check your specific booking terms for details.' },
      { q: 'Do you offer airport transfers?', a: 'Yes, all Mpho Editions resorts offer private airport transfers. Depending on the location, this may be via luxury car, speedboat, or seaplane.' }
    ]
  },
  {
    category: 'Experiences',
    questions: [
      { q: 'Can I book experiences before I arrive?', a: 'Absolutely. We encourage guests to book spa treatments, dining experiences, and excursions in advance through our pre-arrival concierge service.' },
      { q: 'Are your resorts family-friendly?', a: 'Most of our resorts are family-friendly and feature our signature KidsOnly club. However, some properties or specific areas within resorts may be adults-only to ensure tranquility.' }
    ]
  },
  {
    category: 'Sustainability',
    questions: [
      { q: 'How do you support local communities?', a: 'We prioritize local employment, source ingredients from nearby producers, and fund community projects in education and healthcare through our sustainability foundation.' },
      { q: 'Are your resorts plastic-free?', a: 'We have eliminated single-use plastics across all our resorts, including straws, bottles, and bathroom amenities.' }
    ]
  }
];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-stone-50 py-24 px-6 border-b border-stone-100">
        <FadeIn className="max-w-3xl mx-auto text-center">
          <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Support</p>
          <h1 className="font-cormorant text-6xl md:text-7xl font-light text-gray-900 mb-8">Frequently Asked Questions</h1>
          <div className="relative max-w-md mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
            <input 
              type="text" 
              placeholder="Search for answers..." 
              className="w-full border border-stone-200 pl-12 pr-4 py-4 text-xs font-montserrat outline-none focus:border-stone-900 bg-white"
            />
          </div>
        </FadeIn>
      </section>

      {/* FAQ List */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <div className="space-y-16">
          {faqs.map((cat, catIdx) => (
            <FadeIn key={cat.category} delay={catIdx * 0.1}>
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
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-stone-900 py-24 px-6 text-center">
        <FadeIn>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-6">Still Have Questions?</h2>
          <p className="text-sm font-montserrat text-stone-400 leading-relaxed max-w-md mx-auto mb-10">
            Our team is available 24/7 to assist you with any inquiries.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white text-white px-10 py-4 hover:bg-white hover:text-gray-900 transition-all uppercase">
            Contact Us
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}