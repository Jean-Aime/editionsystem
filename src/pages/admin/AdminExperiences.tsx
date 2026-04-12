import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Eye, EyeOff, Search } from 'lucide-react';
import DashboardLayout from './DashboardLayout';

interface Experience {
  id: string;
  resortId: string;
  name: string;
  category: string;
  description: string;
  image: string;
  link?: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  resort?: { id: string; name: string; slug: string };
}

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AdminExperiences() {
  const navigate = useNavigate();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedResort, setSelectedResort] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => { fetchExperiences(); }, []);

  const authHeaders = () => ({
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json',
  });

  const fetchExperiences = async () => {
    try {
      const res = await fetch(`${API}/api/experiences`, { headers: authHeaders() });
      if (!res.ok) throw new Error('Failed to fetch experiences');
      const data = await res.json();
      setExperiences(data.data?.experiences || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this experience?')) return;
    try {
      const res = await fetch(`${API}/api/experiences/${id}`, { method: 'DELETE', headers: authHeaders() });
      if (!res.ok) throw new Error('Failed to delete');
      setExperiences(prev => prev.filter(e => e.id !== id));
    } catch (err: any) { alert(err.message); }
  };

  const handleToggleActive = async (exp: Experience) => {
    try {
      const res = await fetch(`${API}/api/experiences/${exp.id}`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({ ...exp, isActive: !exp.isActive }),
      });
      if (!res.ok) throw new Error('Failed to update');
      const data = await res.json();
      setExperiences(prev => prev.map(e => e.id === exp.id ? data.data.experience : e));
    } catch (err: any) { alert(err.message); }
  };

  // Build unique resorts from loaded experiences
  const resortsMap = new Map<string, { id: string; name: string }>();
  experiences.forEach(e => { if (e.resort) resortsMap.set(e.resort.id, e.resort); });
  const resorts = Array.from(resortsMap.values());

  let filtered = selectedResort === 'all' ? experiences : experiences.filter(e => e.resortId === selectedResort);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(e => e.name.toLowerCase().includes(q) || e.category.toLowerCase().includes(q));
  }

  return (
    <DashboardLayout title="Experience Curation">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h1 className="font-cormorant text-5xl text-stone-900 mb-2">Experience Management</h1>
              <p className="font-montserrat text-sm text-stone-600">
                Manage experiences per resort — the first 3 active ones appear as cards on the homepage
              </p>
            </div>
            <button
              onClick={() => navigate('/admin/experiences/new')}
              className="inline-flex items-center gap-2 bg-stone-900 text-white px-6 py-3 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors"
            >
              <Plus size={16} />
              Add Experience
            </button>
          </div>

          {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-4">{error}</div>}

          {/* Filters */}
          <div className="bg-white border border-stone-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-2">Search</label>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search by name or category..."
                    className="w-full pl-10 pr-4 py-2.5 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900"
                  />
                </div>
              </div>
              <div>
                <label className="block font-montserrat text-xs tracking-widest text-stone-700 uppercase mb-2">Resort</label>
                <select
                  value={selectedResort}
                  onChange={e => setSelectedResort(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-300 font-montserrat text-sm focus:outline-none focus:border-stone-900 bg-white"
                >
                  <option value="all">All Resorts</option>
                  {resorts.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-stone-200">
              <p className="font-montserrat text-xs text-stone-500">{filtered.length} experience{filtered.length !== 1 ? 's' : ''} found</p>
            </div>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="py-20 text-center"><p className="font-montserrat text-sm text-stone-500">Loading...</p></div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-montserrat text-sm text-stone-500 mb-6">No experiences found. Add one to get started.</p>
            <button onClick={() => navigate('/admin/experiences/new')} className="inline-flex items-center gap-2 bg-stone-900 text-white px-6 py-3 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800">
              <Plus size={14} /> Add Experience
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((exp, i) => (
              <div key={exp.id} className="bg-white border border-stone-200 overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={exp.image} alt={exp.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  {/* Order badge */}
                  <div className="absolute top-3 left-3 bg-stone-900/80 text-white text-[10px] font-montserrat px-2 py-1 tracking-widest">
                    #{i + 1}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-cormorant text-2xl text-stone-900 mb-1 truncate">{exp.name}</h3>
                      <p className="font-montserrat text-xs tracking-widest text-stone-500 uppercase">{exp.category}</p>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-montserrat tracking-wider uppercase shrink-0 ml-2 ${exp.isActive ? 'text-green-700 bg-green-50' : 'text-stone-500 bg-stone-100'}`}>
                      {exp.isActive ? <Eye size={12} /> : <EyeOff size={12} />}
                      {exp.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="font-montserrat text-xs text-stone-500 mb-2">{exp.resort?.name}</p>
                  <p className="font-montserrat text-sm text-stone-600 line-clamp-2 mb-4">{exp.description}</p>
                  {exp.link && (
                    <p className="font-montserrat text-[10px] text-stone-400 truncate mb-4">→ {exp.link}</p>
                  )}
                  <div className="flex items-center gap-2 pt-4 border-t border-stone-200">
                    <Link
                      to={`/admin/experiences/${exp.id}/edit`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 border border-stone-300 font-montserrat text-xs tracking-widest uppercase text-stone-700 hover:bg-stone-50 transition-colors"
                    >
                      <Edit2 size={14} /> Edit
                    </Link>
                    <button onClick={() => handleToggleActive(exp)} className="px-4 py-2 border border-stone-300 text-stone-600 hover:bg-stone-50 transition-colors" title={exp.isActive ? 'Deactivate' : 'Activate'}>
                      {exp.isActive ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                    <button onClick={() => handleDelete(exp.id)} className="px-4 py-2 border border-red-300 text-red-600 hover:bg-red-50 transition-colors" title="Delete">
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