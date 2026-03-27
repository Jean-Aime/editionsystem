import { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import { Calendar, DollarSign } from 'lucide-react';
import { resortService } from '../../services/api';

interface Resort {
  id: string;
  name: string;
  slug: string;
}

const AdminCalendar = () => {
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [selectedResort, setSelectedResort] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [priceForm, setPriceForm] = useState({
    startDate: '',
    endDate: '',
    price: ''
  });

  useEffect(() => {
    fetchResorts();
  }, []);

  const fetchResorts = async () => {
    try {
      const response: any = await resortService.getAll();
      const resortsList = response.data.resorts || [];
      setResorts(resortsList);

      if (resortsList.length > 0 && !selectedResort) {
        setSelectedResort(resortsList[0].id);
      }
    } catch (err: any) {
      setError('Failed to load resorts');
    }
  };

  const handleSetPrice = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const token = localStorage.getItem('token');

      console.log('💰 Setting resort price:', {
        resortId: selectedResort,
        startDate: priceForm.startDate,
        endDate: priceForm.endDate,
        price: priceForm.price
      });

      const response = await fetch(`${API_URL}/api/resort-pricing/set`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          resortId: selectedResort,
          startDate: priceForm.startDate,
          endDate: priceForm.endDate,
          price: parseFloat(priceForm.price)
        })
      });

      const data = await response.json();

      if (data.status === 'success') {
        setSuccess(`✅ Prices set successfully for ${data.data.daysUpdated} days!`);
        setPriceForm({ startDate: '', endDate: '', price: '' });
        console.log('✅ Success:', data);
      } else {
        setError(data.message || 'Failed to set prices');
        console.error('❌ Error:', data);
      }
    } catch (err: any) {
      console.error('❌ Error setting prices:', err);
      setError(err.message || 'Failed to set prices');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Calendar Management">
      {error && (
        <div className="bg-red-50 border border-red-200 p-4 mb-6 rounded-lg">
          <p className="text-sm font-montserrat text-red-600">{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 p-4 mb-6 rounded-lg">
          <p className="text-sm font-montserrat text-green-600">{success}</p>
        </div>
      )}

      {/* Resort Selection */}
      <div className="bg-white border border-stone-200 shadow-sm rounded-lg p-6 mb-6">
        <div>
          <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
            Select Resort
          </label>
          <select
            value={selectedResort}
            onChange={(e) => setSelectedResort(e.target.value)}
            className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
          >
            <option value="">Choose a resort...</option>
            {resorts.map(resort => (
              <option key={resort.id} value={resort.id}>{resort.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Pricing Form */}
      {selectedResort && (
        <div className="bg-white border border-stone-200 shadow-sm rounded-lg">
          <div className="border-b border-stone-100">
            <div className="flex space-x-8 px-6">
              <div className="py-4 border-b-2 border-stone-900 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 text-gray-900">
                <DollarSign size={14} />
                Set Resort Pricing
              </div>
            </div>
          </div>

          <div className="p-6">
            <form onSubmit={handleSetPrice} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={priceForm.startDate}
                    onChange={(e) => setPriceForm({ ...priceForm, startDate: e.target.value })}
                    className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={priceForm.endDate}
                    onChange={(e) => setPriceForm({ ...priceForm, endDate: e.target.value })}
                    className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
                  Price per Night ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={priceForm.price}
                  onChange={(e) => setPriceForm({ ...priceForm, price: e.target.value })}
                  className="w-full px-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                  placeholder="e.g., 5000"
                  required
                />
                <p className="text-[9px] font-montserrat text-stone-500 mt-2">
                  💡 This price will be displayed on the public calendar for all selected dates
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-stone-900 text-white py-3 px-6 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 disabled:bg-stone-400 disabled:cursor-not-allowed transition-colors rounded"
              >
                {loading ? 'Setting Prices...' : 'Set Custom Price'}
              </button>
            </form>

            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded">
              <h4 className="text-[10px] font-montserrat tracking-widest uppercase text-blue-900 mb-2 font-bold">
                How This Works:
              </h4>
              <ul className="text-[9px] font-montserrat text-blue-800 space-y-1">
                <li>✅ Select a resort from the dropdown above</li>
                <li>✅ Choose the date range (start and end date)</li>
                <li>✅ Enter one price that applies to all dates</li>
                <li>✅ Price is saved directly for the resort</li>
                <li>✅ Public calendar will display this price automatically</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {!selectedResort && (
        <div className="bg-white border border-stone-200 shadow-sm rounded-lg p-12 text-center">
          <Calendar size={48} className="text-stone-300 mx-auto mb-4" />
          <p className="text-xs font-montserrat text-stone-400 uppercase tracking-widest">
            Select a resort to manage pricing
          </p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminCalendar;
