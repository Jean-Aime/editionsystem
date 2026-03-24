import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DateRangeCalendar from '../components/admin/DateRangeCalendar';
import { Calendar, Users, CreditCard, CheckCircle } from 'lucide-react';

interface Room {
  id: number;
  name: string;
  type: string;
  basePrice: number;
  maxOccupancy: number;
  images: string[];
  amenities: string[];
}

interface Resort {
  id: number;
  name: string;
  slug: string;
  location: string;
  description: string;
  images: string[];
}

export default function BookingFlow() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [resort, setResort] = useState<Resort | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  // Booking data
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedRooms, setSelectedRooms] = useState<number[]>([]);
  const [guestInfo, setGuestInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  useEffect(() => {
    fetchResortAndRooms();
  }, [slug]);

  const fetchResortAndRooms = async () => {
    try {
      const resortRes = await fetch(`http://localhost:5000/api/resorts/${slug}`);
      const resortData = await resortRes.json();
      setResort(resortData);

      const roomsRes = await fetch(`http://localhost:5000/api/resorts/${slug}/rooms`);
      const roomsData = await roomsRes.json();
      setRooms(roomsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    return Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = () => {
    const nights = calculateNights();
    const roomTotal = selectedRooms.reduce((sum, roomId) => {
      const room = rooms.find(r => r.id === roomId);
      return sum + (room?.basePrice || 0);
    }, 0);
    const subtotal = roomTotal * nights;
    const tax = subtotal * 0.1;
    return { subtotal, tax, total: subtotal + tax };
  };

  const handleDateSelect = (start: Date | null, end: Date | null) => {
    setCheckIn(start);
    setCheckOut(end);
  };

  const handleRoomToggle = (roomId: number) => {
    setSelectedRooms(prev =>
      prev.includes(roomId) ? prev.filter(id => id !== roomId) : [...prev, roomId]
    );
  };

  const handleSubmitBooking = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login', { state: { from: `/booking/${slug}` } });
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          resortId: resort?.id,
          checkInDate: checkIn,
          checkOutDate: checkOut,
          numberOfAdults: adults,
          numberOfChildren: children,
          roomIds: selectedRooms,
          specialRequests: guestInfo.specialRequests
        })
      });

      if (response.ok) {
        const booking = await response.json();
        navigate(`/booking-confirmation/${booking.id}`);
      }
    } catch (error) {
      console.error('Error creating booking:', error);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">{resort?.name}</h1>
          <p className="text-gray-600">{resort?.location}</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-center space-x-8">
            <div className={`flex items-center ${step >= 1 ? 'text-orange-600' : 'text-gray-400'}`}>
              <Calendar className="w-5 h-5 mr-2" />
              <span className="font-medium">Dates</span>
            </div>
            <div className={`flex items-center ${step >= 2 ? 'text-orange-600' : 'text-gray-400'}`}>
              <Users className="w-5 h-5 mr-2" />
              <span className="font-medium">Rooms</span>
            </div>
            <div className={`flex items-center ${step >= 3 ? 'text-orange-600' : 'text-gray-400'}`}>
              <CreditCard className="w-5 h-5 mr-2" />
              <span className="font-medium">Details</span>
            </div>
            <div className={`flex items-center ${step >= 4 ? 'text-orange-600' : 'text-gray-400'}`}>
              <CheckCircle className="w-5 h-5 mr-2" />
              <span className="font-medium">Confirm</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Step 1: Date Selection */}
        {step === 1 && (
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold mb-6">Select Your Dates</h2>
            
            <div className="mb-6 flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Adults</label>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    className="px-3 py-1 border rounded"
                  >
                    -
                  </button>
                  <span className="px-4">{adults}</span>
                  <button
                    onClick={() => setAdults(adults + 1)}
                    className="px-3 py-1 border rounded"
                  >
                    +
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Children</label>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    className="px-3 py-1 border rounded"
                  >
                    -
                  </button>
                  <span className="px-4">{children}</span>
                  <button
                    onClick={() => setChildren(children + 1)}
                    className="px-3 py-1 border rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <DateRangeCalendar
              onDateSelect={handleDateSelect}
              selectedStart={checkIn}
              selectedEnd={checkOut}
            />

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setStep(2)}
                disabled={!checkIn || !checkOut}
                className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Continue to Rooms
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Room Selection */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold mb-4">Select Your Rooms</h2>
              <p className="text-gray-600 mb-6">
                {checkIn?.toLocaleDateString()} - {checkOut?.toLocaleDateString()} ({calculateNights()} nights)
              </p>

              <div className="space-y-4">
                {rooms.map(room => (
                  <div
                    key={room.id}
                    className={`border rounded-lg p-4 cursor-pointer transition ${
                      selectedRooms.includes(room.id) ? 'border-orange-600 bg-orange-50' : 'border-gray-200'
                    }`}
                    onClick={() => handleRoomToggle(room.id)}
                  >
                    <div className="flex items-start space-x-4">
                      <input
                        type="checkbox"
                        checked={selectedRooms.includes(room.id)}
                        onChange={() => handleRoomToggle(room.id)}
                        className="mt-1"
                      />
                      {room.images?.[0] && (
                        <img src={room.images[0]} alt={room.name} className="w-32 h-24 object-cover rounded" />
                      )}
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{room.name}</h3>
                        <p className="text-gray-600 text-sm">{room.type}</p>
                        <p className="text-sm text-gray-500">Max {room.maxOccupancy} guests</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {room.amenities?.slice(0, 3).map((amenity, idx) => (
                            <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-orange-600">${room.basePrice}</p>
                        <p className="text-sm text-gray-500">per night</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={selectedRooms.length === 0}
                className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-300"
              >
                Continue to Details
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Guest Details */}
        {step === 3 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold mb-6">Guest Information</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      value={guestInfo.firstName}
                      onChange={(e) => setGuestInfo({ ...guestInfo, firstName: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                      type="text"
                      value={guestInfo.lastName}
                      onChange={(e) => setGuestInfo({ ...guestInfo, lastName: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={guestInfo.email}
                    onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={guestInfo.phone}
                    onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
                  <textarea
                    value={guestInfo.specialRequests}
                    onChange={(e) => setGuestInfo({ ...guestInfo, specialRequests: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Booking Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6 h-fit">
              <h3 className="text-xl font-bold mb-4">Booking Summary</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-in</span>
                  <span className="font-medium">{checkIn?.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-out</span>
                  <span className="font-medium">{checkOut?.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Nights</span>
                  <span className="font-medium">{calculateNights()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Guests</span>
                  <span className="font-medium">{adults} adults, {children} children</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rooms</span>
                  <span className="font-medium">{selectedRooms.length}</span>
                </div>
              </div>

              <div className="border-t mt-4 pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${calculateTotal().subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (10%)</span>
                  <span>${calculateTotal().tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-orange-600">${calculateTotal().total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleSubmitBooking}
                disabled={!guestInfo.firstName || !guestInfo.email}
                className="w-full mt-6 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-300"
              >
                Complete Booking
              </button>

              <button
                onClick={() => setStep(2)}
                className="w-full mt-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
