import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Eye, EyeOff, Search, GripVertical } from 'lucide-react';
import DashboardLayout from './DashboardLayout';

interface DiningPageContent {
  id: string;
  resortId: string | null;
  sectionType: string;
  title: string | null;
  subtitle: string | null;
  description: string | null;
  image: string | null;
  gallery: string | null;
  tags: string | null;
  sortOrder: number;
  isActive: boolean;
  metadata: string | null;
  createdAt: string;
  resort?: {
    id: string;
    name: string;
    slug: string;
  } | null;
}

export default function AdminDiningPageContent() {
  const [content, setContent] = useState<DiningPageContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedResort, setSelectedResort] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/dining-page-content/admin`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error('Failed to fetch content');

      const data = await response.json();
      setContent(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this content section?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/dining-page-content/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error('Failed to delete content');

      setContent(content.filter(c => c.id !== id));
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const token = localStorage.getItem('token');
      const item = content.find(c => c.id === id);
      if (!item) return;

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/dining-page-content/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...item,
          isActive: !currentStatus,
        }),
      });

      if (!response.ok) throw new Error('Failed to update content');

      const updated = await response.json();
      setContent(content.map(c => c.id === id ? updated : c));
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  let filteredContent = selectedResort === 'all' 
    ? content 
    : content.filter(c => c.resortId === selectedResort || (!c.resortId && selectedResort === 'global'));

  if (searchQuery) {
    filteredContent = filteredContent.filter(c => 
      c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.subtitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.sectionType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Create unique resorts array by ID to avoid duplicate keys
  const resortsMap = new Map();
  content.forEach(c => {
    if (c.resort && !resortsMap.has(c.resort.id)) {
      resortsMap.set(c.resort.id, c.resort);
    }
  });
  const resorts = Array.from(resortsMap.values());

  // Group by section type for better organization
  const groupedContent = filteredContent.reduce((acc, item) => {
    if (!acc[item.sectionType]) {
      acc[item.sectionType] = [];
    }
    acc[item.sectionType].push(item);
    return acc;
  }, {} as Record<string, DiningPageContent[]>);

  return (
    <DashboardLayout title="Dining Page Content Management">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h1 className="font-cormorant text-5xl text-stone-900 mb-2">Dining Page Content</h1>
              <p className="font-montserrat text-sm text-stone-600">
                Manage all sections and content displayed on the dining page
              </p>
            </div>
            <Link
              to="/admin/dining-page-content/new"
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
                    placeholder="Search by title, section type, or description..."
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
              to="/admin/dining-page-content/new"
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
                  {sectionType.replace(/_/g, ' ')}
                  <span className="ml-2 text-stone-500">({sections.length})</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sections.sort((a, b) => a.sortOrder - b.sortOrder).map((item) => (
                    <div key={item.id} className="bg-stone-50 border border-stone-200 overflow-hidden group hover:shadow-md transition-shadow">
                      {item.image && (
                        <div className="aspect-[16/9] overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.title || 'Content section'}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      )}
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            {item.title && (
                              <h4 className="font-cormorant text-lg text-stone-900 mb-1">{item.title}</h4>
                            )}
                            {item.subtitle && (
                              <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider">{item.subtitle}</p>
                            )}
                          </div>
                          <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-montserrat tracking-wider uppercase ${
                            item.isActive ? 'text-green-700 bg-green-50' : 'text-stone-500 bg-stone-100'
                          }`}>
                            {item.isActive ? <Eye size={10} /> : <EyeOff size={10} />}
                          </span>
                        </div>
                        
                        {item.description && (
                          <p className="font-montserrat text-xs text-stone-600 line-clamp-2 mb-3">
                            {item.description}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between text-xs text-stone-500 mb-3">
                          <span className="font-montserrat">
                            {item.resort ? item.resort.name : 'Global'}
                          </span>
                          <span className="font-montserrat">
                            Order: {item.sortOrder}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2 pt-3 border-t border-stone-200">
                          <Link
                            to={`/admin/dining-page-content/${item.id}/edit`}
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
