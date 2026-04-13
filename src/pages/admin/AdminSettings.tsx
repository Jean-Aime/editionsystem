"use client";

import { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import { Save, Shield, User, CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const AdminSettings = () => {
  const { user } = useAuth();

  const [profile, setProfile] = useState({ firstName: '', lastName: '', phone: '' });
  const [profileMsg, setProfileMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [showPw, setShowPw] = useState({ current: false, next: false, confirm: false });
  const [pwMsg, setPwMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile({ firstName: user.firstName || '', lastName: user.lastName || '', phone: (user as any).phone || '' });
    }
  }, [user]);

  const handleSaveProfile = async () => {
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      const res = await fetch(`${API}/api/auth/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to update profile');
      setProfileMsg({ type: 'success', text: 'Profile updated successfully' });
    } catch (err: any) {
      setProfileMsg({ type: 'error', text: err.message });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async () => {
    setPwMsg(null);
    if (!pw.current || !pw.next || !pw.confirm) {
      setPwMsg({ type: 'error', text: 'All password fields are required' }); return;
    }
    if (pw.next !== pw.confirm) {
      setPwMsg({ type: 'error', text: 'New passwords do not match' }); return;
    }
    if (pw.next.length < 6) {
      setPwMsg({ type: 'error', text: 'New password must be at least 6 characters' }); return;
    }
    setSavingPw(true);
    try {
      const res = await fetch(`${API}/api/auth/change-password`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify({ currentPassword: pw.current, newPassword: pw.next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to change password');
      setPwMsg({ type: 'success', text: 'Password changed successfully' });
      setPw({ current: '', next: '', confirm: '' });
    } catch (err: any) {
      setPwMsg({ type: 'error', text: err.message });
    } finally {
      setSavingPw(false);
    }
  };

  const msgBanner = (msg: { type: 'success' | 'error'; text: string } | null) =>
    msg && (
      <div className={`flex items-center gap-2 px-4 py-2.5 text-xs font-montserrat ${msg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
        {msg.type === 'success' ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
        {msg.text}
      </div>
    );

  const pwInput = (field: 'current' | 'next' | 'confirm', label: string, placeholder: string) => (
    <div>
      <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">{label}</label>
      <div className="relative">
        <input
          type={showPw[field] ? 'text' : 'password'}
          value={pw[field]}
          onChange={e => setPw(p => ({ ...p, [field]: e.target.value }))}
          placeholder={placeholder}
          className="w-full border border-stone-200 px-4 py-2.5 pr-10 text-xs font-montserrat outline-none focus:border-stone-900"
        />
        <button type="button" onClick={() => setShowPw(s => ({ ...s, [field]: !s[field] }))}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
          {showPw[field] ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>
    </div>
  );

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
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">First Name</label>
                <input type="text" value={profile.firstName}
                  onChange={e => setProfile(p => ({ ...p, firstName: e.target.value }))}
                  className="w-full border border-stone-200 px-4 py-2.5 text-xs font-montserrat outline-none focus:border-stone-900" />
              </div>
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Last Name</label>
                <input type="text" value={profile.lastName}
                  onChange={e => setProfile(p => ({ ...p, lastName: e.target.value }))}
                  className="w-full border border-stone-200 px-4 py-2.5 text-xs font-montserrat outline-none focus:border-stone-900" />
              </div>
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Phone</label>
                <input type="text" value={profile.phone}
                  onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                  className="w-full border border-stone-200 px-4 py-2.5 text-xs font-montserrat outline-none focus:border-stone-900" />
              </div>
              <div>
                <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Email Address</label>
                <input type="email" value={user?.email || ''} disabled
                  className="w-full border border-stone-200 px-4 py-2.5 text-xs font-montserrat bg-stone-50 text-stone-400 cursor-not-allowed" />
              </div>
            </div>
            {msgBanner(profileMsg)}
            <div className="flex justify-end">
              <button onClick={handleSaveProfile} disabled={savingProfile}
                className="bg-stone-900 text-white px-8 py-3 text-[10px] font-montserrat tracking-[0.2em] uppercase flex items-center gap-2 hover:bg-stone-800 transition-all disabled:opacity-50">
                <Save size={13} />
                {savingProfile ? 'Saving...' : 'Save Profile'}
              </button>
            </div>
          </div>
        </div>

        {/* Password Change */}
        <div className="bg-white border border-stone-200 shadow-sm">
          <div className="p-6 border-b border-stone-100 flex items-center gap-3">
            <Shield size={18} className="text-stone-400" />
            <h3 className="font-cormorant text-xl tracking-wide uppercase">Change Password</h3>
          </div>
          <div className="p-8 space-y-6">
            {pwInput('current', 'Current Password', '••••••••')}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pwInput('next', 'New Password', 'Min. 6 characters')}
              {pwInput('confirm', 'Confirm New Password', 'Repeat new password')}
            </div>
            {msgBanner(pwMsg)}
            <div className="flex justify-end">
              <button onClick={handleChangePassword} disabled={savingPw}
                className="bg-stone-900 text-white px-8 py-3 text-[10px] font-montserrat tracking-[0.2em] uppercase flex items-center gap-2 hover:bg-stone-800 transition-all disabled:opacity-50">
                <Shield size={13} />
                {savingPw ? 'Changing...' : 'Change Password'}
              </button>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default AdminSettings;