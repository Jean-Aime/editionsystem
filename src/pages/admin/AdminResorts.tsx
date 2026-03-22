"use client";

import React from 'react';
import DashboardLayout from './DashboardLayout';
import { resorts } from '../../data/resorts';
import { Edit2, Trash2, Plus, Search, Filter } from 'lucide-react';

const AdminResorts = () => {
  return (
    <DashboardLayout title="Resort Management">
      <div className="bg-white border border-stone-200 shadow-sm">
        {/* Toolbar */}
        <div className="p-6 border-b border-stone-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-[300px]">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input 
                type="text" 
                placeholder="Search resorts..." 
                className="w-full pl-10 pr-4 py-2 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-stone-200 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-50 transition-all">
              <Filter size={14} />
              Filter
            </button>
          </div>
          
          <button className="bg-stone-900 text-white px-6 py-2.5 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all">
            <Plus size={14} />
            Add Resort
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100">
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Resort</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Location</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Category</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Price</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {resorts.map((resort) => (
                <tr key={resort.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-stone-100 overflow-hidden">
                        <img src={resort.image} alt={resort.name} className="w-full h-full object-cover" />
                      </div>
                      <p className="text-xs font-montserrat font-bold text-gray-900">{resort.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-montserrat text-stone-600">{resort.location}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">{resort.category}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-montserrat font-bold text-gray-900">${resort.pricePerNight.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full bg-emerald-50 text-emerald-600">
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-stone-400 hover:text-blue-600 transition-colors" title="Edit">
                        <Edit2 size={14} />
                      </button>
                      <button className="p-2 text-stone-400 hover:text-red-600 transition-colors" title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-6 border-t border-stone-100 flex items-center justify-between">
          <p className="text-[10px] font-montserrat text-stone-400 uppercase tracking-widest">Showing 1 to {resorts.length} of {resorts.length} entries</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-stone-200 text-[10px] font-montserrat text-stone-400 uppercase disabled:opacity-50" disabled>Prev</button>
            <button className="px-3 py-1 bg-stone-900 text-white text-[10px] font-montserrat uppercase">1</button>
            <button className="px-3 py-1 border border-stone-200 text-[10px] font-montserrat text-stone-400 uppercase disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminResorts;