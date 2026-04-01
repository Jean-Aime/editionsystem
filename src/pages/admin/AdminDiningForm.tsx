import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Upload, X } from 'lucide-react';
import DashboardLayout from './DashboardLayout';

interface Resort {
  id: string;
  name: string;
  slug: string;
}

export default function AdminDiningForm() {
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
    description: '',
    image: '',
    cuisine: '',
    openingHours: '',
    isActive: true,
  });

  useEffect(() => {
    fetchResorts();
    if (isEdit) {
      fetchDining();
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

  const fetchDining = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/dining/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) throw new Error('Failed to fetch dining');
      
      const data = await response.json();
      setFormData({
        resortId: data.resortId,
        name: data.name,
        type: data.type,
        description: data.description,
        image: data.image,
        cuisine: data.cuisine || '',
        openingHours: data.openingHours || '',
        isActive: data.isActive,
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
        ? `${import.meta.env.VITE_API_URL}/api/dining/${id}`
        : `${import.meta.env.VITE_API_URL}/api/dining`;
      
      const response = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to save dining');

      navigate('/admin/dining');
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
    <DashboardLayout title={isEdit ? 'Edit Dining Option' : 'Create Dining Option'}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin/dining')}
            className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors mb-6"
          >
            <ArrowLeft size={18} />
            <span className="font-montserrat text-xs tracking-widest uppercase">Back to Dining</span>
          </button>
          
          <h1 className="font-cormorant text-4xl text-stone-900 mb-2">
            {isEdit ? 'Edit Dining Option' : 'Create New Dining Option'}
          </h1>
          <p className="font-montserrat text-sm text-stone-600">
            {isEdit ? 'Update dining information' : 'Add a new dining experience to your resort'}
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
                  Dining Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g., The Nest"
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
                  placeholder="e.g., Restaurant, Bar, Café"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Cuisine
                </label>
                <input
                  type="text"
                  name="cuisine"
                  value={formData.cuisine}
                  onChange={handleChange}
                  placeholder="e.g., Contemporary African, International"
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
                placeholder="Describe the dining experience, ambiance, and unique features..."
                className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors resize-none"
              />
            </div>

            <div className="mt-6">
              <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                Opening Hours
              </label>
              <textarea
                name="openingHours"
                value={formData.openingHours}
                onChange={handleChange}
                rows={3}
                placeholder="e.g., Breakfast: 7:00 AM - 10:30 AM&#10;Lunch: 12:00 PM - 3:00 PM&#10;Dinner: 6:30 PM - 10:00 PM"
                className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors resize-none"
              />
            </div>
          </div>

          {/* Image */}
          <div className="bg-white border border-stone-200 p-8">
            <h2 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6 pb-4 border-b border-stone-200">
              Featured Image
            </h2>
            
            <div>
              <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                Image URL *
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
          </div>

          {/* Status */}
          <div className="bg-white border border-stone-200 p-8">
            <h2 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6 pb-4 border-b border-stone-200">
              Status
            </h2>
            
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

          {/* Actions */}
          <div className="flex items-center justify-end gap-4 pt-6 border-t border-stone-200">
            <button
              type="button"
              onClick={() => navigate('/admin/dining')}
              className="px-8 py-3 border border-stone-300 font-montserrat text-xs tracking-widest uppercase text-stone-700 hover:bg-stone-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-stone-900 font-montserrat text-xs tracking-widest uppercase text-white hover:bg-stone-800 transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : isEdit ? 'Update Dining' : 'Create Dining'}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
