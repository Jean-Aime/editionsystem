import { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import { Edit2, Trash2, Plus, Search } from 'lucide-react';
import { api } from '../../services/api';
import { useNavigate } from 'react-router-dom';

interface Resort {
  id: string;
  slug: string;
  name: string;
  location: string;
  category: string;
  image: string;
  isActive: boolean;
  rooms: any[];
}

const AdminResorts = () => {
  const navigate = useNavigate();
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchResorts();
  }, []);

  const fetchResorts = async () => {
    try {
      setLoading(true);
      const response = await api.getResorts();
      setResorts(response.data.resorts || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this resort?')) return;
    
    try {
      await api.deleteResort(id);
      fetchResorts();
    } catch (err: any) {
      alert('Failed to delete resort: ' + err.message);
    }
  };

  const filteredResorts = resorts.filter(resort => 
    resort.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resort.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <DashboardLayout title="Resort Management">
        <div className="flex items-center justify-center h-64">
          <p className="text-sm font-montserrat text-stone-400">Loading resorts...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="Resort Management">
        <div className="bg-red-50 border border-red-200 p-4">
          <p className="text-sm font-montserrat text-red-600">{error}</p>
        </div>
      </DashboardLayout>
    );
  }
  return (
    <DashboardLayout title="Resort Management">
      <div className="bg-white border border-stone-200 shadow-sm">
        {/* Toolbar */}
        <div className="p-6 border-b border-stone-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-[300px]">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input 
                type="text" 
                placeholder="Search resorts..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors"
              />
            </div>
          </div>
          
          <button 
            onClick={() => navigate('/admin/resorts/new')}
            className="bg-stone-900 text-white px-6 py-2.5 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all"
          >
            <Plus size={14} />
            Add Resort
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100">
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Resort</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Location</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Category</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Rooms</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredResorts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center">
                    <p className="text-sm font-montserrat text-stone-400">No resorts found</p>
                  </td>
                </tr>
              ) : (
                filteredResorts.map((resort) => (
                  <tr key={resort.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-stone-100 overflow-hidden">
                          <img src={resort.image} alt={resort.name} className="w-full h-full object-cover" />
                        </div>
                        <p className="text-xs font-montserrat font-bold text-gray-900">{resort.name}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat text-stone-600">{resort.location}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">{resort.category}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat text-gray-900">{resort.rooms?.length || 0} rooms</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full ${
                        resort.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                      }`}>
                        {resort.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => navigate(`/admin/resorts/edit/${resort.id}`)}
                          className="p-2 text-stone-400 hover:text-blue-600 transition-colors" 
                          title="Edit"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button 
                          onClick={() => handleDelete(resort.id)}
                          className="p-2 text-stone-400 hover:text-red-600 transition-colors" 
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-6 border-t border-stone-100 flex items-center justify-between">
          <p className="text-[10px] font-montserrat text-stone-400 uppercase tracking-widest">
            Showing {filteredResorts.length} of {resorts.length} entries
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminResorts;