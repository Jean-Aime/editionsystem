"use client";

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { TrendingUp, Users, Palmtree, DollarSign, RefreshCw } from 'lucide-react';
import { dashboardService } from '../../services/api';

interface Stats {
  revenue: number;
  activeBookings: number;
  totalGuests: number;
  totalResorts: number;
}

interface RecentBooking {
  id: string;
  bookingNumber: string;
  checkInDate: string;
  checkOutDate: string;
  status: string;
  totalAmount: string | number;
  user: { firstName: string; lastName: string };
  resort: { name: string };
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-600',
  CONFIRMED: 'bg-emerald-50 text-emerald-600',
  CHECKED_IN: 'bg-blue-50 text-blue-600',
  CHECKED_OUT: 'bg-purple-50 text-purple-600',
  CANCELLED: 'bg-red-50 text-red-600',
  NO_SHOW: 'bg-stone-100 text-stone-500',
};

const AdminOverview = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentBookings, setRecentBookings] = useState<RecentBooking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res: any = await dashboardService.getStats();
      const d = res.data?.data || res.data;
      setStats(d.stats);
      setRecentBookings(d.recentBookings || []);
    } catch {}
    finally { setLoading(false); }
  };

  const fmtDate = (d: string) => d ? new Date(d).toLocaleDateString('en-US', { day: '2-digit', month: 'short' }) : '—';

  const statCards = stats ? [
    { label: 'Total Revenue', value: `$${Number(stats.revenue).toLocaleString()}`, icon: DollarSign, color: 'text-emerald-600' },
    { label: 'Active Bookings', value: stats.activeBookings.toString(), icon: TrendingUp, color: 'text-blue-600' },
    { label: 'Active Guests', value: stats.totalGuests.toString(), icon: Users, color: 'text-stone-600' },
    { label: 'Active Resorts', value: stats.totalResorts.toString(), icon: Palmtree, color: 'text-amber-600' },
  ] : [];

  return (
    <DashboardLayout title="Dashboard Overview">
      {/* Refresh */}
      <div className="flex justify-end mb-6">
        <button onClick={fetchData} className="flex items-center gap-2 text-[10px] font-montserrat tracking-widest uppercase text-stone-400 hover:text-stone-900 transition-colors">
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white p-6 border border-stone-200 shadow-sm animate-pulse">
              <div className="h-4 bg-stone-100 rounded mb-4 w-1/2" />
              <div className="h-8 bg-stone-100 rounded w-3/4" />
            </div>
          ))
        ) : statCards.map(s => (
          <div key={s.label} className="bg-white p-6 border border-stone-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 bg-stone-50 rounded-sm ${s.color}`}>
                <s.icon size={20} />
              </div>
            </div>
            <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">{s.label}</p>
            <p className="font-cormorant text-3xl text-gray-900">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Bookings */}
        <div className="lg:col-span-2 bg-white border border-stone-200 shadow-sm">
          <div className="p-6 border-b border-stone-100 flex items-center justify-between">
            <h3 className="font-cormorant text-xl tracking-wide uppercase">Recent Bookings</h3>
            <button onClick={() => navigate('/admin/bookings')}
              className="text-[10px] font-montserrat tracking-widest text-stone-400 hover:text-gray-900 transition-colors uppercase">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-8 text-center">
                <p className="text-[10px] font-montserrat tracking-widest text-stone-300 uppercase animate-pulse">Loading...</p>
              </div>
            ) : recentBookings.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-[10px] font-montserrat tracking-widest text-stone-300 uppercase">No bookings yet</p>
              </div>
            ) : (
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-100">
                    <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Guest</th>
                    <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Resort</th>
                    <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Dates</th>
                    <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Total</th>
                    <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {recentBookings.map(b => (
                    <tr key={b.id} onClick={() => navigate(`/admin/bookings/${b.id}`)}
                      className="hover:bg-stone-50 transition-colors cursor-pointer">
                      <td className="px-6 py-4">
                        <p className="text-xs font-montserrat font-bold text-gray-900">{b.user.firstName} {b.user.lastName}</p>
                        <p className="text-[10px] font-montserrat text-stone-400">{b.bookingNumber}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-xs font-montserrat text-stone-600">{b.resort.name}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-xs font-montserrat text-stone-500">{fmtDate(b.checkInDate)} — {fmtDate(b.checkOutDate)}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-xs font-montserrat text-stone-900">USD {parseFloat(String(b.totalAmount || 0)).toLocaleString()}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-[9px] font-montserrat font-bold uppercase px-2 py-1 ${STATUS_COLORS[b.status] || 'bg-stone-50 text-stone-400'}`}>
                          {b.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white border border-stone-200 shadow-sm p-6">
          <h3 className="font-cormorant text-xl tracking-wide uppercase mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <button onClick={() => navigate('/admin/resorts/new')}
              className="w-full bg-stone-900 text-white py-4 text-[10px] font-montserrat tracking-[0.2em] uppercase hover:bg-stone-800 transition-all">
              Add New Resort
            </button>
            <button onClick={() => navigate('/admin/bookings')}
              className="w-full border border-stone-200 text-gray-900 py-4 text-[10px] font-montserrat tracking-[0.2em] uppercase hover:bg-stone-50 transition-all">
              Manage Bookings
            </button>
            <button onClick={() => navigate('/admin/users')}
              className="w-full border border-stone-200 text-gray-900 py-4 text-[10px] font-montserrat tracking-[0.2em] uppercase hover:bg-stone-50 transition-all">
              View Guests
            </button>
            <button onClick={() => navigate('/admin/calendar')}
              className="w-full border border-stone-200 text-gray-900 py-4 text-[10px] font-montserrat tracking-[0.2em] uppercase hover:bg-stone-50 transition-all">
              Booking Calendar
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminOverview;