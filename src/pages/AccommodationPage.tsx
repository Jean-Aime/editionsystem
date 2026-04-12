import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { accommodationPageContentService } from '../services/api/accommodationPageContent.api';
import { roomService } from '../services/api/room.api';
import { resortService } from '../services/api/resort.api';
import { X } from 'lucide-react';

const AccommodationPage = () => {
  const { slug: resortSlug } = useParams();
  const [content, setContent] = useState<any>(null);
  const [rooms, setRooms] = useState<any[]>([]);
  const [resort, setResort] = useState<any>(null);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchContent();
    fetchRooms();

    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -100px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('animate-in');
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [resortSlug]);

  const fetchContent = async () => {
    try {
      const response: any = await accommodationPageContentService.getAll();
      const contentList = response.data.content || [];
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
      if (resortSlug) {
        // Resort-specific page: fetch resort first to get its id, then its rooms
        const resortRes: any = await resortService.getBySlug(resortSlug);
        const resortData = resortRes.data?.resort || resortRes.data;
        setResort(resortData);
        if (resortData?.id) {
          const roomRes: any = await roomService.getByResort(resortData.id);
          setRooms(roomRes.data?.rooms || roomRes.data || []);
        }
      } else {
        // General accommodation page: fetch all rooms across all resorts
        const response: any = await resortService.getAll();
        const resortList = response.data?.resorts || response.data || [];
        const allRooms: any[] = [];
        for (const r of resortList) {
          const roomRes: any = await roomService.getByResort(r.id);
          const rms = roomRes.data?.rooms || roomRes.data || [];
          allRooms.push(...rms);
        }
        setRooms(allRooms);
      }
    } catch (err) {
      console.error('Error fetching rooms:', err);
    }
  };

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

      {/* All Rooms */}
      {rooms.length === 0 && !loading && (
        <section className="py-20 text-center">
          <p className="font-montserrat text-sm text-stone-400 uppercase tracking-widest">
            No accommodations available at this time.
          </p>
        </section>
      )}
      {rooms.map((room: any, index: number) => (
        <section key={room.id} className={`${index % 2 === 0 ? 'bg-stone-50' : 'bg-white'} py-12 lg:py-16`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
              {index % 2 === 0 ? (
                <>
                  <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
                    <p className="font-montserrat text-[10px] tracking-widest text-stone-400 uppercase mb-2">{room.type}</p>
                    <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">{room.name}</h3>
                    <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">{room.description}</p>
                    <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider mb-6">
                      {room.size && `${room.size} • `}From ${room.basePrice}/night
                    </p>
                    <button onClick={() => setSelectedRoom(room)} className="self-start text-xs font-montserrat tracking-widest text-stone-900 uppercase border-b border-stone-900 pb-1 hover:opacity-60 transition-opacity">
                      Explore
                    </button>
                  </div>
                  <div className="lg:col-span-8 h-[400px] lg:h-[500px] overflow-hidden">
                    <img src={room.image} alt={room.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                </>
              ) : (
                <>
                  <div className="lg:col-span-8 h-[400px] lg:h-[500px] overflow-hidden">
                    <img src={room.image} alt={room.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="lg:col-span-4 bg-stone-50 p-8 lg:p-10 flex flex-col justify-center">
                    <p className="font-montserrat text-[10px] tracking-widest text-stone-400 uppercase mb-2">{room.type}</p>
                    <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">{room.name}</h3>
                    <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">{room.description}</p>
                    <p className="font-montserrat text-xs text-stone-500 uppercase tracking-wider mb-6">
                      {room.size && `${room.size} • `}From ${room.basePrice}/night
                    </p>
                    <button onClick={() => setSelectedRoom(room)} className="self-start text-xs font-montserrat tracking-widest text-stone-900 uppercase border-b border-stone-900 pb-1 hover:opacity-60 transition-opacity">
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
