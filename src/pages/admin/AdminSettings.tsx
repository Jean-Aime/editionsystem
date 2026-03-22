"use client";

import React from 'react';
import DashboardLayout from './DashboardLayout';
import { Save, Shield, Bell, Globe, User } from 'lucide-react';

const AdminSettings = () => {
  return (
    <DashboardLayout title="System Settings">
      <div className="max-w-4xl space-y-8">
        {/* Profile Settings */}
        <div className="bg-white border border-stone-200 shadow-sm">
          <div className="p-6 border-b border-stone-100 flex items-center gap-3">
            <User size={18} className="text-stone-400" />
            <h3 className="font-cormorant text-xl tracking-wide uppercase">Admin Profile</h3>
          </div>
          <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Full Name</label>
                <input type="text" defaultValue="Administrator" className="w-full border border-stone-200 px-4 py-2.5 text-xs font-montserrat outline-none focus:border-stone-900" />
              </div>
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Email Address</label>
                <input type="email" defaultValue="admin@mphoeditions.com" className="w-full border border-stone-200 px-4 py-2.5 text-xs font-montserrat outline-none focus:border-stone-900" />
              </div>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white border border-stone-200 shadow-sm">
          <div className="p-6 border-b border-stone-100 flex items-center gap-3">
            <Shield size={18} className="text-stone-400" />
            <h3 className="font-cormorant text-xl tracking-wide uppercase">Security & Access</h3>
          </div>
          <div className="p-8 space-y-6">
            <div>
              <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Current Password</label>
              <input type="password" placeholder="••••••••" className="w-full border border-stone-200 px-4 py-2.5 text-xs font-montserrat outline-none focus:border-stone-900" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">New Password</label>
                <input type="password" placeholder="Enter new password" className="w-full border border-stone-200 px-4 py-2.5 text-xs font-montserrat outline-none focus:border-stone-900" />
              </div>
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Confirm New Password</label>
                <input type="password" placeholder="Confirm new password" className="w-full border border-stone-200 px-4 py-2.5 text-xs font-montserrat outline-none focus:border-stone-900" />
              </div>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white border border-stone-200 shadow-sm">
          <div className="p-6 border-b border-stone-100 flex items-center gap-3">
            <Bell size={18} className="text-stone-400" />
            <h3 className="font-cormorant text-xl tracking-wide uppercase">Notifications</h3>
          </div>
          <div className="p-8 space-y-4">
            {[
              { label: 'New Booking Alerts', desc: 'Receive email notifications for every new reservation.' },
              { label: 'System Updates', desc: 'Get notified about platform maintenance and updates.' },
              { label: 'Guest Inquiries', desc: 'Alerts for new messages from the contact form.' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-xs font-montserrat font-bold text-gray-900">{item.label}</p>
                  <p className="text-[10px] font-montserrat text-stone-500">{item.desc}</p>
                </div>
                <div className="w-10 h-5 bg-stone-900 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="bg-stone-900 text-white px-10 py-4 text-[10px] font-montserrat tracking-[0.2em] uppercase flex items-center gap-2 hover:bg-stone-800 transition-all">
            <Save size={14} />
            Save All Changes
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminSettings;