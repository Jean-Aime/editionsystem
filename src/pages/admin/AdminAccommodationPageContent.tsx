import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Eye, EyeOff, Search } from 'lucide-react';
import { accommodationPageContentService } from '../../services/api/accommodationPageContent.api';
import DashboardLayout from './DashboardLayout';

interface AccommodationPageContent {
  id: string;
  resortId: string | null;
  sectionType: string | null;
  heroTitle: string | null;
  heroSubtitle: string | null;
  heroBackgroundImage: string | null;
  introHeading: string | null;
  introDescription: string | null;
  sectionHeading: string | null;
  sectionSubtitle: string | null;
  sectionText: string | null;
  sectionImage: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  resort?: {
    id: string;
    name: string;
    slug: string;
  } | null;
}

export default function AdminAccommodationPageContent() {
  const [content, setContent] = useState<AccommodationPageContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedResort, setSelectedResort] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const response = await accommodationPageContentService.getAll() as any;
      setContent(response.data.content || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch content');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this content section?')) return;

    try {
      await accommodationPageContentService.delete(id);
      setContent(content.filter(c => c.id !== id));
    } catch (err: any) {
      alert('Failed to delete content: ' + err.message);
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const item = content.find(c => c.id === id);
      if (!item) return;

      await accommodationPageContentService.update(id, {
        ...item,
        isActive: !currentStatus,
      });

      setContent(content.map(c => c.id === id ? { ...c, isActive: !currentStatus } : c));
    } catch (err: any) {
      alert('Failed to update content: ' + err.message);
    }
  };

  let filteredContent = selectedResort === 'all' 
    ? content 
    : content.filter(c => c.resortId === selectedResort || (!c.resortId && selectedResort === 'global'));

  if (searchQuery) {
    filteredContent = filteredContent.filter(c => 
      c.heroTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.heroSubtitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.introHeading?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.introDescription?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.sectionHeading?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.sectionText?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  const resortsMap = new Map();
  content.forEach(c => {
    if (c.resort && !resortsMap.has(c.resort.id)) {
      resortsMap.set(c.resort.id, c.resort);
    }
  });
  const resorts = Array.from(resortsMap.values());

  // Group by section type for better organization
  const groupedContent = filteredContent.reduce((acc, item) => {
    const sectionType = item.sectionType || 'uncategorized';
    if (!acc[sectionType]) {
      acc[sectionType] = [];
    }
    acc[sectionType].push(item);
    return acc;
  }, {} as Record<string, AccommodationPageContent[]>);


  return (
    <DashboardLayout title="Accommodation Page Content Management">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h1 className="font-cormorant text-5xl text-stone-900 mb-2">Accommodation Page Content</h1>
              <p className="font-montserrat text-sm text-stone-600">
                Manage hero section, intro section, and other content for accommodation pages
              </p>
            </div>
            <Link
              to="/admin/accommodation-page-content/new"
              className="inline-flex items-center gap-2 bg-stone-900 text-white px-6 py-3 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors"
            >
              <Plus size={16} />
              Add Content Section
            </Link>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {/* Filters & Search */}
          <div className="bg-white border border-stone-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-2">
                  Search
                </label>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, heading, or description..."
                    className="w-full pl-10 pr-4 py-2.5 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-2">
                  Filter
                </label>
                <select
                  value={selectedResort}
                  onChange={(e) => setSelectedResort(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                >
                  <option value="all">All Content</option>
                  <option value="global">Global (All Resorts)</option>
                  {resorts.map((resort) => (
                    <option key={resort.id} value={resort.id}>
                      {resort.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-stone-200">
              <p className="font-montserrat text-xs text-stone-500">
                {filteredContent.length} content section{filteredContent.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <p className="font-montserrat text-sm text-stone-500">Loading content sections...</p>
          </div>
        ) : filteredContent.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-montserrat text-sm text-stone-500">No content sections found</p>
            <Link
              to="/admin/accommodation-page-content/new"
              className="inline-flex items-center gap-2 mt-4 text-stone-900 hover:text-stone-700 font-montserrat text-xs tracking-widest uppercase"
            >
              <Plus size={14} />
              Create your first section
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedContent).map(([sectionType, sections]) => (
              <div key={sectionType} className="bg-white border border-stone-200 p-6">
                <h3 className="font-montserrat text-xs tracking-widest text-stone-900 uppercase mb-4 pb-3 border-b border-stone-200">
                  {sectionType === 'uncategorized' ? 'Uncategorized' : sectionType.replace(/_/g, ' ')}
                  <span className="ml-2 text-stone-500">({sections.length})</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sections.sort((a, b) => a.sortOrder - b.sortOrder).map((item) => (
                    <div key={item.id} className="bg-stone-50 border border-stone-200 overflow-hidden group hover:shadow-md transition-shadow">
                      {(item.heroBackgroundImage || item.sectionImage) && (
                        <div className="aspect-[16/9] overflow-hidden">
                          <img
                            src={item.heroBackgroundImage || item.sectionImage || ''}
                            alt={item.heroTitle || item.sectionHeading || 'Accommodation content'}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      )}
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            {(item.heroTitle || item.sectionHeading) && (
                              <h4 className="font-cormorant text-lg text-stone-900 mb-1">
                                {item.heroTitle || item.sectionHeading}
                              </h4>
                            )}
                            {(item.heroSubtitle || item.sectionSubtitle) && (
                              <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider">
                                {item.heroSubtitle || item.sectionSubtitle}
                              </p>
                            )}
                          </div>
                          <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-montserrat tracking-wider uppercase ${
                            item.isActive ? 'text-green-700 bg-green-50' : 'text-stone-500 bg-stone-100'
                          }`}>
                            {item.isActive ? <Eye size={10} /> : <EyeOff size={10} />}
                          </span>
                        </div>
                        
                        {item.sectionType && (
                          <p className="font-montserrat text-xs font-semibold text-stone-700 mb-1">
                            {item.sectionType.replace(/_/g, ' ').toUpperCase()}
                          </p>
                        )}
                        
                        {(item.introDescription || item.sectionText) && (
                          <p className="font-montserrat text-xs text-stone-600 line-clamp-2 mb-3">
                            {item.introDescription || item.sectionText}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between text-xs text-stone-500 mb-3">
                          <span className="font-montserrat">
                            {item.resort ? item.resort.name : 'Global'}
                          </span>
                          <span className="font-montserrat">
                            Order: {item.sortOrder || 0}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2 pt-3 border-t border-stone-200">
                          <Link
                            to={`/admin/accommodation-page-content/${item.id}/edit`}
                            className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 border border-stone-300 font-montserrat text-xs tracking-widest uppercase text-stone-700 hover:bg-stone-50 transition-colors"
                          >
                            <Edit2 size={12} />
                            Edit
                          </Link>
                          <button
                            onClick={() => handleToggleActive(item.id, item.isActive)}
                            className="px-3 py-2 border border-stone-300 text-stone-600 hover:bg-stone-50 transition-colors"
                            title={item.isActive ? 'Deactivate' : 'Activate'}
                          >
                            {item.isActive ? <EyeOff size={12} /> : <Eye size={12} />}
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="px-3 py-2 border border-red-300 text-red-600 hover:bg-red-50 transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
