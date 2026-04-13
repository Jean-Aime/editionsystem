import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { ArrowLeft, Mail, Phone, Calendar, Users, MapPin, CheckCircle, Clock, XCircle, LogIn, LogOut, Ban } from 'lucide-react';
import { bookingService } from '../../services/api';

interface Booking {
  id: string;
  bookingNumber: string;
  status: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  adults: number;
  children: number;
  subtotal: string | number;
  taxAmount: string | number;
  totalAmount: string | number;
  specialRequests?: string;
  notes?: string;
  createdAt: string;
  resort: { name: string; location: string; slug: string };
  user: { firstName: string; lastName: string; email: string; phone?: string };
  rooms: Array<{ room: { name: string; type: string; size?: string } }>;
}

const STATUS_ACTIONS: Record<string, { label: string; next: string; icon: any; color: string }[]> = {
  PENDING:     [{ label: 'Confirm', next: 'CONFIRMED', icon: CheckCircle, color: 'bg-emerald-600 text-white' }, { label: 'Cancel', next: 'CANCELLED', icon: Ban, color: 'bg-red-50 text-red-600 border border-red-200' }],
  CONFIRMED:   [{ label: 'Check In', next: 'CHECKED_IN', icon: LogIn, color: 'bg-blue-600 text-white' }, { label: 'Cancel', next: 'CANCELLED', icon: Ban, color: 'bg-red-50 text-red-600 border border-red-200' }],
  CHECKED_IN:  [{ label: 'Check Out', next: 'CHECKED_OUT', icon: LogOut, color: 'bg-purple-600 text-white' }],
  CHECKED_OUT: [],
  CANCELLED:   [],
  NO_SHOW:     [],
};

const STATUS_BADGE: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-600',
  CONFIRMED: 'bg-emerald-50 text-emerald-600',
  CHECKED_IN: 'bg-blue-50 text-blue-600',
  CHECKED_OUT: 'bg-purple-50 text-purple-600',
  CANCELLED: 'bg-red-50 text-red-600',
  NO_SHOW: 'bg-stone-100 text-stone-500',
};

const AdminBookingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => { if (id) fetchBooking(); }, [id]);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      const res: any = await bookingService.getById(id!);
      setBooking(res.data.data?.booking || res.data.booking || null);
    } catch (e: any) {
      setError(e.message || 'Failed to load booking');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    if (!booking) return;
    setUpdating(true);
    try {
      await bookingService.updateStatus(booking.id, newStatus);
      await fetchBooking();
    } catch (e: any) {
      alert('Failed to update: ' + e.message);
    } finally {
      setUpdating(false);
    }
  };

  const fmt = (d: string) => d ? new Date(d).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
  const fmtAmt = (v: string | number) => `USD ${parseFloat(String(v) || '0').toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

  if (loading) return (
    <DashboardLayout title="Booking Detail">
      <div className="flex items-center justify-center h-64">
        <p className="font-montserrat text-xs text-stone-400 tracking-widest animate-pulse">LOADING...</p>
      </div>
    </DashboardLayout>
  );

  if (error || !booking) return (
    <DashboardLayout title="Booking Detail">
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="font-montserrat text-sm text-red-500">{error || 'Booking not found'}</p>
        <button onClick={() => navigate('/admin/bookings')} className="text-[10px] font-montserrat tracking-widest uppercase border-b border-stone-900">Back to Bookings</button>
      </div>
    </DashboardLayout>
  );

  const actions = STATUS_ACTIONS[booking.status] || [];

  return (
    <DashboardLayout title={`Booking ${booking.bookingNumber}`}>
      <div className="max-w-5xl space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between bg-white p-5 border border-stone-200">
          <button onClick={() => navigate('/admin/bookings')}
            className="flex items-center gap-2 text-[10px] font-montserrat tracking-widest text-stone-400 hover:text-stone-900 uppercase transition-colors">
            <ArrowLeft size={14} /> Back to Bookings
          </button>
          <div className="flex items-center gap-3">
            {actions.map(a => {
              const Icon = a.icon;
              return (
                <button key={a.next} onClick={() => handleStatusChange(a.next)} disabled={updating}
                  className={`flex items-center gap-2 px-5 py-2.5 text-[10px] font-montserrat tracking-widest uppercase disabled:opacity-50 transition-all ${a.color}`}>
                  <Icon size={13} /> {a.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT — 2 cols */}
          <div className="lg:col-span-2 space-y-6">

            {/* Guest Info */}
            <div className="bg-white border border-stone-200 p-7">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4 mb-6">Guest Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">Full Name</p>
                  <p className="text-sm font-montserrat font-semibold text-stone-900">{booking.user.firstName} {booking.user.lastName}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={15} className="text-stone-400 shrink-0" />
                  <div>
                    <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-0.5">Email</p>
                    <p className="text-xs font-montserrat text-stone-900">{booking.user.email}</p>
                  </div>
                </div>
                {booking.user.phone && (
                  <div className="flex items-center gap-3">
                    <Phone size={15} className="text-stone-400 shrink-0" />
                    <div>
                      <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-0.5">Phone</p>
                      <p className="text-xs font-montserrat text-stone-900">{booking.user.phone}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Stay Details */}
            <div className="bg-white border border-stone-200 p-7">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4 mb-6">Stay Details</h3>

              <div className="flex items-start gap-3 mb-6">
                <MapPin size={15} className="text-stone-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-montserrat font-semibold text-stone-900">{booking.resort.name}</p>
                  <p className="text-[10px] font-montserrat text-stone-400 uppercase tracking-wider mt-0.5">{booking.resort.location}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                <div>
                  <div className="flex items-center gap-1.5 text-stone-400 mb-1"><Calendar size={13} /><span className="text-[10px] font-montserrat tracking-widest uppercase">Check-in</span></div>
                  <p className="text-xs font-montserrat font-bold text-stone-900">{fmt(booking.checkInDate)}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-stone-400 mb-1"><Calendar size={13} /><span className="text-[10px] font-montserrat tracking-widest uppercase">Check-out</span></div>
                  <p className="text-xs font-montserrat font-bold text-stone-900">{fmt(booking.checkOutDate)}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-stone-400 mb-1"><Clock size={13} /><span className="text-[10px] font-montserrat tracking-widest uppercase">Duration</span></div>
                  <p className="text-xs font-montserrat font-bold text-stone-900">{booking.nights} Night{booking.nights !== 1 ? 's' : ''}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-stone-400 mb-1"><Users size={13} /><span className="text-[10px] font-montserrat tracking-widest uppercase">Guests</span></div>
                  <p className="text-xs font-montserrat font-bold text-stone-900">{booking.adults} Adult{booking.adults !== 1 ? 's' : ''}{booking.children > 0 ? ` · ${booking.children} Child` : ''}</p>
                </div>
              </div>

              {booking.rooms?.length > 0 && (
                <div className="mt-6 pt-5 border-t border-stone-100">
                  <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-3">Room(s)</p>
                  <div className="space-y-2">
                    {booking.rooms.map((br, i) => (
                      <div key={i} className="flex justify-between items-center">
                        <span className="text-sm font-montserrat text-stone-900">{br.room.name}</span>
                        <span className="text-[10px] font-montserrat uppercase text-stone-400 bg-stone-50 px-3 py-1">{br.room.type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {booking.specialRequests && (
                <div className="mt-5 pt-5 border-t border-stone-100">
                  <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-2">Special Requests</p>
                  <p className="text-xs font-montserrat text-stone-600 leading-relaxed">{booking.specialRequests}</p>
                </div>
              )}

              {booking.notes && (
                <div className="mt-4">
                  <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-2">Notes</p>
                  <pre className="text-xs font-montserrat text-stone-600 whitespace-pre-wrap leading-relaxed">{booking.notes}</pre>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT — Status & Pricing */}
          <div className="space-y-6">
            {/* Status */}
            <div className="bg-white border border-stone-200 p-7 text-center">
              <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-4">Status</p>
              <span className={`text-xs font-montserrat font-bold uppercase px-5 py-2 ${STATUS_BADGE[booking.status] || 'bg-stone-50 text-stone-500'}`}>
                {booking.status.replace('_', ' ')}
              </span>
              <p className="text-[10px] font-montserrat text-stone-400 mt-4">
                Created {fmt(booking.createdAt)}
              </p>
            </div>

            {/* Pricing */}
            <div className="bg-white border border-stone-200 p-7">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4 mb-5">Payment Summary</h3>
              <div className="space-y-3 text-xs font-montserrat">
                <div className="flex justify-between text-stone-500">
                  <span>Room rate</span><span>{fmtAmt(booking.subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Taxes & fees</span><span>{fmtAmt(booking.taxAmount)}</span>
                </div>
                <div className="flex justify-between font-bold text-stone-900 pt-3 border-t border-stone-100 text-sm">
                  <span>TOTAL</span><span>{fmtAmt(booking.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminBookingDetail;