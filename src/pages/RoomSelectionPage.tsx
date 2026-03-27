import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Calendar, Users, Home, ChevronLeft, ChevronRight } from 'lucide-react';
import BookingHeader from '../components/BookingHeader';
import ModifyBookingModal from '../components/ModifyBookingModal';

interface Room {
  id: string;
  roomNumber: string;
  name: string;
  type: string;
  size: string;
  description: string;
  image: string;
  gallery?: string; // JSON array of image URLs
  floorPlanUrl?: string; // URL to floor plan
  maxAdults: number;
  maxChildren: number;
  maxOccupancy: number;
  features?: string; // JSON array of amenities
  bedType?: string;
  viewType?: string;
  floor?: number;
  basePrice?: number; // Base price from database (admin panel)
  singleOccupancyPrice?: number; // Single occupancy price for 1 adult
  pricing: {
    nights: Array<{ date: string; price: number }>;
    numberOfNights: number;
    subtotal: number;
    averagePerNight: number;
    taxes: number;
    total: number;
    pricePerNight: number;
  };
}

const RoomSelectionPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: string]: number }>({});
  const [isModifyModalOpen, setIsModifyModalOpen] = useState(false);
  const [resortSlug, setResortSlug] = useState('');
  const [expandedRooms, setExpandedRooms] = useState<{ [key: string]: boolean }>({});

  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const adults = parseInt(searchParams.get('adults') || '2');
  const children = parseInt(searchParams.get('children') || '0');
  const resortId = searchParams.get('resortId');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

  useEffect(() => {
    if (!checkIn || !checkOut || !resortId) {
      setError('Missing required parameters. Please go back and select dates again.');
      setLoading(false);
      return;
    }
    fetchAvailableRooms();
  }, [checkIn, checkOut, adults, children, resortId]);

  const fetchAvailableRooms = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Fetch resort details to get slug
      const resortResponse = await fetch(`${API_URL}/api/resorts/${resortId}`);
      if (resortResponse.ok) {
        const resortData = await resortResponse.json();
        setResortSlug(resortData.data?.resort?.slug || '');
      }

      const url = `${API_URL}/api/availability/check?resortId=${resortId}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${adults}`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Failed to fetch available rooms: ${response.status}`);
      }

      const data = await response.json();
      console.log('🔍 Room availability API response:', data);
      console.log('📊 Available rooms count:', data.data.availableRooms?.length || 0);
      if (data.data.availableRooms && data.data.availableRooms.length > 0) {
        const firstRoom = data.data.availableRooms[0];
        console.log('� First room complete data:', firstRoom);
        console.log('� First room pricing:', firstRoom.pricing);
        console.log('📸 First room image:', firstRoom.image);
        console.log('📸 Image type:', typeof firstRoom.image);
        console.log('📸 Image length:', firstRoom.image?.length);
        console.log('🖼️ First room gallery:', firstRoom.gallery);
        console.log('🖼️ Gallery type:', typeof firstRoom.gallery);
      }
      setRooms(data.data.availableRooms || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load available rooms');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase();
  };

  const handleBookRoom = (roomId: string) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) return;
    
    const params = new URLSearchParams({
      roomId,
      resortId: resortId || '',
      checkIn: checkIn || '',
      checkOut: checkOut || '',
      adults: adults.toString(),
      roomName: room.name,
      packageRate: room.pricing.subtotal.toString(),
      totalPrice: room.pricing.total.toString()
    });
    
    navigate(`/booking-details?${params.toString()}`);
  };

  const handleModifyBooking = () => {
    setIsModifyModalOpen(true);
  };

  const handleApplyModification = (newCheckIn: string, newCheckOut: string, newAdults: number, newChildren: number) => {
    // Update URL params
    setSearchParams({
      resortId: resortId || '',
      checkIn: newCheckIn,
      checkOut: newCheckOut,
      adults: newAdults.toString(),
      children: newChildren.toString()
    });
    
    // Refetch rooms with new params will happen automatically via useEffect
  };

  const nextImage = (roomId: string, totalImages: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [roomId]: ((prev[roomId] || 0) + 1) % totalImages
    }));
  };

  const prevImage = (roomId: string, totalImages: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [roomId]: ((prev[roomId] || 0) - 1 + totalImages) % totalImages
    }));
  };

  const toggleRoomDetails = (roomId: string) => {
    setExpandedRooms(prev => ({
      ...prev,
      [roomId]: !prev[roomId]
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-stone-900 mx-auto mb-4"></div>
          <p className="text-sm font-montserrat text-stone-600">Loading available rooms...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <p className="text-sm font-montserrat text-red-600 mb-4">{error}</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-stone-900 text-white px-6 py-3 text-xs font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <BookingHeader />
      <div className="min-h-screen bg-stone-50 pt-20 animate-fadeIn">
        {/* Progress Stepper */}
        <div className="bg-white border-b border-stone-200 py-8 animate-slideDown md:py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between relative">
              {/* Connecting Line */}
              <div className="absolute top-5 md:top-6 left-0 right-0 h-0.5 bg-stone-200 z-0"></div>

              {/* Step 1 */}
              <div className="flex flex-col items-center flex-1 relative z-10">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-stone-900 bg-white flex items-center justify-center mb-2 md:mb-3">
                  <span className="text-xs md:text-sm font-montserrat font-bold">01</span>
                </div>
                <span className="text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase font-bold text-stone-900">Search Results</span>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center flex-1 relative z-10">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-stone-300 bg-white flex items-center justify-center mb-2 md:mb-3">
                <span className="text-xs md:text-sm font-montserrat text-stone-400">02</span>
              </div>
              <span className="text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase text-stone-400">Your Details</span>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center flex-1 relative z-10">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-stone-300 bg-white flex items-center justify-center mb-2 md:mb-3">
                <span className="text-xs md:text-sm font-montserrat text-stone-400">03</span>
              </div>
              <span className="text-[9px] md:text-[10px] font-montserrat tracking-widest uppercase text-stone-400">Confirmation</span>
            </div>
            </div>
          </div>
        </div>

        {/* Booking Summary Bar */}
      <div className="bg-stone-100 py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 md:gap-6 text-xs md:text-sm font-montserrat">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-stone-600" />
                <span className="font-bold">{formatDate(checkIn)} - {formatDate(checkOut)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={16} className="text-stone-600" />
                <span className="font-bold">{adults} ADULT{adults > 1 ? 'S' : ''}</span>
              </div>
              <div className="flex items-center gap-2">
                <Home size={16} className="text-stone-600" />
                <span className="font-bold">1 ROOM</span>
              </div>
            </div>
            <button
              onClick={handleModifyBooking}
              className="text-[10px] md:text-xs font-montserrat tracking-widest uppercase border border-stone-900 px-4 md:px-6 py-2 hover:bg-stone-900 hover:text-white transition-colors whitespace-nowrap"
            >
              MODIFY BOOKING +
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12 gap-4">
          <h1 className="font-cormorant text-3xl md:text-4xl tracking-wide uppercase">SELECT ROOM</h1>
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <span className="text-[10px] font-montserrat tracking-widest text-stone-600">FOUND {rooms.length} ROOM{rooms.length !== 1 ? 'S' : ''}</span>
            <select className="text-[10px] font-montserrat tracking-widest border border-stone-300 px-3 md:px-4 py-2 uppercase">
              <option>FILTER BY</option>
            </select>
            <select className="text-[10px] font-montserrat tracking-widest border border-stone-300 px-3 md:px-4 py-2 uppercase">
              <option>SORT BY</option>
            </select>
          </div>
        </div>

        {/* Room Cards */}
        {loading ? (
          <div className="text-center py-12 md:py-20">
            <div className="inline-block w-12 h-12 border-4 border-stone-200 border-t-stone-900 rounded-full animate-spin mb-4"></div>
            <p className="text-sm font-montserrat text-stone-600">Loading available rooms...</p>
          </div>
        ) : rooms.length === 0 ? (
          <div className="text-center py-12 md:py-20">
            <p className="text-sm font-montserrat text-stone-600">No rooms available for the selected dates.</p>
            <button
              onClick={handleModifyBooking}
              className="mt-6 bg-stone-900 text-white px-6 py-3 text-xs font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors"
            >
              Modify Search
            </button>
          </div>
        ) : (
          <div className="space-y-8 md:space-y-12">
            {rooms.map((room) => {
              const currentIndex = currentImageIndex[room.id] || 0;
              // Parse gallery JSON or fallback to single image
              let images: string[] = [];
              try {
                if (room.gallery) {
                  console.log(`🖼️ Room ${room.name} - Gallery data:`, room.gallery);
                  const parsedGallery = JSON.parse(room.gallery);
                  
                  // If gallery has images, use them; otherwise use single image
                  if (parsedGallery.length > 0) {
                    images = parsedGallery;
                    console.log(`✅ Parsed ${images.length} gallery images for ${room.name}`);
                  } else if (room.image) {
                    console.log(`📸 Room ${room.name} - Gallery empty, using single image:`, room.image);
                    images = [room.image];
                  } else {
                    console.warn(`⚠️ Room ${room.name} - No images found`);
                    images = [];
                  }
                } else if (room.image) {
                  console.log(`📸 Room ${room.name} - Using single image:`, room.image);
                  images = [room.image];
                } else {
                  console.warn(`⚠️ Room ${room.name} - No images found`);
                  images = [];
                }
              } catch (error) {
                console.error(`❌ Failed to parse gallery for ${room.name}:`, error);
                images = room.image ? [room.image] : [];
              }
              
              // Parse amenities from features JSON
              let amenities: string[] = [];
              try {
                amenities = room.features ? JSON.parse(room.features) : [];
              } catch {
                amenities = [];
              }
              
              const isExpanded = expandedRooms[room.id] || false;
              
              return (
                <div key={room.id} className="border-b border-stone-200 pb-8 md:pb-12">
                  <h2 className="font-cormorant text-2xl md:text-3xl tracking-[0.2em] uppercase mb-6">{room.name}</h2>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                    {/* Left: Image Gallery */}
                    <div className="relative aspect-[4/3] bg-stone-100 group">
                      {images.length > 0 ? (
                        <>
                          <img
                            src={images[currentIndex]}
                            alt={room.name}
                            className="w-full h-full object-cover"
                          />
                          {/* Navigation Arrows */}
                          {images.length > 1 && (
                            <>
                              <button
                                onClick={() => prevImage(room.id, images.length)}
                                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white flex items-center justify-center transition-opacity"
                              >
                                <ChevronLeft size={20} />
                              </button>
                              <button
                                onClick={() => nextImage(room.id, images.length)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white flex items-center justify-center transition-opacity"
                              >
                                <ChevronRight size={20} />
                              </button>
                            </>
                          )}
                          {/* Dot Navigation */}
                          <div className="absolute bottom-4 left-4 flex items-center gap-2">
                            {images.length > 1 && images.map((_, idx) => (
                              <button
                                key={idx}
                                onClick={() => setCurrentImageIndex(prev => ({ ...prev, [room.id]: idx }))}
                                className={`w-2 h-2 rounded-full transition-colors ${
                                  idx === currentIndex ? 'bg-white' : 'bg-white/50'
                                }`}
                              />
                            ))}
                          </div>
                          {/* View Gallery Button */}
                          <button className="absolute bottom-4 right-4 bg-white/90 hover:bg-white px-4 py-2 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2">
                            VIEW GALLERY
                            <span className="w-5 h-5 border border-stone-900 rounded-full flex items-center justify-center text-xs">+</span>
                          </button>
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-stone-400 text-sm">No image available</span>
                        </div>
                      )}
                    </div>

                    {/* Right: Room Details & Packages */}
                    <div className="flex flex-col">
                      {/* Room Details Section */}
                      <div className="mb-6">
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <span className="text-[10px] font-montserrat tracking-widest uppercase text-stone-600 block mb-1">VIEW:</span>
                            <span className="text-sm font-montserrat">{room.viewType}</span>
                          </div>
                          <div>
                            <span className="text-[10px] font-montserrat tracking-widest uppercase text-stone-600 block mb-1">SIZE:</span>
                            <span className="text-sm font-montserrat">{room.size}</span>
                          </div>
                        </div>

                        {room.floorPlanUrl && (
                          <a 
                            href={room.floorPlanUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[10px] font-montserrat tracking-widest uppercase text-stone-900 hover:underline text-left mb-4 flex items-center gap-1"
                          >
                            <span className="text-xs">📐</span> VIEW FLOOR PLAN
                          </a>
                        )}

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <span className="text-[10px] font-montserrat tracking-widest uppercase text-stone-600 block mb-1">OCCUPANCY:</span>
                            <span className="text-sm font-montserrat">Sleeps {room.maxOccupancy}</span>
                          </div>
                          <div>
                            <span className="text-[10px] font-montserrat tracking-widest uppercase text-stone-600 block mb-1">BEDDING:</span>
                            <span className="text-sm font-montserrat">{room.bedType}</span>
                          </div>
                        </div>

                        <button 
                          onClick={() => toggleRoomDetails(room.id)}
                          className="text-[10px] font-montserrat tracking-widest uppercase text-stone-900 hover:underline text-left flex items-center gap-2"
                        >
                          {isExpanded ? '−' : '+'} SEE {isExpanded ? 'LESS' : 'MORE'} DETAILS
                        </button>

                        {/* Expanded Details */}
                        {isExpanded && (
                          <div className="mt-4 bg-stone-50 p-4">
                            <h4 className="text-[10px] font-montserrat tracking-widest uppercase mb-3">AMENITIES</h4>
                            <div className="space-y-2 mb-4">
                              {amenities.map((amenity, idx) => (
                                <div key={idx} className="flex items-start gap-2">
                                  <span className="text-stone-600 mt-0.5">✓</span>
                                  <span className="text-xs font-montserrat text-stone-700">{amenity}</span>
                                </div>
                              ))}
                            </div>
                            <p className="text-xs font-montserrat text-stone-700 leading-relaxed mb-3">
                              {room.description}
                            </p>
                            <p className="text-xs font-montserrat text-stone-700">
                              The maximum occupancy is {room.maxOccupancy} Persons (min 1 adult, max {room.maxAdults} adults).
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Pricing Section */}
                      <div className="border-t border-stone-200 pt-6">
                        <div className="bg-white p-4 border border-stone-200">
                          {/* Show both prices ONLY when user searched with 1 adult */}
                          {adults === 1 && room.maxAdults === 2 && room.singleOccupancyPrice ? (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="border border-stone-200 p-3">
                                  <span className="text-[9px] font-montserrat tracking-widest uppercase text-stone-600 block mb-1">
                                    SINGLE OCCUPANCY
                                  </span>
                                  <span className="text-xl font-montserrat font-bold block">
                                    USD {room.singleOccupancyPrice.toLocaleString()}
                                  </span>
                                  <p className="text-[8px] font-montserrat text-stone-500 mt-1">
                                    Per night (1 adult)
                                  </p>
                                </div>
                                <div className="border border-stone-200 p-3">
                                  <span className="text-[9px] font-montserrat tracking-widest uppercase text-stone-600 block mb-1">
                                    DOUBLE OCCUPANCY
                                  </span>
                                  <span className="text-xl font-montserrat font-bold block">
                                    USD {room.basePrice.toLocaleString()}
                                  </span>
                                  <p className="text-[8px] font-montserrat text-stone-500 mt-1">
                                    Per night (2 adults)
                                  </p>
                                </div>
                              </div>
                              <p className="text-[9px] font-montserrat text-stone-500 text-center">
                                Taxes and fees not included
                              </p>
                              <button
                                onClick={() => handleBookRoom(room.id)}
                                className="w-full bg-stone-900 text-white px-8 py-3 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors"
                              >
                                BOOK
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-end justify-between">
                              <div>
                                <span className="text-[9px] font-montserrat tracking-widest uppercase text-stone-600 block mb-1">
                                  PRICE PER NIGHT
                                </span>
                                <span className="text-2xl font-montserrat font-bold">
                                  USD {(room.basePrice || room.pricing?.averagePerNight || room.pricing?.pricePerNight || 0).toLocaleString()}
                                </span>
                                <p className="text-[9px] font-montserrat text-stone-500 mt-1">
                                  Taxes and fees not included
                                </p>
                              </div>
                              <button
                                onClick={() => handleBookRoom(room.id)}
                                className="bg-stone-900 text-white px-8 py-3 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors"
                              >
                                BOOK
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modify Booking Modal */}
      <ModifyBookingModal
        isOpen={isModifyModalOpen}
        onClose={() => setIsModifyModalOpen(false)}
        currentCheckIn={checkIn || ''}
        currentCheckOut={checkOut || ''}
        currentAdults={adults}
        currentChildren={children}
        onApply={handleApplyModification}
        resortId={resortId || ''}
        slug={resortSlug}
      />
      </div>
    </>
  );
};

export default RoomSelectionPage;
