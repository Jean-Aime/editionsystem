import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Maximize2, Bed, Eye, Check, Calendar } from 'lucide-react';
import { roomService } from '../services/api';
import { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import AvailabilityChecker from '../components/AvailabilityChecker';

interface Room {
  id: string;
  roomNumber: string;
  name: string;
  type: string;
  size: string;
  description: string;
  image: string;
  maxAdults: number;
  maxChildren: number;
  maxOccupancy: number;
  basePrice: number;
  features: string;
  bedType: string;
  viewType: string;
  floor: number;
  status: string;
  resort: {
    id: string;
    name: string;
    slug: string;
  };
}

export default function RoomDetailPage() {
  const { slug, roomId } = useParams<{ slug: string; roomId: string }>();
  const navigate = useNavigate();
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (roomId) {
      fetchRoom();
    }
  }, [roomId]);

  const fetchRoom = async () => {
    try {
      setLoading(true);
      setError('');
      const response: any = await roomService.getById(roomId!);
      setRoom(response.data.room);
    } catch (err: any) {
      setError(err.message || 'Failed to load room details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchRoom} />;
  }

  if (!room) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-cormorant text-4xl font-light text-gray-900 mb-4">Room Not Found</h1>
        <p className="text-sm font-montserrat text-stone-500 mb-8">
          The room you're looking for doesn't exist or has been removed.
        </p>
        <Link
          to={`/resorts/${slug}`}
          className="text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 uppercase"
        >
          Back to Resort
        </Link>
      </div>
    );
  }

  const features = room.features ? JSON.parse(room.features) : [];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Image */}
      <div className="relative h-[70vh] overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        {/* Back Button */}
        <Link
          to={`/resorts/${slug}`}
          className="absolute top-8 left-8 flex items-center gap-2 text-white text-[10px] font-montserrat tracking-widest uppercase hover:opacity-80 transition-opacity"
        >
          <ArrowLeft size={16} />
          Back to Resort
        </Link>

        {/* Room Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
          <div className="max-w-7xl mx-auto">
            <p className="text-[10px] font-montserrat tracking-[0.3em] uppercase mb-4 opacity-90">
              {room.type}
            </p>
            <h1 className="font-cormorant text-5xl md:text-6xl font-light uppercase tracking-wide mb-4">
              {room.name}
            </h1>
            <div className="flex items-center gap-8 text-sm font-montserrat">
              <div className="flex items-center gap-2">
                <Maximize2 size={16} />
                {room.size}
              </div>
              <div className="flex items-center gap-2">
                <Users size={16} />
                Up to {room.maxOccupancy} guests
              </div>
              <div className="flex items-center gap-2">
                <Bed size={16} />
                {room.bedType}
              </div>
              <div className="flex items-center gap-2">
                <Eye size={16} />
                {room.viewType} View
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Availability Checker Section */}
      <div id="availability" className="w-full border-t border-stone-200">
        <AvailabilityChecker basePrice={Number(room.basePrice)} />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <div>
              <h2 className="font-cormorant text-3xl font-light text-gray-900 uppercase tracking-wide mb-6">
                About This Suite
              </h2>
              <p className="text-base font-montserrat text-stone-600 leading-relaxed whitespace-pre-line">
                {room.description}
              </p>
            </div>

            {/* Features & Amenities */}
            {features.length > 0 && (
              <div>
                <h2 className="font-cormorant text-3xl font-light text-gray-900 uppercase tracking-wide mb-8">
                  Features & Amenities
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border border-stone-300 flex items-center justify-center shrink-0">
                        <Check size={12} className="text-stone-600" />
                      </div>
                      <span className="text-sm font-montserrat text-stone-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Room Specifications */}
            <div>
              <h2 className="font-cormorant text-3xl font-light text-gray-900 uppercase tracking-wide mb-8">
                Room Specifications
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center p-6 border border-stone-200">
                  <Users size={32} className="text-stone-400 mx-auto mb-3" />
                  <p className="text-xs font-montserrat text-stone-400 uppercase tracking-widest mb-1">
                    Max Adults
                  </p>
                  <p className="font-cormorant text-2xl font-light text-gray-900">
                    {room.maxAdults}
                  </p>
                </div>
                <div className="text-center p-6 border border-stone-200">
                  <Users size={32} className="text-stone-400 mx-auto mb-3" />
                  <p className="text-xs font-montserrat text-stone-400 uppercase tracking-widest mb-1">
                    Max Children
                  </p>
                  <p className="font-cormorant text-2xl font-light text-gray-900">
                    {room.maxChildren}
                  </p>
                </div>
                <div className="text-center p-6 border border-stone-200">
                  <Maximize2 size={32} className="text-stone-400 mx-auto mb-3" />
                  <p className="text-xs font-montserrat text-stone-400 uppercase tracking-widest mb-1">
                    Size
                  </p>
                  <p className="font-cormorant text-2xl font-light text-gray-900">
                    {room.size}
                  </p>
                </div>
                <div className="text-center p-6 border border-stone-200">
                  <Bed size={32} className="text-stone-400 mx-auto mb-3" />
                  <p className="text-xs font-montserrat text-stone-400 uppercase tracking-widest mb-1">
                    Bed Type
                  </p>
                  <p className="font-cormorant text-2xl font-light text-gray-900">
                    {room.bedType}
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="bg-stone-50 p-8 border border-stone-200">
              <h3 className="font-cormorant text-2xl font-light text-gray-900 uppercase tracking-wide mb-4">
                Good to Know
              </h3>
              <div className="space-y-3 text-sm font-montserrat text-stone-600">
                <p>• Check-in time: 3:00 PM</p>
                <p>• Check-out time: 12:00 PM</p>
                <p>• Room Number: {room.roomNumber}</p>
                <p>• Floor: {room.floor}</p>
                <p>• View: {room.viewType}</p>
                <p>• Maximum occupancy: {room.maxOccupancy} guests</p>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 border border-stone-200 bg-white shadow-lg">
              <div className="p-8 space-y-6">
                <div>
                  <p className="text-xs font-montserrat text-stone-400 uppercase tracking-widest mb-2">
                    Starting From
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="font-cormorant text-4xl font-light text-gray-900">
                      ${room.basePrice}
                    </span>
                    <span className="text-sm font-montserrat text-stone-500">per night</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-stone-200">
                  <p className="text-xs font-montserrat text-stone-400 uppercase tracking-widest mb-4">
                    Availability
                  </p>
                  <div className="flex items-center gap-2 mb-6">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        room.status === 'AVAILABLE' ? 'bg-green-500' : 'bg-red-500'
                      }`}
                    />
                    <span className="text-sm font-montserrat text-stone-600">
                      {room.status === 'AVAILABLE' ? 'Available' : 'Not Available'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => navigate(`/booking/${slug}?roomId=${room.id}`)}
                  disabled={room.status !== 'AVAILABLE'}
                  className="w-full bg-stone-900 text-white py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Calendar size={14} />
                  {room.status === 'AVAILABLE' ? 'Book This Suite' : 'Currently Unavailable'}
                </button>

                <Link
                  to={`/resorts/${slug}`}
                  className="block w-full border border-stone-900 text-stone-900 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-900 hover:text-white transition-all text-center"
                >
                  View All Suites
                </Link>
              </div>

              {/* Contact Info */}
              <div className="bg-stone-50 p-8 border-t border-stone-200">
                <p className="text-xs font-montserrat text-stone-400 uppercase tracking-widest mb-4">
                  Need Assistance?
                </p>
                <p className="text-sm font-montserrat text-stone-600 mb-4">
                  Our reservations team is available 24/7 to help you plan your perfect stay.
                </p>
                <Link
                  to="/contact"
                  className="text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 uppercase inline-block"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Suites */}
      <section className="bg-stone-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">
              Discover More
            </p>
            <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 uppercase tracking-wide">
              Other Accommodations
            </h2>
          </div>
          <div className="text-center">
            <Link
              to={`/resorts/${slug}`}
              className="inline-block bg-stone-900 text-white px-12 py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-all"
            >
              View All Suites & Villas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
