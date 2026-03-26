import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import DateRangeCalendar from '../../components/admin/DateRangeCalendar';
import { Save, X, Search, Plus, Minus } from 'lucide-react';
import { resortService, bookingService } from '../../services/api';

interface Guest {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface Room {
  id: string;
  name: string;
  type: string;
  basePrice: string;
  status: string;
  maxOccupancy: number;
}

const AdminBookingForm = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Guest & Resort, 2: Dates & Rooms, 3: Confirm
  
  // Form data
  const [guest, setGuest] = useState<Guest>({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });
  const [searchEmail, setSearchEmail] = useState('');
  const [resortId, setResortId] = useState('');
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);
  const [specialRequests, setSpecialRequests] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('PENDING');
  const [bookingStatus, setBookingStatus] = useState('CONFIRMED');

  // Data
  const [resorts, setResorts] = useState<any[]>([]);
  const [availableRooms, setAvailableRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResorts();
  }, []);

  useEffect(() => {
    if (resortId && checkIn && checkOut) {
      checkAvailability();
    }
  }, [resortId, checkIn, checkOut]);

  const fetchResorts = async () => {
    try {
      const response = await resortService.getAll();
      setResorts(response.data.resorts || []);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const searchGuest = async () => {
    if (!searchEmail) return;
    
    try {
      setLoading(true);
      // In production, call API to search guest by email
      // For now, just clear the form
      alert('Guest search feature - connect to API');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const checkAvailability = async () => {
    if (!resortId || !checkIn || !checkOut) return;

    try {
      setLoading(true);
      const response = await api.checkAvailability({
        resortId,
        checkInDate: checkIn.toISOString().split('T')[0],
        checkOutDate: checkOut.toISOString().split('T')[0],
        adults,
        children
      });
      setAvailableRooms(response.data.rooms || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleRoomSelection = (roomId: string) => {
    setSelectedRooms(prev => 
      prev.includes(roomId) 
        ? prev.filter(id => id !== roomId)
        : [...prev, roomId]
    );
  };

  const calculateTotal = () => {
    if (!checkIn || !checkOut || selectedRooms.length === 0) return { subtotal: 0, tax: 0, total: 0, nights: 0 };

    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
    const selectedRoomData = availableRooms.filter(room => selectedRooms.includes(room.id));
    const subtotal = selectedRoomData.reduce((sum, room) => sum + (Number(room.basePrice) * nights), 0);
    const tax = subtotal * 0.15; // 15% tax
    const total = subtotal + tax;

    return { subtotal, tax, total, nights };
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (!guest.email || !guest.firstName || !guest.lastName) {
        alert('Please fill in guest information');
        return;
      }

      if (!resortId || !checkIn || !checkOut) {
        alert('Please select resort and dates');
        return;
      }

      if (selectedRooms.length === 0) {
        alert('Please select at least one room');
        return;
      }

      const bookingData = {
        resortId,
        roomIds: selectedRooms,
        checkInDate: checkIn.toISOString().split('T')[0],
        checkOutDate: checkOut.toISOString().split('T')[0],
        adults,
        children,
        specialRequests
      };

      await bookingService.create(bookingData);
      alert('Booking created successfully!');
      navigate('/admin/bookings');
    } catch (err: any) {
      alert('Failed to create booking: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const pricing = calculateTotal();

  return (
    <DashboardLayout title="Create New Booking">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white border border-stone-200 shadow-sm rounded-lg p-4 md:p-6 lg:p-8">
          
          {/* Step 1: Guest Information & Resort Selection */}
          <div className="mb-8">
            <h2 className="text-lg font-cormorant font-bold text-gray-900 mb-4 pb-2 border-b">
              1. Guest Information
            </h2>
            
            {/* Search Existing Guest */}
            <div className="mb-4">
              <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                Search Existing Guest
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                  placeholder="Enter email address..."
                  className="flex-1 px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                />
                <button
                  onClick={searchGuest}
                  className="px-6 py-2 bg-stone-900 text-white text-xs font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors rounded flex items-center gap-2"
                >
                  <Search size={14} />
                  Search
                </button>
              </div>
            </div>

            <p className="text-xs font-montserrat text-stone-500 text-center my-4">OR CREATE NEW GUEST</p>

            {/* Guest Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  value={guest.firstName}
                  onChange={(e) => setGuest({...guest, firstName: e.target.value})}
                  className="w-full px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                />
              </div>
              <div>
                <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  value={guest.lastName}
                  onChange={(e) => setGuest({...guest, lastName: e.target.value})}
                  className="w-full px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                />
              </div>
              <div>
                <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={guest.email}
                  onChange={(e) => setGuest({...guest, email: e.target.value})}
                  className="w-full px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                />
              </div>
              <div>
                <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  value={guest.phone}
                  onChange={(e) => setGuest({...guest, phone: e.target.value})}
                  className="w-full px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                />
              </div>
            </div>

            {/* Resort Selection */}
            <div className="mt-6">
              <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                Select Resort *
              </label>
              <select
                value={resortId}
                onChange={(e) => setResortId(e.target.value)}
                className="w-full px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
              >
                <option value="">Choose a resort...</option>
                {resorts.map(resort => (
                  <option key={resort.id} value={resort.id}>{resort.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Step 2: Dates & Guest Count */}
          {resortId && (
            <div className="mb-8">
              <h2 className="text-lg font-cormorant font-bold text-gray-900 mb-4 pb-2 border-b">
                2. Select Dates & Guests
              </h2>

              {/* Adults & Children */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                    Adults
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors rounded"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="text-2xl font-montserrat font-bold w-12 text-center">{adults}</span>
                    <button
                      onClick={() => setAdults(adults + 1)}
                      className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors rounded"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                    Children
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors rounded"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="text-2xl font-montserrat font-bold w-12 text-center">{children}</span>
                    <button
                      onClick={() => setChildren(children + 1)}
                      className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors rounded"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Date Range Calendar */}
              <DateRangeCalendar
                checkIn={checkIn}
                checkOut={checkOut}
                onDateSelect={(start, end) => {
                  setCheckIn(start);
                  setCheckOut(end);
                }}
                resortId={resortId}
              />
            </div>
          )}

          {/* Step 3: Room Selection */}
          {availableRooms.length > 0 && checkIn && checkOut && (
            <div className="mb-8">
              <h2 className="text-lg font-cormorant font-bold text-gray-900 mb-4 pb-2 border-b">
                3. Select Rooms
              </h2>

              <div className="space-y-3">
                {availableRooms.map(room => (
                  <label
                    key={room.id}
                    className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedRooms.includes(room.id)
                        ? 'border-stone-900 bg-stone-50'
                        : 'border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        type="checkbox"
                        checked={selectedRooms.includes(room.id)}
                        onChange={() => toggleRoomSelection(room.id)}
                        className="w-5 h-5"
                      />
                      <div>
                        <p className="text-sm font-montserrat font-bold text-gray-900">{room.name}</p>
                        <p className="text-xs font-montserrat text-stone-500">{room.type} • Max {room.maxOccupancy} guests</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-montserrat font-bold text-gray-900">${Number(room.basePrice).toLocaleString()}</p>
                      <p className="text-xs font-montserrat text-stone-500">per night</p>
                    </div>
                  </label>
                ))}
              </div>

              {/* Pricing Summary */}
              {selectedRooms.length > 0 && (
                <div className="mt-6 bg-stone-50 border border-stone-200 rounded-lg p-6">
                  <div className="space-y-2 text-sm font-montserrat">
                    <div className="flex justify-between">
                      <span className="text-stone-600">Subtotal ({pricing.nights} nights)</span>
                      <span className="font-bold">${pricing.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-600">Tax (15%)</span>
                      <span className="font-bold">${pricing.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-stone-300 text-lg">
                      <span className="font-bold">Total</span>
                      <span className="font-bold">${pricing.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Additional Options */}
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                    Special Requests
                  </label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    placeholder="Any special requests or notes..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                      Payment Status
                    </label>
                    <select
                      value={paymentStatus}
                      onChange={(e) => setPaymentStatus(e.target.value)}
                      className="w-full px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    >
                      <option value="PENDING">Pending</option>
                      <option value="COMPLETED">Paid</option>
                      <option value="PARTIALLY_REFUNDED">Partial</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-montserrat tracking-widest text-stone-600 uppercase mb-2">
                      Booking Status
                    </label>
                    <select
                      value={bookingStatus}
                      onChange={(e) => setBookingStatus(e.target.value)}
                      className="w-full px-4 py-2 border border-stone-200 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
                    >
                      <option value="PENDING">Pending</option>
                      <option value="CONFIRMED">Confirmed</option>
                      <option value="CHECKED_IN">Checked In</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t">
            <button
              onClick={() => navigate('/admin/bookings')}
              className="flex-1 sm:flex-none border border-stone-200 text-stone-600 px-6 py-3 text-xs font-montserrat tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-stone-50 transition-all rounded"
            >
              <X size={16} />
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading || selectedRooms.length === 0}
              className="flex-1 sm:flex-none bg-stone-900 text-white px-6 py-3 text-xs font-montserrat tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-stone-800 transition-all rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={16} />
              {loading ? 'Creating...' : 'Create Booking'}
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminBookingForm;
