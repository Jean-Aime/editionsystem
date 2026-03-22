"use client";

import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Minus, Plus } from 'lucide-react';
import { useManagementSystem } from '../hooks/useManagementSystem';

interface AvailabilityCheckerProps {
  basePrice: number;
  resortId?: number;
  resortName?: string;
}

const AvailabilityChecker = ({ basePrice, resortId = 0, resortName = "Resort" }: AvailabilityCheckerProps) => {
  const { addBooking } = useManagementSystem();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [promoCode, setPromoCode] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  
  // Selection State
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const handleDateClick = (day: number, month: number, year: number) => {
    const clickedDate = new Date(year, month - 1, day);
    
    if (!startDate || (startDate && endDate)) {
      setStartDate(clickedDate);
      setEndDate(null);
    } else if (clickedDate > startDate) {
      setEndDate(clickedDate);
    } else {
      setStartDate(clickedDate);
      setEndDate(null);
    }
  };

  const handleCheckAvailability = () => {
    if (!startDate || !endDate) {
      alert("Please select your travel dates.");
      return;
    }

    setIsBooking(true);
    
    // Calculate total price (mock calculation: nights * basePrice)
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const totalPrice = diffDays * basePrice;

    // Save to management system
    addBooking({
      resortId,
      resortName,
      checkIn: formatDate(startDate) || "",
      checkOut: formatDate(endDate) || "",
      adults,
      children,
      totalPrice
    });

    setTimeout(() => {
      setIsBooking(false);
      alert(`Booking Confirmed for ${resortName}!\nDates: ${formatDate(startDate)} - ${formatDate(endDate)}\nTotal: $${totalPrice.toLocaleString()}`);
      setStartDate(null);
      setEndDate(null);
    }, 1500);
  };

  const isSelected = (d: number, m: number, y: number) => {
    const current = new Date(y, m - 1, d);
    if (startDate && current.getTime() === startDate.getTime()) return true;
    if (endDate && current.getTime() === endDate.getTime()) return true;
    return false;
  };

  const isInRange = (d: number, m: number, y: number) => {
    if (!startDate || !endDate) return false;
    const current = new Date(y, m - 1, d);
    return current > startDate && current < endDate;
  };

  const formatDate = (date: Date | null) => {
    if (!date) return null;
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }).toUpperCase();
  };

  const renderMonth = (monthName: string, month: number, year: number, showPrices: boolean = true) => {
    const daysInMonth = new Date(year, month, 0).getDate();
    const startDay = new Date(year, month - 1, 1).getDay();
    const days = [];

    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-14 md:h-16" />);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const isPast = month === 3 && d < 21; // Mocking past dates for March
      const isContact = month === 3 && d === 21;
      const isRestricted = month === 4 && d === 4;
      const price = basePrice + (d * 10);
      
      const selected = isSelected(d, month, year);
      const inRange = isInRange(d, month, year);

      days.push(
        <div 
          key={d} 
          onClick={() => !isPast && !isContact && handleDateClick(d, month, year)}
          className={`h-14 md:h-16 border-t border-stone-100 flex flex-col items-center justify-center cursor-pointer transition-colors relative
            ${isPast ? 'opacity-20 pointer-events-none' : 'hover:bg-stone-50'} 
            ${isRestricted ? 'bg-red-50' : ''}
            ${selected ? 'bg-[#e2ddd6]!' : ''}
            ${inRange ? 'bg-[#f7f5f2]' : ''}
          `}
        >
          <span className={`text-[11px] font-montserrat font-semibold ${selected ? 'text-gray-900' : 'text-gray-900'}`}>{d}</span>
          {showPrices && !isContact && !isPast && (
            <div className="flex flex-col items-center mt-0.5">
              <span className={`text-[7px] font-montserrat uppercase leading-none ${selected ? 'text-stone-600' : 'text-stone-400'}`}>USD</span>
              <span className={`text-[9px] font-montserrat font-bold leading-none ${selected ? 'text-gray-900' : 'text-stone-600'}`}>{Math.round(price).toLocaleString()}</span>
            </div>
          )}
          {isContact && (
            <div className="mt-1 w-4 h-4 border border-stone-400 flex items-center justify-center">
              <span className="text-[10px] text-stone-400 leading-none">✕</span>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="flex-1">
        <div className="flex items-center justify-center gap-2 mb-8">
          <h3 className="font-cormorant text-xl tracking-[0.3em] uppercase text-gray-800">{monthName} {year}</h3>
          <ChevronDown size={14} className="text-stone-400" />
        </div>
        <div className="grid grid-cols-7 text-center mb-4">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
            <span key={day} className="text-[10px] font-montserrat text-stone-400 font-medium">{day}</span>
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
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          {/* Dates Selector */}
          <div 
            className="flex-1 min-w-[240px] cursor-pointer group"
            onClick={() => setIsCalendarOpen(!isCalendarOpen)}
          >
            <label className="block text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase mb-5 font-semibold">Check-in / Check-out</label>
            <div className={`border-b ${isCalendarOpen ? 'border-blue-600' : 'border-stone-200 group-hover:border-gray-900'} pb-2 flex justify-between items-center transition-colors`}>
              <span className="text-[11px] font-montserrat tracking-[0.15em] text-stone-400 font-medium">
                {startDate && endDate ? `${formatDate(startDate)} - ${formatDate(endDate)}` : 'SELECT DATES'}
              </span>
              <ChevronDown size={16} className={`${isCalendarOpen ? 'text-blue-600 rotate-180' : 'text-stone-400'} transition-all`} />
            </div>
          </div>

          {/* Adults Counter */}
          <div className="w-36">
            <label className="block text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase mb-5 font-semibold text-center">Adults</label>
            <div className="flex items-center justify-between border border-stone-300 h-12">
              <button onClick={() => setAdults(Math.max(1, adults - 1))} className="w-10 h-full flex items-center justify-center hover:bg-stone-50 border-r border-stone-300"><Minus size={14} /></button>
              <span className="text-xs font-montserrat font-bold">{adults}</span>
              <button onClick={() => setAdults(adults + 1)} className="w-10 h-full flex items-center justify-center hover:bg-stone-50 border-l border-stone-300"><Plus size={14} /></button>
            </div>
          </div>

          {/* Children Counter */}
          <div className="w-36">
            <label className="block text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase mb-5 font-semibold text-center">Children</label>
            <div className="flex items-center justify-between border border-stone-300 h-12">
              <button onClick={() => setChildren(Math.max(0, children - 1))} className="w-10 h-full flex items-center justify-center hover:bg-stone-50 border-r border-stone-300"><Minus size={14} /></button>
              <span className="text-xs font-montserrat font-bold">{children}</span>
              <button onClick={() => setChildren(children + 1)} className="w-10 h-full flex items-center justify-center hover:bg-stone-50 border-l border-stone-300"><Plus size={14} /></button>
            </div>
          </div>

          {/* Promo Code */}
          <div className="w-44">
            <div className="flex items-center gap-1 mb-5">
              <label className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase font-semibold">Promo Code</label>
              <ChevronDown size={12} className="text-gray-900" />
            </div>
            <input 
              type="text" 
              placeholder="ENTER CODE"
              className="w-full border border-stone-300 h-12 px-4 text-[10px] font-montserrat tracking-[0.15em] outline-none focus:border-gray-900 placeholder:text-stone-300"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />
          </div>

          {/* Main CTA */}
          <button 
            onClick={handleCheckAvailability}
            disabled={isBooking}
            className="bg-stone-500 text-white px-12 h-12 text-[10px] font-montserrat tracking-[0.25em] hover:bg-stone-600 transition-colors uppercase font-bold disabled:opacity-50"
          >
            {isBooking ? 'Processing...' : 'Check Availability'}
          </button>
        </div>
      </div>

      {/* Conditionally Rendered Calendar Section */}
      {isCalendarOpen && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          {/* Date Display Bar */}
          <div className="bg-[#e2ddd6] py-12">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-6 px-6">
              <div className={`flex-1 bg-white h-16 flex items-center justify-center transition-all ${startDate ? 'border-[3px] border-gray-900' : 'border border-stone-300'}`}>
                <span className={`text-[11px] font-montserrat tracking-[0.25em] uppercase font-bold ${startDate ? 'text-gray-900' : 'text-stone-400'}`}>
                  {startDate ? formatDate(startDate) : 'Check-in Date'}
                </span>
              </div>
              <div className={`flex-1 bg-white h-16 flex items-center justify-center transition-all ${endDate ? 'border-[3px] border-gray-900' : 'border border-stone-300'}`}>
                <span className={`text-[11px] font-montserrat tracking-[0.25em] uppercase font-bold ${endDate ? 'text-gray-900' : 'text-stone-400'}`}>
                  {endDate ? formatDate(endDate) : 'Check-out Date'}
                </span>
              </div>
            </div>
          </div>

          {/* Calendar Section */}
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="flex items-center justify-between mb-12">
              <p className="text-[10px] font-montserrat tracking-[0.15em] text-gray-900 font-bold">
                *PRICES START FROM <span className="text-stone-400 font-medium">(EXCHANGE RATES ARE ESTIMATES)</span>
              </p>
              <div className="flex items-center gap-3 cursor-pointer">
                <span className="text-[10px] font-montserrat tracking-[0.15em] text-stone-600 uppercase font-bold">Currency Converter</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-blue-600 italic">xe</span>
                  <ChevronDown size={12} className="text-stone-400" />
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-20 relative">
              {renderMonth('March', 3, 2026)}
              {renderMonth('April', 4, 2026)}
              
              <button className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-50 transition-colors bg-white z-10">
                <ChevronRight size={20} className="text-stone-400" />
              </button>
            </div>

            <div className="text-right mt-10">
              <span className="text-[10px] font-montserrat text-stone-500">All prices are subject to </span>
              <button className="text-[10px] font-montserrat text-gray-900 underline font-bold">Terms & Conditions</button>
            </div>
          </div>

          {/* Legend */}
          <div className="bg-[#f7f5f2] py-8 border-t border-stone-100">
            <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-x-16 gap-y-6">
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 bg-[#e2ddd6]" />
                <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase font-bold">Selected</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 border border-stone-300 bg-white" />
                <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase font-bold">Available</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 border border-stone-400 flex items-center justify-center bg-white">
                  <span className="text-[10px] text-stone-400">✕</span>
                </div>
                <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase font-bold">Please contact the resort</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 bg-[#f2d7d5]" />
                <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase font-bold">Restrictions apply</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AvailabilityChecker;