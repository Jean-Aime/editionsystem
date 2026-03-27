import { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import { Calendar, DollarSign } from 'lucide-react';
import { resortService } from '../../services/api';

interface Resort {
  id: string;
  name: string;
  slug: string;
}

const AdminResortPricing = () => {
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
    <DashboardLayout title="Resort Pricing (NEW SYSTEM)">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="text-blue-600" size={24} />
            <h2 className="text-xl font-bold">Set Resort Prices Directly</h2>
          </div>
          <p className="text-sm text-gray-600">
            New simplified approach: Set one price per date for the entire resort (not per room)
          </p>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded">
            <p className="text-green-800 text-sm">{success}</p>
          </div>
        )}

        <div className="space-y-6">
          {/* Resort Selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Resort
            </label>
            <select
              value={selectedResort}
              onChange={(e) => setSelectedResort(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Choose a resort...</option>
              {resorts.map((resort) => (
                <option key={resort.id} value={resort.id}>
                  {resort.name}
                </option>
              ))}
            </select>
          </div>

          {/* Price Form */}
          {selectedResort && (
            <form onSubmit={handleSetPrice} className="space-y-4 border-t pt-6">
              <div className="flex items-center gap-2 mb-4">
                <DollarSign className="text-green-600" size={20} />
                <h3 className="text-lg font-semibold">Set Price for Date Range</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={priceForm.startDate}
                    onChange={(e) => setPriceForm({ ...priceForm, startDate: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={priceForm.endDate}
                    onChange={(e) => setPriceForm({ ...priceForm, endDate: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price per Night ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={priceForm.price}
                  onChange={(e) => setPriceForm({ ...priceForm, price: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 5000"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  This price will be displayed on the public calendar for all selected dates
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Setting Prices...' : 'Set Resort Price'}
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">How This Works:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>✅ Select a resort</li>
            <li>✅ Choose date range (start and end date)</li>
            <li>✅ Enter one price that applies to all dates</li>
            <li>✅ Price is saved directly for the resort (not per room)</li>
            <li>✅ Public calendar will display this price automatically</li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminResortPricing;
