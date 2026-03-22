"use client";

import React from 'react';
import { Calendar, Users, MapPin } from 'lucide-react';
import { Resort } from '../data/resorts';

interface BookingSummaryProps {
  resort: Resort;
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
}

const BookingSummary = ({ resort, startDate, endDate, adults, children }: BookingSummaryProps) => {
  const nights = 6; // Mocked for now
  const totalBase = resort.pricePerNight * nights;
  const taxes = totalBase * 0.12;
  const total = totalBase + taxes;

  return (
    <div className="bg-white border border-stone-200 shadow-sm sticky top-32">
      <div className="aspect-video w-full overflow-hidden">
        <img src={resort.image} alt={resort.name} className="w-full h-full object-cover" />
      </div>
      
      <div className="p-8">
        <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">{resort.category}</p>
        <h3 className="font-cormorant text-2xl text-gray-900 mb-1 uppercase tracking-wide">{resort.name}</h3>
        <div className="flex items-center gap-1 text-stone-400 mb-6">
          <MapPin size={12} />
          <span className="text-[10px] font-montserrat uppercase tracking-wider">{resort.location}</span>
        </div>

        <div className="space-y-4 border-t border-stone-100 pt-6 mb-8">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <Calendar size={16} className="text-stone-300" />
              <div>
                <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Dates</p>
                <p className="text-xs font-montserrat font-bold text-gray-900">{startDate} — {endDate}</p>
              </div>
            </div>
            <span className="text-[10px] font-montserrat text-stone-400 uppercase">{nights} Nights</span>
          </div>

          <div className="flex items-center gap-3">
            <Users size={16} className="text-stone-300" />
            <div>
              <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Guests</p>
              <p className="text-xs font-montserrat font-bold text-gray-900">{adults} Adults, {children} Children</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 border-t border-stone-100 pt-6">
          <div className="flex justify-between text-xs font-montserrat">
            <span className="text-stone-500">Rate per night</span>
            <span className="text-gray-900">${resort.pricePerNight.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs font-montserrat">
            <span className="text-stone-500">Accommodation ({nights} nights)</span>
            <span className="text-gray-900">${totalBase.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs font-montserrat">
            <span className="text-stone-500">Taxes & Fees (12%)</span>
            <span className="text-gray-900">${taxes.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-baseline pt-4 border-t border-stone-100">
            <span className="text-[10px] font-montserrat tracking-widest text-gray-900 uppercase font-bold">Total Amount</span>
            <span className="font-cormorant text-3xl text-gray-900">${total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;