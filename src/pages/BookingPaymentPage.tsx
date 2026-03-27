import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import BookingHeader from '../components/BookingHeader';

const BookingPaymentPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    month: '',
    year: '',
    nameOnCard: '',
    securityCode: '',
  });

  // Get booking data from URL params
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const adults = searchParams.get('adults');
  const roomName = searchParams.get('roomName');
  const packageRate = searchParams.get('packageRate');
  const totalPrice = searchParams.get('totalPrice');
  const bookingId = searchParams.get('bookingId');

  // Calculate number of nights
  const numberOfNights = checkIn && checkOut 
    ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Get booking data from sessionStorage
      const pendingBookingStr = sessionStorage.getItem('pendingBooking');
      if (!pendingBookingStr) {
        alert('Booking data not found. Please start over.');
        navigate('/');
        return;
      }

      const pendingBooking = JSON.parse(pendingBookingStr);
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

      // Submit booking to backend
      const response = await fetch(`${API_URL}/api/bookings/guest`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pendingBooking),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create booking');
      }

      // Clear pending booking from sessionStorage
      sessionStorage.removeItem('pendingBooking');

      // Navigate to confirmation page with booking ID
      navigate(`/booking-confirmation/${data.data.booking.id}`);
    } catch (error: any) {
      console.error('Booking submission error:', error);
      alert('Failed to create booking. Please try again.');
    }
  };

  const months = [
    { value: '01', label: '01' },
    { value: '02', label: '02' },
    { value: '03', label: '03' },
    { value: '04', label: '04' },
    { value: '05', label: '05' },
    { value: '06', label: '06' },
    { value: '07', label: '07' },
    { value: '08', label: '08' },
    { value: '09', label: '09' },
    { value: '10', label: '10' },
    { value: '11', label: '11' },
    { value: '12', label: '12' },
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 15 }, (_, i) => ({
    value: (currentYear + i).toString(),
    label: (currentYear + i).toString(),
  }));

  return (
    <>
      <BookingHeader />
      <div className="min-h-screen bg-white pt-20 animate-fadeIn">
        {/* Progress Stepper */}
        <div className="border-b border-stone-200 py-8 animate-slideDown">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between relative">
            {/* Step 1 - Completed */}
            <div className="flex flex-col items-center flex-1 relative z-10">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#8B7355] flex items-center justify-center mb-2 md:mb-3">
                <Check size={20} className="text-white" />
              </div>
              <span className="text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase text-stone-900">Search Results</span>
            </div>

            {/* Connecting Line */}
            <div className="absolute top-5 md:top-6 left-0 right-0 h-0.5 bg-stone-200 z-0"></div>

            {/* Step 2 - Completed */}
            <div className="flex flex-col items-center flex-1 relative z-10">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#8B7355] flex items-center justify-center mb-2 md:mb-3">
                <span className="text-xs md:text-sm font-montserrat font-bold text-white">02</span>
              </div>
              <span className="text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase text-stone-900">Your Details</span>
            </div>

            {/* Step 3 - Active */}
            <div className="flex flex-col items-center flex-1 relative z-10">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-stone-900 bg-white flex items-center justify-center mb-2 md:mb-3">
                <span className="text-xs md:text-sm font-montserrat font-bold">03</span>
              </div>
              <span className="text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase font-bold text-stone-900">Confirmation</span>
            </div>
          </div>
        </div>
      </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 animate-slideUp">
          <h1 className="text-2xl md:text-3xl font-cormorant text-center mb-8 md:mb-12">PAYMENT</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Booking Summary */}
          <div>
            <div className="bg-stone-100 p-6 mb-6">
              <h2 className="text-xs font-montserrat tracking-widest uppercase mb-6 font-bold">BOOKING SUMMARY</h2>
              
              <div className="space-y-4 text-sm font-montserrat">
                <div className="flex justify-between">
                  <span className="text-stone-600 uppercase text-[10px] tracking-wider">DATE</span>
                  <span className="text-[#8B7355] text-xs">
                    {formatDate(checkIn || '')} — {formatDate(checkOut || '')}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-stone-600 uppercase text-[10px] tracking-wider">NUMBER OF NIGHTS</span>
                  <span className="text-xs">{numberOfNights}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-stone-600 uppercase text-[10px] tracking-wider">GUESTS</span>
                  <span className="text-xs">{adults} Adults</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-stone-600 uppercase text-[10px] tracking-wider">ROOM</span>
                  <span className="text-xs">{roomName}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-stone-600 uppercase text-[10px] tracking-wider">PACKAGE</span>
                  <span className="text-xs">Best Available Rate</span>
                </div>

                <div className="flex justify-between pt-4 border-t border-stone-300">
                  <span className="text-stone-600 uppercase text-[10px] tracking-wider">PACKAGE RATE</span>
                  <span className="text-xs">USD {parseFloat(packageRate || '0').toFixed(2)}</span>
                </div>

                <div className="flex justify-between pt-4 border-t border-stone-300">
                  <span className="text-stone-900 uppercase text-[10px] tracking-wider font-bold">TOTAL PRICE INCL. TAX</span>
                  <span className="text-lg font-bold">USD {parseFloat(totalPrice || '0').toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>

            {/* Rate Policies */}
            <div>
              <h2 className="text-xs font-montserrat tracking-widest uppercase mb-4 font-bold">RATE POLICIES</h2>
              
              <div className="space-y-3 text-xs font-montserrat">
                <div>
                  <p className="font-bold mb-1">Check-in: 3pm</p>
                </div>

                <div>
                  <p className="font-bold mb-1">Check-out: 12pm</p>
                </div>

                <div>
                  <p className="mb-1">
                    <span className="font-bold">A 25% deposit</span> is required at the time of booking. Remaining balance is to be paid 60 days prior to arrival. If booking is made within 60 days of arrival (inside full payment window) 24 hours will be given to make full payment before the booking is cancelled.
                  </p>
                </div>

                <div>
                  <p className="mb-1">
                    <span className="font-bold">Bookings cancelled 60 days or less prior to booking</span> will incur a cancellation fee of 100% of total room charges.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Form */}
          <div>
            <form onSubmit={handleSubmit}>
              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xs font-montserrat tracking-widest uppercase font-bold">PAYMENT METHOD</h2>
                  <button
                    type="button"
                    className="text-[10px] font-montserrat tracking-widest uppercase text-stone-600 hover:text-stone-900 flex items-center gap-2"
                  >
                    SECURE CHECKOUT
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </button>
                </div>

                {/* Card Icons */}
                <div className="flex gap-2 mb-6">
                  <div className="w-12 h-8 bg-[#1434CB] rounded flex items-center justify-center text-white text-xs font-bold">VISA</div>
                  <div className="w-12 h-8 bg-gradient-to-br from-[#EB001B] to-[#F79E1B] rounded"></div>
                  <div className="w-12 h-8 bg-[#0066B2] rounded"></div>
                  <div className="w-12 h-8 bg-[#016FD0] rounded"></div>
                </div>

                {/* Card Number */}
                <div className="mb-4">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                    CARD NUMBER*
                  </label>
                  <input
                    type="text"
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                    className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    required
                  />
                </div>

                {/* Month and Year */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                      MONTH*
                    </label>
                    <select
                      value={paymentData.month}
                      onChange={(e) => setPaymentData({ ...paymentData, month: e.target.value })}
                      className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 bg-white"
                      required
                    >
                      <option value="">SELECT MONTH</option>
                      {months.map((month) => (
                        <option key={month.value} value={month.value}>
                          {month.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                      YEAR*
                    </label>
                    <select
                      value={paymentData.year}
                      onChange={(e) => setPaymentData({ ...paymentData, year: e.target.value })}
                      className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 bg-white"
                      required
                    >
                      <option value="">SELECT YEAR</option>
                      {years.map((year) => (
                        <option key={year.value} value={year.value}>
                          {year.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Name on Card */}
                <div className="mb-4">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                    NAME ON CARD*
                  </label>
                  <input
                    type="text"
                    value={paymentData.nameOnCard}
                    onChange={(e) => setPaymentData({ ...paymentData, nameOnCard: e.target.value })}
                    className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                    placeholder="John Doe"
                    required
                  />
                </div>

                {/* Security Code */}
                <div className="mb-8">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                    SECURITY CODE*
                  </label>
                  <input
                    type="text"
                    value={paymentData.securityCode}
                    onChange={(e) => setPaymentData({ ...paymentData, securityCode: e.target.value })}
                    className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                    placeholder="123"
                    maxLength={4}
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-stone-900 text-white px-8 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors"
                >
                  CONFIRM BOOKING
                </button>
              </div>
            </form>
          </div>
        </div>
        </div>
      </div>
    </>
  );
};

export default BookingPaymentPage;
