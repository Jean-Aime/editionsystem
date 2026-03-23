import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import ImageUpload from '../../components/admin/ImageUpload';
import { Save, X } from 'lucide-react';

const AdminTestPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    mainImage: '',
    galleryImages: ['', '', ''],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    alert('Check console for form data!');
  };

  return (
    <DashboardLayout title="Test Page - Responsive & Image Upload">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border border-stone-200 shadow-sm rounded-lg p-4 md:p-6 lg:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-cormorant font-bold text-gray-900 mb-2">
              Responsive Design & Image Upload Demo
            </h2>
            <p className="text-sm font-montserrat text-stone-600">
              Test this page on different screen sizes to see responsive behavior
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Text Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                  placeholder="Enter title..."
                />
              </div>

              <div>
                <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                  Description
                </label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                  placeholder="Enter description..."
                />
              </div>
            </div>

            {/* Main Image Upload */}
            <div>
              <ImageUpload
                value={formData.mainImage}
                onChange={(url) => setFormData({ ...formData, mainImage: url })}
                label="Main Cover Image"
              />
            </div>

            {/* Gallery Images */}
            <div>
              <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-4">
                Gallery Images (3 Images)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {formData.galleryImages.map((image, index) => (
                  <ImageUpload
                    key={index}
                    value={image}
                    onChange={(url) => {
                      const newGallery = [...formData.galleryImages];
                      newGallery[index] = url;
                      setFormData({ ...formData, galleryImages: newGallery });
                    }}
                    label={`Image ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Responsive Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-montserrat font-bold text-blue-900 mb-2">
                📱 Responsive Features:
              </h3>
              <ul className="text-xs font-montserrat text-blue-800 space-y-1">
                <li>• <strong>Mobile:</strong> Stacked layout, full-width inputs</li>
                <li>• <strong>Tablet:</strong> 2-column grid for inputs</li>
                <li>• <strong>Desktop:</strong> 3-column gallery grid</li>
                <li>• <strong>Sidebar:</strong> Hamburger menu on mobile</li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 sm:flex-none bg-stone-900 text-white px-6 py-3 text-xs font-montserrat tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-stone-800 transition-all rounded"
              >
                <Save size={16} />
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setFormData({
                  title: '',
                  description: '',
                  mainImage: '',
                  galleryImages: ['', '', ''],
                })}
                className="flex-1 sm:flex-none border border-stone-200 text-stone-600 px-6 py-3 text-xs font-montserrat tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-stone-50 transition-all rounded"
              >
                <X size={16} />
                Clear Form
              </button>
            </div>
          </form>

          {/* Device Size Indicator */}
          <div className="mt-8 p-4 bg-stone-100 rounded-lg">
            <p className="text-xs font-montserrat text-stone-600 mb-2">
              <strong>Current Device Size:</strong>
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="sm:hidden px-3 py-1 bg-red-500 text-white text-xs font-montserrat rounded-full">
                Mobile (&lt; 640px)
              </span>
              <span className="hidden sm:block md:hidden px-3 py-1 bg-yellow-500 text-white text-xs font-montserrat rounded-full">
                Small (640px - 767px)
              </span>
              <span className="hidden md:block lg:hidden px-3 py-1 bg-blue-500 text-white text-xs font-montserrat rounded-full">
                Medium (768px - 1023px)
              </span>
              <span className="hidden lg:block xl:hidden px-3 py-1 bg-green-500 text-white text-xs font-montserrat rounded-full">
                Large (1024px - 1279px)
              </span>
              <span className="hidden xl:block px-3 py-1 bg-purple-500 text-white text-xs font-montserrat rounded-full">
                Extra Large (1280px+)
              </span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminTestPage;
