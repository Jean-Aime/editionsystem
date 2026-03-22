"use client";

import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Save, X, Upload, MapPin, Globe, Tag, DollarSign, Home } from 'lucide-react';
import { resorts } from '../../data/resorts';

const AdminResortForm = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isEditing = !!slug;
  const resort = isEditing ? resorts.find(r => r.slug === slug) : null;

  const [formData, setFormData] = useState({
    name: resort?.name || '',
    location: resort?.location || '',
    country: resort?.country || '',
    region: resort?.region || 'INDIAN OCEAN',
    category: resort?.category || 'ISLAND ESCAPE',
    description: resort?.description || '',
    image: resort?.image || '',
    pricePerNight: resort?.pricePerNight || 0,
    availableRooms: resort?.availableRooms || 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would call your local backend API
    console.log('Saving resort:', formData);
    navigate('/admin/resorts');
  };

  return (
    <DashboardLayout title={isEditing ? `Edit: ${resort?.name}` : 'Add New Resort'}>
      <form onSubmit={handleSubmit} className="max-w-5xl space-y-8">
        {/* Header Actions */}
        <div className="flex items-center justify-between bg-white p-6 border border-stone-200 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              type="button"
              onClick={() => navigate('/admin/resorts')}
              className="p-2 text-stone-400 hover:text-gray-900 transition-colors"
            >
              <X size={20} />
            </button>
            <p className="text-xs font-montserrat text-stone-500 uppercase tracking-widest">
              {isEditing ? 'Modify existing resort details' : 'Create a new destination entry'}
            </p>
          </div>
          <button 
            type="submit"
            className="bg-stone-900 text-white px-8 py-3 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all"
          >
            <Save size={14} />
            {isEditing ? 'Update Resort' : 'Publish Resort'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">General Information</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Resort Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. Mpho Editions Reethi Rah"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Description</label>
                  <textarea 
                    rows={6}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 resize-none"
                    placeholder="Describe the extraordinary experience..."
                    required
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">Location & Classification</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Specific Location</label>
                  <div className="relative">
                    <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input 
                      type="text" 
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                      placeholder="e.g. North Malé Atoll"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Country</label>
                  <div className="relative">
                    <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input 
                      type="text" 
                      value={formData.country}
                      onChange={(e) => setFormData({...formData, country: e.target.value})}
                      className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                      placeholder="e.g. Maldives"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Region</label>
                  <select 
                    value={formData.region}
                    onChange={(e) => setFormData({...formData, region: e.target.value})}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 bg-white"
                  >
                    {['AFRICA', 'ASIA', 'CARIBBEAN', 'INDIAN OCEAN', 'MIDDLE EAST', 'EUROPE', 'AMERICAS'].map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Category</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 bg-white"
                  >
                    {['ISLAND ESCAPE', 'BEACHFRONT RESORT', 'WILDERNESS RETREAT', 'URBAN OASIS', 'COASTAL HIDEAWAY'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">Pricing & Inventory</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Price per Night (USD)</label>
                  <div className="relative">
                    <DollarSign size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input 
                      type="number" 
                      value={formData.pricePerNight}
                      onChange={(e) => setFormData({...formData, pricePerNight: parseInt(e.target.value)})}
                      className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Available Rooms</label>
                  <div className="relative">
                    <Home size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input 
                      type="number" 
                      value={formData.availableRooms}
                      onChange={(e) => setFormData({...formData, availableRooms: parseInt(e.target.value)})}
                      className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">Media</h3>
              
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Featured Image URL</label>
                <div className="relative mb-4">
                  <Upload size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input 
                    type="text" 
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
                {formData.image && (
                  <div className="aspect-video w-full overflow-hidden border border-stone-100">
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

export default AdminResortForm;