import { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import { Calendar, DollarSign, Ban, Trash2, Plus } from 'lucide-react';
import { resortService, calendarService } from '../../services/api';

interface Resort {
  id: string;
  name: string;
  slug: string;
}

interface Room {
  id: string;
  name: string;
  type: string;
  basePrice: number;
}

interface DateBlock {
  id: number;
  roomId: string;
  startDate: string;
  endDate: string;
  reason: string;
  type: string;
}

interface PriceOverride {
  id: number;
  roomId: string;
  startDate: string;
  endDate: string;
  price: number;
}

const AdminCalendar = () => {
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [selectedResort, setSelectedResort] = useState<string>('');
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'view' | 'block' | 'price'>('view');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [blockForm, setBlockForm] = useState({
    startDate: '',
    endDate: '',
    reason: '',
    type: 'BLOCKED'
  });

  const [priceForm, setPriceForm] = useState({
    startDate: '',
    endDate: '',
    price: ''
  });

  const [dateBlocks, setDateBlocks] = useState<DateBlock[]>([]);
  const [priceOverrides, setPriceOverrides] = useState<PriceOverride[]>([]);

  useEffect(() => {
    fetchResorts();
  }, []);

  useEffect(() => {
    if (selectedResort && !selectedRoom) {
      fetchRooms();
    }
  }, [selectedResort]);

  useEffect(() => {
    if (selectedRoom) {
      fetchDateBlocks();
      fetchPriceOverrides();
    }
  }, [selectedRoom]);

  const fetchResorts = async () => {
    try {
      const response: any = await resortService.getAll();
      const resortsList = response.data.resorts || [];
      setResorts(resortsList);

      // Auto-select the first resort to immediately show data
      if (resortsList.length > 0 && !selectedResort) {
        setSelectedResort(resortsList[0].id);
      }
    } catch (err: any) {
      setError('Failed to load resorts');
    }
  };

  const fetchRooms = async () => {
    try {
      const resort = resorts.find(r => r.id === selectedResort);
      if (!resort) return;

      const response: any = await resortService.getBySlug(resort.slug);
      const roomsList = response.data.resort.rooms || [];
      setRooms(roomsList);

      // Auto-select the first room to immediately fetch calendar data
      if (roomsList.length > 0 && !selectedRoom) {
        setSelectedRoom(roomsList[0].id);
      }
    } catch (err: any) {
      setError('Failed to load rooms');
    }
  };

  const fetchDateBlocks = async () => {
    try {
      console.log('Fetching blocked dates for room:', selectedRoom);
      const response = await calendarService.getBlockedDates(selectedRoom);
      console.log('Blocked dates response:', response);
      setDateBlocks(response.data || []);
    } catch (err) {
      console.error('Error fetching blocked dates:', err);
      setDateBlocks([]);
    }
  };

  const fetchPriceOverrides = async () => {
    try {
      console.log('Fetching price overrides for room:', selectedRoom);
      const response = await calendarService.getPriceOverrides(selectedRoom);
      console.log('Price overrides response:', response);
      setPriceOverrides(response.data || []);
    } catch (err) {
      console.error('Error fetching price overrides:', err);
      setPriceOverrides([]);
    }
  };

  const handleBlockDates = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.blockDates({
        roomId: selectedRoom,
        startDate: blockForm.startDate,
        endDate: blockForm.endDate,
        reason: blockForm.reason,
        type: blockForm.type
      });

      setBlockForm({ startDate: '', endDate: '', reason: '', type: 'BLOCKED' });
      fetchDateBlocks();
      setActiveTab('view');
    } catch (err: any) {
      setError(err.message || 'Failed to block dates');
    } finally {
      setLoading(false);
    }
  };

  const handleSetPrice = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.setPriceOverride({
        roomId: selectedRoom,
        startDate: priceForm.startDate,
        endDate: priceForm.endDate,
        price: parseFloat(priceForm.price)
      });

      setPriceForm({ startDate: '', endDate: '', price: '' });
      fetchPriceOverrides();
      setActiveTab('view');
    } catch (err: any) {
      setError(err.message || 'Failed to set price');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBlock = async (id: number) => {
    if (!confirm('Remove this date block?')) return;

    try {
      await calendarService.deleteBlock(id);
      fetchDateBlocks();
    } catch (err: any) {
      alert('Failed to delete block');
    }
  };

  const handleDeletePrice = async (id: number) => {
    if (!confirm('Remove this price override?')) return;

    try {
      await calendarService.deletePriceOverride(id);
      fetchPriceOverrides();
    } catch (err: any) {
      alert('Failed to delete price');
    }
  };

  return (
    <DashboardLayout title="Calendar Management">
      {error && (
        <div className="bg-red-50 border border-red-200 p-4 mb-6 rounded-lg">
          <p className="text-sm font-montserrat text-red-600">{error}</p>
        </div>
      )}

      {/* Resort & Room Selection */}
      <div className="bg-white border border-stone-200 shadow-sm rounded-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Select Resort</label>
            <select
              value={selectedResort}
              onChange={(e) => {
                setSelectedResort(e.target.value);
                setSelectedRoom('');
              }}
              className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
            >
              <option value="">Choose a resort...</option>
              {resorts.map(resort => (
                <option key={resort.id} value={resort.id}>{resort.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Select Room</label>
            <select
              value={selectedRoom}
              onChange={(e) => {
                console.log('Room selected:', e.target.value);
                setSelectedRoom(e.target.value);
              }}
              disabled={!selectedResort}
              className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded disabled:bg-stone-50 disabled:text-stone-400"
            >
              <option value="">Choose a room...</option>
              {rooms.map(room => (
                <option key={room.id} value={room.id}>
                  {room.name} - ${room.basePrice}/night
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {selectedRoom ? (
        <div className="bg-white border border-stone-200 shadow-sm rounded-lg">
          {/* Tabs */}
          <div className="border-b border-stone-100">
            <div className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('view')}
                className={`py-4 border-b-2 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 transition-colors ${activeTab === 'view'
                    ? 'border-stone-900 text-gray-900'
                    : 'border-transparent text-stone-400 hover:text-gray-900'
                  }`}
              >
                <Calendar size={14} />
                View Calendar
              </button>
              <button
                onClick={() => setActiveTab('block')}
                className={`py-4 border-b-2 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 transition-colors ${activeTab === 'block'
                    ? 'border-stone-900 text-gray-900'
                    : 'border-transparent text-stone-400 hover:text-gray-900'
                  }`}
              >
                <Ban size={14} />
                Block Dates
              </button>
              <button
                onClick={() => setActiveTab('price')}
                className={`py-4 border-b-2 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 transition-colors ${activeTab === 'price'
                    ? 'border-stone-900 text-gray-900'
                    : 'border-transparent text-stone-400 hover:text-gray-900'
                  }`}
              >
                <DollarSign size={14} />
                Set Pricing
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* View Tab */}
            {activeTab === 'view' && (
              <div className="space-y-8">
                {/* Blocked Dates */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-cormorant text-xl tracking-wide uppercase">Blocked Dates</h3>
                    <button
                      onClick={() => setActiveTab('block')}
                      className="text-[10px] font-montserrat tracking-widest text-stone-400 hover:text-gray-900 transition-colors uppercase flex items-center gap-2"
                    >
                      <Plus size={12} />
                      Add Block
                    </button>
                  </div>
                  {dateBlocks.length === 0 ? (
                    <div className="bg-stone-50 border border-stone-100 p-8 text-center rounded">
                      <Ban size={24} className="text-stone-300 mx-auto mb-2" />
                      <p className="text-xs font-montserrat text-stone-400">No blocked dates</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {dateBlocks.map(block => (
                        <div key={block.id} className="flex items-center justify-between bg-stone-50 border border-stone-100 p-4 rounded hover:bg-stone-100 transition-colors">
                          <div className="flex items-center gap-4">
                            <Ban size={16} className="text-red-600" />
                            <div>
                              <p className="text-xs font-montserrat font-bold text-gray-900">
                                {new Date(block.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} — {new Date(block.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                              </p>
                              <p className="text-[10px] font-montserrat text-stone-500 mt-1">{block.reason}</p>
                              <span className="inline-block mt-2 text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full bg-red-50 text-red-600">
                                {block.type}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleDeleteBlock(block.id)}
                            className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                            title="Remove"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Price Overrides */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-cormorant text-xl tracking-wide uppercase">Price Overrides</h3>
                    <button
                      onClick={() => setActiveTab('price')}
                      className="text-[10px] font-montserrat tracking-widest text-stone-400 hover:text-gray-900 transition-colors uppercase flex items-center gap-2"
                    >
                      <Plus size={12} />
                      Add Price
                    </button>
                  </div>
                  {priceOverrides.length === 0 ? (
                    <div className="bg-stone-50 border border-stone-100 p-8 text-center rounded">
                      <DollarSign size={24} className="text-stone-300 mx-auto mb-2" />
                      <p className="text-xs font-montserrat text-stone-400">No price overrides</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {priceOverrides.map(price => (
                        <div key={price.id} className="flex items-center justify-between bg-stone-50 border border-stone-100 p-4 rounded hover:bg-stone-100 transition-colors">
                          <div className="flex items-center gap-4">
                            <DollarSign size={16} className="text-emerald-600" />
                            <div>
                              <p className="text-xs font-montserrat font-bold text-gray-900">
                                {new Date(price.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} — {new Date(price.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                              </p>
                              <p className="text-lg font-montserrat font-bold text-emerald-600 mt-1">${price.price}/night</p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleDeletePrice(price.id)}
                            className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                            title="Remove"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Block Dates Tab */}
            {activeTab === 'block' && (
              <form onSubmit={handleBlockDates} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Start Date</label>
                    <input
                      type="date"
                      value={blockForm.startDate}
                      onChange={(e) => setBlockForm({ ...blockForm, startDate: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">End Date</label>
                    <input
                      type="date"
                      value={blockForm.endDate}
                      onChange={(e) => setBlockForm({ ...blockForm, endDate: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Block Type</label>
                  <select
                    value={blockForm.type}
                    onChange={(e) => setBlockForm({ ...blockForm, type: e.target.value })}
                    className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                  >
                    <option value="BLOCKED">Blocked (Unavailable)</option>
                    <option value="MAINTENANCE">Maintenance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Reason</label>
                  <textarea
                    value={blockForm.reason}
                    onChange={(e) => setBlockForm({ ...blockForm, reason: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    placeholder="e.g., Room renovation, Private event, etc."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-stone-900 text-white py-3 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all rounded disabled:opacity-50"
                >
                  {loading ? 'Blocking...' : 'Block Dates'}
                </button>
              </form>
            )}

            {/* Set Pricing Tab */}
            {activeTab === 'price' && (
              <form onSubmit={handleSetPrice} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Start Date</label>
                    <input
                      type="date"
                      value={priceForm.startDate}
                      onChange={(e) => setPriceForm({ ...priceForm, startDate: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">End Date</label>
                    <input
                      type="date"
                      value={priceForm.endDate}
                      onChange={(e) => setPriceForm({ ...priceForm, endDate: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Price per Night ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={priceForm.price}
                    onChange={(e) => setPriceForm({ ...priceForm, price: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    placeholder="e.g., 299.99"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-100 p-4 rounded">
                  <p className="text-xs font-montserrat text-blue-800">
                    💡 This will override the base room price for the selected date range. Users will see this custom price on the booking calendar.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-stone-900 text-white py-3 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all rounded disabled:opacity-50"
                >
                  {loading ? 'Setting...' : 'Set Custom Price'}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white border border-stone-200 shadow-sm rounded-lg p-12 text-center">
          <Calendar size={48} className="text-stone-300 mx-auto mb-4" />
          <h3 className="font-cormorant text-xl tracking-wide uppercase text-gray-900 mb-2">Select a Resort and Room</h3>
          <p className="text-xs font-montserrat text-stone-400">Choose a resort and room to manage calendar settings</p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminCalendar;
