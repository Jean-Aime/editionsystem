"use client";

import React from 'react';
import DashboardLayout from './DashboardLayout';
import { TrendingUp, Users, Palmtree, DollarSign } from 'lucide-react';

const stats = [
  { label: 'Total Revenue', value: '$124,500', icon: DollarSign, trend: '+12.5%', color: 'text-emerald-600' },
  { label: 'Active Bookings', value: '48', icon: TrendingUp, trend: '+5.2%', color: 'text-blue-600' },
  { label: 'Total Guests', value: '1,240', icon: Users, trend: '+8.1%', color: 'text-stone-600' },
  { label: 'Resorts', value: '16', icon: Palmtree, trend: '0%', color: 'text-amber-600' },
];

const AdminOverview = () => {
  return (
    <DashboardLayout title="Dashboard Overview">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 border border-stone-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 bg-stone-50 rounded-sm ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <span className="text-[10px] font-montserrat font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                {stat.trend}
              </span>
            </div>
            <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">{stat.label}</p>
            <p className="font-cormorant text-3xl text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Bookings */}
        <div className="lg:col-span-2 bg-white border border-stone-200 shadow-sm">
          <div className="p-6 border-b border-stone-100 flex items-center justify-between">
            <h3 className="font-cormorant text-xl tracking-wide uppercase">Recent Bookings</h3>
            <button className="text-[10px] font-montserrat tracking-widest text-stone-400 hover:text-gray-900 transition-colors uppercase">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-100">
                  <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Guest</th>
                  <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Resort</th>
                  <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Dates</th>
                  <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {[
                  { guest: 'Alexander Wright', resort: 'Reethi Rah', dates: 'Mar 12 - Mar 18', status: 'Confirmed' },
                  { guest: 'Elena Rodriguez', resort: 'Palmilla', dates: 'Apr 05 - Apr 12', status: 'Pending' },
                  { guest: 'Marcus Chen', resort: 'The Palm', dates: 'Mar 20 - Mar 25', status: 'Confirmed' },
                  { guest: 'Sarah Jenkins', resort: 'Cape Town', dates: 'May 01 - May 07', status: 'Cancelled' },
                ].map((booking, i) => (
                  <tr key={i} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat font-bold text-gray-900">{booking.guest}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat text-stone-600">{booking.resort}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat text-stone-500">{booking.dates}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full ${
                        booking.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' :
                        booking.status === 'Pending' ? 'bg-amber-50 text-amber-600' :
                        'bg-red-50 text-red-600'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white border border-stone-200 shadow-sm p-6">
          <h3 className="font-cormorant text-xl tracking-wide uppercase mb-6">Quick Actions</h3>
          <div className="space-y-4">
            <button className="w-full bg-stone-900 text-white py-4 text-[10px] font-montserrat tracking-[0.2em] uppercase hover:bg-stone-800 transition-all">
              Add New Resort
            </button>
            <button className="w-full border border-stone-200 text-gray-900 py-4 text-[10px] font-montserrat tracking-[0.2em] uppercase hover:bg-stone-50 transition-all">
              Create Journal Entry
            </button>
            <button className="w-full border border-stone-200 text-gray-900 py-4 text-[10px] font-montserrat tracking-[0.2em] uppercase hover:bg-stone-50 transition-all">
              Generate Report
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminOverview;