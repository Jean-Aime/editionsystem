"use client";

import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  LayoutDashboard, 
  Palmtree, 
  CalendarCheck, 
  FileText, 
  Settings, 
  LogOut,
  ChevronRight,
  Users,
  CreditCard,
  Calendar,
  UtensilsCrossed,
  Home,
  Sparkles
} from 'lucide-react';

const menuItems = [
  { label: 'Overview', path: '/admin', icon: LayoutDashboard },
  { label: 'Resorts', path: '/admin/resorts', icon: Palmtree },
  { label: 'Bookings', path: '/admin/bookings', icon: CalendarCheck },
  { label: 'Calendar', path: '/admin/calendar', icon: Calendar },
  { label: 'Experiences', path: '/admin/experiences', icon: Sparkles },
  { label: 'Dining', path: '/admin/dining', icon: UtensilsCrossed },
  { label: 'Users', path: '/admin/users', icon: Users },
  { label: 'Payments', path: '/admin/payments', icon: CreditCard },
  { label: 'Journal', path: '/admin/journal', icon: FileText },
];

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <aside className="w-64 bg-stone-950 text-white h-screen flex flex-col border-r border-stone-800">
      <div className="p-8 border-b border-stone-800 shrink-0">
        <Link to="/" className="block">
          <span className="font-cormorant text-xl font-light tracking-widest uppercase">Mpho Editions</span>
          <p className="text-[10px] font-montserrat text-stone-500 tracking-[0.2em] mt-1">ADMIN PANEL</p>
        </Link>
      </div>

      <nav className="flex-1 py-8 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between px-4 py-3 rounded-sm transition-all group ${
                isActive 
                  ? 'bg-stone-800 text-white' 
                  : 'text-stone-400 hover:bg-stone-900 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} className={isActive ? 'text-white' : 'text-stone-500 group-hover:text-stone-300'} />
                <span className="text-xs font-montserrat tracking-widest uppercase font-medium">{item.label}</span>
              </div>
              {isActive && <ChevronRight size={14} className="text-stone-500" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-stone-800 space-y-3 shrink-0">
        <Link
          to="/admin/settings"
          className="flex items-center gap-3 px-4 py-2 text-stone-400 hover:text-white transition-colors rounded-sm hover:bg-stone-900"
        >
          <Settings size={18} />
          <span className="text-xs font-montserrat tracking-widest uppercase">Settings</span>
        </Link>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2 text-stone-400 hover:text-red-400 transition-colors rounded-sm hover:bg-stone-900"
        >
          <LogOut size={18} />
          <span className="text-xs font-montserrat tracking-widest uppercase">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;