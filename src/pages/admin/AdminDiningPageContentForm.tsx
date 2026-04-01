import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Upload, X } from 'lucide-react';
import DashboardLayout from './DashboardLayout';

interface Resort {
  id: string;
  name: string;
  slug: string;
}

export default function AdminDiningPageContentForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [resorts, setResorts] = useState<Resort[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    resortId: '',
    sectionType: '',
    title: '',
    subtitle: '',
    description: '',
    image: '',
    gallery: '',
    tags: '',
    sortOrder: 0,
    isActive: true,
    metadata: '',
  });

  useEffect(() => {
    fetchResorts();
    if (isEdit) {
      fetchContent();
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

  const fetchContent = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/dining-page-content/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) throw new Error('Failed to fetch content');
      
      const data = await response.json();
      setFormData({
        resortId: data.resortId || '',
        sectionType: data.sectionType,
        title: data.title || '',
        subtitle: data.subtitle || '',
        description: data.description || '',
        image: data.image || '',
        gallery: data.gallery || '',
        tags: data.tags || '',
        sortOrder: data.sortOrder,
        isActive: data.isActive,
        metadata: data.metadata || '',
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
        ? `${import.meta.env.VITE_API_URL}/api/dining-page-content/${id}`
        : `${import.meta.env.VITE_API_URL}/api/dining-page-content`;
      
      const response = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          resortId: formData.resortId || null,
          sortOrder: parseInt(formData.sortOrder.toString()) || 0,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save content');
      }

      navigate('/admin/dining-page-content');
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

  const sectionTypes = [
    { value: 'hero', label: 'Hero Section' },
    { value: 'intro', label: 'Introduction' },
    { value: 'feature', label: 'Feature Section' },
    { value: 'restaurant', label: 'Restaurant/Venue' },
    { value: 'experience', label: 'Dining Experience' },
    { value: 'gallery', label: 'Gallery' },
    { value: 'highlight', label: 'Highlight' },
    { value: 'chef_garden', label: "Chef's Garden" },
    { value: 'private_dining', label: 'Private Dining' },
    { value: 'wine_bar', label: 'Wine Bar' },
    { value: 'lounge', label: 'Lounge' },
    { value: 'custom', label: 'Custom Section' },
  ];

  return (
    <DashboardLayout title={isEdit ? 'Edit Content Section' : 'Add Content Section'}>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/admin/dining-page-content')}
          className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 mb-8 font-montserrat text-xs tracking-widest uppercase"
        >
          <ArrowLeft size={16} />
          Back to Content
        </button>

        <div className="bg-white border border-stone-200 p-8">
          <h1 className="font-cormorant text-4xl text-stone-900 mb-2">
            {isEdit ? 'Edit Content Section' : 'Add New Content Section'}
          </h1>
          <p className="font-montserrat text-sm text-stone-600 mb-8">
            Create and manage content sections for the dining page
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <div className="space-y-6">
              <h3 className="font-montserrat text-xs tracking-widest text-stone-900 uppercase pb-3 border-b border-stone-200">
                Basic Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                    Section Type *
                  </label>
                  <select
                    name="sectionType"
                    value={formData.sectionType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  >
                    <option value="">Select Section Type</option>
                    {sectionTypes.map(type => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                    Resort (Optional)
                  </label>
                  <select
                    name="resortId"
                    value={formData.resortId}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  >
                    <option value="">Global (All Resorts)</option>
                    {resorts.map(resort => (
                      <option key={resort.id} value={resort.id}>
                        {resort.name}
                      </option>
                    ))}
                  </select>
                  <p className="mt-2 font-montserrat text-xs text-stone-500">
                    Leave empty for global content visible on all resort pages
                  </p>
                </div>
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g., The Nest Restaurant"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Subtitle
                </label>
                <input
                  type="text"
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleChange}
                  placeholder="e.g., Wine Bar • Intimate Setting"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Enter the full description for this section..."
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors resize-none"
                />
              </div>
            </div>

            {/* Media */}
            <div className="space-y-6">
              <h3 className="font-montserrat text-xs tracking-widest text-stone-900 uppercase pb-3 border-b border-stone-200">
                Media
              </h3>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Main Image URL
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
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
                  Gallery Images (Comma-separated URLs)
                </label>
                <textarea
                  name="gallery"
                  value={formData.gallery}
                  onChange={handleChange}
                  rows={3}
                  placeholder="https://image1.jpg, https://image2.jpg, https://image3.jpg"
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors resize-none"
                />
                <p className="mt-2 font-montserrat text-xs text-stone-500">
                  Separate multiple image URLs with commas
                </p>
              </div>
            </div>

            {/* Additional Settings */}
            <div className="space-y-6">
              <h3 className="font-montserrat text-xs tracking-widest text-stone-900 uppercase pb-3 border-b border-stone-200">
                Additional Settings
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                    Tags (Comma-separated)
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="fine dining, wine bar, romantic"
                    className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    name="sortOrder"
                    value={formData.sortOrder}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  />
                  <p className="mt-2 font-montserrat text-xs text-stone-500">
                    Lower numbers appear first
                  </p>
                </div>
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                  Metadata (JSON format - optional)
                </label>
                <textarea
                  name="metadata"
                  value={formData.metadata}
                  onChange={handleChange}
                  rows={4}
                  placeholder='{"layout": "left", "theme": "dark"}'
                  className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors resize-none font-mono"
                />
                <p className="mt-2 font-montserrat text-xs text-stone-500">
                  Additional configuration in JSON format
                </p>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="isActive"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="w-4 h-4 border-stone-300 focus:ring-stone-900"
                />
                <label htmlFor="isActive" className="font-montserrat text-sm text-stone-700">
                  Active (visible on the dining page)
                </label>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex items-center gap-4 pt-6 border-t border-stone-200">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-stone-900 text-white font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Saving...' : isEdit ? 'Update Section' : 'Create Section'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/dining-page-content')}
                className="px-8 py-3 border border-stone-300 text-stone-700 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
