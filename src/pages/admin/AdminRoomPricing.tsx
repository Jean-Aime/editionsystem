import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Calendar, Plus, Edit, Trash2, DollarSign, ArrowLeft } from 'lucide-react';
import { pricingService, roomService } from '../../services/api';

interface PricingRule {
  id: string;
  startDate: string;
  endDate: string;
  price: number;
  reason: string | null;
}

interface Room {
  name: string;
  basePrice: number;
}

const AdminRoomPricing = () => {
  const { resortId, roomId } = useParams<{ resortId: string; roomId: string }>();
  const [room, setRoom] = useState<Room | null>(null);
  const [pricing, setPricing] = useState<PricingRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    price: '',
    reason: '',
  });

  useEffect(() => {
    if (roomId) {
      fetchData();
    }
  }, [roomId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Fetch room details
      const roomResponse: any = await roomService.getById(roomId!);
      setRoom({
        name: roomResponse.data.room.name,
        basePrice: parseFloat(roomResponse.data.room.basePrice),
      });

      // Fetch pricing rules
      const pricingResponse: any = await pricingService.getRoomPricing(roomId!);
      setPricing(pricingResponse.data.pricing || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load pricing data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (editingId) {
        await pricingService.updatePricing(editingId, formData);
      } else {
        await pricingService.createPricing(roomId!, formData);
      }
      
      setShowForm(false);
      setEditingId(null);
      setFormData({ startDate: '', endDate: '', price: '', reason: '' });
      fetchData();
    } catch (err: any) {
      setError(err.message || 'Failed to save pricing rule');
    }
  };

  const handleEdit = (rule: PricingRule) => {
    setEditingId(rule.id);
    setFormData({
      startDate: rule.startDate.split('T')[0],
      endDate: rule.endDate.split('T')[0],
      price: rule.price.toString(),
      reason: rule.reason || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this pricing rule?')) return;

    try {
      await pricingService.deletePricing(id);
      fetchData();
    } catch (err: any) {
      alert('Failed to delete pricing rule: ' + err.message);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getDaysBetween = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  return (
    <DashboardLayout title={room ? `Pricing - ${room.name}` : 'Room Pricing'}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <Link
              to={`/admin/resorts/${resortId}/rooms`}
              className="text-xs font-montserrat text-stone-400 hover:text-stone-600 uppercase tracking-widest mb-2 inline-flex items-center gap-2"
            >
              <ArrowLeft size={12} />
              Back to Rooms
            </Link>
            <h1 className="font-cormorant text-3xl font-light text-gray-900">
              {room ? room.name : 'Room'} - Pricing Calendar
            </h1>
            {room && (
              <p className="text-sm font-montserrat text-stone-500 mt-1">
                Base Price: ${room.basePrice}/night
              </p>
            )}
          </div>
          <button
            onClick={() => {
              setShowForm(true);
              setEditingId(null);
              setFormData({ startDate: '', endDate: '', price: '', reason: '' });
            }}
            className="bg-stone-900 text-white px-6 py-3 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all"
          >
            <Plus size={14} />
            Add Pricing Rule
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 p-4 rounded">
            <p className="text-sm font-montserrat text-red-600">{error}</p>
          </div>
        )}

        {/* Pricing Form */}
        {showForm && (
          <div className="bg-white border border-stone-200 shadow-sm p-8">
            <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4 mb-6">
              {editingId ? 'Edit Pricing Rule' : 'Add New Pricing Rule'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Price per Night ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. 3500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Reason (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
                    placeholder="e.g. Christmas Premium"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="bg-stone-900 text-white px-8 py-3 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all"
                >
                  {editingId ? 'Update Rule' : 'Create Rule'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData({ startDate: '', endDate: '', price: '', reason: '' });
                  }}
                  className="border border-stone-900 text-stone-900 px-8 py-3 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-900 hover:text-white transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Pricing Rules List */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-sm font-montserrat text-stone-400">Loading pricing rules...</p>
          </div>
        ) : pricing.length === 0 ? (
          <div className="bg-white border border-stone-200 p-12 text-center">
            <Calendar size={48} className="text-stone-300 mx-auto mb-4" />
            <h3 className="font-cormorant text-2xl font-light text-gray-900 mb-2">
              No Pricing Rules Yet
            </h3>
            <p className="text-sm font-montserrat text-stone-500 mb-6">
              Add special pricing for holidays, seasons, or events
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 bg-stone-900 text-white px-6 py-3 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all"
            >
              <Plus size={14} />
              Add First Rule
            </button>
          </div>
        ) : (
          <div className="bg-white border border-stone-200 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-stone-50 border-b border-stone-200">
                <tr>
                  <th className="text-left px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Date Range
                  </th>
                  <th className="text-left px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Duration
                  </th>
                  <th className="text-left px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Price/Night
                  </th>
                  <th className="text-left px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Reason
                  </th>
                  <th className="text-right px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {pricing.map((rule) => (
                  <tr key={rule.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-sm font-montserrat text-gray-900">
                        {formatDate(rule.startDate)} - {formatDate(rule.endDate)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-montserrat text-stone-500">
                        {getDaysBetween(rule.startDate, rule.endDate)} nights
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <DollarSign size={14} className="text-stone-400" />
                        <span className="text-sm font-montserrat font-medium text-gray-900">
                          ${rule.price}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-montserrat text-stone-600">
                        {rule.reason || '-'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(rule)}
                          className="p-2 text-stone-400 hover:text-blue-600 transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(rule.id)}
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

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 p-6">
          <h4 className="font-montserrat text-xs font-bold text-blue-900 uppercase tracking-widest mb-2">
            How Pricing Works
          </h4>
          <ul className="text-sm font-montserrat text-blue-800 space-y-1">
            <li>• Base price is used when no special pricing rule applies</li>
            <li>• Special pricing rules override the base price for specific dates</li>
            <li>• If dates overlap, the most recently created rule takes priority</li>
            <li>• Pricing is calculated per night when guests book</li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminRoomPricing;
