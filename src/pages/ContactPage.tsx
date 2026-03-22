"use client";

import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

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
      <section className="relative w-full h-[60vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&h=800&fit=crop"
          alt="Contact Mpho Editions"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        <div className="relative z-10 flex flex-col items-center justify-end h-full text-center text-white pb-16 px-6">
          <p
            className="text-xs font-montserrat tracking-widest mb-3 opacity-75 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Get in Touch
          </p>
          <h1
            className="font-cormorant text-5xl md:text-7xl font-light leading-none mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Contact Us
          </h1>
          <p
            className="text-sm font-montserrat text-white/80 leading-relaxed max-w-lg"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Our team is here to help you plan your extraordinary escape
          </p>
        </div>
      </section>

      {/* Contact form + info */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left: Contact form */}
          <div>
            <h2
              className="font-cormorant text-4xl font-light text-gray-900 mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Send us a Message
            </h2>
            <p
              className="text-sm font-montserrat text-stone-600 leading-relaxed mb-10"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Whether you're planning your next escape or simply have a question, we'd love to hear from you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-[10px] font-montserrat tracking-widest text-stone-700 mb-2 uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    required
                    className="w-full border border-gray-300 px-4 py-3 text-sm font-montserrat text-gray-900 outline-none focus:border-gray-700 transition-colors"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-[10px] font-montserrat tracking-widest text-stone-700 mb-2 uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    required
                    className="w-full border border-gray-300 px-4 py-3 text-sm font-montserrat text-gray-900 outline-none focus:border-gray-700 transition-colors"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-[10px] font-montserrat tracking-widest text-stone-700 mb-2 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm font-montserrat text-gray-900 outline-none focus:border-gray-700 transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-[10px] font-montserrat tracking-widest text-stone-700 mb-2 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full border border-gray-300 px-4 py-3 text-sm font-montserrat text-gray-900 outline-none focus:border-gray-700 transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                />
              </div>

              <div>
                <label
                  htmlFor="resort"
                  className="block text-[10px] font-montserrat tracking-widest text-stone-700 mb-2 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Interested Resort
                </label>
                <select
                  id="resort"
                  className="w-full border border-gray-300 px-4 py-3 text-sm font-montserrat text-gray-900 outline-none focus:border-gray-700 transition-colors bg-white"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <option value="">Select a resort</option>
                  <option value="reethi-rah">Mpho Editions Reethi Rah</option>
                  <option value="palmilla">Mpho Editions Palmilla</option>
                  <option value="cape-town">Mpho Editions Cape Town</option>
                  <option value="the-palm">Mpho Editions The Palm</option>
                  <option value="wolgan-valley">Mpho Editions Wolgan Valley</option>
                  <option value="desroches">Mpho Editions Desroches Island</option>
                  <option value="le-saint-geran">Mpho Editions Le Saint Géran</option>
                  <option value="portonovi">Mpho Editions Portonovi</option>
                  <option value="nyungwe">Mpho Editions Nyungwe House</option>
                  <option value="gorillas-nest">Mpho Editions Gorilla's Nest</option>
                  <option value="aesthesis">Mpho Editions Aesthesis</option>
                  <option value="mandarina">Mpho Editions Mandarina</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[10px] font-montserrat tracking-widest text-stone-700 mb-2 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  className="w-full border border-gray-300 px-4 py-3 text-sm font-montserrat text-gray-900 outline-none focus:border-gray-700 transition-colors resize-none"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  placeholder="Tell us about your travel plans..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 text-[10px] font-montserrat tracking-widest bg-gray-900 text-white px-10 py-4 hover:bg-gray-800 transition-all duration-300"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                SEND MESSAGE
                <Send size={14} />
              </button>
            </form>
          </div>

          {/* Right: Contact info */}
          <div>
            <h2
              className="font-cormorant text-4xl font-light text-gray-900 mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Get in Touch
            </h2>
            <p
              className="text-sm font-montserrat text-stone-600 leading-relaxed mb-12"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Our reservations team is available 24/7 to assist you with bookings, special requests, and travel planning.
            </p>

            {/* Contact cards */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-gray-700" />
                </div>
                <div>
                  <h3
                    className="text-[10px] font-montserrat tracking-widest text-gray-900 mb-2 uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Phone
                  </h3>
                  <p
                    className="text-sm font-montserrat text-stone-600 mb-1"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    +1 (800) 123-4567
                  </p>
                  <p
                    className="text-[10px] font-montserrat text-stone-500"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Available 24/7
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-gray-700" />
                </div>
                <div>
                  <h3
                    className="text-[10px] font-montserrat tracking-widest text-gray-900 mb-2 uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Email
                  </h3>
                  <p
                    className="text-sm font-montserrat text-stone-600 mb-1"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    reservations@mphoeditions.com
                  </p>
                  <p
                    className="text-[10px] font-montserrat text-stone-500"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    We'll respond within 24 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-gray-700" />
                </div>
                <div>
                  <h3
                    className="text-[10px] font-montserrat tracking-widest text-gray-900 mb-2 uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Headquarters
                  </h3>
                  <p
                    className="text-sm font-montserrat text-stone-600"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    123 Luxury Lane<br />
                    Cape Town, South Africa
                  </p>
                </div>
              </div>
            </div>

            {/* Quick links */}
            <div className="mt-12 pt-12 border-t border-gray-100">
              <h3
                className="text-[10px] font-montserrat tracking-widest text-gray-900 mb-6 uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Quick Links
              </h3>
              <div className="space-y-3">
                <Link
                  to="/resorts"
                  className="block text-sm font-montserrat text-stone-600 hover:text-gray-900 transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Browse All Resorts
                </Link>
                <Link
                  to="/offers"
                  className="block text-sm font-montserrat text-stone-600 hover:text-gray-900 transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Current Offers
                </Link>
                <Link
                  to="/experiences"
                  className="block text-sm font-montserrat text-stone-600 hover:text-gray-900 transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Experiences
                </Link>
                <Link
                  to="/our-story"
                  className="block text-sm font-montserrat text-stone-600 hover:text-gray-900 transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="relative w-full h-96 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&h=600&fit=crop"
          alt="Visit us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <h3
            className="font-cormorant text-4xl md:text-5xl font-light mb-5"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Ready to Begin Your Journey?
          </h3>
          <p
            className="text-sm font-montserrat text-white/80 leading-relaxed mb-8 max-w-md"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Explore our collection of extraordinary resorts and start planning your escape
          </p>
          <Link
            to="/resorts"
            className="inline-flex items-center gap-2 text-[10px] font-montserrat tracking-widest border border-white px-8 py-3 hover:bg-white hover:text-gray-900 transition-all duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            EXPLORE RESORTS
          </Link>
        </div>
      </section>
    </div>
  )
}