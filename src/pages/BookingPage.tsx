"use client";

import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { resorts } from '../data/resorts';
import BookingSummary from '../components/BookingSummary';
import { ArrowLeft, ShieldCheck, CreditCard, CheckCircle } from 'lucide-react';

export default function BookingPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const resort = resorts.find(r => r.slug === slug);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!resort) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    window.scrollTo(0, 0);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-8">
          <CheckCircle size={40} className="text-emerald-500" />
        </div>
        <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Reservation Confirmed</p>
        <h1 className="font-cormorant text-5xl md:text-6xl font-light text-gray-900 mb-6">An Extraordinary Journey Awaits</h1>
        <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-md mx-auto mb-12">
          Your reservation at {resort.name} has been successfully processed. A confirmation email with your itinerary and arrival details has been sent to your inbox.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/" 
            className="w-full sm:w-auto bg-gray-900 text-white px-10 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all"
          >
            Return Home
          </Link>
          <Link 
            to="/journal" 
            className="w-full sm:w-auto border border-stone-200 text-gray-900 px-10 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-50 transition-all"
          >
            Explore the Journal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-stone-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-stone-200 py-8 mb-12">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to={`/resorts/${slug}`} className="flex items-center gap-2 text-[10px] font-montserrat tracking-widest text-stone-400 hover:text-gray-900 transition-colors uppercase">
            <ArrowLeft size={14} />
            Back to Resort
          </Link>
          <span className="font-cormorant text-xl tracking-widest uppercase text-gray-900">Complete Your Reservation</span>
          <div className="w-24 hidden md:block" /> {/* Spacer */}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Guest Details */}
              <div className="bg-white p-10 border border-stone-200 shadow-sm">
                <h2 className="font-cormorant text-3xl text-gray-900 mb-8 uppercase tracking-wide">Guest Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">First Name *</label>
                    <input required type="text" className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Last Name *</label>
                    <input required type="text" className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Email Address *</label>
                    <input required type="email" className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Phone Number *</label>
                    <input required type="tel" className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Country of Residence *</label>
                    <input required type="text" className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900" />
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-white p-10 border border-stone-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-cormorant text-3xl text-gray-900 uppercase tracking-wide">Payment</h2>
                  <div className="flex items-center gap-2 text-stone-400">
                    <ShieldCheck size={16} />
                    <span className="text-[10px] font-montserrat tracking-widest uppercase">Secure Checkout</span>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Cardholder Name *</label>
                    <input required type="text" className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Card Number *</label>
                    <div className="relative">
                      <CreditCard size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" />
                      <input required type="text" placeholder="0000 0000 0000 0000" className="w-full border border-stone-200 pl-12 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Expiry Date *</label>
                      <input required type="text" placeholder="MM / YY" className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">CVV *</label>
                      <input required type="text" placeholder="000" className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Final CTA */}
              <div className="bg-white p-10 border border-stone-200 shadow-sm text-center">
                <p className="text-xs font-montserrat text-stone-500 mb-8">
                  By clicking "Confirm Reservation", you agree to our <Link to="#" className="underline text-gray-900">Terms of Service</Link> and <Link to="#" className="underline text-gray-900">Cancellation Policy</Link>.
                </p>
                <button 
                  type="submit"
                  className="w-full bg-stone-900 text-white py-5 text-[10px] font-montserrat tracking-[0.3em] uppercase hover:bg-stone-800 transition-all font-bold"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-1">
            <BookingSummary 
              resort={resort}
              startDate="21 MARCH 2026"
              endDate="27 MARCH 2026"
              adults={2}
              children={0}
            />
          </div>
        </div>
      </div>
    </div>
  );
}