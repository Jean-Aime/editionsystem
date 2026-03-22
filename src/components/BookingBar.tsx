"use client";

import React, { useState } from 'react';
import { Calendar, Users, ArrowRight } from 'lucide-react';

interface BookingBarProps {
  pricePerNight: number;
  onBook?: (data: { checkIn: string; checkOut: string; guests: number }) => void;
}

const BookingBar = ({ pricePerNight, onBook }: BookingBarProps) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);

  const handleBooking = () => {
    if (onBook) {
      onBook({ checkIn, checkOut, guests });
    } else {
      alert(`Booking initiated for ${guests} guests from ${checkIn} to ${checkOut}. Total: $${pricePerNight * 3} (est. 3 nights)`);
    }
  };

  return (
    <div className="w-full bg-white border border-stone-200 shadow-xl p-4 md:p-6 flex flex-col md:flex-row items-center gap-6">
      {/* Price Info */}
      <div className="flex flex-col border-r border-stone-100 pr-8 hidden md:flex">
        <span className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">From</span>
        <div className="flex items-baseline gap-1">
          <span className="font-cormorant text-2xl text-gray-900">${pricePerNight.toLocaleString()}</span>
          <span className="text-xs font-montserrat text-stone-500">/ night</span>
        </div>
      </div>

      {/* Date Selection */}
      <div className="flex-1 grid grid-cols-2 gap-4 w-full">
        <div className="relative">
          <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">Check In</label>
          <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
            <Calendar size={14} className="text-stone-400" />
            <input 
              type="date" 
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="bg-transparent text-xs font-montserrat text-gray-900 outline-none w-full"
            />
          </div>
        </div>
        <div className="relative">
          <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">Check Out</label>
          <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
            <Calendar size={14} className="text-stone-400" />
            <input 
              type="date" 
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="bg-transparent text-xs font-montserrat text-gray-900 outline-none w-full"
            />
          </div>
        </div>
      </div>

      {/* Guest Selection */}
      <div className="w-full md:w-32">
        <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">Guests</label>
        <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
          <Users size={14} className="text-stone-400" />
          <select 
            value={guests}
            onChange={(e) => setGuests(parseInt(e.target.value))}
            className="bg-transparent text-xs font-montserrat text-gray-900 outline-none w-full appearance-none"
          >
            {[1, 2, 3, 4, 5, 6].map(n => (
              <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
            ))}
          </select>
        </div>
      </div>

      {/* CTA */}
      <button 
        onClick={handleBooking}
        className="w-full md:w-auto bg-gray-900 text-white px-10 py-4 text-xs font-montserrat tracking-widest hover:bg-stone-800 transition-all flex items-center justify-center gap-2 shrink-0"
      >
        CHECK AVAILABILITY
        <ArrowRight size={14} />
      </button>
    </div>
  );
};

export default BookingBar;