import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Upload } from 'lucide-react';
import { accommodationPageContentService } from '../../services/api/accommodationPageContent.api';
import { uploadService } from '../../services/api/upload.api';
import DashboardLayout from './DashboardLayout';

interface Resort {
  id: string;
  name: string;
  slug: string;
}

export default function AdminAccommodationPageContentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [resorts, setResorts] = useState<Resort[]>([]);
  const [formData, setFormData] = useState({
    resortId: '',
    sectionType: '',
    heroBackgroundImage: '',
    heroSubtitle: 'Luxury Retreats',
    heroTitle: 'Accommodation',
    heroDescription: 'Discover our collection of exquisite rooms, suites, and villas, each designed to provide the ultimate in comfort, privacy, and breathtaking natural beauty.',
    introHeading: 'Sanctuary in Nature',
    introDescription: 'Each accommodation is a private haven where contemporary luxury meets the raw beauty of the surrounding landscape. Thoughtfully designed with natural materials and floor-to-ceiling windows, every space offers an intimate connection to the extraordinary environment beyond.',
    sectionHeading: '',
    sectionSubtitle: '',
    sectionText: '',
    sectionImage: '',
    sortOrder: 0,
    isActive: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchResorts();
    if (isEditing) {
      fetchContent();
    }
  }, [id]);

  const fetchResorts = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/resorts`);
      if (!response.ok) throw new Error('Failed to fetch resorts');
      const data = await response.json();
      setResorts(data.data?.resorts || []);
    } catch (err) {
      console.error('Error fetching resorts:', err);
      setResorts([]);
    }
  };

  const fetchContent = async () => {
    try {
      setLoading(true);
      const response = await accommodationPageContentService.getById(id!);
      setFormData(response.data.content);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch content');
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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const response = await uploadService.uploadImage(file);
      const imageUrl = response.data.url;
      setFormData(prev => ({ ...prev, [field]: imageUrl }));
    } catch (err: any) {
      alert('Failed to upload image: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isEditing) {
        await accommodationPageContentService.update(id!, formData);
      } else {
        await accommodationPageContentService.create(formData);
      }
      navigate('/admin/accommodation-page-content');
    } catch (err: any) {
      setError(err.message || 'Failed to save content');
      setLoading(false);
    }
  };


  return (
    <DashboardLayout title={isEditing ? 'Edit Content Section' : 'Add Content Section'}>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/admin/accommodation-page-content')}
          className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 mb-8 font-montserrat text-xs tracking-widest uppercase"
        >
          <ArrowLeft size={16} />
          Back to Content
        </button>

        <div className="bg-white border border-stone-200 p-8">
          <h1 className="font-cormorant text-4xl text-stone-900 mb-2">
            {isEditing ? 'Edit Accommodation Content' : 'Add New Accommodation Content'}
          </h1>
          <p className="font-montserrat text-sm text-stone-600 mb-8">
            Manage hero section and intro section content for accommodation pages
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {loading && isEditing ? (
            <div className="py-20 text-center">
              <p className="font-montserrat text-sm text-stone-500">Loading content...</p>
            </div>
          ) : (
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
                      <option value="hero">Hero Section</option>
                      <option value="intro">Introduction</option>
                      <option value="luxury_suites">Luxury Suites</option>
                      <option value="private_villas">Private Villas</option>
                      <option value="amenities">Thoughtful Amenities</option>
                      <option value="garden_view">Garden View Rooms</option>
                      <option value="presidential_suite">Presidential Suite</option>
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
              </div>

              {/* Hero Section - Only show for hero type */}
              {formData.sectionType === 'hero' && (
                <div className="space-y-6">
                  <h3 className="font-montserrat text-xs tracking-widest text-stone-900 uppercase pb-3 border-b border-stone-200">
                    Hero Section
                  </h3>
                <div>
                  <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                    Background Image *
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="text"
                      name="heroBackgroundImage"
                      value={formData.heroBackgroundImage}
                      onChange={handleChange}
                      placeholder="Image URL"
                      className="flex-1 px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                    />
                    <label className="flex items-center gap-2 px-4 py-3 border border-stone-300 text-stone-700 cursor-pointer hover:bg-stone-50 transition-colors">
                      <Upload size={16} />
                      <span className="font-montserrat text-xs tracking-widest uppercase">Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, 'heroBackgroundImage')}
                        className="hidden"
                        disabled={uploading}
                      />
                    </label>
                  </div>
                  {formData.heroBackgroundImage && (
                    <img
                      src={formData.heroBackgroundImage}
                      alt="Hero preview"
                      className="mt-3 w-full h-64 object-cover"
                    />
                  )}
                </div>

                <div>
                  <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    name="heroSubtitle"
                    value={formData.heroSubtitle}
                    onChange={handleChange}
                    placeholder="e.g., Luxury Retreats"
                    className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="heroTitle"
                    value={formData.heroTitle}
                    onChange={handleChange}
                    required
                    placeholder="e.g., Accommodation"
                    className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                    Description *
                  </label>
                  <textarea
                    name="heroDescription"
                    value={formData.heroDescription}
                    onChange={handleChange}
                    rows={4}
                    required
                    placeholder="Describe the accommodation experience..."
                    className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  />
                  </div>
                </div>
              )}

              {/* Intro Section - Only show for intro type */}
              {formData.sectionType === 'intro' && (
                <div className="space-y-6">
                  <h3 className="font-montserrat text-xs tracking-widest text-stone-900 uppercase pb-3 border-b border-stone-200">
                    Introduction Section
                  </h3>
                <div>
                  <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                    Heading *
                  </label>
                  <input
                    type="text"
                    name="introHeading"
                    value={formData.introHeading}
                    onChange={handleChange}
                    required
                    placeholder="e.g., Sanctuary in Nature"
                    className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                    Description *
                  </label>
                  <textarea
                    name="introDescription"
                    value={formData.introDescription}
                    onChange={handleChange}
                    rows={5}
                    required
                    placeholder="Describe the introduction section..."
                    className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  />
                  </div>
                </div>
              )}

              {/* Section Content - Show for all other section types */}
              {formData.sectionType && !['hero', 'intro', ''].includes(formData.sectionType) && (
                <div className="space-y-6">
                  <h3 className="font-montserrat text-xs tracking-widest text-stone-900 uppercase pb-3 border-b border-stone-200">
                    Section Content
                  </h3>

                  <div>
                    <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                      Section Heading *
                    </label>
                    <input
                      type="text"
                      name="sectionHeading"
                      value={formData.sectionHeading}
                      onChange={handleChange}
                      required
                      placeholder="e.g., Luxury Suites"
                      className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                      Section Subtitle
                    </label>
                    <input
                      type="text"
                      name="sectionSubtitle"
                      value={formData.sectionSubtitle}
                      onChange={handleChange}
                      placeholder="e.g., Ultimate Privacy"
                      className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                      Section Text *
                    </label>
                    <textarea
                      name="sectionText"
                      value={formData.sectionText}
                      onChange={handleChange}
                      rows={6}
                      required
                      placeholder="Describe this section in detail..."
                      className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                      Section Image
                    </label>
                    <div className="flex items-center gap-4">
                      <input
                        type="text"
                        name="sectionImage"
                        value={formData.sectionImage}
                        onChange={handleChange}
                        placeholder="Image URL"
                        className="flex-1 px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                      />
                      <label className="flex items-center gap-2 px-4 py-3 border border-stone-300 text-stone-700 cursor-pointer hover:bg-stone-50 transition-colors">
                        <Upload size={16} />
                        <span className="font-montserrat text-xs tracking-widest uppercase">Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, 'sectionImage')}
                          className="hidden"
                          disabled={uploading}
                        />
                      </label>
                    </div>
                    {formData.sectionImage && (
                      <img
                        src={formData.sectionImage}
                        alt="Section preview"
                        className="mt-3 w-full h-64 object-cover"
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Settings */}
              <div className="space-y-6">
                <h3 className="font-montserrat text-xs tracking-widest text-stone-900 uppercase pb-3 border-b border-stone-200">
                  Settings
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-3">
                      Sort Order
                    </label>
                    <input
                      type="number"
                      name="sortOrder"
                      value={formData.sortOrder}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                    />
                    <p className="mt-2 font-montserrat text-xs text-stone-500">
                      Lower numbers appear first
                    </p>
                  </div>

                  <div>
                    <label className="flex items-center gap-3 mt-8">
                      <input
                        type="checkbox"
                        name="isActive"
                        checked={formData.isActive}
                        onChange={handleChange}
                        className="w-4 h-4 border-stone-300 text-stone-900 focus:ring-stone-900"
                      />
                      <span className="font-montserrat text-xs tracking-widest text-stone-700 uppercase">Active</span>
                    </label>
                    <p className="mt-2 ml-7 font-montserrat text-xs text-stone-500">
                      Inactive content will not be displayed on the website
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end gap-4 pt-8 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => navigate('/admin/accommodation-page-content')}
                  className="px-6 py-3 border border-stone-300 text-stone-700 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || uploading}
                  className="px-6 py-3 bg-stone-900 text-white font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 disabled:bg-stone-400 transition-colors"
                >
                  {loading ? 'Saving...' : uploading ? 'Uploading...' : isEditing ? 'Update Content' : 'Create Content'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
