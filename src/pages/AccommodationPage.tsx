import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const AccommodationPage = () => {
  const [activeResort, setActiveResort] = useState<any>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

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

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&q=80"
            alt="Luxury Accommodation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <p className="font-montserrat text-xs tracking-[0.3em] text-white/90 uppercase mb-4">
              Luxury Retreats
            </p>
            <h1 className="font-cormorant text-5xl md:text-7xl text-white mb-6 tracking-wide">
              Accommodation
            </h1>
            <p className="font-montserrat text-sm md:text-base text-white/90 max-w-2xl mx-auto leading-relaxed">
              Discover our collection of exquisite rooms, suites, and villas, each designed to provide 
              the ultimate in comfort, privacy, and breathtaking natural beauty.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="max-w-5xl mx-auto px-6 lg:px-8 py-20 lg:py-24 text-center animate-on-scroll">
        <h2 className="font-montserrat text-xs tracking-[0.3em] text-stone-900 uppercase mb-6">
          Sanctuary in Nature
        </h2>
        <p className="font-montserrat text-sm text-stone-600 leading-relaxed max-w-3xl mx-auto">
          Each accommodation is a private haven where contemporary luxury meets the raw beauty of the surrounding 
          landscape. Thoughtfully designed with natural materials and floor-to-ceiling windows, every space offers 
          an intimate connection to the extraordinary environment beyond.
        </p>
      </section>

      {/* Luxury Suites Section */}
      <section className="bg-stone-50 py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
              <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                Luxury Suites
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Our signature suites blend contemporary elegance with natural warmth. Each suite features a spacious 
                bedroom, private terrace, and floor-to-ceiling windows framing spectacular views. Handcrafted furnishings 
                and locally inspired décor create an atmosphere of refined comfort.
              </p>
            </div>
            <div className="lg:col-span-8 aspect-[16/10] lg:aspect-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80"
                alt="Luxury Suite"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Private Villas Section */}
      <section className="bg-white py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-8 aspect-[16/10] lg:aspect-auto overflow-hidden order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80"
                alt="Private Villa"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="lg:col-span-4 bg-stone-50 p-8 lg:p-10 flex flex-col justify-center order-1 lg:order-2">
              <p className="font-montserrat text-xs tracking-[0.25em] text-stone-400 uppercase mb-4">
                Ultimate Privacy
              </p>
              <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                Private Villas
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                For the ultimate in exclusivity, our private villas offer complete seclusion with dedicated staff, 
                private pools, and expansive living spaces. Perfect for families or groups seeking a home away from home.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Each villa features multiple bedrooms, outdoor dining areas, and panoramic views that bring the 
                beauty of nature into every moment of your stay.
              </p>
            </div>
          </div>
        </div>
      </section>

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

      {/* Garden View Rooms Section */}
      <section className="bg-stone-50 py-16 lg:py-20 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
              <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                Garden View Rooms
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Immerse yourself in tranquility with our garden view rooms, where lush tropical gardens create a 
                serene backdrop for your retreat. Wake up to birdsong and the gentle rustle of leaves, with direct 
                access to landscaped pathways.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                These intimate spaces offer a peaceful escape while maintaining easy access to all resort amenities 
                and dining venues.
              </p>
            </div>
            <div className="lg:col-span-8 aspect-[4/3] lg:aspect-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80"
                alt="Garden View Room"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Presidential Suite Section */}
      <section className="bg-white py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-8 aspect-[16/10] lg:aspect-auto overflow-hidden order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80"
                alt="Presidential Suite"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="lg:col-span-4 bg-stone-50 p-8 lg:p-10 flex flex-col justify-center order-1 lg:order-2">
              <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                Presidential Suite
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                The pinnacle of luxury, our Presidential Suite spans over 200 square meters of refined elegance. 
                Featuring a master bedroom, separate living and dining areas, private infinity pool, and expansive 
                terrace with unobstructed views.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Bespoke furnishings, original artwork, and state-of-the-art technology create an unparalleled 
                residential experience. Dedicated concierge service ensures every detail is perfected.
              </p>
            </div>
          </div>
        </div>
      </section>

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
    </div>
  );
};

export default AccommodationPage;
