import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { accommodationPageContentService } from '../services/api/accommodationPageContent.api';
import { roomService } from '../services/api/room.api';
import { X } from 'lucide-react';

const AccommodationPage = () => {
  const { resortSlug } = useParams();
  const [content, setContent] = useState<any>(null);
  const [rooms, setRooms] = useState<any[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchContent();
    fetchRooms();

    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await accommodationPageContentService.getAll();
      const contentList = response.data.content || [];
      // Get the first active content
      const activeContent = contentList.find((c: any) => c.isActive) || contentList[0];
      setContent(activeContent);
    } catch (err) {
      console.error('Error fetching accommodation page content:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRooms = async () => {
    try {
      // For now, get rooms from the first resort - you can modify this to use resortSlug
      const response = await roomService.getByResort('0f7589e9-3311-4aba-934b-0b17b850e8dd');
      setRooms(response.data.rooms || []);
    } catch (err) {
      console.error('Error fetching rooms:', err);
    }
  };

  // Group rooms by type
  const groupedRooms = rooms.reduce((acc: any, room: any) => {
    const type = room.type || 'Other';
    if (!acc[type]) {
      acc[type] = [];
    }
    acc[type].push(room);
    return acc;
  }, {});

  const getRoomsByType = (type: string) => {
    return groupedRooms[type] || [];
  };

  // Get first room of each type for display
  const suiteRooms = getRoomsByType('Suite');
  const villaRooms = getRoomsByType('Villa');
  const pavilionRooms = getRoomsByType('Pavilion');
  const residenceRooms = getRoomsByType('Residence');

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={content?.heroImage || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&q=80"}
            alt="Luxury Accommodation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <p className="font-montserrat text-xs tracking-[0.3em] text-white/90 uppercase mb-4">
              {content?.heroSubtitle || 'Luxury Retreats'}
            </p>
            <h1 className="font-cormorant text-5xl md:text-7xl text-white mb-6 tracking-wide">
              {content?.heroTitle || 'Accommodation'}
            </h1>
            <p className="font-montserrat text-sm md:text-base text-white/90 max-w-2xl mx-auto leading-relaxed">
              {content?.heroDescription || 'Discover our collection of exquisite rooms, suites, and villas, each designed to provide the ultimate in comfort, privacy, and breathtaking natural beauty.'}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="max-w-5xl mx-auto px-6 lg:px-8 py-20 lg:py-24 text-center animate-on-scroll">
        <h2 className="font-montserrat text-xs tracking-[0.3em] text-stone-900 uppercase mb-6">
          {content?.introHeading || 'Sanctuary in Nature'}
        </h2>
        <p className="font-montserrat text-sm text-stone-600 leading-relaxed max-w-3xl mx-auto">
          {content?.introDescription || 'Each accommodation is a private haven where contemporary luxury meets the raw beauty of the surrounding landscape. Thoughtfully designed with natural materials and floor-to-ceiling windows, every space offers an intimate connection to the extraordinary environment beyond.'}
        </p>
      </section>

      {/* Luxury Suites Section */}
      {suiteRooms.length > 0 && suiteRooms.map((room: any, index: number) => (
        <section key={room.id} className={`${index % 2 === 0 ? 'bg-stone-50' : 'bg-white'} py-12 lg:py-16`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
              {index % 2 === 0 ? (
                <>
                  {/* Text Panel Left */}
                  <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                      {room.name}
                    </h3>
                    <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider mb-6">
                      {room.size} • From ${room.basePrice}/night
                    </p>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="inline-block text-xs font-montserrat tracking-widest text-stone-900 uppercase border-b border-stone-900 pb-1 hover:opacity-60 transition-opacity"
                    >
                      Explore
                    </button>
                  </div>
                  {/* Image Panel Right */}
                  <div className="lg:col-span-8 h-[400px] lg:h-[500px] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Image Panel Left */}
                  <div className="lg:col-span-8 h-[400px] lg:h-[500px] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  {/* Text Panel Right */}
                  <div className="lg:col-span-4 bg-stone-50 p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                      {room.name}
                    </h3>
                    <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider mb-6">
                      {room.size} • From ${room.basePrice}/night
                    </p>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="inline-block text-xs font-montserrat tracking-widest text-stone-900 uppercase border-b border-stone-900 pb-1 hover:opacity-60 transition-opacity"
                    >
                      Explore
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* Private Villas Section */}
      {villaRooms.length > 0 && villaRooms.map((room: any, index: number) => (
        <section key={room.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-stone-50'} py-12 lg:py-16`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
              {index % 2 === 0 ? (
                <>
                  {/* Text Panel Left */}
                  <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                      {room.name}
                    </h3>
                    <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider mb-6">
                      {room.size} • From ${room.basePrice}/night
                    </p>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="inline-block text-xs font-montserrat tracking-widest text-stone-900 uppercase border-b border-stone-900 pb-1 hover:opacity-60 transition-opacity"
                    >
                      Explore
                    </button>
                  </div>
                  {/* Image Panel Right */}
                  <div className="lg:col-span-8 h-[400px] lg:h-[500px] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Image Panel Left */}
                  <div className="lg:col-span-8 h-[400px] lg:h-[500px] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  {/* Text Panel Right */}
                  <div className="lg:col-span-4 bg-stone-50 p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                      {room.name}
                    </h3>
                    <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider mb-6">
                      {room.size} • From ${room.basePrice}/night
                    </p>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="inline-block text-xs font-montserrat tracking-widest text-stone-900 uppercase border-b border-stone-900 pb-1 hover:opacity-60 transition-opacity"
                    >
                      Explore
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* Room Features Section */}
      <section className="bg-white py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Two Images Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="md:col-span-2 aspect-[16/9] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1000&q=80"
                alt="Room Interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:col-span-1 aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80"
                alt="Bathroom"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Centered Text Content */}
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-montserrat text-xs tracking-[0.3em] text-stone-900 uppercase mb-8">
              Thoughtful Amenities
            </h3>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              Every accommodation is equipped with premium amenities designed for your comfort and convenience. 
              Enjoy plush king-size beds with luxury linens, spacious marble bathrooms with rain showers and soaking tubs, 
              complimentary Wi-Fi, climate control, and a well-stocked minibar. Personal butler service is available 
              24/7 to attend to your every need, ensuring a seamless and memorable stay.
            </p>
          </div>
        </div>
      </section>

      {/* Pavilion Rooms Section */}
      {pavilionRooms.length > 0 && pavilionRooms.map((room: any, index: number) => (
        <section key={room.id} className={`${index % 2 === 0 ? 'bg-stone-50' : 'bg-white'} py-16 lg:py-20`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
              {index % 2 === 0 ? (
                <>
                  {/* Text Panel Left */}
                  <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                      {room.name}
                    </h3>
                    <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider mb-6">
                      {room.size} • From ${room.basePrice}/night
                    </p>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="inline-block text-xs font-montserrat tracking-widest text-stone-900 uppercase border-b border-stone-900 pb-1 hover:opacity-60 transition-opacity"
                    >
                      Explore
                    </button>
                  </div>
                  {/* Image Panel Right */}
                  <div className="lg:col-span-8 h-[400px] lg:h-[500px] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Image Panel Left */}
                  <div className="lg:col-span-8 h-[400px] lg:h-[500px] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  {/* Text Panel Right */}
                  <div className="lg:col-span-4 bg-stone-50 p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                      {room.name}
                    </h3>
                    <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider mb-6">
                      {room.size} • From ${room.basePrice}/night
                    </p>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="inline-block text-xs font-montserrat tracking-widest text-stone-900 uppercase border-b border-stone-900 pb-1 hover:opacity-60 transition-opacity"
                    >
                      Explore
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* Residence Section */}
      {residenceRooms.length > 0 && residenceRooms.map((room: any, index: number) => (
        <section key={room.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-stone-50'} py-12 lg:py-16`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
              {index % 2 === 0 ? (
                <>
                  {/* Text Panel Left */}
                  <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                      {room.name}
                    </h3>
                    <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider mb-6">
                      {room.size} • From ${room.basePrice}/night
                    </p>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="inline-block text-xs font-montserrat tracking-widest text-stone-900 uppercase border-b border-stone-900 pb-1 hover:opacity-60 transition-opacity"
                    >
                      Explore
                    </button>
                  </div>
                  {/* Image Panel Right */}
                  <div className="lg:col-span-8 h-[400px] lg:h-[500px] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Image Panel Left */}
                  <div className="lg:col-span-8 h-[400px] lg:h-[500px] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  {/* Text Panel Right */}
                  <div className="lg:col-span-4 bg-stone-50 p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                      {room.name}
                    </h3>
                    <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider mb-6">
                      {room.size} • From ${room.basePrice}/night
                    </p>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="inline-block text-xs font-montserrat tracking-widest text-stone-900 uppercase border-b border-stone-900 pb-1 hover:opacity-60 transition-opacity"
                    >
                      Explore
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* Full Width Image Section with Parallax */}
      <section className="relative h-screen overflow-hidden">
        <div className="sticky top-0 h-screen">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=80"
            alt="Accommodation View"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      </section>

      {/* Family Suites Section */}
      <section className="bg-stone-50 py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
              <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                Family Suites
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                Designed with families in mind, our spacious family suites offer interconnecting rooms, dedicated 
                children's areas, and thoughtful amenities for guests of all ages. Create lasting memories in a 
                setting that caters to everyone's needs.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Enjoy the convenience of separate sleeping areas, multiple bathrooms, and private outdoor spaces 
                where the whole family can relax and reconnect.
              </p>
            </div>
            <div className="lg:col-span-8 aspect-[16/10] lg:aspect-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=80"
                alt="Family Suite"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable Design Section */}
      <section className="bg-stone-50 py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
                  alt="Sustainable Materials"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-sm mt-12">
                <img
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80"
                  alt="Natural Design"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div>
              <p className="font-montserrat text-xs tracking-[0.25em] text-stone-400 uppercase mb-4">
                Designed With Care
              </p>
              <h3 className="font-cormorant text-3xl md:text-4xl text-stone-900 mb-6">
                Sustainable Luxury
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                Our accommodations are built with respect for the environment, using locally sourced materials 
                and sustainable construction practices. Natural stone, reclaimed wood, and organic textiles create 
                spaces that are both beautiful and responsible.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                Energy-efficient systems, water conservation measures, and minimal environmental impact ensure 
                that your luxury experience contributes to the preservation of our pristine natural surroundings.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Every detail is considered, from solar power to natural ventilation, creating comfortable spaces 
                that honor the land and its future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Information Section */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-12 lg:py-16 text-center animate-on-scroll">
        <p className="font-montserrat text-xs tracking-[0.25em] text-stone-400 uppercase mb-6">
          Reserve Your Stay
        </p>
        <h3 className="font-cormorant text-3xl md:text-4xl text-stone-900 mb-8">
          Plan Your Perfect Escape
        </h3>
        <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-6">
          Our team is ready to help you select the perfect accommodation for your needs. Whether you're planning 
          a romantic getaway, family vacation, or special celebration, we'll ensure every detail exceeds your 
          expectations.
        </p>
        <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-8">
          Contact our reservations team to discuss availability, special requests, and personalized packages 
          tailored to create your ideal experience.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-stone-900 text-white px-10 py-4 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors"
        >
          Book Now
        </Link>
      </section>

      {/* Room Detail Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setSelectedRoom(null)}
              className="absolute top-4 right-4 z-10 bg-white/90 p-2 hover:bg-white transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={selectedRoom.image}
                alt={selectedRoom.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="p-8 lg:p-12">
              <div className="mb-6">
                <p className="font-montserrat text-xs tracking-[0.25em] text-stone-400 uppercase mb-2">
                  {selectedRoom.type}
                </p>
                <h2 className="font-cormorant text-4xl text-stone-900 mb-4">
                  {selectedRoom.name}
                </h2>
                <p className="font-montserrat text-sm text-stone-600">
                  {selectedRoom.size}
                </p>
              </div>
              
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-8">
                {selectedRoom.description}
              </p>
              
              {selectedRoom.features && (
                <div className="mb-8">
                  <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-4">
                    Features & Amenities
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {JSON.parse(selectedRoom.features).map((feature: string, index: number) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-stone-900 rounded-full"></div>
                        <span className="font-montserrat text-xs text-stone-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-3 gap-6 mb-8 py-6 border-y border-stone-200">
                <div>
                  <p className="font-montserrat text-xs tracking-wider text-stone-400 uppercase mb-1">Max Adults</p>
                  <p className="font-montserrat text-lg text-stone-900">{selectedRoom.maxAdults}</p>
                </div>
                <div>
                  <p className="font-montserrat text-xs tracking-wider text-stone-400 uppercase mb-1">Max Children</p>
                  <p className="font-montserrat text-lg text-stone-900">{selectedRoom.maxChildren}</p>
                </div>
                <div>
                  <p className="font-montserrat text-xs tracking-wider text-stone-400 uppercase mb-1">From</p>
                  <p className="font-montserrat text-lg text-stone-900">${selectedRoom.basePrice}/night</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Link
                  to="/contact"
                  className="flex-1 text-center bg-stone-900 text-white px-8 py-4 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors"
                >
                  Book Now
                </Link>
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="px-8 py-4 border border-stone-300 font-montserrat text-xs tracking-widest uppercase text-stone-700 hover:bg-stone-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccommodationPage;
