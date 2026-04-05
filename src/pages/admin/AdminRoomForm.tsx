import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Save, X, Upload, ImageIcon } from 'lucide-react';
import { roomService, uploadService } from '../../services/api';

const AdminRoomForm = () => {
  const { resortId, id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadMode, setUploadMode] = useState<'url' | 'upload'>('upload');
  const [galleryUploadMode, setGalleryUploadMode] = useState<'url' | 'upload'>('upload');
  const [formData, setFormData] = useState({
    resortId: resortId || '',
    roomNumber: '',
    name: '',
    type: 'Suite',
    size: '',
    description: '',
    image: '',
    gallery: '[]',
    floorPlanUrl: '',
    maxAdults: 2,
    maxChildren: 2,
    maxOccupancy: 4,
    basePrice: 0,
    singleOccupancyPrice: 0,
    features: '["Private Pool", "Direct Lagoon Access", "Dedicated Butler"]',
    inclusions: '["Daily breakfast, lunch and dinner", "House wine, beers and non-alcoholic drinks", "Two daily resort activities per person", "Access to the Fitness Centre, steam rooms and sauna at Club One"]',
    bedType: '1 King Bed',
    viewType: 'Ocean',
    floor: 1,
    status: 'AVAILABLE',
    isActive: true,
  });

  useEffect(() => {
    if (isEditing) {
      fetchRoom();
    }
  }, [id]);

  const fetchRoom = async () => {
    try {
      setLoading(true);
      const response: any = await roomService.getById(id!);
      const room = response.data.room;
      setFormData({
        resortId: room.resortId,
        roomNumber: room.roomNumber,
        name: room.name,
        type: room.type,
        size: room.size,
        description: room.description,
        image: room.image,
        gallery: room.gallery || '[]',
        floorPlanUrl: room.floorPlanUrl || '',
        maxAdults: room.maxAdults,
        maxChildren: room.maxChildren,
        maxOccupancy: room.maxOccupancy,
        basePrice: parseFloat(room.basePrice),
        singleOccupancyPrice: room.singleOccupancyPrice ? parseFloat(room.singleOccupancyPrice) : 0,
        features: room.features || '["Private Pool", "Direct Lagoon Access", "Dedicated Butler"]',
        inclusions: room.inclusions || '["Daily breakfast, lunch and dinner", "House wine, beers and non-alcoholic drinks", "Two daily resort activities per person", "Access to the Fitness Centre, steam rooms and sauna at Club One"]',
        bedType: room.bedType || '1 King Bed',
        viewType: room.viewType || 'Ocean',
        floor: room.floor || 1,
        status: room.status,
        isActive: room.isActive,
      });
    } catch (err: any) {
      setError('Failed to load room: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setError('');
      console.log('📤 Uploading main image:', file.name);
      const response = await uploadService.uploadImage(file);
      // Cloudinary returns full URL, no need to prepend API_BASE_URL
      const imageUrl = response.data.url;
      console.log('✅ Image uploaded successfully:', imageUrl);
      setFormData(prev => ({ ...prev, image: imageUrl }));
      console.log('💾 Image saved to formData');
    } catch (err: any) {
      console.error('❌ Image upload failed:', err);
      setError('Failed to upload image: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    try {
      setUploading(true);
      setError('');
      
      console.log(`📤 Uploading ${files.length} gallery images...`);
      
      // Parse existing gallery
      let existingImages: string[] = [];
      try {
        existingImages = JSON.parse(formData.gallery);
        console.log('📂 Existing gallery images:', existingImages.length);
      } catch {
        existingImages = [];
      }

      // Upload all selected files
      const uploadPromises = Array.from(files).map(file => uploadService.uploadImage(file));
      const responses = await Promise.all(uploadPromises);
      
      // Get URLs from responses - Cloudinary returns full URLs
      const newImageUrls = responses.map(response => response.data.url);

      console.log('✅ New gallery images uploaded:', newImageUrls);

      // Combine with existing images
      const updatedGallery = [...existingImages, ...newImageUrls];
      console.log('💾 Total gallery images:', updatedGallery.length);
      setFormData(prev => ({ ...prev, gallery: JSON.stringify(updatedGallery) }));
    } catch (err: any) {
      console.error('❌ Gallery upload failed:', err);
      setError('Failed to upload gallery images: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Prepare room data with proper types and preserve all fields
      const roomData: any = {
        resortId: formData.resortId,
        roomNumber: formData.roomNumber,
        name: formData.name,
        type: formData.type,
        size: formData.size,
        description: formData.description,
        image: formData.image || '', // Ensure image is always included
        gallery: formData.gallery || '[]',
        floorPlanUrl: formData.floorPlanUrl || '',
        maxAdults: parseInt(formData.maxAdults.toString()),
        maxChildren: parseInt(formData.maxChildren.toString()),
        maxOccupancy: parseInt(formData.maxOccupancy.toString()),
        basePrice: parseFloat(formData.basePrice.toString()),
        singleOccupancyPrice: formData.singleOccupancyPrice ? parseFloat(formData.singleOccupancyPrice.toString()) : null,
        features: formData.features || '[]',
        inclusions: formData.inclusions || '[]',
        bedType: formData.bedType || '',
        viewType: formData.viewType || '',
        floor: formData.floor ? parseInt(formData.floor.toString()) : 0,
        status: formData.status,
        isActive: formData.isActive,
      };

      console.log('💾 Saving room data:', roomData);
      console.log('📸 Image URL being saved:', roomData.image);
      console.log('🔧 API Base URL:', import.meta.env.VITE_API_URL);
      console.log('🔧 Is Editing:', isEditing);
      console.log('🔧 Room ID:', id);

      if (isEditing) {
        console.log('📡 Calling UPDATE API...');
        const response = await roomService.update(id!, roomData);
        console.log('✅ Update response:', response);
      } else {
        console.log('📡 Calling CREATE API...');
        const response = await roomService.create(roomData);
        console.log('✅ Create response:', response);
      }

      navigate(`/admin/resorts/${resortId}/rooms`);
    } catch (err: any) {
      console.error('❌ Save failed:', err);
      console.error('❌ Error details:', err.response?.data || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to save room');
      setLoading(false);
    }
  };

  if (loading && isEditing) {
    return (
      <DashboardLayout title="Loading...">
        <div className="flex items-center justify-center h-64">
          <p className="text-sm font-montserrat text-stone-400">Loading room...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={isEditing ? `Edit: ${formData.name}` : 'Add New Room'}>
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
              onClick={() => navigate(`/admin/resorts/${resortId}/rooms`)}
              className="p-2 text-stone-400 hover:text-gray-900 transition-colors"
            >
              <X size={20} />
            </button>
            <p className="text-xs font-montserrat text-stone-500 uppercase tracking-widest">
              {isEditing ? 'Modify room details' : 'Create a new accommodation'}
            </p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-stone-900 text-white px-8 py-3 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save size={14} />
            {loading ? 'Saving...' : isEditing ? 'Update Room' : 'Create Room'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">
                Room Information
              </h3>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Room Number
                  </label>
                  <input
                    type="text"
                    value={formData.roomNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, roomNumber: e.target.value }))}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. 101"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Room Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. Ocean Villa"
                    required
                  />
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded border border-blue-200">
                <label className="block text-xs font-montserrat tracking-widest text-blue-900 uppercase mb-2 font-bold">
                  📝 Room Description
                </label>
                <p className="text-[10px] font-montserrat text-blue-700 mb-3">
                  This text appears below the amenities on the public page. Describe the room's unique features.
                </p>
                <textarea
                  rows={6}
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full border border-blue-300 px-4 py-3 text-xs font-montserrat outline-none focus:border-blue-500 resize-none bg-white"
                  placeholder='Example: "Nestled amidst lush tropical greenery with direct access to a secluded white sand beach."'
                  required
                />
                <p className="text-[9px] font-montserrat text-blue-600 mt-2">
                  💡 Tip: Write a compelling description that highlights what makes this room special
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 bg-white"
                  >
                    <option value="Suite">Suite</option>
                    <option value="Villa">Villa</option>
                    <option value="Pavilion">Pavilion</option>
                    <option value="Residence">Residence</option>
                    <option value="Standard">Standard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Size
                  </label>
                  <input
                    type="text"
                    value={formData.size}
                    onChange={(e) => setFormData(prev => ({ ...prev, size: e.target.value }))}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. 241 sqm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Max Adults
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.maxAdults}
                    onChange={(e) => setFormData(prev => ({ ...prev, maxAdults: parseInt(e.target.value) }))}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                  />
                  <p className="text-[9px] font-montserrat text-stone-400 mt-1">
                    Room only shows when guests ≤ this number
                  </p>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Max Children
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.maxChildren}
                    onChange={(e) => setFormData(prev => ({ ...prev, maxChildren: parseInt(e.target.value) }))}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                  />
                  <p className="text-[9px] font-montserrat text-stone-400 mt-1">
                    Maximum children allowed
                  </p>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Max Occupancy
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.maxOccupancy}
                    onChange={(e) => setFormData(prev => ({ ...prev, maxOccupancy: parseInt(e.target.value) }))}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                  />
                  <p className="text-[9px] font-montserrat text-stone-400 mt-1">
                    Total capacity (adults + children)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Base Price (Double Occupancy)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.basePrice}
                    onChange={(e) => setFormData(prev => ({ ...prev, basePrice: parseFloat(e.target.value) }))}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. 1850.00"
                    required
                  />
                  <p className="text-[9px] font-montserrat text-stone-400 mt-1">
                    Price for 2+ adults per night
                  </p>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Single Occupancy Price
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.singleOccupancyPrice}
                    onChange={(e) => setFormData(prev => ({ ...prev, singleOccupancyPrice: parseFloat(e.target.value) }))}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. 1480.00"
                  />
                  <p className="text-[9px] font-montserrat text-stone-400 mt-1">
                    Price for 1 adult per night (optional)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">
                Room Image
              </h3>

              <div className="flex items-center gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setUploadMode('upload')}
                  className={`px-4 py-2 text-[10px] font-montserrat tracking-widest uppercase transition-all ${
                    uploadMode === 'upload' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  <Upload size={12} className="inline mr-2" />
                  Upload
                </button>
                <button
                  type="button"
                  onClick={() => setUploadMode('url')}
                  className={`px-4 py-2 text-[10px] font-montserrat tracking-widest uppercase transition-all ${
                    uploadMode === 'url' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  <ImageIcon size={12} className="inline mr-2" />
                  URL
                </button>
              </div>

              {uploadMode === 'upload' ? (
                <div className="border-2 border-dashed border-stone-300 rounded-lg p-6 text-center hover:border-stone-400 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                    disabled={uploading}
                  />
                  <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center">
                    <Upload size={32} className="text-stone-400 mb-3" />
                    <p className="text-xs font-montserrat text-stone-600 mb-1">
                      {uploading ? 'Uploading...' : 'Click to upload image'}
                    </p>
                    <p className="text-[10px] font-montserrat text-stone-400">PNG, JPG, GIF, WEBP up to 5MB</p>
                  </label>
                </div>
              ) : (
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                  className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                  placeholder="https://images.unsplash.com/..."
                />
              )}

              {formData.image && (
                <div className="mt-4">
                  <p className="text-[10px] font-montserrat text-stone-400 uppercase mb-2">Preview</p>
                  <div className="aspect-video w-full overflow-hidden border border-stone-100 rounded">
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">
                Gallery Images
              </h3>

              <div className="flex items-center gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setGalleryUploadMode('upload')}
                  className={`px-4 py-2 text-[10px] font-montserrat tracking-widest uppercase transition-all ${
                    galleryUploadMode === 'upload' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  <Upload size={12} className="inline mr-2" />
                  Upload
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryUploadMode('url')}
                  className={`px-4 py-2 text-[10px] font-montserrat tracking-widest uppercase transition-all ${
                    galleryUploadMode === 'url' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  <ImageIcon size={12} className="inline mr-2" />
                  URL
                </button>
              </div>

              {galleryUploadMode === 'upload' ? (
                <div className="border-2 border-dashed border-stone-300 rounded-lg p-6 text-center hover:border-stone-400 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryImageUpload}
                    className="hidden"
                    id="gallery-upload"
                    disabled={uploading}
                  />
                  <label htmlFor="gallery-upload" className="cursor-pointer flex flex-col items-center">
                    <Upload size={32} className="text-stone-400 mb-3" />
                    <p className="text-xs font-montserrat text-stone-600 mb-1">
                      {uploading ? 'Uploading...' : 'Click to upload multiple images'}
                    </p>
                    <p className="text-[10px] font-montserrat text-stone-400">Select multiple images (PNG, JPG, GIF, WEBP)</p>
                  </label>
                </div>
              ) : (
                <div>
                  <p className="text-[10px] font-montserrat text-stone-400 mb-2">
                    Enter gallery images as JSON array of URLs
                  </p>
                  <textarea
                    rows={6}
                    value={formData.gallery}
                    onChange={(e) => setFormData(prev => ({ ...prev, gallery: e.target.value }))}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 resize-none font-mono"
                    placeholder='["https://images.unsplash.com/photo-1.jpg", "https://images.unsplash.com/photo-2.jpg"]'
                  />
                </div>
              )}

              {formData.gallery && formData.gallery !== '[]' && (
                <div className="mt-4">
                  <p className="text-[10px] font-montserrat text-stone-400 uppercase mb-2">Gallery Preview ({(() => {
                    try {
                      return JSON.parse(formData.gallery).length;
                    } catch {
                      return 0;
                    }
                  })()} images)</p>
                  <div className="grid grid-cols-2 gap-2">
                    {(() => {
                      try {
                        const images = JSON.parse(formData.gallery);
                        return images.map((url: string, idx: number) => (
                          <div key={idx} className="relative aspect-video w-full overflow-hidden border border-stone-100 rounded group">
                            <img src={url} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => {
                                const updatedImages = images.filter((_: string, i: number) => i !== idx);
                                setFormData(prev => ({ ...prev, gallery: JSON.stringify(updatedImages) }));
                              }}
                              className="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ));
                      } catch {
                        return <p className="text-xs text-red-500 col-span-2">Invalid JSON format</p>;
                      }
                    })()}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">
                Floor Plan
              </h3>
              <p className="text-[10px] font-montserrat text-stone-400">
                Add URL to floor plan image or PDF
              </p>
              <input
                type="text"
                value={formData.floorPlanUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, floorPlanUrl: e.target.value }))}
                className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                placeholder="https://example.com/floor-plan.pdf"
              />
              {formData.floorPlanUrl && (
                <div className="mt-4">
                  <p className="text-[10px] font-montserrat text-stone-400 uppercase mb-2">Floor Plan Preview</p>
                  <div className="aspect-video w-full overflow-hidden border border-stone-100 rounded">
                    <img src={formData.floorPlanUrl} alt="Floor Plan" className="w-full h-full object-contain bg-stone-50" />
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white border border-stone-200 shadow-sm p-8 space-y-6">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4">Details</h3>

              <div className="bg-stone-50 p-4 rounded border border-stone-300">
                <label className="block text-xs font-montserrat tracking-widest text-stone-900 uppercase mb-2 font-bold">
                  ⭐ Room Amenities / Features
                </label>
                <p className="text-[10px] font-montserrat text-stone-600 mb-3">
                  Enter amenities as a JSON array. These will appear with checkmarks (✓) on the public page.
                </p>
                <textarea
                  rows={6}
                  value={formData.features}
                  onChange={(e) => setFormData(prev => ({ ...prev, features: e.target.value }))}
                  className="w-full border border-stone-300 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 resize-none font-mono bg-white"
                  placeholder='["Private Garden", "Outdoor Shower", "Beach Access", "Ocean View", "King Bed", "WiFi"]'
                />
                <p className="text-[9px] font-montserrat text-stone-500 mt-2">
                  💡 Example: ["Private Pool", "Direct Lagoon Access", "Dedicated Butler"]
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded border border-green-300">
                <label className="block text-xs font-montserrat tracking-widest text-green-900 uppercase mb-2 font-bold">
                  🎁 Room Inclusions
                </label>
                <p className="text-[10px] font-montserrat text-green-700 mb-3">
                  Enter what's included with the room as a JSON array. These appear in the "INCLUSIONS" section.
                </p>
                <textarea
                  rows={6}
                  value={formData.inclusions}
                  onChange={(e) => setFormData(prev => ({ ...prev, inclusions: e.target.value }))}
                  className="w-full border border-green-300 px-4 py-3 text-xs font-montserrat outline-none focus:border-green-500 resize-none font-mono bg-white"
                  placeholder='["Daily breakfast, lunch and dinner", "House wine, beers and non-alcoholic drinks", "Two daily resort activities per person"]'
                />
                <p className="text-[9px] font-montserrat text-green-600 mt-2">
                  💡 Example: ["Daily breakfast, lunch and dinner", "House wine, beers and non-alcoholic drinks", "Access to Fitness Centre"]
                </p>
              </div>

              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                  Bed Type
                </label>
                <input
                  type="text"
                  value={formData.bedType}
                  onChange={(e) => setFormData(prev => ({ ...prev, bedType: e.target.value }))}
                  className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                  placeholder="e.g. King"
                />
              </div>

              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                  View Type
                </label>
                <input
                  type="text"
                  value={formData.viewType}
                  onChange={(e) => setFormData(prev => ({ ...prev, viewType: e.target.value }))}
                  className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                  placeholder="e.g. Ocean"
                />
              </div>

              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                  Floor
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.floor}
                  onChange={(e) => setFormData(prev => ({ ...prev, floor: parseInt(e.target.value) }))}
                  className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 bg-white"
                >
                  <option value="AVAILABLE">Available</option>
                  <option value="OCCUPIED">Occupied</option>
                  <option value="CLEANING">Cleaning</option>
                  <option value="MAINTENANCE">Maintenance</option>
                  <option value="BLOCKED">Blocked</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                    className="w-4 h-4"
                  />
                  <span className="text-[10px] font-montserrat tracking-widest text-stone-600 uppercase">
                    Active (Available for booking)
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
};

export default AdminRoomForm;
