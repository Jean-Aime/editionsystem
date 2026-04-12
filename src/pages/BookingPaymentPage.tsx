import { useState } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';

const BookingPaymentPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isPaymentStep = pathname === '/booking-payment';
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [openSections, setOpenSections] = useState({ reservation: true, flight: true, requests: true });
  const toggleSection = (key: keyof typeof openSections) =>
    setOpenSections(prev => ({ ...prev, [key]: !prev[key] }));

  const [guestData, setGuestData] = useState({
    title: '',
    firstName: '',
    lastName: '',
    email: '',
    confirmEmail: '',
    country: 'Rwanda',
    phoneCountry: '+250',
    telephone: '',
    specialRequests: '',
    newsletter: false,
    arrivalFlightNumber: '',
    arrivalDate: '',
    arrivalTime: '',
    departureFlightNumber: '',
    departureDate: '',
    departureTime: '',
  });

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
  const roomId = searchParams.get('roomId');
  const resortId = searchParams.get('resortId');
  const roomName = searchParams.get('roomName');
  const packageRate = searchParams.get('packageRate');
  const totalPrice = searchParams.get('totalPrice');

  // Calculate number of nights
  const numberOfNights = checkIn && checkOut 
    ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const subtotal = parseFloat(packageRate || '0');
  const total = parseFloat(totalPrice || '0');
  const taxAmount = parseFloat((total - subtotal).toFixed(2));

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  // Step 1: validate details → save to sessionStorage → go to payment page
  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (guestData.email !== guestData.confirmEmail) {
      setSubmitError('Email addresses do not match.');
      return;
    }
    sessionStorage.setItem('pendingGuest', JSON.stringify(guestData));
    navigate(`/booking-payment?${searchParams.toString()}`);
  };

  // Step 2: read guest data → submit booking
  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');

    try {
      const storedGuest = sessionStorage.getItem('pendingGuest');
      const guest = storedGuest ? JSON.parse(storedGuest) : guestData;
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

      const payload = {
        title: guest.title,
        firstName: guest.firstName,
        lastName: guest.lastName,
        email: guest.email,
        country: guest.country,
        phoneCountry: guest.phoneCountry,
        telephone: guest.telephone,
        specialRequests: guest.specialRequests,
        newsletter: guest.newsletter,
        arrivalFlightNumber: guest.arrivalFlightNumber,
        arrivalDate: guest.arrivalDate,
        arrivalTime: guest.arrivalTime,
        departureFlightNumber: guest.departureFlightNumber,
        departureDate: guest.departureDate,
        departureTime: guest.departureTime,
        roomId,
        resortId,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        adults: parseInt(adults || '2'),
        children: 0,
        subtotal,
        taxAmount,
        totalAmount: total,
      };

      const response = await fetch(`${API_URL}/api/bookings/guest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to create booking');

      sessionStorage.removeItem('pendingGuest');
      navigate(`/booking-confirmation/${data.data.booking.id}`);
    } catch (error: any) {
      console.error('Booking submission error:', error);
      setSubmitError(error.message || 'Failed to create booking. Please try again.');
    } finally {
      setSubmitting(false);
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

            {/* Step 2 - Active on /booking-details, Completed on /booking-payment */}
            <div className="flex flex-col items-center flex-1 relative z-10">
              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-2 md:mb-3 ${
                isPaymentStep ? 'bg-[#8B7355]' : 'border-2 border-stone-900 bg-white'
              }`}>
                {isPaymentStep
                  ? <Check size={20} className="text-white" />
                  : <span className="text-xs md:text-sm font-montserrat font-bold">02</span>
                }
              </div>
              <span className={`text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase ${
                isPaymentStep ? 'text-stone-900' : 'font-bold text-stone-900'
              }`}>Your Details</span>
            </div>

            {/* Step 3 - Active on /booking-payment */}
            <div className="flex flex-col items-center flex-1 relative z-10">
              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-2 md:mb-3 ${
                isPaymentStep ? 'border-2 border-stone-900 bg-white' : 'bg-stone-200'
              }`}>
                <span className="text-xs md:text-sm font-montserrat font-bold">03</span>
              </div>
              <span className={`text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase ${
                isPaymentStep ? 'font-bold text-stone-900' : 'text-stone-400'
              }`}>Confirmation</span>
            </div>
          </div>
        </div>
      </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 animate-slideUp">
          <h1 className="text-2xl md:text-3xl font-cormorant text-center mb-8 md:mb-12">
            {isPaymentStep ? 'PAYMENT' : 'YOUR DETAILS'}
          </h1>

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

          {/* Right Column */}
          <div>
            <form onSubmit={isPaymentStep ? handleConfirmBooking : handleProceedToPayment}>
              {/* Reservation Information */}
              <div className="mb-8">
                <button type="button" onClick={() => toggleSection('reservation')} className="w-full flex items-center justify-between mb-6">
                  <h2 className="text-xs font-montserrat tracking-widest uppercase font-bold">RESERVATION INFORMATION</h2>
                  <span className="text-lg font-light text-stone-600 leading-none">{openSections.reservation ? '−' : '+'}</span>
                </button>
                {openSections.reservation && <>

                <div className="mb-4">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">TITLE*</label>
                  <select value={guestData.title} onChange={(e) => setGuestData({...guestData, title: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 bg-white" required>
                    <option value="">Choose title</option>
                    <option value="MR">Mr</option>
                    <option value="MRS">Mrs</option>
                    <option value="MS">Ms</option>
                    <option value="DR">Dr</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">FIRST NAME*</label>
                  <input type="text" value={guestData.firstName} onChange={(e) => setGuestData({...guestData, firstName: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" required />
                </div>

                <div className="mb-4">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">LAST NAME*</label>
                  <input type="text" value={guestData.lastName} onChange={(e) => setGuestData({...guestData, lastName: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" required />
                </div>

                <div className="mb-4">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">TELEPHONE NUMBER*</label>
                  <div className="flex">
                    <input type="text" value={guestData.phoneCountry} onChange={(e) => setGuestData({...guestData, phoneCountry: e.target.value})} className="w-20 border border-stone-300 border-r-0 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 text-center" placeholder="+250" />
                    <input type="tel" value={guestData.telephone} onChange={(e) => setGuestData({...guestData, telephone: e.target.value})} className="flex-1 border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" placeholder="788 000 000" required />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">EMAIL*</label>
                  <input type="email" value={guestData.email} onChange={(e) => setGuestData({...guestData, email: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" required />
                </div>

                <div className="mb-4">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">CONFIRM EMAIL*</label>
                  <input type="email" value={guestData.confirmEmail} onChange={(e) => setGuestData({...guestData, confirmEmail: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" required />
                </div>

                <div className="mb-4">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">COUNTRY OF RESIDENCE*</label>
                  <input type="text" value={guestData.country} onChange={(e) => setGuestData({...guestData, country: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" required />
                </div>
                </>
                }
              </div>

              {/* Flight Information */}
              <div className="mb-8">
                <button type="button" onClick={() => toggleSection('flight')} className="w-full flex items-center justify-between mb-4">
                  <h2 className="text-xs font-montserrat tracking-widest uppercase font-bold">FLIGHT INFORMATION</h2>
                  <span className="text-lg font-light text-stone-600 leading-none">{openSections.flight ? '−' : '+'}</span>
                </button>
                {openSections.flight && <>

                <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-500 mb-3">FLIGHT ARRIVAL DETAILS</p>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">FLIGHT NUMBER</label>
                    <input type="text" value={guestData.arrivalFlightNumber} onChange={(e) => setGuestData({...guestData, arrivalFlightNumber: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" placeholder="RW101" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">DATE</label>
                    <input type="date" value={guestData.arrivalDate} onChange={(e) => setGuestData({...guestData, arrivalDate: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">TIME</label>
                    <input type="time" value={guestData.arrivalTime} onChange={(e) => setGuestData({...guestData, arrivalTime: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" />
                  </div>
                </div>

                <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-500 mb-3">FLIGHT DEPARTURE DETAILS</p>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">FLIGHT NUMBER</label>
                    <input type="text" value={guestData.departureFlightNumber} onChange={(e) => setGuestData({...guestData, departureFlightNumber: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" placeholder="RW202" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">DATE</label>
                    <input type="date" value={guestData.departureDate} onChange={(e) => setGuestData({...guestData, departureDate: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">TIME</label>
                    <input type="time" value={guestData.departureTime} onChange={(e) => setGuestData({...guestData, departureTime: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" />
                  </div>
                </div>
                </>
                }
              </div>

              {/* Special Requests */}
              <div className="mb-8">
                <button type="button" onClick={() => toggleSection('requests')} className="w-full flex items-center justify-between mb-4">
                  <h2 className="text-xs font-montserrat tracking-widest uppercase font-bold">SPECIAL REQUESTS</h2>
                  <span className="text-lg font-light text-stone-600 leading-none">{openSections.requests ? '−' : '+'}</span>
                </button>
                {openSections.requests && <>
                <div className="mb-4">
                  <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">ADDITIONAL REQUESTS</label>
                  <textarea rows={4} value={guestData.specialRequests} onChange={(e) => setGuestData({...guestData, specialRequests: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 resize-none" />
                </div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={guestData.newsletter} onChange={(e) => setGuestData({...guestData, newsletter: e.target.checked})} className="mt-0.5 accent-stone-900" />
                  <span className="text-[10px] font-montserrat text-stone-600 leading-relaxed">Sign Up To Our Newsletter — To receive the latest news, exclusive offers, and event invitations, please check this box.</span>
                </label>
                </>
                }
              </div>

              {/* Terms */}
              <p className="text-[9px] font-montserrat text-stone-500 leading-relaxed mb-6">
                By proceeding to payment, you are confirming you agree to the <span className="underline cursor-pointer">Booking Terms &amp; Conditions</span>, <span className="underline cursor-pointer">Cancellation policy</span>, <span className="underline cursor-pointer">Privacy Policy</span> and <span className="underline cursor-pointer">Website Terms &amp; Conditions</span>.
              </p>

              {/* Step 1 proceed button */}
              {!isPaymentStep && (
                <button
                  type="submit"
                  className="w-full bg-stone-900 text-white px-8 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors"
                >
                  PROCEED TO PAYMENT
                </button>
              )}

              {/* Step 2: Payment method — only on /booking-payment */}
              {isPaymentStep && <div className="mb-8">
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

                {/* Error */}
                {submitError && (
                  <p className="text-red-600 text-xs font-montserrat mb-4">{submitError}</p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-stone-900 text-white px-8 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? 'PROCESSING...' : 'CONFIRM BOOKING'}
                </button>
              </div>}

              {/* Step 1 error */}
              {!isPaymentStep && submitError && (
                <p className="text-red-600 text-xs font-montserrat mt-3">{submitError}</p>
              )}
            </form>
          </div>
        </div>
        </div>
      </div>
    </>
  );
};

export default BookingPaymentPage;
