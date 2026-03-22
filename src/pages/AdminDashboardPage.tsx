"use client";

import React, { useState } from 'react';
import { useManagementSystem } from '../hooks/useManagementSystem';
import { LayoutDashboard, Hotel, CalendarCheck, Trash2, ExternalLink, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboardPage() {
  const { resorts, bookings, cancelBooking, deleteResort } = useManagementSystem();
  const [activeTab, setActiveTab] = useState<'resorts' | 'bookings'>('bookings');

  return (
    <div className="min-h-screen bg-stone-50 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="font-cormorant text-5xl font-light text-gray-900 mb-2">Management System</h1>
            <p className="text-xs font-montserrat tracking-widest text-stone-500 uppercase">Mpho Editions Administrative Portal</p>
          </div>
          
          <div className="flex bg-white border border-stone-200 p-1">
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`px-6 py-2 text-[10px] font-montserrat tracking-widest transition-all ${activeTab === 'bookings' ? 'bg-gray-900 text-white' : 'text-stone-400 hover:text-gray-900'}`}
            >
              BOOKINGS ({bookings.length})
            </button>
            <button 
              onClick={() => setActiveTab('resorts')}
              className={`px-6 py-2 text-[10px] font-montserrat tracking-widest transition-all ${activeTab === 'resorts' ? 'bg-gray-900 text-white' : 'text-stone-400 hover:text-gray-900'}`}
            >
              RESORTS ({resorts.length})
            </button>
          </div>
        </div>

        {activeTab === 'bookings' ? (
          <div className="bg-white border border-stone-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200">
                  <th className="p-4 text-[10px] font-montserrat tracking-widest text-stone-500 uppercase">Guest / ID</th>
                  <th className="p-4 text-[10px] font-montserrat tracking-widest text-stone-500 uppercase">Resort</th>
                  <th className="p-4 text-[10px] font-montserrat tracking-widest text-stone-500 uppercase">Dates</th>
                  <th className="p-4 text-[10px] font-montserrat tracking-widest text-stone-500 uppercase">Guests</th>
                  <th className="p-4 text-[10px] font-montserrat tracking-widest text-stone-500 uppercase">Total</th>
                  <th className="p-4 text-[10px] font-montserrat tracking-widest text-stone-500 uppercase">Status</th>
                  <th className="p-4 text-[10px] font-montserrat tracking-widest text-stone-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-20 text-center">
                      <CalendarCheck size={40} className="mx-auto text-stone-200 mb-4" />
                      <p className="font-cormorant text-2xl text-stone-400">No bookings found in the system.</p>
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-stone-50 transition-colors">
                      <td className="p-4">
                        <p className="text-xs font-montserrat font-bold text-gray-900">#{booking.id}</p>
                        <p className="text-[10px] font-montserrat text-stone-400">{new Date(booking.createdAt).toLocaleDateString()}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-xs font-montserrat text-gray-700">{booking.resortName}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-xs font-montserrat text-gray-700">{booking.checkIn} — {booking.checkOut}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-xs font-montserrat text-gray-700">{booking.adults}A, {booking.children}C</p>
                      </td>
                      <td className="p-4">
                        <p className="text-xs font-montserrat font-bold text-gray-900">${booking.totalPrice.toLocaleString()}</p>
                      </td>
                      <td className="p-4">
                        <span className={`text-[9px] font-montserrat tracking-widest px-2 py-1 uppercase ${booking.status === 'confirmed' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="p-4">
                        {booking.status === 'confirmed' && (
                          <button 
                            onClick={() => cancelBooking(booking.id)}
                            className="text-stone-400 hover:text-red-600 transition-colors"
                            title="Cancel Booking"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="border-2 border-dashed border-stone-200 flex flex-col items-center justify-center p-10 bg-white hover:border-stone-400 transition-all cursor-pointer group">
              <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mb-4 group-hover:bg-gray-900 group-hover:text-white transition-all">
                <Plus size={20} />
              </div>
              <p className="text-xs font-montserrat tracking-widest text-stone-500 uppercase">Add New Resort</p>
            </div>
            
            {resorts.map((resort) => (
              <div key={resort.id} className="bg-white border border-stone-200 group">
                <div className="h-48 overflow-hidden relative">
                  <img src={resort.image} alt={resort.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Link to={`/resorts/${resort.slug}`} className="w-8 h-8 bg-white flex items-center justify-center text-gray-900 hover:bg-gray-900 hover:text-white transition-all shadow-sm">
                      <ExternalLink size={14} />
                    </Link>
                    <button 
                      onClick={() => deleteResort(resort.id)}
                      className="w-8 h-8 bg-white flex items-center justify-center text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">{resort.category}</p>
                  <h3 className="font-cormorant text-xl text-gray-900 mb-2 uppercase tracking-wide">{resort.name}</h3>
                  <div className="flex justify-between items-center pt-4 border-t border-stone-100">
                    <p className="text-xs font-montserrat text-stone-500">{resort.location}</p>
                    <p className="text-xs font-montserrat font-bold text-gray-900">${resort.pricePerNight}/night</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}