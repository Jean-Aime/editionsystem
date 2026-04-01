import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DashboardLayout from './DashboardLayout';

interface Resort {
  id: string;
  name: string;
  slug: string;
}

export default function AdminAccommodationForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [resorts, setResorts] = useState<Resort[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    resortId: '',
    name: '',
    type: '',
    category: '',
    description: '',
    image: '',
    gallery: '',
    size: '',
    maxOccupancy: '',
    bedConfiguration: '',
    amenities: '',
    features: '',
    viewType: '',
    isActive: true,
    sortOrder: 0,
  });

  useEffect(() => {
    fetchResorts();
    if (isEdit) {
      fetchAccommodation();
    }
  }, [id]);

  const fetchResorts = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/resorts`);
      if (!response.ok) throw new Error('Failed to fetch resorts');
      const data = await response.json();
      setResorts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching resorts:', err);
      setResorts([]);
    }
  };

  const fetchAccommodation = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/accommodations/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) throw new Error('Failed to fetch accommodation');
      
      const data = await response.json();
      setFormData({
        resortId: data.resortId,
        name: data.name,
        type: data.type,
        category: data.category,
        description: data.description,
        image: data.image,
        gallery: data.gallery || '',
        size: data.size || '',
        maxOccupancy: data.maxOccupancy || '',
        bedConfiguration: data.bedConfiguration || '',
        amenities: data.amenities || '',
        features: data.features || '',
        viewType: data.viewType || '',
        isActive: data.isActive,
        sortOrder: data.sortOrder || 0,
      });
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const url = isEdit 
        ? `${import.meta.env.VITE_API_URL}/api/accommodations/${id}`
        : `${import.meta.env.VITE_API_URL}/api/accommodations`;
      
      const response = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          maxOccupancy: formData.maxOccupancy ? parseInt(formData.maxOccupancy as string) : null,
          sortOrder: parseInt(formData.sortOrder as any) || 0,
        }),
      });

      if (!response.ok) throw new Error('Failed to save accommodation');

      navigate('/admin/accommodations');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <DashboardLayout title={isEdit ? 'Edit Accommodation' : 'Create Accommodation'}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin/accommodations')}
            className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors mb-6"
          >
            <ArrowLeft size={18} />
            <span className="font-montserrat text-xs tracking-widest uppercase">Back to Accommodations</span>
          </button>
          
          <h1 className="font-cormorant text-4xl text-stone-900 mb-2">
            {isEdit ? 'Edit Accommodation' : 'Create New Accommodation'}
          </h1>
          <p className="font-montserrat text-sm text-stone-600">
            {isEdit ? 'Update accommodation details' : 'Add a new accommodation type to your resort'}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded mb-6 font-montserrat text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <div className="bg-white border border-stone-200 p-8">
            <h2 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6 pb-4 border-b border-stone-200">
              Basic Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Resort *
                </label>
                <select
                  name="resortId"
                  value={formData.resortId}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                >
                  <option value="">Select Resort</option>
                  {resorts.map(resort => (
                    <option key={resort.id} value={resort.id}>
                      {resort.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Accommodation Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Luxury Suite"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Type *
                </label>
                <input
                  type="text"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Suite, Villa, Room"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Category *
                </label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Deluxe, Premium, Standard"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Size
                </label>
                <input
                  type="text"
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  placeholder="e.g., 45 sqm"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Max Occupancy
                </label>
                <input
                  type="number"
                  name="maxOccupancy"
                  value={formData.maxOccupancy}
                  onChange={handleChange}
                  placeholder="e.g., 2"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Bed Configuration
                </label>
                <input
                  type="text"
                  name="bedConfiguration"
                  value={formData.bedConfiguration}
                  onChange={handleChange}
                  placeholder="e.g., 1 King Bed"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  View Type
                </label>
                <input
                  type="text"
                  name="viewType"
                  value={formData.viewType}
                  onChange={handleChange}
                  placeholder="e.g., Ocean View, Garden View"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={6}
                placeholder="Describe the accommodation, its unique features, and what makes it special..."
                className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors resize-none"
              />
            </div>
          </div>

          {/* Features & Amenities */}
          <div className="bg-white border border-stone-200 p-8">
            <h2 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6 pb-4 border-b border-stone-200">
              Features & Amenities
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Amenities
                </label>
                <textarea
                  name="amenities"
                  value={formData.amenities}
                  onChange={handleChange}
                  rows={4}
                  placeholder="List amenities (one per line or comma-separated)&#10;e.g., WiFi, Air Conditioning, Mini Bar, Safe"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Special Features
                </label>
                <textarea
                  name="features"
                  value={formData.features}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Highlight special features&#10;e.g., Private Plunge Pool, Outdoor Shower, Fireplace"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="bg-white border border-stone-200 p-8">
            <h2 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6 pb-4 border-b border-stone-200">
              Images
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Featured Image URL *
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
                {formData.image && (
                  <div className="mt-4 aspect-video overflow-hidden border border-stone-200">
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Gallery URLs
                </label>
                <textarea
                  name="gallery"
                  value={formData.gallery}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Additional image URLs (one per line or comma-separated)"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white border border-stone-200 p-8">
            <h2 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6 pb-4 border-b border-stone-200">
              Settings
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Sort Order
                </label>
                <input
                  type="number"
                  name="sortOrder"
                  value={formData.sortOrder}
                  onChange={handleChange}
                  placeholder="0"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
                <p className="mt-2 font-montserrat text-xs text-stone-500">
                  Lower numbers appear first
                </p>
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="w-5 h-5 border-stone-300 text-stone-900 focus:ring-stone-900"
                />
                <span className="font-montserrat text-sm text-stone-700">
                  Active (visible to guests)
                </span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4 pt-6 border-t border-stone-200">
            <button
              type="button"
              onClick={() => navigate('/admin/accommodations')}
              className="px-8 py-3 border border-stone-300 font-montserrat text-xs tracking-widest uppercase text-stone-700 hover:bg-stone-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-stone-900 font-montserrat text-xs tracking-widest uppercase text-white hover:bg-stone-800 transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : isEdit ? 'Update Accommodation' : 'Create Accommodation'}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
