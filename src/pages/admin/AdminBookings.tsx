import { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import { Search, Eye, CheckCircle, Plus, RefreshCw, LogIn, LogOut, Ban, Trash2 } from 'lucide-react';
import { bookingService } from '../../services/api';
import { useNavigate } from 'react-router-dom';

interface Booking {
  id: string;
  bookingNumber: string;
  user: { firstName: string; lastName: string; email: string };
  resort: { name: string; slug: string };
  checkInDate: string;
  checkOutDate: string;
  status: string;
  totalAmount: string | number;
  nights: number;
}

const STATUS_COLORS: Record<string, string> = {
  CONFIRMED:   'bg-emerald-50 text-emerald-600',
  PENDING:     'bg-amber-50 text-amber-600',
  CHECKED_IN:  'bg-blue-50 text-blue-600',
  CHECKED_OUT: 'bg-purple-50 text-purple-600',
  CANCELLED:   'bg-red-50 text-red-600',
  NO_SHOW:     'bg-stone-100 text-stone-500',
};

const NEXT_STATUS: Record<string, { label: string; value: string; icon: any; cls: string } | null> = {
  PENDING:    { label: 'Confirm',   value: 'CONFIRMED',   icon: CheckCircle, cls: 'text-emerald-600 hover:bg-emerald-50' },
  CONFIRMED:  { label: 'Check In',  value: 'CHECKED_IN',  icon: LogIn,       cls: 'text-blue-600 hover:bg-blue-50' },
  CHECKED_IN: { label: 'Check Out', value: 'CHECKED_OUT', icon: LogOut,      cls: 'text-purple-600 hover:bg-purple-50' },
  CHECKED_OUT: null,
  CANCELLED:   null,
  NO_SHOW:     null,
};

const AdminBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => { fetchBookings(); }, [statusFilter]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError('');
      const filters: any = {};
      if (statusFilter) filters.status = statusFilter;
      const response: any = await bookingService.getAllBookings(filters);
      setBookings(response?.data?.bookings || response?.bookings || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    try {
      await bookingService.updateStatus(id, newStatus);
      showToast(`Status updated to ${newStatus.replace('_', ' ')}`);
      await fetchBookings();
    } catch (err: any) {
      showToast('Failed: ' + (err.message || 'Unknown error'));
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCancel = async (id: string, bookingNumber: string) => {
    if (!confirm(`Cancel booking ${bookingNumber}? This cannot be undone.`)) return;
    setUpdatingId(id);
    try {
      await bookingService.updateStatus(id, 'CANCELLED');
      showToast('Booking cancelled');
      await fetchBookings();
    } catch (err: any) {
      showToast('Failed: ' + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string, bookingNumber: string) => {
    if (!confirm(`Permanently DELETE booking ${bookingNumber}? This removes it from the database and cannot be undone.`)) return;
    setUpdatingId(id);
    try {
      await bookingService.deleteBooking(id);
      showToast('Booking permanently deleted');
      await fetchBookings();
    } catch (err: any) {
      showToast('Failed: ' + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredBookings = bookings.filter(b =>
    b.bookingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    `${b.user.firstName} ${b.user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const fmtDate = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' });

  return (
    <DashboardLayout title="Booking Management">

      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-stone-900 text-white text-[10px] font-montserrat tracking-widest uppercase px-5 py-3 shadow-lg">
          {toast}
        </div>
      )}

      <div className="bg-white border border-stone-200 shadow-sm">

        {/* Toolbar */}
        <div className="p-5 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-0">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input type="text" placeholder="Search guest, email or booking #..."
                value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors" />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 border border-stone-200 text-[10px] font-montserrat tracking-widest uppercase bg-white focus:outline-none focus:border-stone-900">
              <option value="">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="CHECKED_IN">Checked In</option>
              <option value="CHECKED_OUT">Checked Out</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="NO_SHOW">No Show</option>
            </select>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchBookings}
              className="p-2.5 border border-stone-200 text-stone-400 hover:text-stone-900 hover:bg-stone-50 transition-all" title="Refresh">
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
            <button onClick={() => navigate('/admin/bookings/new')}
              className="bg-stone-900 text-white px-5 py-2.5 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all">
              <Plus size={13} /> New Booking
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-5 mt-5 p-4 bg-red-50 border border-red-200">
            <p className="text-xs font-montserrat text-red-600">{error}</p>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[900px]">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100">
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Booking #</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Guest</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Resort</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Dates</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Total</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    {Array.from({ length: 7 }).map((_, j) => (
                      <td key={j} className="px-6 py-4"><div className="h-3 bg-stone-100 rounded w-24" /></td>
                    ))}
                  </tr>
                ))
              ) : filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-300">No bookings found</p>
                  </td>
                </tr>
              ) : filteredBookings.map(b => {
                const nextAction = NEXT_STATUS[b.status];
                const isUpdating = updatingId === b.id;
                const Icon = nextAction?.icon;
                return (
                  <tr key={b.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat font-bold text-stone-900">{b.bookingNumber}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat font-semibold text-stone-900">{b.user.firstName} {b.user.lastName}</p>
                      <p className="text-[10px] font-montserrat text-stone-400 mt-0.5">{b.user.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat text-stone-600">{b.resort.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-[10px] font-montserrat text-stone-700">{fmtDate(b.checkInDate)} — {fmtDate(b.checkOutDate)}</p>
                      <p className="text-[9px] font-montserrat text-stone-400 mt-0.5">{b.nights} night{b.nights !== 1 ? 's' : ''}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat font-bold text-stone-900">USD {Number(b.totalAmount).toLocaleString()}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[9px] font-montserrat font-bold uppercase px-3 py-1 ${STATUS_COLORS[b.status] || 'bg-stone-50 text-stone-400'}`}>
                        {b.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        {/* Primary action — advance status */}
                        {nextAction && Icon && (
                          <button onClick={() => handleStatusChange(b.id, nextAction.value)}
                            disabled={isUpdating}
                            title={nextAction.label}
                            className={`flex items-center gap-1 px-2.5 py-1.5 text-[9px] font-montserrat tracking-widest uppercase border border-current transition-all disabled:opacity-40 ${nextAction.cls}`}>
                            <Icon size={11} /> {nextAction.label}
                          </button>
                        )}
                        {/* View */}
                        <button onClick={() => navigate(`/admin/bookings/${b.id}`)}
                          title="View Details"
                          className="p-1.5 text-stone-400 hover:text-stone-900 transition-colors">
                          <Eye size={14} />
                        </button>
                        {/* Cancel — only for non-terminal states */}
                        {!['CANCELLED','CHECKED_OUT','NO_SHOW'].includes(b.status) && (
                          <button onClick={() => handleCancel(b.id, b.bookingNumber)}
                            disabled={isUpdating}
                            title="Cancel Booking"
                            className="p-1.5 text-stone-400 hover:text-amber-600 transition-colors disabled:opacity-40">
                            <Ban size={14} />
                          </button>
                        )}
                        {/* Permanently delete */}
                        <button onClick={() => handleDelete(b.id, b.bookingNumber)}
                          disabled={isUpdating}
                          title="Delete Permanently"
                          className="p-1.5 text-stone-400 hover:text-red-600 transition-colors disabled:opacity-40">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-stone-100">
          <p className="text-[10px] font-montserrat text-stone-400 uppercase tracking-widest">
            {loading ? 'Loading...' : `${filteredBookings.length} of ${bookings.length} bookings`}
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminBookings;