"use client";

import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Save, X, Upload, Tag, Clock, FileText, Image as ImageIcon } from 'lucide-react';
import { articles } from '../../data/resorts';

const AdminJournalForm = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isEditing = !!slug;
  const article = isEditing ? articles.find(a => a.slug.includes(slug)) : null;

  const [formData, setFormData] = useState({
    title: article?.title || '',
    category: article?.category || 'TRAVEL',
    description: article?.description || '',
    image: article?.image || '',
    readTime: article?.readTime || '5 MIN READ',
    content: '', // Placeholder for rich text content
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Saving article:', formData);
    navigate('/admin/journal');
  };

  return (
    <DashboardLayout title={isEditing ? `Edit Article` : 'New Journal Entry'}>
      <form onSubmit={handleSubmit} className="max-w-5xl space-y-8">
        {/* Header Actions */}
        <div className="flex items-center justify-between bg-white p-6 border border-stone-200 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              type="button"
              onClick={() => navigate('/admin/journal')}
              className="p-2 text-stone-400 hover:text-gray-900 transition-colors"
            >
              <X size={20} />
            </button>
            <p className="text-xs font-montserrat text-stone-500 uppercase tracking-widest">
              {isEditing ? 'Refine your editorial content' : 'Draft a new story for the world'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              type="button"
              className="border border-stone-200 text-gray-900 px-6 py-3 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-50 transition-all"
            >
              Save Draft
            </button>
            <button 
              type="submit"
              className="bg-stone-900 text-white px-8 py-3 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all"
            >
              <Save size={14} />
              {isEditing ? 'Update Article' : 'Publish Article'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">Editorial Content</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Article Title</label>
                  <input 
                    type="text" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full border border-stone-200 px-4 py-3 text-sm font-cormorant text-gray-900 outline-none focus:border-stone-900 text-xl"
                    placeholder="Enter a compelling title..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Short Description / Excerpt</label>
                  <textarea 
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 resize-none"
                    placeholder="A brief summary for the journal feed..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Article Body</label>
                  <div className="border border-stone-200 min-h-[400px] p-4">
                    <textarea 
                      className="w-full h-full min-h-[380px] outline-none text-sm font-montserrat text-stone-600 leading-relaxed resize-none"
                      placeholder="Begin your story here..."
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Settings */}
          <div className="space-y-8">
            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">Metadata</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Category</label>
                  <div className="relative">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 bg-white appearance-none"
                    >
                      {['WELLNESS', 'TRAVEL', 'CULTURE', 'ADVENTURE', 'FOOD & DRINK'].map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Estimated Read Time</label>
                  <div className="relative">
                    <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input 
                      type="text" 
                      value={formData.readTime}
                      onChange={(e) => setFormData({...formData, readTime: e.target.value})}
                      className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                      placeholder="e.g. 6 MIN READ"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">Cover Image</h3>
              
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Image URL</label>
                <div className="relative mb-4">
                  <ImageIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input 
                    type="text" 
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
                {formData.image && (
                  <div className="aspect-[4/3] w-full overflow-hidden border border-stone-100">
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
};

export default AdminJournalForm;