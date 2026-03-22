"use client";

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus, HelpCircle, Globe } from 'lucide-react';

interface AvailabilityCheckerProps {
  basePrice: number;
}

const AvailabilityChecker = ({ basePrice }: AvailabilityCheckerProps) => {
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [promoCode, setPromoCode] = useState('');
  const [checkIn, setCheckIn] = useState<number | null>(null);
  const [checkOut, setCheckOut] = useState<number | null>(null);

  // Mock calendar data for March/April 2026
  const daysInMonth = (month: number, year: number) => new Date(year, month, 0).getDate();
  const startDay = (month: number, year: number) => new Date(year, month - 1, 1).getDay();

  const renderMonth = (monthName: string, month: number, year: number) => {
    const totalDays = daysInMonth(month, year);
    const offset = startDay(month, year);
    const days = [];

    for (let i = 0; i < offset; i++) {
      days.push(<div key={`empty-${i}`} className="h-16" />);
    }

    for (let d = 1; d <= totalDays; d++) {
      const isPast = month === 3 && d < 21; // Mocking some past dates
      const isContact = d === 21 && month === 3;
      const price = basePrice + (Math.random() * 500);
      
      days.push(
        <div 
          key={d} 
          className={`h-16 border-t border-stone-100 flex flex-col items-center justify-center cursor-pointer transition-colors hover:bg-stone-50 ${isPast ? 'opacity-30 pointer-events-none' : ''}`}
        >
          <span className="text-xs font-montserrat font-medium text-gray-900">{d}</span>
          {!isContact ? (
            <div className="flex flex-col items-center">
              <span className="text-[8px] font-montserrat text-stone-400 uppercase">USD</span>
              <span className="text-[9px] font-montserrat font-semibold text-stone-600">{Math.round(price).toLocaleString()}</span>
            </div>
          ) : (
            <div className="relative group">
              <div className="w-4 h-4 border border-stone-400 flex items-center justify-center">
                <span className="text-[10px] text-stone-400">✕</span>
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="flex-1">
        <h3 className="text-center font-cormorant text-xl tracking-[0.2em] uppercase mb-8">{monthName} 2026</h3>
        <div className="grid grid-cols-7 text-center mb-4">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
            <span key={day} className="text-[10px] font-montserrat text-stone-400">{day}</span>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {days}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-white">
      {/* Top Control Bar */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-b border-stone-200">
        <div className="flex flex-wrap items-end gap-8">
          {/* Dates Selector */}
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[10px] font-montserrat tracking-widest text-gray-900 uppercase mb-4">Check-in / Check-out</label>
            <div className="border-b border-gray-900 pb-2 flex justify-between items-center cursor-pointer">
              <span className="text-xs font-montserrat tracking-widest text-stone-400">SELECT DATES</span>
              <ChevronRight size={14} className="rotate-90" />
            </div>
          </div>

          {/* Adults Counter */}
          <div className="w-32">
            <label className="block text-[10px] font-montserrat tracking-widest text-gray-900 uppercase mb-4 text-center">Adults</label>
            <div className="flex items-center justify-between border border-stone-300 p-1">
              <button onClick={() => setAdults(Math.max(1, adults - 1))} className="p-2 hover:bg-stone-50"><Minus size={14} /></button>
              <span className="text-xs font-montserrat font-semibold">{adults}</span>
              <button onClick={() => setAdults(adults + 1)} className="p-2 hover:bg-stone-50"><Plus size={14} /></button>
            </div>
          </div>

          {/* Children Counter */}
          <div className="w-32">
            <label className="block text-[10px] font-montserrat tracking-widest text-gray-900 uppercase mb-4 text-center">Children</label>
            <div className="flex items-center justify-between border border-stone-300 p-1">
              <button onClick={() => setChildren(Math.max(0, children - 1))} className="p-2 hover:bg-stone-50"><Minus size={14} /></button>
              <span className="text-xs font-montserrat font-semibold">{children}</span>
              <button onClick={() => setChildren(children + 1)} className="p-2 hover:bg-stone-50"><Plus size={14} /></button>
            </div>
          </div>

          {/* Promo Code */}
          <div className="w-48">
            <div className="flex items-center gap-1 mb-4">
              <label className="text-[10px] font-montserrat tracking-widest text-gray-900 uppercase">Promo Code</label>
              <ChevronRight size={10} className="rotate-90" />
            </div>
            <input 
              type="text" 
              placeholder="ENTER CODE"
              className="w-full border border-stone-300 p-3 text-[10px] font-montserrat tracking-widest outline-none focus:border-gray-900"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />
          </div>

          {/* Main CTA */}
          <button className="bg-stone-500 text-white px-10 py-4 text-[10px] font-montserrat tracking-[0.2em] hover:bg-stone-600 transition-colors uppercase">
            Check Availability
          </button>
        </div>
      </div>

      {/* Date Display Bar */}
      <div className="bg-stone-100 py-10">
        <div className="max-w-4xl mx-auto flex gap-4 px-6">
          <div className="flex-1 bg-white border-2 border-gray-900 p-6 text-center">
            <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase">Check-in Date</span>
          </div>
          <div className="flex-1 bg-white border border-stone-300 p-6 text-center">
            <span className="text-[10px] font-montserrat tracking-[0.2em] text-stone-400 uppercase">Check-out Date</span>
          </div>
        </div>
      </div>

      {/* Calendar Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <p className="text-[10px] font-montserrat tracking-widest text-stone-500">
            *PRICES START FROM <span className="text-stone-400">(EXCHANGE RATES ARE ESTIMATES)</span>
          </p>
          <div className="flex items-center gap-2 cursor-pointer group">
            <span className="text-[10px] font-montserrat tracking-widest text-stone-600 uppercase">Currency Converter</span>
            <div className="flex items-center gap-1 border-b border-stone-300 pb-0.5">
              <span className="text-[10px] font-bold text-blue-600">xe</span>
              <ChevronRight size={10} className="rotate-90 text-stone-400" />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-16 relative">
          {renderMonth('March', 3, 2026)}
          {renderMonth('April', 4, 2026)}
          
          <button className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-50 transition-colors">
            <ChevronRight size={20} className="text-stone-400" />
          </button>
        </div>

        <p className="text-right text-[10px] font-montserrat text-stone-400 mt-8">
          All prices are subject to <span className="underline cursor-pointer">Terms & Conditions</span>
        </p>
      </div>

      {/* Legend */}
      <div className="bg-stone-50 py-6 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-stone-200" />
            <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase">Selected</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border border-stone-300" />
            <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase">Available</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border border-stone-300 flex items-center justify-center">
              <span className="text-[10px] text-stone-400">✕</span>
            </div>
            <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase">Please contact the resort</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-red-100" />
            <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase">Restrictions apply</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailabilityChecker;