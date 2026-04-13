import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Calendar, MapPin, Users, Printer } from 'lucide-react';

interface Booking {
  id: string;
  bookingNumber: string;
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
  nights: number;
  totalAmount: string | number;
  subtotal: string | number;
  taxAmount: string | number;
  status: string;
  specialRequests?: string;
  notes?: string;
  resort: { name: string; location: string; slug?: string };
  user: { firstName: string; lastName: string; email: string };
  rooms: Array<{ room: { name: string; type: string } }>;
}

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function BookingConfirmation() {
  const { id } = useParams();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try sessionStorage first (just created)
    const stored = sessionStorage.getItem('lastBooking');
    if (stored) {
      try {
        const b = JSON.parse(stored);
        if (b.id === id) {
          setBooking(b);
          setLoading(false);
          return;
        }
      } catch {}
    }
    // Fallback: fetch from public confirmation endpoint
    fetchBooking();
  }, [id]);

  const fetchBooking = async () => {
    try {
      const res = await fetch(`${API}/api/bookings/${id}/confirmation`);
      const data = await res.json();
      if (res.ok) setBooking(data.data?.booking || null);
    } catch {}
    finally { setLoading(false); }
  };

  const fmt = (d: string) => d ? new Date(d).toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '';

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="font-montserrat text-sm text-stone-400 tracking-widest animate-pulse">LOADING...</p>
    </div>
  );

  if (!booking) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <p className="font-montserrat text-sm text-stone-500">Booking not found.</p>
      <Link to="/" className="text-[10px] font-montserrat tracking-widest uppercase border-b border-stone-900">Back to Home</Link>
    </div>
  );

  const total = parseFloat(String(booking.totalAmount) || '0');
  const sub = parseFloat(String(booking.subtotal) || '0');
  const tax = parseFloat(String(booking.taxAmount) || '0');

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4">

        {/* Success banner */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-100 rounded-full mb-5">
            <CheckCircle className="w-9 h-9 text-[#8B7355]" />
          </div>
          <h1 className="font-cormorant text-3xl md:text-4xl mb-2">Booking Confirmed</h1>
          <p className="font-montserrat text-xs text-stone-500 tracking-widest uppercase">
            Reservation No. <span className="text-stone-900 font-bold">{booking.bookingNumber}</span>
          </p>
          <p className="font-montserrat text-xs text-stone-400 mt-2">
            A confirmation has been sent to <span className="text-stone-700">{booking.user?.email}</span>
          </p>
        </div>

        {/* Details card */}
        <div className="border border-stone-200 divide-y divide-stone-100">

          {/* Guest */}
          <div className="p-6 flex items-start gap-4">
            <Users size={18} className="text-stone-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-1">Guest</p>
              <p className="font-montserrat text-sm font-semibold text-stone-900">
                {booking.user?.firstName} {booking.user?.lastName}
              </p>
            </div>
          </div>

          {/* Resort */}
          <div className="p-6 flex items-start gap-4">
            <MapPin size={18} className="text-stone-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-1">Property</p>
              <p className="font-montserrat text-sm font-semibold text-stone-900">{booking.resort?.name}</p>
              {booking.resort?.location && <p className="font-montserrat text-xs text-stone-500 mt-0.5">{booking.resort.location}</p>}
            </div>
          </div>

          {/* Dates */}
          <div className="p-6 flex items-start gap-4">
            <Calendar size={18} className="text-stone-400 mt-0.5 shrink-0" />
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-1">Check-in</p>
                <p className="font-montserrat text-sm font-semibold text-stone-900">{fmt(booking.checkInDate)}</p>
                <p className="font-montserrat text-[10px] text-stone-400 mt-0.5">After 3:00 PM</p>
              </div>
              <div>
                <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-1">Check-out</p>
                <p className="font-montserrat text-sm font-semibold text-stone-900">{fmt(booking.checkOutDate)}</p>
                <p className="font-montserrat text-[10px] text-stone-400 mt-0.5">Before 12:00 PM</p>
              </div>
            </div>
          </div>

          {/* Room(s) */}
          {booking.rooms?.length > 0 && (
            <div className="p-6">
              <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-3">Room</p>
              <div className="space-y-2">
                {booking.rooms.map((br, i) => (
                  <div key={i} className="flex justify-between">
                    <span className="font-montserrat text-sm text-stone-900">{br.room.name}</span>
                    <span className="font-montserrat text-xs text-stone-400 uppercase">{br.room.type}</span>
                  </div>
                ))}
              </div>
              <p className="font-montserrat text-xs text-stone-400 mt-2">
                {booking.nights} night{booking.nights !== 1 ? 's' : ''} · {booking.adults} adult{booking.adults !== 1 ? 's' : ''}
                {booking.children > 0 ? ` · ${booking.children} child${booking.children !== 1 ? 'ren' : ''}` : ''}
              </p>
            </div>
          )}

          {/* Pricing */}
          <div className="p-6 space-y-2">
            <div className="flex justify-between font-montserrat text-xs text-stone-500">
              <span>Room rate</span><span>USD {sub.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-montserrat text-xs text-stone-500">
              <span>Taxes & fees</span><span>USD {tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-montserrat text-sm font-bold text-stone-900 pt-3 border-t border-stone-100">
              <span>TOTAL</span><span>USD {total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>

          {/* Status */}
          <div className="p-6 flex items-center justify-between">
            <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400">Status</p>
            <span className="text-[10px] font-montserrat tracking-widest uppercase bg-amber-50 text-amber-700 px-3 py-1">
              {booking.status}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button onClick={() => window.print()}
            className="flex items-center justify-center gap-2 flex-1 border border-stone-900 text-stone-900 px-6 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-50 transition-colors">
            <Printer size={14} /> Print Confirmation
          </button>
          <Link to="/"
            className="flex-1 bg-stone-900 text-white px-6 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors text-center">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
