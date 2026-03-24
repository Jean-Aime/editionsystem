import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DateRangeCalendarProps {
  onDateSelect: (checkIn: Date | null, checkOut: Date | null) => void;
  selectedStart?: Date | null;
  selectedEnd?: Date | null;
  roomId?: number;
  minNights?: number;
}

interface DayPrice {
  date: Date;
  price: number;
  available: boolean;
  restricted: boolean;
}

const DateRangeCalendar = ({ 
  onDateSelect,
  selectedStart,
  selectedEnd,
  roomId,
  minNights = 1 
}: DateRangeCalendarProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectingCheckIn, setSelectingCheckIn] = useState(true);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [availability, setAvailability] = useState<any[]>([]);
  const [pricing, setPricing] = useState<any[]>([]);
  const [basePrice, setBasePrice] = useState(0);

  const checkIn = selectedStart;
  const checkOut = selectedEnd;

  // Mock prices - In production, fetch from API based on roomId
  const getPriceForDate = (date: Date): DayPrice => {
    const dateStr = date.toISOString().split('T')[0];
    
    // Check if date is blocked
    const blocked = availability.find(a => 
      new Date(a.date).toDateString() === date.toDateString() && !a.isAvailable
    );
    
    // Check for custom pricing
    const customPrice = pricing.find(p => 
      new Date(p.date).toDateString() === date.toDateString()
    );
    
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;
    const defaultPrice = isWeekend ? 1500 : 1200;
    
    return {
      date,
      price: customPrice ? parseFloat(customPrice.price) : (basePrice || defaultPrice),
      available: !blocked && date >= new Date(),
      restricted: !!blocked
    };
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (DayPrice | null)[] = [];
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days in month
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(year, month, day);
      days.push(getPriceForDate(currentDate));
    }
    
    return days;
  };

  const getNextMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 1);
  };

  const handleDateClick = (date: Date) => {
    if (date < new Date()) return; // Can't select past dates

    if (selectingCheckIn || !checkIn) {
      // Selecting check-in
      onDateSelect(date, null);
      setSelectingCheckIn(false);
    } else {
      // Selecting check-out
      if (date <= checkIn) {
        // If selected date is before check-in, restart selection
        onDateSelect(date, null);
        setSelectingCheckIn(false);
      } else {
        onDateSelect(checkIn, date);
        setSelectingCheckIn(true);
      }
    }
  };

  const isDateInRange = (date: Date) => {
    if (!checkIn || !checkOut) return false;
    return date >= checkIn && date <= checkOut;
  };

  const isDateHovered = (date: Date) => {
    if (!checkIn || !hoveredDate || selectingCheckIn) return false;
    return date > checkIn && date <= hoveredDate;
  };

  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase();
  };

  const formatSelectedDate = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase();
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const renderMonth = (monthDate: Date) => {
    const days = getDaysInMonth(monthDate);
    const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    return (
      <div className="flex-1">
        <h3 className="text-center text-sm font-montserrat tracking-widest mb-4">
          {formatMonthYear(monthDate)}
        </h3>
        
        {/* Week day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day, i) => (
            <div key={i} className="text-center text-xs font-montserrat text-stone-400 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((dayData, index) => {
            if (!dayData) {
              return <div key={index} className="aspect-square" />;
            }

            const { date, price, available } = dayData;
            const isSelected = isDateInRange(date);
            const isHovered = isDateHovered(date);
            const isPast = date < new Date();
            const isCheckInDate = checkIn && date.toDateString() === checkIn.toDateString();
            const isCheckOutDate = checkOut && date.toDateString() === checkOut.toDateString();

            return (
              <button
                key={index}
                onClick={() => handleDateClick(date)}
                onMouseEnter={() => setHoveredDate(date)}
                onMouseLeave={() => setHoveredDate(null)}
                disabled={isPast || !available}
                className={`aspect-square flex flex-col items-center justify-center p-1 text-xs font-montserrat transition-all relative
                  ${isPast || !available ? 'opacity-30 cursor-not-allowed bg-stone-100' : 'cursor-pointer hover:bg-stone-100'}
                  ${isSelected || isHovered ? 'bg-amber-100 border-amber-300' : 'border-stone-200'}
                  ${isCheckInDate || isCheckOutDate ? 'bg-amber-500 text-white font-bold' : ''}
                  border rounded
                `}
              >
                <span className="text-sm">{date.getDate()}</span>
                {available && !isPast && (
                  <span className={`text-[9px] ${isCheckInDate || isCheckOutDate ? 'text-white' : 'text-stone-500'}`}>
                    ${price.toLocaleString()}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const nights = calculateNights();

  return (
    <div className="bg-stone-50 border border-stone-200 rounded-lg p-6">
      {/* Selected Dates Display */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white border-2 border-stone-900 p-4 text-center">
          <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
            Check-in Date
          </p>
          <p className="text-sm font-montserrat font-bold">
            {checkIn ? formatSelectedDate(checkIn) : 'SELECT DATE'}
          </p>
        </div>
        <div className="bg-white border-2 border-stone-900 p-4 text-center">
          <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
            Check-out Date
          </p>
          <p className="text-sm font-montserrat font-bold">
            {checkOut ? formatSelectedDate(checkOut) : 'SELECT DATE'}
          </p>
        </div>
      </div>

      {/* Price Info */}
      <p className="text-[10px] font-montserrat text-stone-500 text-center mb-4">
        *PRICES START FROM (EXCHANGE RATES ARE ESTIMATES)
      </p>

      {/* Calendar Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
          className="p-2 hover:bg-stone-200 rounded transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
          className="p-2 hover:bg-stone-200 rounded transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Dual Month Calendar */}
      <div className="flex gap-8 mb-6">
        {renderMonth(currentMonth)}
        {renderMonth(getNextMonth(currentMonth))}
      </div>

      {/* Booking Info */}
      {nights > 0 && (
        <div className="text-center mb-4">
          <p className="text-sm font-montserrat font-bold">
            YOU ARE BOOKING {nights} NIGHT{nights > 1 ? 'S' : ''}
          </p>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 text-xs font-montserrat">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-500 border border-stone-300 rounded"></div>
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white border border-stone-300 rounded"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-stone-100 border border-stone-300 rounded"></div>
          <span>Unavailable</span>
        </div>
      </div>
    </div>
  );
};

export default DateRangeCalendar;
