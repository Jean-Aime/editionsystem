import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import AvailabilityCheckerNew from './AvailabilityCheckerNew';

interface ModifyBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCheckIn: string;
  currentCheckOut: string;
  currentAdults: number;
  currentChildren: number;
  onApply: (checkIn: string, checkOut: string, adults: number, children: number) => void;
  resortId: string;
  slug: string;
}

const ModifyBookingModal = ({
  isOpen,
  onClose,
  currentCheckIn,
  currentCheckOut,
  currentAdults,
  currentChildren,
  onApply,
  resortId,
  slug
}: ModifyBookingModalProps) => {
  const [tempCheckIn, setTempCheckIn] = useState(currentCheckIn);
  const [tempCheckOut, setTempCheckOut] = useState(currentCheckOut);
  const [tempAdults, setTempAdults] = useState(currentAdults);
  const [tempChildren, setTempChildren] = useState(currentChildren);
  const [showCalendar, setShowCalendar] = useState(false);

  useEffect(() => {
    setTempCheckIn(currentCheckIn);
    setTempCheckOut(currentCheckOut);
    setTempAdults(currentAdults);
    setTempChildren(currentChildren);
  }, [currentCheckIn, currentCheckOut, currentAdults, currentChildren]);

  const calculateNights = () => {
    if (!tempCheckIn || !tempCheckOut) return 0;
    const checkIn = new Date(tempCheckIn);
    const checkOut = new Date(tempCheckOut);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    }).toUpperCase();
  };

  const handleApply = () => {
    if (tempCheckIn && tempCheckOut) {
      onApply(tempCheckIn, tempCheckOut, tempAdults, tempChildren);
    }
  };

  const handleDateSelection = (checkIn: string, checkOut: string, adults: number, children: number) => {
    setTempCheckIn(checkIn);
    setTempCheckOut(checkOut);
    setTempAdults(adults);
    setTempChildren(children);
    // Don't auto-close, let user click Apply Changes button
  };

  const handleApplyFromCalendar = () => {
    if (tempCheckIn && tempCheckOut) {
      setShowCalendar(false);
      // Apply changes and close the main modal
      setTimeout(() => {
        handleApply();
        onClose();
      }, 100);
    }
  };

  const openCalendar = () => {
    setShowCalendar(true);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Main Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white max-w-5xl w-full max-h-[85vh] overflow-y-auto rounded-lg shadow-2xl">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between z-10">
            <h2 className="text-lg font-montserrat font-bold tracking-wider uppercase">Modify Booking</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center hover:bg-stone-100 rounded transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-6 md:p-8">
            {/* Date Selection Boxes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <button
                onClick={openCalendar}
                className="border-2 border-stone-300 p-6 text-center hover:border-stone-900 transition-colors"
              >
                <div className="text-[10px] font-montserrat tracking-widest uppercase text-stone-600 mb-2">
                  Check-in Date
                </div>
                <div className="text-sm font-montserrat font-bold">
                  {tempCheckIn ? formatDate(tempCheckIn) : 'SELECT DATE'}
                </div>
              </button>

              <button
                onClick={openCalendar}
                className="border-2 border-stone-300 p-6 text-center hover:border-stone-900 transition-colors"
              >
                <div className="text-[10px] font-montserrat tracking-widest uppercase text-stone-600 mb-2">
                  Check-out Date
                </div>
                <div className="text-sm font-montserrat font-bold">
                  {tempCheckOut ? formatDate(tempCheckOut) : 'SELECT DATE'}
                </div>
              </button>
            </div>

            {/* Nights Display */}
            {tempCheckIn && tempCheckOut && (
              <div className="bg-stone-100 p-4 mb-6 text-center">
                <span className="text-xs font-montserrat tracking-widest uppercase font-bold">
                  You are booking {calculateNights()} night{calculateNights() !== 1 ? 's' : ''}
                </span>
              </div>
            )}

            {/* Room Configuration */}
            <div className="border-t border-stone-200 pt-6">
              <h3 className="text-sm font-montserrat font-bold tracking-wider uppercase mb-4">Room 1</h3>
              
              <div className="space-y-4">
                {/* Adults */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-montserrat font-bold uppercase">Adults</div>
                    <div className="text-[10px] font-montserrat text-stone-500">(16 years & above)</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setTempAdults(Math.max(1, tempAdults - 1))}
                      className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-montserrat font-bold">{tempAdults}</span>
                    <button
                      onClick={() => setTempAdults(Math.min(10, tempAdults + 1))}
                      className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-montserrat font-bold uppercase">Children</div>
                    <div className="text-[10px] font-montserrat text-stone-500">(Not applicable)</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setTempChildren(Math.max(0, tempChildren - 1))}
                      className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-montserrat font-bold">{tempChildren}</span>
                    <button
                      onClick={() => setTempChildren(Math.min(10, tempChildren + 1))}
                      className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Add Another Room Button */}
              <button className="mt-6 text-xs font-montserrat tracking-widest uppercase font-bold hover:underline">
                Add Another Room +
              </button>
            </div>

            {/* Apply Button */}
            <button
              onClick={() => {
                // Always open calendar when Apply is clicked
                setShowCalendar(true);
              }}
              className="w-full mt-8 bg-stone-900 text-white py-4 text-xs font-montserrat tracking-widest uppercase font-bold hover:bg-stone-800 transition-colors"
            >
              APPLY
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Overlay - Appears when clicking date boxes */}
      {showCalendar && (
        <div className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-5xl w-full max-h-[85vh] overflow-y-auto">
            {/* Calendar Header */}
            <div className="sticky top-0 bg-white border-b border-stone-200 px-4 sm:px-6 py-4 flex items-center justify-between z-10">
              <h3 className="text-base font-montserrat font-bold tracking-wider uppercase">Select Dates</h3>
              <button
                onClick={() => setShowCalendar(false)}
                className="w-8 h-8 flex items-center justify-center hover:bg-stone-100 rounded transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Full Calendar */}
            <div className="p-4">
              <AvailabilityCheckerNew
                resortId={resortId}
                slug={slug}
                initialCheckIn={tempCheckIn}
                initialCheckOut={tempCheckOut}
                initialAdults={tempAdults}
                initialChildren={tempChildren}
                onDateChange={handleDateSelection}
                showInModal={true}
              />
            </div>

            {/* Apply Changes Button - Sticky at bottom */}
            <div className="sticky bottom-0 bg-white border-t border-stone-200 px-4 sm:px-6 py-4">
              <button
                onClick={handleApplyFromCalendar}
                disabled={!tempCheckIn || !tempCheckOut}
                className="w-full bg-stone-900 text-white py-4 text-xs font-montserrat tracking-widest uppercase font-bold hover:bg-stone-800 disabled:bg-stone-300 disabled:cursor-not-allowed transition-colors"
              >
                APPLY CHANGES
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ModifyBookingModal;
