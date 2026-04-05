"use client";

import { Calendar, Users, MapPin } from 'lucide-react';
import type { Resort } from '../hooks/useResorts';

interface BookingSummaryProps {
  resort: Resort;
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
}

const BookingSummary = ({ resort, startDate, endDate, adults, children }: BookingSummaryProps) => {
  return (
    <div className="bg-white border border-stone-200 shadow-sm sticky top-32 p-8">
      <div className="aspect-video w-full overflow-hidden mb-6">
        <img src={resort.image} alt={resort.name} className="w-full h-full object-cover" />
      </div>
      
      <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">{resort.category}</p>
      <h3 className="font-cormorant text-2xl text-gray-900 mb-1 uppercase tracking-wide">{resort.name}</h3>
      <div className="flex items-center gap-1 text-stone-400 mb-6">
        <MapPin size={12} />
        <span className="text-[10px] font-montserrat uppercase tracking-wider">{resort.location}</span>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-4 rounded">
        <p className="text-xs font-montserrat text-amber-800">
          Booking summary requires room selection. Please select a room to see pricing details.
        </p>
      </div>
    </div>
  );
};

export default BookingSummary;