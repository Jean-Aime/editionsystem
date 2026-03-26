import { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import { Search, Filter, Download, Eye, CheckCircle, XCircle, Clock, Edit2, Trash2, Plus } from 'lucide-react';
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
  totalAmount: string;
  nights: number;
}

const AdminBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchBookings();
  }, [statusFilter]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const filters: any = {};
      if (statusFilter) filters.status = statusFilter;
      
      const response = await bookingService.getAllBookings(filters);
      setBookings(response.data.bookings || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await bookingService.updateStatus(id, newStatus);
      fetchBookings();
    } catch (err: any) {
      alert('Failed to update status: ' + err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      await bookingService.updateStatus(id, 'CANCELLED');
      fetchBookings();
    } catch (err: any) {
      alert('Failed to cancel booking: ' + err.message);
    }
  };

  const filteredBookings = bookings.filter(booking => 
    booking.bookingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    `${booking.user.firstName} ${booking.user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CONFIRMED': return 'bg-emerald-50 text-emerald-600';
      case 'PENDING': return 'bg-amber-50 text-amber-600';
      case 'CHECKED_IN': return 'bg-blue-50 text-blue-600';
      case 'CHECKED_OUT': return 'bg-purple-50 text-purple-600';
      case 'CANCELLED': return 'bg-red-50 text-red-600';
      case 'NO_SHOW': return 'bg-gray-50 text-gray-600';
      default: return 'bg-stone-50 text-stone-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'CONFIRMED': return <CheckCircle size={12} className="text-emerald-500" />;
      case 'PENDING': return <Clock size={12} className="text-amber-500" />;
      case 'CANCELLED': return <XCircle size={12} className="text-red-500" />;
      default: return <Clock size={12} className="text-stone-500" />;
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Booking Management">
        <div className="flex items-center justify-center h-64">
          <p className="text-sm font-montserrat text-stone-400">Loading bookings...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="Booking Management">
        <div className="bg-red-50 border border-red-200 p-4">
          <p className="text-sm font-montserrat text-red-600">{error}</p>
        </div>
      </DashboardLayout>
    );
  }
  return (
    <DashboardLayout title="Booking Management">
      <div className="bg-white border border-stone-200 shadow-sm rounded-lg">
        {/* Toolbar */}
        <div className="p-4 md:p-6 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-0">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input 
                type="text" 
                placeholder="Search by guest or ID..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors rounded"
              />
            </div>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-stone-200 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-50 transition-all rounded"
            >
              <option value="">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="CHECKED_IN">Checked In</option>
              <option value="CHECKED_OUT">Checked Out</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
          
          <button 
            onClick={() => navigate('/admin/bookings/new')}
            className="bg-stone-900 text-white px-4 md:px-6 py-2.5 text-[10px] font-montserrat tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-stone-800 transition-all rounded"
          >
            <Plus size={14} />
            Create Booking
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100">
                <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Booking ID</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Guest</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase hidden lg:table-cell">Resort</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Dates</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Amount</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 md:px-6 py-8 text-center">
                    <p className="text-sm font-montserrat text-stone-400">No bookings found</p>
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-4 md:px-6 py-3 md:py-4">
                      <p className="text-xs font-montserrat font-bold text-gray-900">{booking.bookingNumber}</p>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4">
                      <p className="text-xs font-montserrat text-gray-900">{booking.user.firstName} {booking.user.lastName}</p>
                      <p className="text-[10px] font-montserrat text-stone-400 hidden sm:block">{booking.user.email}</p>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4 hidden lg:table-cell">
                      <p className="text-xs font-montserrat text-stone-600">{booking.resort.name}</p>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4">
                      <p className="text-[10px] font-montserrat text-stone-500 uppercase tracking-wider">
                        {new Date(booking.checkInDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} — {new Date(booking.checkOutDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                      <p className="text-[9px] font-montserrat text-stone-400">{booking.nights} nights</p>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4">
                      <p className="text-xs font-montserrat font-bold text-gray-900">${Number(booking.totalAmount).toLocaleString()}</p>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4">
                      <select
                        value={booking.status}
                        onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                        className={`text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full border-0 ${getStatusColor(booking.status)}`}
                      >
                        <option value="PENDING">Pending</option>
                        <option value="CONFIRMED">Confirmed</option>
                        <option value="CHECKED_IN">Checked In</option>
                        <option value="CHECKED_OUT">Checked Out</option>
                        <option value="CANCELLED">Cancelled</option>
                        <option value="NO_SHOW">No Show</option>
                      </select>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4 text-right">
                      <div className="flex items-center justify-end gap-1 md:gap-2">
                        <button 
                          onClick={() => navigate(`/admin/bookings/${booking.id}`)}
                          className="p-2 text-stone-400 hover:text-blue-600 transition-colors" 
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        <button 
                          onClick={() => handleDelete(booking.id)}
                          className="p-2 text-stone-400 hover:text-red-600 transition-colors" 
                          title="Cancel Booking"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 md:p-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] font-montserrat text-stone-400 uppercase tracking-widest text-center sm:text-left">
            Showing {filteredBookings.length} of {bookings.length} entries
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminBookings;