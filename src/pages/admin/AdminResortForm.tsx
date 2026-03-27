"use client";

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Save, X, Upload, MapPin, Globe, Image as ImageIcon } from 'lucide-react';
import { resortService, uploadService } from '../../services/api';

const AdminResortForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [error, setError] = useState('');
  const [uploadMode, setUploadMode] = useState<'url' | 'upload'>('upload');
  const [galleryMode, setGalleryMode] = useState<'url' | 'upload'>('upload');
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    location: '',
    country: '',
    region: 'INDIAN OCEAN',
    category: 'ISLAND ESCAPE',
    description: '',
    image: '',
    gallery: '',
    amenities: '',
    sustainabilityFocus: '',
    totalRooms: 0,
    isActive: true,
  });

  useEffect(() => {
    if (isEditing) {
      fetchResort();
    }
  }, [id]);

  useEffect(() => {
    // Parse gallery JSON when formData.gallery changes
    if (formData.gallery) {
      try {
        const parsed = JSON.parse(formData.gallery);
        if (Array.isArray(parsed)) {
          setGalleryImages(parsed);
        }
      } catch (e) {
        // Invalid JSON, ignore
      }
    } else {
      setGalleryImages([]);
    }
  }, [formData.gallery]);

  const fetchResort = async () => {
    try {
      setLoading(true);
      const response: any = await resortService.getAll();
      const resort = response.data.resorts.find((r: any) => r.id === id);
      if (resort) {
        setFormData({
          name: resort.name || '',
          slug: resort.slug || '',
          location: resort.location || '',
          country: resort.country || '',
          region: resort.region || 'INDIAN OCEAN',
          category: resort.category || 'ISLAND ESCAPE',
          description: resort.description || '',
          image: resort.image || '',
          gallery: resort.gallery || '',
          amenities: resort.amenities || '',
          sustainabilityFocus: resort.sustainabilityFocus || '',
          totalRooms: resort.rooms?.length || 0,
          isActive: resort.isActive ?? true,
        });
      }
    } catch (err: any) {
      setError('Failed to load resort: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleNameChange = (name: string) => {
    setFormData({
      ...formData,
      name,
      slug: isEditing ? formData.slug : generateSlug(name),
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setError('');
      const response = await uploadService.uploadImage(file);
      const imageUrl = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${response.data.url}`;
      setFormData({ ...formData, image: imageUrl });
    } catch (err: any) {
      setError('Failed to upload image: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    try {
      setUploadingGallery(true);
      setError('');
      
      const fileArray = Array.from(files);
      const response = await uploadService.uploadMultipleImages(fileArray);
      
      const uploadedUrls = response.data.images.map((img: any) => 
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${img.url}`
      );
      
      const newGallery = [...galleryImages, ...uploadedUrls];
      setGalleryImages(newGallery);
      setFormData({ ...formData, gallery: JSON.stringify(newGallery) });
    } catch (err: any) {
      setError('Failed to upload gallery images: ' + err.message);
    } finally {
      setUploadingGallery(false);
    }
  };

  const removeGalleryImage = (index: number) => {
    const newGallery = galleryImages.filter((_, i) => i !== index);
    setGalleryImages(newGallery);
    setFormData({ ...formData, gallery: JSON.stringify(newGallery) });
  };

  const addGalleryUrl = () => {
    const url = prompt('Enter image URL:');
    if (url && url.trim()) {
      const newGallery = [...galleryImages, url.trim()];
      setGalleryImages(newGallery);
      setFormData({ ...formData, gallery: JSON.stringify(newGallery) });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const resortData = {
        ...formData,
        slug: formData.slug || generateSlug(formData.name),
      };

      console.log('Submitting resort data:', { isEditing, id, resortData });

      if (isEditing) {
        const response = await resortService.update(id!, resortData);
        console.log('Update response:', response);
        alert('Resort updated successfully!');
      } else {
        const response = await resortService.create(resortData);
        console.log('Create response:', response);
        alert('Resort created successfully!');
      }

      // Force reload by navigating with state
      navigate('/admin/resorts', { replace: true, state: { refresh: true } });
    } catch (err: any) {
      console.error('Error saving resort:', err);
      setError(err.response?.data?.message || err.message || 'Failed to save resort');
      setLoading(false);
    }
  };

  if (loading && isEditing) {
    return (
      <DashboardLayout title="Loading...">
        <div className="flex items-center justify-center h-64">
          <p className="text-sm font-montserrat text-stone-400">Loading resort...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={isEditing ? `Edit: ${formData.name}` : 'Add New Resort'}>
      {error && (
        <div className="bg-red-50 border border-red-200 p-4 mb-6 rounded">
          <p className="text-sm font-montserrat text-red-600">{error}</p>
        </div>
      )}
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
            disabled={loading}
            className="bg-stone-900 text-white px-8 py-3 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save size={14} />
            {loading ? 'Saving...' : (isEditing ? 'Update Resort' : 'Publish Resort')}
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
                    onChange={(e) => handleNameChange(e.target.value)}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. Mpho Editions Reethi Rah"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Slug (URL)</label>
                  <input 
                    type="text" 
                    value={formData.slug}
                    onChange={(e) => setFormData({...formData, slug: e.target.value})}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. reethi-rah-maldives"
                    required
                  />
                  <p className="text-[9px] font-montserrat text-stone-400 mt-1">Auto-generated from name, but you can customize it</p>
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
                      required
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
                      required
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
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">Additional Details</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-3">Gallery Images</label>
                  
                  {/* Gallery Mode Toggle */}
                  <div className="flex items-center gap-2 mb-4">
                    <button
                      type="button"
                      onClick={() => setGalleryMode('upload')}
                      className={`px-3 py-1.5 text-[9px] font-montserrat tracking-widest uppercase transition-all ${
                        galleryMode === 'upload'
                          ? 'bg-stone-900 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      <Upload size={10} className="inline mr-1" />
                      Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => setGalleryMode('url')}
                      className={`px-3 py-1.5 text-[9px] font-montserrat tracking-widest uppercase transition-all ${
                        galleryMode === 'url'
                          ? 'bg-stone-900 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      <ImageIcon size={10} className="inline mr-1" />
                      URL
                    </button>
                  </div>

                  {galleryMode === 'upload' ? (
                    <div className="border-2 border-dashed border-stone-300 rounded p-4 text-center hover:border-stone-400 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleGalleryUpload}
                        className="hidden"
                        id="gallery-upload"
                        disabled={uploadingGallery}
                      />
                      <label
                        htmlFor="gallery-upload"
                        className="cursor-pointer flex flex-col items-center"
                      >
                        <Upload size={24} className="text-stone-400 mb-2" />
                        <p className="text-[10px] font-montserrat text-stone-600 mb-1">
                          {uploadingGallery ? 'Uploading...' : 'Upload Gallery Images'}
                        </p>
                        <p className="text-[9px] font-montserrat text-stone-400">
                          Select multiple images
                        </p>
                      </label>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={addGalleryUrl}
                      className="w-full border border-stone-300 rounded p-3 text-[10px] font-montserrat text-stone-600 hover:bg-stone-50 transition-colors"
                    >
                      + Add Image URL
                    </button>
                  )}

                  {/* Gallery Preview Grid */}
                  {galleryImages.length > 0 && (
                    <div className="mt-4">
                      <p className="text-[9px] font-montserrat text-stone-400 uppercase mb-2">
                        {galleryImages.length} Image{galleryImages.length !== 1 ? 's' : ''}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {galleryImages.map((url, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={url}
                              alt={`Gallery ${index + 1}`}
                              className="w-full h-24 object-cover rounded border border-stone-200"
                            />
                            <button
                              type="button"
                              onClick={() => removeGalleryImage(index)}
                              className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                              title="Remove"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Amenities</label>
                  <textarea 
                    rows={3}
                    value={formData.amenities}
                    onChange={(e) => setFormData({...formData, amenities: e.target.value})}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 resize-none"
                    placeholder='["Spa", "Pool", "Restaurant", "Gym", "Beach Access"]'
                  />
                  <p className="text-[9px] font-montserrat text-stone-400 mt-1">JSON array format</p>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Sustainability Focus</label>
                  <textarea 
                    rows={3}
                    value={formData.sustainabilityFocus}
                    onChange={(e) => setFormData({...formData, sustainabilityFocus: e.target.value})}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 resize-none"
                    placeholder="Describe sustainability initiatives..."
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Total Rooms/Suites</label>
                  <input 
                    type="number" 
                    min="0"
                    value={formData.totalRooms}
                    onChange={(e) => setFormData({...formData, totalRooms: parseInt(e.target.value) || 0})}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. 45"
                  />
                  <p className="text-[9px] font-montserrat text-stone-400 mt-1">Total number of accommodations</p>
                </div>
                <div>
                  <label className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      checked={formData.isActive}
                      onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                      className="w-4 h-4"
                    />
                    <span className="text-[10px] font-montserrat tracking-widest text-stone-600 uppercase">Active (Visible on website)</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">Media</h3>
              
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-3">Featured Image</label>
                
                {/* Toggle between Upload and URL */}
                <div className="flex items-center gap-2 mb-4">
                  <button
                    type="button"
                    onClick={() => setUploadMode('upload')}
                    className={`px-4 py-2 text-[10px] font-montserrat tracking-widest uppercase transition-all ${
                      uploadMode === 'upload'
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    <Upload size={12} className="inline mr-2" />
                    Upload
                  </button>
                  <button
                    type="button"
                    onClick={() => setUploadMode('url')}
                    className={`px-4 py-2 text-[10px] font-montserrat tracking-widest uppercase transition-all ${
                      uploadMode === 'url'
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    <ImageIcon size={12} className="inline mr-2" />
                    URL
                  </button>
                </div>

                {uploadMode === 'upload' ? (
                  <div>
                    <div className="border-2 border-dashed border-stone-300 rounded-lg p-6 text-center hover:border-stone-400 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                        disabled={uploading}
                      />
                      <label
                        htmlFor="image-upload"
                        className="cursor-pointer flex flex-col items-center"
                      >
                        <Upload size={32} className="text-stone-400 mb-3" />
                        <p className="text-xs font-montserrat text-stone-600 mb-1">
                          {uploading ? 'Uploading...' : 'Click to upload image'}
                        </p>
                        <p className="text-[10px] font-montserrat text-stone-400">
                          PNG, JPG, GIF, WEBP up to 5MB
                        </p>
                      </label>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <Upload size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                )}

                {formData.image && (
                  <div className="mt-4">
                    <p className="text-[10px] font-montserrat text-stone-400 uppercase mb-2">Preview</p>
                    <div className="aspect-video w-full overflow-hidden border border-stone-100 rounded">
                      <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                    <p className="text-[9px] font-montserrat text-stone-400 mt-2 break-all">
                      {formData.image}
                    </p>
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