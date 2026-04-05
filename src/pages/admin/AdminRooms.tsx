import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Plus, Edit, Trash2, Eye, DoorOpen, DollarSign } from 'lucide-react';
import { roomService, resortService } from '../../services/api';

interface Room {
  id: string;
  roomNumber: string;
  name: string;
  type: string;
  size: string;
  basePrice: number;
  status: string;
  isActive: boolean;
}

interface Resort {
  id: string;
  name: string;
  slug: string;
}

const AdminRooms = () => {
  const { resortId } = useParams<{ resortId: string }>();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [resort, setResort] = useState<Resort | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (resortId) {
      fetchRooms();
      fetchResort();
    }
  }, [resortId]);

  const fetchResort = async () => {
    try {
      const response: any = await resortService.getAll();
      const foundResort = response.data.resorts.find((r: any) => r.id === resortId);
      if (foundResort) {
        setResort(foundResort);
      }
    } catch (err: any) {
      console.error('Failed to fetch resort:', err);
    }
  };

  const fetchRooms = async () => {
    try {
      console.log('📥 Fetching rooms for resort:', resortId);
      setLoading(true);
      setError('');
      const response: any = await roomService.getByResort(resortId!);
      console.log('📥 Rooms fetched:', response.data.rooms?.length, 'rooms');
      console.log('📥 Room IDs:', response.data.rooms?.map((r: any) => r.id));
      setRooms(response.data.rooms || []);
    } catch (err: any) {
      console.error('❌ Error fetching rooms:', err);
      setError(err.message || 'Failed to load rooms');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    console.log('🗑️ Delete clicked for room ID:', id);
    
    if (!window.confirm('Are you sure you want to delete this room?')) {
      console.log('❌ Delete cancelled by user');
      return;
    }

    console.log('✅ Delete confirmed, calling API...');
    try {
      const response = await roomService.delete(id);
      console.log('✅ Delete API response:', response);
      console.log('🔄 Refreshing room list...');
      await fetchRooms();
      console.log('✅ Room list refreshed');
    } catch (err: any) {
      console.error('❌ Delete failed:', err);
      console.error('Error details:', err.response?.data || err.message);
      alert('Failed to delete room: ' + (err.response?.data?.message || err.message));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-green-100 text-green-800';
      case 'OCCUPIED':
        return 'bg-red-100 text-red-800';
      case 'CLEANING':
        return 'bg-yellow-100 text-yellow-800';
      case 'MAINTENANCE':
        return 'bg-orange-100 text-orange-800';
      case 'BLOCKED':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <DashboardLayout title={resort ? `Rooms - ${resort.name}` : 'Rooms'}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <Link
              to="/admin/resorts"
              className="text-xs font-montserrat text-stone-400 hover:text-stone-600 uppercase tracking-widest mb-2 inline-block"
            >
              ← Back to Resorts
            </Link>
            <h1 className="font-cormorant text-3xl font-light text-gray-900">
              {resort ? resort.name : 'Resort'} - Accommodations
            </h1>
            <p className="text-sm font-montserrat text-stone-500 mt-1">
              Manage suites, villas, and rooms for this resort
            </p>
          </div>
          <Link
            to={`/admin/resorts/${resortId}/rooms/new`}
            className="bg-stone-900 text-white px-6 py-3 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all"
          >
            <Plus size={14} />
            Add Room
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 p-4 rounded">
            <p className="text-sm font-montserrat text-red-600">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-sm font-montserrat text-stone-400">Loading rooms...</p>
          </div>
        ) : rooms.length === 0 ? (
          <div className="bg-white border border-stone-200 p-12 text-center">
            <DoorOpen size={48} className="text-stone-300 mx-auto mb-4" />
            <h3 className="font-cormorant text-2xl font-light text-gray-900 mb-2">
              No Rooms Yet
            </h3>
            <p className="text-sm font-montserrat text-stone-500 mb-6">
              Start by adding your first suite or villa
            </p>
            <Link
              to={`/admin/resorts/${resortId}/rooms/new`}
              className="inline-flex items-center gap-2 bg-stone-900 text-white px-6 py-3 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all"
            >
              <Plus size={14} />
              Add First Room
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-stone-200 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-stone-50 border-b border-stone-200">
                <tr>
                  <th className="text-left px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Room #
                  </th>
                  <th className="text-left px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Name
                  </th>
                  <th className="text-left px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Type
                  </th>
                  <th className="text-left px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Size
                  </th>
                  <th className="text-left px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Price/Night
                  </th>
                  <th className="text-left px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Status
                  </th>
                  <th className="text-right px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {rooms.map((room) => (
                  <tr key={room.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm font-montserrat font-medium text-gray-900">
                        {room.roomNumber}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-montserrat text-gray-900">
                        {room.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-montserrat text-stone-500 uppercase tracking-wide">
                        {room.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-montserrat text-stone-500">
                        {room.size}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-montserrat font-medium text-gray-900">
                        ${room.basePrice}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2 py-1 text-[9px] font-montserrat tracking-widest uppercase rounded ${getStatusColor(
                          room.status
                        )}`}
                      >
                        {room.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/resorts/${resortId}/rooms/${room.id}/pricing`}
                          className="p-2 text-stone-400 hover:text-green-600 transition-colors"
                          title="Manage Pricing"
                        >
                          <DollarSign size={16} />
                        </Link>
                        <Link
                          to={`/resorts/${resort?.slug}`}
                          className="p-2 text-stone-400 hover:text-stone-600 transition-colors"
                          title="View on public site"
                        >
                          <Eye size={16} />
                        </Link>
                        <Link
                          to={`/admin/resorts/${resortId}/rooms/${room.id}`}
                          className="p-2 text-stone-400 hover:text-stone-600 transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </Link>
                        <button
                          onClick={() => handleDelete(room.id)}
                          className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Summary */}
        {!loading && rooms.length > 0 && (
          <div className="bg-stone-50 border border-stone-200 p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">
                  Total Rooms
                </p>
                <p className="font-cormorant text-2xl font-light text-gray-900">
                  {rooms.length}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">
                  Available
                </p>
                <p className="font-cormorant text-2xl font-light text-green-600">
                  {rooms.filter((r) => r.status === 'AVAILABLE').length}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">
                  Occupied
                </p>
                <p className="font-cormorant text-2xl font-light text-red-600">
                  {rooms.filter((r) => r.status === 'OCCUPIED').length}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">
                  Active
                </p>
                <p className="font-cormorant text-2xl font-light text-gray-900">
                  {rooms.filter((r) => r.isActive).length}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AdminRooms;
