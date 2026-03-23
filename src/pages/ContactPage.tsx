"use client";

import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import FadeIn from '../components/FadeIn'

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    window.scrollTo(0, 0);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
        <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mb-8">
          <CheckCircle size={40} className="text-gray-900" />
        </div>
        <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Message Received</p>
        <h1 className="font-cormorant text-5xl md:text-6xl font-light text-gray-900 mb-6">Thank You for Reaching Out</h1>
        <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-md mx-auto mb-12">
          Our dedicated team has received your inquiry. We will review your request and get back to you within 24 hours to help plan your extraordinary escape.
        </p>
        <Link 
          to="/" 
          className="bg-gray-900 text-white px-10 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all"
        >
          RETURN HOME
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&h=800&fit=crop"
          alt="Contact Mpho Editions"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              Get in Touch
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Contact Us
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-lg mx-auto">
              Our team is here to help you plan your extraordinary escape.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact form + info */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className="font-cormorant text-4xl font-light text-gray-900 mb-3">Send us a Message</h2>
            <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-10">Whether you're planning your next escape or simply have a question, we'd love to hear from you.</p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-700 mb-2 uppercase">First Name *</label>
                  <input type="text" required className="w-full border border-gray-300 px-4 py-3 text-sm font-montserrat text-gray-900 outline-none focus:border-gray-700 transition-colors" />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-700 mb-2 uppercase">Last Name *</label>
                  <input type="text" required className="w-full border border-gray-300 px-4 py-3 text-sm font-montserrat text-gray-900 outline-none focus:border-gray-700 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-700 mb-2 uppercase">Email Address *</label>
                <input type="email" required className="w-full border border-gray-300 px-4 py-3 text-sm font-montserrat text-gray-900 outline-none focus:border-gray-700 transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-700 mb-2 uppercase">Message *</label>
                <textarea required rows={6} className="w-full border border-gray-300 px-4 py-3 text-sm font-montserrat text-gray-900 outline-none focus:border-gray-700 transition-colors resize-none" />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 text-[10px] font-montserrat tracking-widest bg-gray-900 text-white px-10 py-4 hover:bg-gray-800 transition-all duration-300">
                SEND MESSAGE
                <Send size={14} />
              </button>
            </form>
          </div>
          <div>
            <h2 className="font-cormorant text-4xl font-light text-gray-900 mb-3">Get in Touch</h2>
            <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-12">Our reservations team is available 24/7 to assist you with bookings, special requests, and travel planning.</p>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center shrink-0"><Phone size={18} className="text-gray-700" /></div>
                <div>
                  <h3 className="text-[10px] font-montserrat tracking-widest text-gray-900 mb-2 uppercase">Phone</h3>
                  <p className="text-sm font-montserrat text-stone-600">+1 (800) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center shrink-0"><Mail size={18} className="text-gray-700" /></div>
                <div>
                  <h3 className="text-[10px] font-montserrat tracking-widest text-gray-900 mb-2 uppercase">Email</h3>
                  <p className="text-sm font-montserrat text-stone-600">reservations@mphoeditions.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center shrink-0"><MapPin size={18} className="text-gray-700" /></div>
                <div>
                  <h3 className="text-[10px] font-montserrat tracking-widest text-gray-900 mb-2 uppercase">Headquarters</h3>
                  <p className="text-sm font-montserrat text-stone-600">123 Luxury Lane, Cape Town, South Africa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}