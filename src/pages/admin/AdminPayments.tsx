import { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import { Search, DollarSign, RefreshCw, CheckCircle, XCircle, Clock } from 'lucide-react';

interface Payment {
  id: string;
  booking: {
    bookingNumber: string;
    user: { firstName: string; lastName: string };
  };
  amount: string;
  currency: string;
  method: string;
  status: string;
  stripePaymentId: string;
  createdAt: string;
}

const AdminPayments = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchPayments();
  }, [statusFilter]);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/payments', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setPayments(data.data.payments || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRefund = async (paymentId: string) => {
    const amount = prompt('Enter refund amount (leave empty for full refund):');
    const reason = prompt('Enter refund reason:');
    
    if (reason === null) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/payments/${paymentId}/refund`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ 
          amount: amount ? parseFloat(amount) : undefined,
          reason 
        })
      });
      
      if (response.ok) {
        alert('Refund processed successfully');
        fetchPayments();
      } else {
        const data = await response.json();
        alert('Refund failed: ' + data.message);
      }
    } catch (err: any) {
      alert('Failed to process refund: ' + err.message);
    }
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = 
      payment.booking.bookingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `${payment.booking.user.firstName} ${payment.booking.user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || payment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-emerald-50 text-emerald-600';
      case 'PENDING': return 'bg-amber-50 text-amber-600';
      case 'FAILED': return 'bg-red-50 text-red-600';
      case 'REFUNDED': return 'bg-purple-50 text-purple-600';
      case 'PARTIALLY_REFUNDED': return 'bg-blue-50 text-blue-600';
      default: return 'bg-stone-50 text-stone-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED': return <CheckCircle size={12} className="text-emerald-500" />;
      case 'PENDING': return <Clock size={12} className="text-amber-500" />;
      case 'FAILED': return <XCircle size={12} className="text-red-500" />;
      case 'REFUNDED': return <RefreshCw size={12} className="text-purple-500" />;
      default: return <Clock size={12} className="text-stone-500" />;
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Payment Management">
        <div className="flex items-center justify-center h-64">
          <p className="text-sm font-montserrat text-stone-400">Loading payments...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="Payment Management">
        <div className="bg-red-50 border border-red-200 p-4">
          <p className="text-sm font-montserrat text-red-600">{error}</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Payment Management">
      <div className="bg-white border border-stone-200 shadow-sm">
        {/* Toolbar */}
        <div className="p-6 border-b border-stone-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-[300px]">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input 
                type="text" 
                placeholder="Search by booking or guest..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors"
              />
            </div>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-stone-200 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-50 transition-all"
            >
              <option value="">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="COMPLETED">Completed</option>
              <option value="FAILED">Failed</option>
              <option value="REFUNDED">Refunded</option>
              <option value="PARTIALLY_REFUNDED">Partially Refunded</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100">
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Payment ID</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Booking</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Guest</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Amount</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Method</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Date</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center">
                    <p className="text-sm font-montserrat text-stone-400">No payments found</p>
                  </td>
                </tr>
              ) : (
                filteredPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat font-mono text-stone-600">
                        {payment.id.substring(0, 8)}...
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat font-bold text-gray-900">
                        {payment.booking.bookingNumber}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat text-stone-600">
                        {payment.booking.user.firstName} {payment.booking.user.lastName}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat font-bold text-gray-900">
                        {payment.currency} ${Number(payment.amount).toLocaleString()}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full bg-blue-50 text-blue-600">
                        {payment.method}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(payment.status)}
                        <span className={`text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full ${getStatusColor(payment.status)}`}>
                          {payment.status.replace('_', ' ')}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-[10px] font-montserrat text-stone-400 uppercase">
                        {new Date(payment.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {payment.status === 'COMPLETED' && (
                        <button 
                          onClick={() => handleRefund(payment.id)}
                          className="flex items-center gap-1 px-3 py-1 text-[9px] font-montserrat font-bold uppercase text-red-600 hover:bg-red-50 transition-colors rounded"
                          title="Process Refund"
                        >
                          <RefreshCw size={12} />
                          Refund
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-6 border-t border-stone-100 flex items-center justify-between">
          <p className="text-[10px] font-montserrat text-stone-400 uppercase tracking-widest">
            Showing {filteredPayments.length} of {payments.length} entries
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminPayments;
