"use client";

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { ArrowLeft, Mail, Phone, Calendar, Users, CreditCard, MapPin, CheckCircle, Clock, XCircle } from 'lucide-react';

const AdminBookingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data for the specific booking
  const booking = {
    id: id || 'BK-1001',
    guest: {
      name: 'Alexander Wright',
      email: 'alex.wright@example.com',
      phone: '+44 20 7123 4567',
      country: 'United Kingdom'
    },
    resort: {
      name: 'Mpho Editions Reethi Rah',
      location: 'North Malé Atoll, Maldives',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=420&fit=crop'
    },
    stay: {
      checkIn: '2026-03-12',
      checkOut: '2026-03-18',
      nights: 6,
      guests: 2,
      adults: 2,
      children: 0
    },
    payment: {
      total: '$14,700',
      status: 'Paid',
      method: 'Visa ending in 4242',
      date: '2026-01-15'
    },
    status: 'Confirmed'
  };

  return (
    <DashboardLayout title={`Booking: ${booking.id}`}>
      <div className="max-w-5xl space-y-8">
        {/* Header Actions */}
        <div className="flex items-center justify-between bg-white p-6 border border-stone-200 shadow-sm">
          <button 
            onClick={() => navigate('/admin/bookings')}
            className="flex items-center gap-2 text-[10px] font-montserrat tracking-widest text-stone-400 hover:text-gray-900 transition-colors uppercase"
          >
            <ArrowLeft size={14} />
            Back to Bookings
          </button>
          
          <div className="flex items-center gap-4">
            <button className="border border-stone-200 text-gray-900 px-6 py-2.5 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-50 transition-all">
              Cancel Booking
            </button>
            <button className="bg-stone-900 text-white px-6 py-2.5 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all">
              Update Status
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Guest & Stay Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Guest Info */}
            <div className="bg-white border border-stone-200 shadow-sm p-8">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4 mb-6">Guest Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">Full Name</p>
                  <p className="text-sm font-montserrat font-bold text-gray-900">{booking.guest.name}</p>
                </div>
                <div>
                  <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-1">Country of Origin</p>
                  <p className="text-sm font-montserrat text-gray-900">{booking.guest.country}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-stone-50 flex items-center justify-center rounded-full">
                    <Mail size={16} className="text-stone-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-0.5">Email</p>
                    <p className="text-xs font-montserrat text-gray-900">{booking.guest.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-stone-50 flex items-center justify-center rounded-full">
                    <Phone size={16} className="text-stone-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-0.5">Phone</p>
                    <p className="text-xs font-montserrat text-gray-900">{booking.guest.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stay Details */}
            <div className="bg-white border border-stone-200 shadow-sm p-8">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4 mb-6">Stay Details</h3>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-32 h-20 overflow-hidden border border-stone-100">
                  <img src={booking.resort.image} alt={booking.resort.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-sm font-montserrat font-bold text-gray-900 uppercase tracking-wider">{booking.resort.name}</p>
                  <div className="flex items-center gap-1 text-stone-400 mt-1">
                    <MapPin size={12} />
                    <span className="text-[10px] font-montserrat uppercase">{booking.resort.location}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-stone-400">
                    <Calendar size={14} />
                    <span className="text-[10px] font-montserrat tracking-widest uppercase">Check-in</span>
                  </div>
                  <p className="text-xs font-montserrat font-bold text-gray-900">{booking.stay.checkIn}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-stone-400">
                    <Calendar size={14} />
                    <span className="text-[10px] font-montserrat tracking-widest uppercase">Check-out</span>
                  </div>
                  <p className="text-xs font-montserrat font-bold text-gray-900">{booking.stay.checkOut}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-stone-400">
                    <Clock size={14} />
                    <span className="text-[10px] font-montserrat tracking-widest uppercase">Duration</span>
                  </div>
                  <p className="text-xs font-montserrat font-bold text-gray-900">{booking.stay.nights} Nights</p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-stone-400">
                    <Users size={14} />
                    <span className="text-[10px] font-montserrat tracking-widest uppercase">Guests</span>
                  </div>
                  <p className="text-xs font-montserrat font-bold text-gray-900">{booking.stay.guests} Total</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Status & Payment */}
          <div className="space-y-8">
            {/* Status Card */}
            <div className="bg-white border border-stone-200 shadow-sm p-8 text-center">
              <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-4">Booking Status</p>
              <div className="flex flex-col items-center gap-3">
                {booking.status === 'Confirmed' ? (
                  <CheckCircle size={48} className="text-emerald-500" />
                ) : booking.status === 'Pending' ? (
                  <Clock size={48} className="text-amber-500" />
                ) : (
                  <XCircle size={48} className="text-red-500" />
                )}
                <span className={`text-xs font-montserrat font-bold uppercase px-4 py-1.5 rounded-full ${
                  booking.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' :
                  booking.status === 'Pending' ? 'bg-amber-50 text-amber-600' :
                  'bg-red-50 text-red-600'
                }`}>
                  {booking.status}
                </span>
              </div>
            </div>

            {/* Payment Card */}
            <div className="bg-white border border-stone-200 shadow-sm p-8">
              <h3 className="font-cormorant text-xl tracking-wide uppercase border-b border-stone-100 pb-4 mb-6">Payment Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Total Amount</span>
                  <span className="text-lg font-cormorant text-gray-900">{booking.payment.total}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</span>
                  <span className="text-[10px] font-montserrat font-bold text-emerald-600 uppercase">{booking.payment.status}</span>
                </div>
                <div className="pt-4 border-t border-stone-50">
                  <div className="flex items-center gap-2 text-stone-400 mb-1">
                    <CreditCard size={14} />
                    <span className="text-[10px] font-montserrat tracking-widest uppercase">Method</span>
                  </div>
                  <p className="text-xs font-montserrat text-gray-900">{booking.payment.method}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminBookingDetail;