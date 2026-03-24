import React, { useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

const DashboardLayout = ({ children, title }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen bg-stone-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Fixed */}
      <div className={`fixed top-0 left-0 h-screen z-50 transition-transform duration-300 lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <AdminSidebar />
      </div>

      {/* Main Content - Flexible with left margin for sidebar */}
      <main className="flex-1 flex flex-col min-h-screen lg:ml-64">
        {/* Header */}
        <header className="h-16 md:h-20 bg-white border-b border-stone-200 flex items-center justify-between px-4 md:px-6 lg:px-10 sticky top-0 z-30">
          <div className="flex items-center gap-3 md:gap-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-stone-100 rounded transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            
            <h1 className="font-cormorant text-lg md:text-2xl text-gray-900 tracking-wide uppercase">{title}</h1>
          </div>
          
          <div className="flex items-center gap-3 md:gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-montserrat font-bold text-gray-900">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-[10px] font-montserrat text-stone-400 uppercase tracking-wider">
                {user?.role?.replace('_', ' ')}
              </p>
            </div>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-stone-200 rounded-full flex items-center justify-center overflow-hidden border border-stone-300">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
                alt="Admin" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Content - Flexible and Scrollable */}
        <div className="flex-1 p-4 md:p-6 lg:p-10 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;