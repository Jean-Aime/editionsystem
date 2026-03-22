"use client";

import React from 'react';
import DashboardLayout from './DashboardLayout';
import { experiences } from '../../data/resorts';
import { Edit2, Trash2, Plus, Search, Move } from 'lucide-react';

const AdminExperiences = () => {
  return (
    <DashboardLayout title="Experience Curation">
      <div className="bg-white border border-stone-200 shadow-sm">
        {/* Toolbar */}
        <div className="p-6 border-b border-stone-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-[300px]">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input 
                type="text" 
                placeholder="Search experiences..." 
                className="w-full pl-10 pr-4 py-2 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors"
              />
            </div>
          </div>
          
          <button className="bg-stone-900 text-white px-6 py-2.5 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all">
            <Plus size={14} />
            Add Experience
          </button>
        </div>

        {/* Grid of Experience Cards for easier reordering visualization */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp) => (
            <div key={exp.id} className="group border border-stone-100 bg-stone-50/50 hover:bg-white hover:shadow-md transition-all">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 bg-white text-stone-400 hover:text-blue-600 shadow-sm"><Edit2 size={14} /></button>
                  <button className="p-2 bg-white text-stone-400 hover:text-red-600 shadow-sm"><Trash2 size={14} /></button>
                </div>
                <div className="absolute top-3 left-3 p-2 bg-white/80 text-stone-600 cursor-move">
                  <Move size={14} />
                </div>
              </div>
              <div className="p-5">
                <h4 className="font-cormorant text-lg tracking-widest uppercase text-gray-900 mb-2">{exp.title}</h4>
                <p className="text-[10px] font-montserrat text-stone-500 leading-relaxed line-clamp-2">{exp.description}</p>
              </div>
            </div>
          ))}
          
          {/* Add New Placeholder */}
          <button className="border-2 border-dashed border-stone-200 flex flex-col items-center justify-center gap-3 min-h-[300px] hover:border-stone-400 hover:bg-stone-50 transition-all group">
            <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 group-hover:bg-stone-200 group-hover:text-stone-600 transition-colors">
              <Plus size={24} />
            </div>
            <span className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase font-bold">Add New Experience</span>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminExperiences;