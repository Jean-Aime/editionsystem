"use client";

import React from 'react';
import DashboardLayout from './DashboardLayout';
import { Search, Filter, Download, Eye, CheckCircle, XCircle, Clock } from 'lucide-react';

const bookings = [
  { id: 'BK-1001', guest: 'Alexander Wright', resort: 'Reethi Rah', checkIn: '2026-03-12', checkOut: '2026-03-18', status: 'Confirmed', amount: '$14,700' },
  { id: 'BK-1002', guest: 'Elena Rodriguez', resort: 'Palmilla', checkIn: '2026-04-05', checkOut: '2026-04-12', status: 'Pending', amount: '$12,950' },
  { id: 'BK-1003', guest: 'Marcus Chen', resort: 'The Palm', checkIn: '2026-03-20', checkOut: '2026-03-25', status: 'Confirmed', amount: '$4,750' },
  { id: 'BK-1004', guest: 'Sarah Jenkins', resort: 'Cape Town', checkIn: '2026-05-01', checkOut: '2026-05-07', status: 'Cancelled', amount: '$7,200' },
  { id: 'BK-1005', guest: 'David Miller', resort: 'Wolgan Valley', checkIn: '2026-06-10', checkOut: '2026-06-15', status: 'Confirmed', amount: '$10,500' },
  { id: 'BK-1006', guest: 'Sophia Loren', resort: 'Portonovi', checkIn: '2026-07-22', checkOut: '2026-07-29', status: 'Pending', amount: '$7,700' },
];

const AdminBookings = () => {
  return (
    <DashboardLayout title="Booking Management">
      <div className="bg-white border border-stone-200 shadow-sm">
        {/* Toolbar */}
        <div className="p-6 border-b border-stone-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-[300px]">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input 
                type="text" 
                placeholder="Search by guest or ID..." 
                className="w-full pl-10 pr-4 py-2 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-stone-200 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-50 transition-all">
              <Filter size={14} />
              Filter
            </button>
          </div>
          
          <button className="flex items-center gap-2 px-6 py-2.5 border border-stone-200 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-50 transition-all">
            <Download size={14} />
            Export CSV
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100">
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Booking ID</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Guest</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Resort</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Dates</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Amount</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-xs font-montserrat font-bold text-gray-900">{booking.id}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-montserrat text-gray-900">{booking.guest}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-montserrat text-stone-600">{booking.resort}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-[10px] font-montserrat text-stone-500 uppercase tracking-wider">
                      {booking.checkIn} — {booking.checkOut}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-montserrat font-bold text-gray-900">{booking.amount}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {booking.status === 'Confirmed' && <CheckCircle size={12} className="text-emerald-500" />}
                      {booking.status === 'Pending' && <Clock size={12} className="text-amber-500" />}
                      {booking.status === 'Cancelled' && <XCircle size={12} className="text-red-500" />}
                      <span className={`text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full ${
                        booking.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' :
                        booking.status === 'Pending' ? 'bg-amber-50 text-amber-600' :
                        'bg-red-50 text-red-600'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-stone-400 hover:text-gray-900 transition-colors" title="View Details">
                      <Eye size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-6 border-t border-stone-100 flex items-center justify-between">
          <p className="text-[10px] font-montserrat text-stone-400 uppercase tracking-widest">Showing 1 to {bookings.length} of 124 entries</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-stone-200 text-[10px] font-montserrat text-stone-400 uppercase">Prev</button>
            <button className="px-3 py-1 bg-stone-900 text-white text-[10px] font-montserrat uppercase">1</button>
            <button className="px-3 py-1 border border-stone-200 text-[10px] font-montserrat text-stone-900 uppercase">2</button>
            <button className="px-3 py-1 border border-stone-200 text-[10px] font-montserrat text-stone-900 uppercase">3</button>
            <button className="px-3 py-1 border border-stone-200 text-[10px] font-montserrat text-stone-900 uppercase">Next</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminBookings;