"use client";

import React from 'react';
import DashboardLayout from './DashboardLayout';
import { articles } from '../../data/resorts';
import { Edit2, Trash2, Plus, Search, Eye } from 'lucide-react';

const AdminJournal = () => {
  return (
    <DashboardLayout title="Journal Management">
      <div className="bg-white border border-stone-200 shadow-sm">
        {/* Toolbar */}
        <div className="p-6 border-b border-stone-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-[300px]">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full pl-10 pr-4 py-2 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors"
              />
            </div>
          </div>
          
          <button className="bg-stone-900 text-white px-6 py-2.5 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all">
            <Plus size={14} />
            New Article
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100">
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Article</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Category</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Read Time</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {articles.map((article) => (
                <tr key={article.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-8 bg-stone-100 overflow-hidden shrink-0">
                        <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                      </div>
                      <p className="text-xs font-montserrat font-bold text-gray-900 line-clamp-1">{article.title}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">{article.category}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-montserrat text-stone-600">{article.readTime}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full bg-emerald-50 text-emerald-600">
                      Published
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-stone-400 hover:text-gray-900 transition-colors" title="Preview">
                        <Eye size={14} />
                      </button>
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
      </div>
    </DashboardLayout>
  );
};

export default AdminJournal;