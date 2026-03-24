import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Calendar, MapPin, Users, CreditCard } from 'lucide-react';

interface Booking {
  id: number;
  bookingNumber: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfAdults: number;
  numberOfChildren: number;
  totalAmount: number;
  status: string;
  resort: {
    name: string;
    location: string;
  };
  rooms: Array<{
    room: {
      name: string;
      type: string;
    };
  }>;
}

export default function BookingConfirmation() {
  const { id } = useParams();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooking();
  }, [id]);

  const fetchBooking = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/bookings/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setBooking(data);
    } catch (error) {
      console.error('Error fetching booking:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!booking) return <div className="min-h-screen flex items-center justify-center">Booking not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm p-8">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
            <p className="text-gray-600">Your reservation has been successfully created</p>
            <p className="text-sm text-gray-500 mt-2">Booking Number: <span className="font-mono font-bold">{booking.bookingNumber}</span></p>
          </div>

          {/* Booking Details */}
          <div className="border-t border-b py-6 space-y-4">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="font-bold text-gray-900">{booking.resort.name}</p>
                <p className="text-gray-600">{booking.resort.location}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Calendar className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="font-bold text-gray-900">Check-in & Check-out</p>
                <p className="text-gray-600">
                  {new Date(booking.checkInDate).toLocaleDateString()} - {new Date(booking.checkOutDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Users className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="font-bold text-gray-900">Guests</p>
                <p className="text-gray-600">{booking.numberOfAdults} adults, {booking.numberOfChildren} children</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CreditCard className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="font-bold text-gray-900">Total Amount</p>
                <p className="text-2xl font-bold text-orange-600">${booking.totalAmount.toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Rooms */}
          <div className="mt-6">
            <h3 className="font-bold text-gray-900 mb-3">Your Rooms</h3>
            <div className="space-y-2">
              {booking.rooms.map((br, idx) => (
                <div key={idx} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                  <span className="font-medium">{br.room.name}</span>
                  <span className="text-sm text-gray-600">{br.room.type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              to="/my-bookings"
              className="flex-1 px-6 py-3 bg-orange-600 text-white text-center rounded-lg hover:bg-orange-700"
            >
              View My Bookings
            </Link>
            <Link
              to="/"
              className="flex-1 px-6 py-3 border border-gray-300 text-center rounded-lg hover:bg-gray-50"
            >
              Back to Home
            </Link>
          </div>

          {/* Email Notice */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              📧 A confirmation email has been sent to your registered email address with all booking details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
