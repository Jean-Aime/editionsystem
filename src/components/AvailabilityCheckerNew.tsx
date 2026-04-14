"use client";

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface AvailabilityCheckerProps {
  basePrice?: number;
  resortId: string;
  roomId?: string;
  slug?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialAdults?: number;
  initialChildren?: number;
  onDateChange?: (checkIn: string, checkOut: string, adults: number, children: number) => void;
  showInModal?: boolean;
}

interface RoomPricing {
  date: string;
  singleOccupancy: number;
  doubleOccupancy: number;
  isAvailable: boolean;
  isBlocked: boolean;
  blockReason?: string;
}

const AvailabilityCheckerNew = ({ 
  basePrice = 0, 
  resortId, 
  roomId,
  slug: propSlug,
  initialCheckIn,
  initialCheckOut,
  initialAdults = 2,
  initialChildren = 0,
  onDateChange,
  showInModal = false
}: AvailabilityCheckerProps) => {
  const navigate = useNavigate();
  const { slug: paramSlug } = useParams();
  const slug = propSlug || paramSlug;
  
  const [isCalendarOpen, setIsCalendarOpen] = useState(showInModal);
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(initialChildren);
  const [promoCode, setPromoCode] = useState('');
  const [pricingData, setPricingData] = useState<Record<string, RoomPricing>>({});
  const [loading, setLoading] = useState(false);
  
  // Selection State
  const [startDate, setStartDate] = useState<Date | null>(
    initialCheckIn ? new Date(initialCheckIn) : null
  );
  const [endDate, setEndDate] = useState<Date | null>(
    initialCheckOut ? new Date(initialCheckOut) : null
  );
  
  // Month Navigation State
  const [displayMonth, setDisplayMonth] = useState(new Date().getMonth() + 1);
  const [displayYear, setDisplayYear] = useState(new Date().getFullYear());

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5003';

  // Fetch pricing data when calendar opens or guest count changes
  useEffect(() => {
    if (isCalendarOpen) {
      fetchPricingData();
    }
  }, [isCalendarOpen, adults, children, roomId, resortId]);

  const fetchPricingData = async () => {
    setLoading(true);
    try {
      // Use UTC date parts to avoid timezone offset shifting the date
      const pad = (n: number) => String(n).padStart(2, '0');
      const nowUtc = new Date();
      const startDateStr = `${nowUtc.getUTCFullYear()}-${pad(nowUtc.getUTCMonth() + 1)}-${pad(nowUtc.getUTCDate())}`;
      const futureUtc = new Date(nowUtc);
      futureUtc.setUTCDate(futureUtc.getUTCDate() + 365);
      const endDateStr = `${futureUtc.getUTCFullYear()}-${pad(futureUtc.getUTCMonth() + 1)}-${pad(futureUtc.getUTCDate())}`;
      
      console.log('🔄 NEW SYSTEM: Fetching resort pricing...');
      console.log('   Resort ID:', resortId);
      console.log('   Date range:', startDateStr, 'to', endDateStr);

      // NEW: Fetch from resort pricing API (single price per date)
      const url = `${API_URL}/api/resort-pricing/${resortId}/calendar?startDate=${startDateStr}&endDate=${endDateStr}`;
      console.log('📡 NEW API:', url);
      
      const response = await fetch(url);
      
      if (!response.ok) {
        console.error('❌ API returned status:', response.status);
        generateFallbackPricing();
        setLoading(false);
        return;
      }

      const data = await response.json();
      console.log('✅ NEW API Response:', data);

      if (!data.data || !data.data.calendar || !Array.isArray(data.data.calendar)) {
        console.warn('⚠️ Invalid response structure, using fallback');
        generateFallbackPricing();
        setLoading(false);
        return;
      }

      // Build pricing map from NEW API response (single price per date)
      const pricingMap: Record<string, RoomPricing> = {};
      let adminSetCount = 0;
      
      data.data.calendar.forEach((item: any) => {
        // API returns singleOccupancy and doubleOccupancy
        const singlePrice = item.singleOccupancy ? parseFloat(item.singleOccupancy) : basePrice * 0.8;
        const doublePrice = item.doubleOccupancy ? parseFloat(item.doubleOccupancy) : basePrice;
        
        // Count as admin-set if it's not the base price
        if (item.doubleOccupancy && parseFloat(item.doubleOccupancy) !== basePrice) {
          adminSetCount++;
        }
        
        pricingMap[item.date] = {
          date: item.date,
          singleOccupancy: singlePrice,
          doubleOccupancy: doublePrice,
          isAvailable: item.isAvailable !== false,
          isBlocked: item.isBlocked === true,
          blockReason: item.blockReason
        };
      });

      console.log(`✅ Loaded ${Object.keys(pricingMap).length} days of pricing`);
      console.log(`💰 Admin-set prices: ${adminSetCount} days`);
      console.log('📊 Sample prices:', Object.entries(pricingMap).slice(0, 5).map(([date, p]) => `${date}: $${p.doubleOccupancy}`));
      
      setPricingData(pricingMap);
    } catch (error) {
      console.error('💥 Error fetching pricing:', error);
      generateFallbackPricing();
    } finally {
      setLoading(false);
    }
  };

  const generateFallbackPricing = () => {
    const mockPricing: Record<string, RoomPricing> = {};
    const pad = (n: number) => String(n).padStart(2, '0');
    const today = new Date();
    
    for (let i = 0; i < 90; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const dateStr = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      
      mockPricing[dateStr] = {
        date: dateStr,
        singleOccupancy: basePrice * 0.8,
        doubleOccupancy: basePrice,
        isAvailable: true,
        isBlocked: false
      };
    }
    
    setPricingData(mockPricing);
  };

  // Helper: build YYYY-MM-DD from local date parts (avoids UTC shift in toISOString)
  const toLocalDateStr = (y: number, m: number, d: number) =>
    `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const handleDateClick = (day: number, month: number, year: number) => {
    const clickedDate = new Date(year, month - 1, day);
    const dateStr = toLocalDateStr(year, month, day);
    const pricing = pricingData[dateStr];
    
    // Don't allow selecting blocked dates
    if (pricing && pricing.isBlocked) return;
    
    if (!startDate || (startDate && endDate)) {
      // First click or reset: set check-in date
      setStartDate(clickedDate);
      setEndDate(null);
    } else if (clickedDate > startDate) {
      // Second click: set check-out date
      setEndDate(clickedDate);
      
      // Call onDateChange callback if in modal mode
      if (showInModal && onDateChange) {
        const checkInStr = toLocalDateStr(startDate.getFullYear(), startDate.getMonth() + 1, startDate.getDate());
        const checkOutStr = toLocalDateStr(clickedDate.getFullYear(), clickedDate.getMonth() + 1, clickedDate.getDate());
        onDateChange(checkInStr, checkOutStr, adults, children);
      }
      
      // Close calendar after checkout date is selected (not in modal mode)
      if (!showInModal) {
        setIsCalendarOpen(false);
      }
    } else {
      // Clicked before start date: reset and set as new start date
      setStartDate(clickedDate);
      setEndDate(null);
    }
  };

  const isSelected = (d: number, m: number, y: number) => {
    const current = new Date(y, m - 1, d);
    if (startDate && current.getTime() === startDate.getTime()) return true;
    if (endDate && current.getTime() === endDate.getTime()) return true;
    return false;
  };

  const isInRange = (d: number, m: number, y: number) => {
    if (!startDate || !endDate) return false;
    const current = new Date(y, m - 1, d);
    return current > startDate && current < endDate;
  };

  const formatDate = (date: Date | null) => {
    if (!date) return null;
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }).toUpperCase();
  };

  const handleCheckAvailability = () => {
    if (startDate && endDate) {
      const checkIn = toLocalDateStr(startDate.getFullYear(), startDate.getMonth() + 1, startDate.getDate());
      const checkOut = toLocalDateStr(endDate.getFullYear(), endDate.getMonth() + 1, endDate.getDate());
      navigate(`/resorts/${slug}/book?checkIn=${checkIn}&checkOut=${checkOut}&adults=${adults}&children=${children}&resortId=${resortId}`);
    } else {
      setIsCalendarOpen(true);
    }
  };

  const getPriceForDate = (d: number, m: number, y: number): number => {
    const dateStr = toLocalDateStr(y, m, d);
    const pricing = pricingData[dateStr];
    
    if (!pricing) {
      // No pricing data for this date - use base price
      const fallbackPrice = adults === 1 ? basePrice * 0.8 : basePrice;
      if (d === 1) {
        console.log(`⚠️ No pricing data for ${dateStr}, using fallback: $${fallbackPrice}`);
        console.log(`   Available dates in pricingData:`, Object.keys(pricingData).slice(0, 5));
      }
      return fallbackPrice;
    }
    
    const price = adults === 1 ? pricing.singleOccupancy : pricing.doubleOccupancy;
    if (d === 1) {
      console.log(`✅ Found pricing for ${dateStr}: $${price} (single: $${pricing.singleOccupancy}, double: $${pricing.doubleOccupancy})`);
    }
    return price;
  };

  const isDateBlocked = (d: number, m: number, y: number): boolean => {
    const dateStr = toLocalDateStr(y, m, d);
    const pricing = pricingData[dateStr];
    return pricing ? pricing.isBlocked : false;
  };

  const renderMonth = (monthName: string, month: number, year: number, showPrices: boolean = true) => {
    const daysInMonth = new Date(year, month, 0).getDate();
    const startDay = new Date(year, month - 1, 1).getDay();
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-14 md:h-16" />);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const currentDate = new Date(year, month - 1, d);
      const isPast = currentDate < today;
      const isBlocked = isDateBlocked(d, month, year);
      const price = getPriceForDate(d, month, year);
      
      const selected = isSelected(d, month, year);
      const inRange = isInRange(d, month, year);

      days.push(
        <div 
          key={d} 
          onClick={() => !isPast && !isBlocked && handleDateClick(d, month, year)}
          className={`h-14 md:h-16 border-t border-stone-100 flex flex-col items-center justify-center transition-colors relative
            ${isPast ? 'opacity-20 pointer-events-none' : isBlocked ? 'bg-red-50 cursor-not-allowed' : 'hover:bg-stone-50 cursor-pointer'} 
            ${selected ? 'bg-[#e2ddd6]!' : ''}
            ${inRange ? 'bg-[#f7f5f2]' : ''}
          `}
        >
          <span className={`text-[11px] font-montserrat font-semibold ${selected ? 'text-gray-900' : 'text-gray-900'}`}>{d}</span>
          {showPrices && !isBlocked && !isPast && (
            <div className="flex flex-col items-center mt-0.5">
              <span className={`text-[7px] font-montserrat uppercase leading-none ${selected ? 'text-stone-600' : 'text-stone-400'}`}>USD</span>
              <span className={`text-[9px] font-montserrat font-bold leading-none ${selected ? 'text-gray-900' : 'text-stone-600'}`}>{Math.round(price).toLocaleString()}</span>
            </div>
          )}
          {isBlocked && (
            <div className="mt-1 w-4 h-4 border border-red-400 flex items-center justify-center bg-white">
              <span className="text-[10px] text-red-400 leading-none">✕</span>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="flex-1">
        <div className="flex items-center justify-center gap-2 mb-8">
          <h3 className="font-cormorant text-xl tracking-[0.3em] uppercase text-gray-800">{monthName} {year}</h3>
          <ChevronDown size={14} className="text-stone-400" />
        </div>
        <div className="grid grid-cols-7 text-center mb-4">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
            <span key={`day-${idx}`} className="text-[10px] font-montserrat text-stone-400 font-medium">{day}</span>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {days}
        </div>
      </div>
    );
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // Month navigation functions
  const goToPreviousMonth = () => {
    if (displayMonth === 1) {
      setDisplayMonth(12);
      setDisplayYear(displayYear - 1);
    } else {
      setDisplayMonth(displayMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (displayMonth === 12) {
      setDisplayMonth(1);
      setDisplayYear(displayYear + 1);
    } else {
      setDisplayMonth(displayMonth + 1);
    }
  };

  return (
    <div className="w-full bg-white">
      {/* Top Control Bar - Responsive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-end gap-3 sm:gap-4">
          {/* Dates Selector */}
          <div className="sm:col-span-2 lg:flex-1">
            <label className="block text-[10px] font-montserrat tracking-[0.15em] text-gray-900 uppercase mb-2">Check-in/Check-out</label>
            <div 
              className="border border-stone-300 bg-white h-12 px-4 flex items-center justify-between cursor-pointer hover:border-stone-900 transition-colors"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
            >
              <span className="text-xs sm:text-sm font-montserrat text-gray-900 truncate">
                {startDate && endDate ? `${formatDate(startDate)} - ${formatDate(endDate)}` : 'SELECT DATES'}
              </span>
              <ChevronDown size={16} className="text-gray-900 flex-shrink-0 ml-2" />
            </div>
          </div>

          {/* Adults */}
          <div className="w-full lg:w-auto">
            <label className="block text-[10px] font-montserrat tracking-[0.15em] text-gray-900 uppercase mb-2">Adults</label>
            <div className="flex items-center border border-stone-300 h-12">
              <button
                onClick={() => setAdults(Math.max(1, adults - 1))}
                className="w-10 h-full border-r border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors"
              >
                <span className="text-lg font-bold text-gray-900">−</span>
              </button>
              <div className="w-12 h-full flex items-center justify-center">
                <span className="text-sm font-montserrat font-bold text-gray-900">{adults}</span>
              </div>
              <button
                onClick={() => setAdults(Math.min(10, adults + 1))}
                className="w-10 h-full border-l border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors"
              >
                <span className="text-lg font-bold text-gray-900">+</span>
              </button>
            </div>
          </div>

          {/* Children */}
          <div className="w-full lg:w-auto">
            <label className="block text-[10px] font-montserrat tracking-[0.15em] text-gray-900 uppercase mb-2">Children</label>
            <div className="flex items-center border border-stone-300 h-12">
              <button
                onClick={() => setChildren(Math.max(0, children - 1))}
                className="w-10 h-full border-r border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors"
              >
                <span className="text-lg font-bold text-gray-900">−</span>
              </button>
              <div className="w-12 h-full flex items-center justify-center">
                <span className="text-sm font-montserrat font-bold text-gray-900">{children}</span>
              </div>
              <button
                onClick={() => setChildren(Math.min(10, children + 1))}
                className="w-10 h-full border-l border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors"
              >
                <span className="text-lg font-bold text-gray-900">+</span>
              </button>
            </div>
          </div>

          {/* Promo Code */}
          <div className="w-full lg:w-auto hidden sm:block">
            <div className="flex items-center gap-1 mb-2">
              <label className="text-[10px] font-montserrat tracking-[0.15em] text-gray-900 uppercase">Promo Code</label>
              <ChevronDown size={12} className="text-gray-900" />
            </div>
            <input 
              type="text" 
              placeholder="ENTER CODE"
              className="w-full lg:w-44 border border-stone-300 h-12 px-4 text-sm font-montserrat outline-none focus:border-stone-900 placeholder:text-stone-400"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />
          </div>

          {/* Main CTA */}
          <button 
            onClick={handleCheckAvailability}
            className="w-full sm:col-span-2 lg:col-span-1 lg:w-auto bg-stone-600 text-white px-6 sm:px-8 h-12 text-[10px] font-montserrat tracking-[0.2em] hover:bg-stone-700 transition-colors uppercase font-bold"
          >
            Check Availability
          </button>
        </div>
      </div>

      {/* Conditionally Rendered Calendar Section - Responsive */}
      {isCalendarOpen && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          {/* Date Display Bar - Responsive */}
          <div className="bg-[#e2ddd6] py-6 sm:py-8 md:py-12">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row gap-4 sm:gap-6 px-4 sm:px-6">
              <div className={`flex-1 bg-white h-14 sm:h-16 flex items-center justify-center transition-all ${startDate ? 'border-[3px] border-gray-900' : 'border border-stone-300'}`}>
                <span className={`text-[9px] sm:text-[11px] font-montserrat tracking-[0.15em] sm:tracking-[0.25em] uppercase font-bold px-2 text-center ${startDate ? 'text-gray-900' : 'text-stone-400'}`}>
                  {startDate ? formatDate(startDate) : 'Check-in Date'}
                </span>
              </div>
              <div className={`flex-1 bg-white h-14 sm:h-16 flex items-center justify-center transition-all ${endDate ? 'border-[3px] border-gray-900' : 'border border-stone-300'}`}>
                <span className={`text-[9px] sm:text-[11px] font-montserrat tracking-[0.15em] sm:tracking-[0.25em] uppercase font-bold px-2 text-center ${endDate ? 'text-gray-900' : 'text-stone-400'}`}>
                  {endDate ? formatDate(endDate) : 'Check-out Date'}
                </span>
              </div>
            </div>
          </div>

          {/* Calendar Section - Responsive */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8 md:mb-12 gap-3">
              <p className="text-[9px] sm:text-[10px] font-montserrat tracking-[0.15em] text-gray-900 font-bold">
                *PRICES FOR {adults === 1 ? 'SINGLE OCCUPANCY' : 'DOUBLE OCCUPANCY'} <span className="text-stone-400 font-medium hidden sm:inline">(MANAGED BY ADMIN)</span>
              </p>
              <div className="flex items-center gap-3 cursor-pointer">
                <span className="text-[9px] sm:text-[10px] font-montserrat tracking-[0.15em] text-stone-600 uppercase font-bold">Currency Converter</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] sm:text-[11px] font-bold text-blue-600 italic">xe</span>
                  <ChevronDown size={12} className="text-stone-400" />
                </div>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-12 sm:py-20">
                <p className="text-sm font-montserrat text-stone-400">Loading pricing...</p>
              </div>
            ) : (
              <div className="relative">
                {/* Navigation Buttons - Hidden on mobile, shown on desktop */}
                <button 
                  onClick={goToPreviousMonth}
                  className="hidden md:flex absolute -left-6 top-1/2 -translate-y-1/2 w-10 h-10 border border-stone-300 items-center justify-center hover:bg-stone-50 transition-colors bg-white z-10"
                >
                  <ChevronRight size={20} className="text-stone-400 rotate-180" />
                </button>
                
                <div className="flex flex-col md:flex-row gap-8 sm:gap-12 md:gap-20">

                {/* Current Month */}
                {renderMonth(monthNames[displayMonth - 1], displayMonth, displayYear)}
                
                {/* Next Month */}
                {displayMonth === 12 
                  ? renderMonth(monthNames[0], 1, displayYear + 1)
                  : renderMonth(monthNames[displayMonth], displayMonth + 1, displayYear)
                }
                
                {/* Next Month Button - Hidden on mobile, shown on desktop */}
                <button 
                  onClick={goToNextMonth}
                  className="hidden md:flex absolute -right-6 top-1/2 -translate-y-1/2 w-10 h-10 border border-stone-300 items-center justify-center hover:bg-stone-50 transition-colors bg-white z-10"
                >
                  <ChevronRight size={20} className="text-stone-400" />
                </button>
                
                </div>
                
                {/* Mobile Navigation Buttons */}
                <div className="flex md:hidden items-center justify-center gap-4 mt-6">
                  <button 
                    onClick={goToPreviousMonth}
                    className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-50 transition-colors bg-white"
                  >
                    <ChevronRight size={20} className="text-stone-400 rotate-180" />
                  </button>
                  <span className="text-xs font-montserrat text-stone-600">Navigate Months</span>
                  <button 
                    onClick={goToNextMonth}
                    className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-50 transition-colors bg-white"
                  >
                    <ChevronRight size={20} className="text-stone-400" />
                  </button>
                </div>
              </div>
            )}

            <div className="text-center sm:text-right mt-6 sm:mt-10">
              <span className="text-[9px] sm:text-[10px] font-montserrat text-stone-500">All prices are subject to </span>
              <button className="text-[9px] sm:text-[10px] font-montserrat text-gray-900 underline font-bold">Terms & Conditions</button>
            </div>
          </div>

          {/* Legend - Responsive */}
          <div className="bg-[#f7f5f2] py-6 sm:py-8 border-t border-stone-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-x-8 sm:gap-x-16 gap-y-4 sm:gap-y-6">
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 bg-[#e2ddd6]" />
                <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase font-bold">Selected</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 border border-stone-300 bg-white" />
                <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase font-bold">Available</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 border border-red-400 flex items-center justify-center bg-red-50">
                  <span className="text-[10px] text-red-400">✕</span>
                </div>
                <span className="text-[10px] font-montserrat tracking-[0.2em] text-gray-900 uppercase font-bold">Blocked by Admin</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AvailabilityCheckerNew;
