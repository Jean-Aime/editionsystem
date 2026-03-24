"use client";

import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const from = (location.state as any)?.from?.pathname || '/admin';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      // Navigation will happen automatically via useEffect
    } catch (err: any) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-12">
          <Link to="/" className="inline-block mb-4">
            <span className="font-cormorant text-4xl font-light text-gray-900 tracking-[0.2em] uppercase">Mpho Editions</span>
          </Link>
          <p className="text-[10px] font-montserrat text-stone-500 tracking-[0.3em] uppercase">Administrative Access</p>
        </div>

        {/* Login Form */}
        <div className="bg-stone-50 p-10 shadow-2xl border border-stone-200">
          <h2 className="font-cormorant text-2xl text-gray-900 mb-8 text-center uppercase tracking-widest">Sign In</h2>
          
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 p-4 flex items-start gap-3 mb-6">
              <AlertCircle size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs font-montserrat text-red-800">{error}</p>
            </div>
          )}

          {/* Info Message */}
          <div className="bg-blue-50 border border-blue-200 p-4 mb-6">
            <p className="text-[10px] font-montserrat text-blue-800 uppercase tracking-wider mb-2">Demo Credentials:</p>
            <p className="text-xs font-montserrat text-blue-700">Email: admin@editionsystem.com</p>
            <p className="text-xs font-montserrat text-blue-700">Password: admin123</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-300" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors"
                  placeholder="admin@mphoeditions.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-300" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-stone-200 pl-10 pr-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-3 h-3 border-stone-300 rounded-none accent-stone-900" />
                <span className="text-[10px] font-montserrat text-stone-500 uppercase tracking-wider">Remember me</span>
              </label>
              <button type="button" className="text-[10px] font-montserrat text-stone-400 hover:text-gray-900 uppercase tracking-wider">Forgot Password?</button>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-stone-900 text-white py-4 text-[10px] font-montserrat tracking-[0.2em] uppercase hover:bg-stone-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Signing In...
                </>
              ) : (
                <>
                  Enter Dashboard
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Link */}
        <div className="mt-8 text-center">
          <Link to="/" className="text-[10px] font-montserrat text-stone-600 hover:text-gray-900 transition-colors uppercase tracking-widest">
            Return to Public Site
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
