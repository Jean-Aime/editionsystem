"use client";

import React from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

const DashboardLayout = ({ children, title }: DashboardLayoutProps) => {
  return (
    <div className="flex min-h-screen bg-stone-50">
      <AdminSidebar />
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-20 bg-white border-b border-stone-200 flex items-center justify-between px-10 sticky top-0 z-10">
          <h1 className="font-cormorant text-2xl text-gray-900 tracking-wide uppercase">{title}</h1>
          
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs font-montserrat font-bold text-gray-900">Administrator</p>
              <p className="text-[10px] font-montserrat text-stone-400 uppercase tracking-wider">Super Admin</p>
            </div>
            <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center overflow-hidden border border-stone-300">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
                alt="Admin" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-10">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;