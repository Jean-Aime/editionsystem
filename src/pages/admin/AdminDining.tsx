import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Eye, EyeOff, Search } from 'lucide-react';
import DashboardLayout from './DashboardLayout';

interface Dining {
  id: string;
  resortId: string;
  name: string;
  type: string;
  description: string;
  image: string;
  cuisine?: string;
  openingHours?: string;
  isActive: boolean;
  createdAt: string;
  resort?: {
    id: string;
    name: string;
    slug: string;
  };
}

export default function AdminDining() {
  const [dining, setDining] = useState<Dining[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedResort, setSelectedResort] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchDining();
  }, []);

  const fetchDining = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/dining`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error('Failed to fetch dining');

      const data = await response.json();
      setDining(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this dining option?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/dining/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error('Failed to delete dining');

      setDining(dining.filter(d => d.id !== id));
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const token = localStorage.getItem('token');
      const diningItem = dining.find(d => d.id === id);
      
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/dining/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...diningItem,
          isActive: !currentStatus,
        }),
      });

      if (!response.ok) throw new Error('Failed to update dining');

      const updated = await response.json();
      setDining(dining.map(d => d.id === id ? updated : d));
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  let filteredDining = selectedResort === 'all' 
    ? dining 
    : dining.filter(d => d.resortId === selectedResort);

  if (searchQuery) {
    filteredDining = filteredDining.filter(d => 
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.cuisine?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Create unique resorts array by ID to avoid duplicate keys
  const resortsMap = new Map();
  dining.forEach(d => {
    if (d.resort && !resortsMap.has(d.resort.id)) {
      resortsMap.set(d.resort.id, d.resort);
    }
  });
  const resorts = Array.from(resortsMap.values());

  return (
    <DashboardLayout title="Dining Management">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h1 className="font-cormorant text-5xl text-stone-900 mb-2">Dining Management</h1>
              <p className="font-montserrat text-sm text-stone-600">
                Curate exceptional dining experiences across all resorts
              </p>
            </div>
            <Link
              to="/admin/dining/new"
              className="inline-flex items-center gap-2 bg-stone-900 text-white px-6 py-3 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors"
            >
              <Plus size={16} />
              Create Dining
            </Link>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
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
                    placeholder="Search by name, type, or cuisine..."
                    className="w-full pl-10 pr-4 py-2.5 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-2">
                  Resort
                </label>
                <select
                  value={selectedResort}
                  onChange={(e) => setSelectedResort(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 transition-colors"
                >
                  <option value="all">All Resorts</option>
                  {resorts.map((resort) => (
                    <option key={resort?.id} value={resort?.id}>
                      {resort?.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-stone-200">
              <p className="font-montserrat text-xs text-stone-500">
                {filteredDining.length} dining option{filteredDining.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <p className="font-montserrat text-sm text-stone-500">Loading dining options...</p>
          </div>
        ) : error ? (
          <div className="py-20 text-center">
            <p className="font-montserrat text-sm text-red-600">{error}</p>
          </div>
        ) : filteredDining.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-montserrat text-sm text-stone-500">No dining options found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDining.map((item) => (
              <div key={item.id} className="bg-white border border-stone-200 overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-cormorant text-2xl text-stone-900 mb-1">{item.name}</h3>
                      <p className="font-montserrat text-xs tracking-widest text-stone-500 uppercase">{item.type}</p>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-montserrat tracking-wider uppercase ${
                      item.isActive ? 'text-green-700 bg-green-50' : 'text-stone-500 bg-stone-100'
                    }`}>
                      {item.isActive ? <Eye size={12} /> : <EyeOff size={12} />}
                      {item.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  
                  {item.cuisine && (
                    <p className="font-montserrat text-sm text-stone-600 mb-3">{item.cuisine}</p>
                  )}
                  
                  <p className="font-montserrat text-xs text-stone-500 mb-4">
                    {item.resort?.name}
                  </p>
                  
                  <p className="font-montserrat text-sm text-stone-600 line-clamp-2 mb-4">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center gap-2 pt-4 border-t border-stone-200">
                    <Link
                      to={`/admin/dining/${item.id}/edit`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 border border-stone-300 font-montserrat text-xs tracking-widest uppercase text-stone-700 hover:bg-stone-50 transition-colors"
                    >
                      <Edit2 size={14} />
                      Edit
                    </Link>
                    <button
                      onClick={() => handleToggleActive(item.id, !item.isActive)}
                      className="px-4 py-2 border border-stone-300 text-stone-600 hover:bg-stone-50 transition-colors"
                      title={item.isActive ? 'Deactivate' : 'Activate'}
                    >
                      {item.isActive ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="px-4 py-2 border border-red-300 text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
