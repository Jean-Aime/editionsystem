import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';

const BookingPaymentPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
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

  const currentYear = new Date().getFullYear();
  const months = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
  const years = Array.from({ length: 15 }, (_, i) => String(currentYear + i));

  // Get booking data from URL params
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const adults = searchParams.get('adults');
  const roomId = searchParams.get('roomId');
  const resortId = searchParams.get('resortId');
  const roomName = searchParams.get('roomName');
  const packageRate = searchParams.get('packageRate');
  const totalPrice = searchParams.get('totalPrice');

  const numberOfNights = checkIn && checkOut
    ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const subtotal = parseFloat(packageRate || '0');
  const total = parseFloat(totalPrice || '0');
  const taxAmount = parseFloat((total - subtotal).toFixed(2));

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (guestData.email !== guestData.confirmEmail) {
      setSubmitError('Email addresses do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const payload = {
        title: guestData.title,
        firstName: guestData.firstName,
        lastName: guestData.lastName,
        email: guestData.email,
        country: guestData.country,
        phoneCountry: guestData.phoneCountry,
        telephone: guestData.telephone,
        specialRequests: guestData.specialRequests,
        newsletter: guestData.newsletter,
        arrivalFlightNumber: guestData.arrivalFlightNumber,
        arrivalDate: guestData.arrivalDate,
        arrivalTime: guestData.arrivalTime,
        departureFlightNumber: guestData.departureFlightNumber,
        departureDate: guestData.departureDate,
        departureTime: guestData.departureTime,
        roomId,
        resortId,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        adults: parseInt(adults || '2'),
        children: 0,
        subtotal,
        taxAmount,
        totalAmount: total,
        cardLastFour: paymentData.cardNumber.replace(/\s/g, '').slice(-4),
        cardHolder: paymentData.nameOnCard,
        cardExpiry: `${paymentData.month}/${paymentData.year}`,
      };

      const response = await fetch(`${API_URL}/api/bookings/guest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to create booking');

      // Store confirmation data for the confirmation page
      sessionStorage.setItem('lastBooking', JSON.stringify(data.data.booking));
      navigate(`/booking-confirmation/${data.data.booking.id}`);
    } catch (error: any) {
      setSubmitError(error.message || 'Failed to create booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-white pt-20 animate-fadeIn">
        {/* Progress Stepper */}
        <div className="border-b border-stone-200 py-8 animate-slideDown">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-5 md:top-6 left-0 right-0 h-0.5 bg-stone-200 z-0" />
              {/* Step 1 - Done */}
              <div className="flex flex-col items-center flex-1 relative z-10">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#8B7355] flex items-center justify-center mb-2 md:mb-3">
                  <Check size={20} className="text-white" />
                </div>
                <span className="text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase text-stone-900">Room Selection</span>
              </div>
              {/* Step 2 - Active */}
              <div className="flex flex-col items-center flex-1 relative z-10">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-stone-900 bg-white flex items-center justify-center mb-2 md:mb-3">
                  <span className="text-xs md:text-sm font-montserrat font-bold">02</span>
                </div>
                <span className="text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase font-bold text-stone-900">Your Details</span>
              </div>
              {/* Step 3 - Pending */}
              <div className="flex flex-col items-center flex-1 relative z-10">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-stone-200 flex items-center justify-center mb-2 md:mb-3">
                  <span className="text-xs md:text-sm font-montserrat font-bold text-stone-400">03</span>
                </div>
                <span className="text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase text-stone-400">Confirmation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
          <h1 className="text-2xl md:text-3xl font-cormorant text-center mb-8 md:mb-12">YOUR DETAILS</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* LEFT — Booking Summary */}
            <div>
              <div className="bg-stone-100 p-6 mb-6">
                <h2 className="text-xs font-montserrat tracking-widest uppercase mb-6 font-bold">BOOKING SUMMARY</h2>
                <div className="space-y-4 text-sm font-montserrat">
                  <div className="flex justify-between">
                    <span className="text-stone-600 uppercase text-[10px] tracking-wider">DATES</span>
                    <span className="text-[#8B7355] text-xs">{formatDate(checkIn || '')} — {formatDate(checkOut || '')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 uppercase text-[10px] tracking-wider">NIGHTS</span>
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
                  <div className="flex justify-between pt-4 border-t border-stone-300">
                    <span className="text-stone-600 uppercase text-[10px] tracking-wider">RATE (EXCL. TAX)</span>
                    <span className="text-xs">USD {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 uppercase text-[10px] tracking-wider">TAXES & FEES</span>
                    <span className="text-xs">USD {taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-4 border-t border-stone-300">
                    <span className="text-stone-900 uppercase text-[10px] tracking-wider font-bold">TOTAL INCL. TAX</span>
                    <span className="text-lg font-bold">USD {total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xs font-montserrat tracking-widest uppercase mb-4 font-bold">POLICIES</h2>
                <div className="space-y-2 text-xs font-montserrat text-stone-600">
                  <p><span className="font-bold text-stone-900">Check-in:</span> 3:00 PM</p>
                  <p><span className="font-bold text-stone-900">Check-out:</span> 12:00 PM</p>
                  <p>Cancellations within 60 days of arrival incur a 100% charge. Full payment is required at time of booking for reservations within the 60-day window.</p>
                </div>
              </div>
            </div>

            {/* RIGHT — Guest Details Form */}
            <div>
              <form onSubmit={handleConfirmBooking}>

                {/* Reservation Information */}
                <div className="mb-8">
                  <button type="button" onClick={() => toggleSection('reservation')} className="w-full flex items-center justify-between mb-6">
                    <h2 className="text-xs font-montserrat tracking-widest uppercase font-bold">RESERVATION INFORMATION</h2>
                    <span className="text-lg font-light text-stone-600">{openSections.reservation ? '−' : '+'}</span>
                  </button>
                  {openSections.reservation && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">TITLE*</label>
                        <select value={guestData.title} onChange={e => setGuestData({...guestData, title: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 bg-white" required>
                          <option value="">Choose title</option>
                          <option value="MR">Mr</option>
                          <option value="MRS">Mrs</option>
                          <option value="MS">Ms</option>
                          <option value="DR">Dr</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">FIRST NAME*</label>
                        <input type="text" value={guestData.firstName} onChange={e => setGuestData({...guestData, firstName: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" required />
                      </div>
                      <div>
                        <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">LAST NAME*</label>
                        <input type="text" value={guestData.lastName} onChange={e => setGuestData({...guestData, lastName: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" required />
                      </div>
                      <div>
                        <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">TELEPHONE*</label>
                        <div className="flex">
                          <input type="text" value={guestData.phoneCountry} onChange={e => setGuestData({...guestData, phoneCountry: e.target.value})} className="w-20 border border-stone-300 border-r-0 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 text-center" placeholder="+250" />
                          <input type="tel" value={guestData.telephone} onChange={e => setGuestData({...guestData, telephone: e.target.value})} className="flex-1 border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" placeholder="788 000 000" required />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">EMAIL*</label>
                        <input type="email" value={guestData.email} onChange={e => setGuestData({...guestData, email: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" required />
                      </div>
                      <div>
                        <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">CONFIRM EMAIL*</label>
                        <input type="email" value={guestData.confirmEmail} onChange={e => setGuestData({...guestData, confirmEmail: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" required />
                      </div>
                      <div>
                        <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">COUNTRY OF RESIDENCE*</label>
                        <input type="text" value={guestData.country} onChange={e => setGuestData({...guestData, country: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" required />
                      </div>
                    </div>
                  )}
                </div>

                {/* Flight Information */}
                <div className="mb-8">
                  <button type="button" onClick={() => toggleSection('flight')} className="w-full flex items-center justify-between mb-4">
                    <h2 className="text-xs font-montserrat tracking-widest uppercase font-bold">FLIGHT INFORMATION</h2>
                    <span className="text-lg font-light text-stone-600">{openSections.flight ? '−' : '+'}</span>
                  </button>
                  {openSections.flight && (
                    <div className="space-y-4">
                      <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-500">ARRIVAL</p>
                      <div className="grid grid-cols-3 gap-3">
                        <div><label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">FLIGHT NO.</label><input type="text" value={guestData.arrivalFlightNumber} onChange={e => setGuestData({...guestData, arrivalFlightNumber: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" placeholder="RW101" /></div>
                        <div><label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">DATE</label><input type="date" value={guestData.arrivalDate} onChange={e => setGuestData({...guestData, arrivalDate: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" /></div>
                        <div><label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">TIME</label><input type="time" value={guestData.arrivalTime} onChange={e => setGuestData({...guestData, arrivalTime: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" /></div>
                      </div>
                      <p className="text-[10px] font-montserrat tracking-widest uppercase text-stone-500">DEPARTURE</p>
                      <div className="grid grid-cols-3 gap-3">
                        <div><label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">FLIGHT NO.</label><input type="text" value={guestData.departureFlightNumber} onChange={e => setGuestData({...guestData, departureFlightNumber: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" placeholder="RW202" /></div>
                        <div><label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">DATE</label><input type="date" value={guestData.departureDate} onChange={e => setGuestData({...guestData, departureDate: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" /></div>
                        <div><label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">TIME</label><input type="time" value={guestData.departureTime} onChange={e => setGuestData({...guestData, departureTime: e.target.value})} className="w-full border border-stone-300 px-3 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900" /></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Special Requests */}
                <div className="mb-8">
                  <button type="button" onClick={() => toggleSection('requests')} className="w-full flex items-center justify-between mb-4">
                    <h2 className="text-xs font-montserrat tracking-widest uppercase font-bold">SPECIAL REQUESTS</h2>
                    <span className="text-lg font-light text-stone-600">{openSections.requests ? '−' : '+'}</span>
                  </button>
                  {openSections.requests && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">ADDITIONAL REQUESTS</label>
                        <textarea rows={4} value={guestData.specialRequests} onChange={e => setGuestData({...guestData, specialRequests: e.target.value})} className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 resize-none" />
                      </div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" checked={guestData.newsletter} onChange={e => setGuestData({...guestData, newsletter: e.target.checked})} className="mt-0.5 accent-stone-900" />
                        <span className="text-[10px] font-montserrat text-stone-600 leading-relaxed">Sign up to our newsletter for the latest news and exclusive offers.</span>
                      </label>
                    </div>
                  )}
                </div>

                {/* Payment Method */}
                <div className="mb-8 border-t border-stone-100 pt-8">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xs font-montserrat tracking-widest uppercase font-bold">PAYMENT METHOD</h2>
                    <div className="flex items-center gap-1 text-stone-400">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      <span className="text-[9px] font-montserrat tracking-widest uppercase">Secure</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mb-5">
                    <div className="w-11 h-7 bg-[#1434CB] rounded flex items-center justify-center text-white text-[9px] font-bold tracking-wider">VISA</div>
                    <div className="w-11 h-7 rounded overflow-hidden relative">
                      <div className="absolute left-0 top-0 w-5 h-7 bg-[#EB001B] rounded-l"/>
                      <div className="absolute right-0 top-0 w-5 h-7 bg-[#F79E1B] rounded-r"/>
                    </div>
                    <div className="w-11 h-7 bg-stone-100 rounded flex items-center justify-center text-stone-500 text-[9px] font-bold">AMEX</div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">CARD NUMBER*</label>
                      <input type="text" value={paymentData.cardNumber}
                        onChange={e => setPaymentData({...paymentData, cardNumber: e.target.value.replace(/\D/g,'').replace(/(\d{4})/g,'$1 ').trim()})}
                        className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                        placeholder="1234 5678 9012 3456" maxLength={19} required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">EXPIRY MONTH*</label>
                        <select value={paymentData.month} onChange={e => setPaymentData({...paymentData, month: e.target.value})}
                          className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 bg-white" required>
                          <option value="">MM</option>
                          {months.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">EXPIRY YEAR*</label>
                        <select value={paymentData.year} onChange={e => setPaymentData({...paymentData, year: e.target.value})}
                          className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 bg-white" required>
                          <option value="">YYYY</option>
                          {years.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">NAME ON CARD*</label>
                      <input type="text" value={paymentData.nameOnCard} onChange={e => setPaymentData({...paymentData, nameOnCard: e.target.value})}
                        className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                        placeholder="John Doe" required />
                    </div>
                    <div>
                      <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">SECURITY CODE*</label>
                      <input type="password" value={paymentData.securityCode} onChange={e => setPaymentData({...paymentData, securityCode: e.target.value})}
                        className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                        placeholder="CVV" maxLength={4} required />
                    </div>
                  </div>
                </div>

                <p className="text-[9px] font-montserrat text-stone-500 leading-relaxed mb-6">
                  By confirming your booking you agree to our <span className="underline cursor-pointer">Booking Terms & Conditions</span>, <span className="underline cursor-pointer">Cancellation Policy</span>, and <span className="underline cursor-pointer">Privacy Policy</span>.
                </p>

                {submitError && <p className="text-red-600 text-xs font-montserrat mb-4">{submitError}</p>}

                <button type="submit" disabled={submitting}
                  className="w-full bg-stone-900 text-white px-8 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  {submitting ? 'SUBMITTING...' : 'CONFIRM MY BOOKING'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingPaymentPage;
