import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const DiningPage = () => {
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
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
            alt="Dining Experience"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <p className="font-montserrat text-xs tracking-[0.3em] text-white/90 uppercase mb-4">
              Culinary Excellence
            </p>
            <h1 className="font-cormorant text-5xl md:text-7xl text-white mb-6 tracking-wide">
              Dining
            </h1>
            <p className="font-montserrat text-sm md:text-base text-white/90 max-w-2xl mx-auto leading-relaxed">
              Experience exceptional cuisine crafted from the finest local ingredients, 
              served in stunning settings that celebrate the beauty of our surroundings.
            </p>
          </div>
        </div>
      </section>

      {/* Chef's Garden Introduction */}
      <section className="max-w-5xl mx-auto px-6 lg:px-8 py-20 lg:py-24 text-center animate-on-scroll">
        <h2 className="font-montserrat text-xs tracking-[0.3em] text-stone-900 uppercase mb-6">
          A Bountiful Chef's Garden
        </h2>
        <p className="font-montserrat text-sm text-stone-600 leading-relaxed max-w-3xl mx-auto">
          A vibrant garden, team of local farmers and passionate chefs inspire dishes that tell a rare story of flavours 
          every day of the year. Selected with care and attention, no ingredient is ever left behind but instead nurtures 
          new culinary creations.
        </p>
      </section>

      {/* The Nest Section */}
      <section className="bg-stone-50 py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
              <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                The Nest
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                The Nest is the social heart of{' '}
                <span className="italic">One&Only Gorillas Nest</span> and your centre of gravity after a long day of 
                gorilla trekking. Savour a romantic evening meal, enjoy seasonal cuisine that's in complete harmony with 
                the natural world around you, or simply relax and enjoy the feeling of not knowing what to expect next 
                but knowing you will love it.
              </p>
            </div>
            <div className="lg:col-span-8 aspect-[16/10] lg:aspect-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80"
                alt="The Nest Restaurant"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Wine Bar Section */}
      <section className="bg-white py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-8 aspect-[16/10] lg:aspect-auto overflow-hidden order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=80"
                alt="Wine Bar"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="lg:col-span-4 bg-stone-50 p-8 lg:p-10 flex flex-col justify-center order-1 lg:order-2">
              <p className="font-montserrat text-xs tracking-[0.25em] text-stone-400 uppercase mb-4">
                Intimate Setting
              </p>
              <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                Wine Bar
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                Discover an extensive collection of fine wines from around the world in our sophisticated wine bar. 
                Our sommelier is available to guide you through carefully curated selections, perfectly paired with 
                artisanal cheeses and charcuterie.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                The intimate atmosphere and expert service make this the perfect spot for pre-dinner drinks or 
                a relaxed evening of wine tasting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fuel for Explorers Section */}
      <section className="bg-white py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Two Images Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="md:col-span-2 aspect-[16/9] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=1000&q=80"
                alt="Chef in Garden"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:col-span-1 aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80"
                alt="Dining Table"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Centered Text Content */}
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-montserrat text-xs tracking-[0.3em] text-stone-900 uppercase mb-8">
              Fuel for Explorers
            </h3>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              Served at The Nest, our on-site breakfast is creatively presented by our chef, with locally-inspired 
              decorations and mountain coffee beans streamlining dishes. The generous spread includes cold cuts, 
              cheeses, cruidités and dips, fruit, cereal, pastries, energy bites, trail mix and more, alongside hot 
              options. "I enjoy preparing guests for their day of adventure, fulfilling their need for a light breakfast, 
              as well as allowing them to pack a snack for the trek," says Chef Didier Duashimiri. For extra energy, 
              he recommends, "Our Green Gorilla booster, featuring locally sourced ginger, delicious banana bread made 
              with finger bananas, and our Kinigi potato Lyonnaise."
            </p>
          </div>
        </div>
      </section>

      {/* Private Dining Section */}
      <section className="bg-stone-50 py-16 lg:py-20 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
              <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                Private Dining
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                For special occasions and intimate gatherings, our private dining experiences offer personalized 
                menus and dedicated service in stunning settings. Whether it's a romantic dinner for two or a 
                celebration with friends and family, we create unforgettable moments.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Choose from a variety of exclusive locations, from candlelit terraces to secluded garden settings, 
                each offering a unique ambiance and breathtaking views.
              </p>
            </div>
            <div className="lg:col-span-8 aspect-[4/3] lg:aspect-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&q=80"
                alt="Private Dining"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Jack Hanna Cottage Section */}
      <section className="bg-white py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-8 aspect-[16/10] lg:aspect-auto overflow-hidden order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&q=80"
                alt="Jack Hanna Cottage"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="lg:col-span-4 bg-stone-50 p-8 lg:p-10 flex flex-col justify-center order-1 lg:order-2">
              <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                Jack Hanna Cottage
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                The cottage has been fully refurbished by One&Only Gorilla's Nest with great care and attention to the original design and architecture making it an ideal hideaway during a busy adventure-filled escape. Jack's legacy can be felt throughout the restored living areas, which maintain the original dining table, chairs and wood.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Flooring as well as on the intimate private garden terrace. His character can also be seen in small touches such as the framed copies of the original guestbook documenting years of high-profile guests and photography throughout which has been paired with a new design has been created with a luxury experience in mind from the Dawa Room where guests can spend an evening playing with bespoke wooden board games and cards to a boutique cigar room and a fully equipped area, ideal for those looking to escape for a private cigar and whisky experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full Width Image Section with Parallax */}
      <section className="relative h-screen overflow-hidden">
        <div className="sticky top-0 h-screen">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=80"
            alt="Dining Ambiance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      </section>

      {/* Fireside Lounge Section */}
      <section className="bg-stone-50 py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-4 bg-white p-8 lg:p-10 flex flex-col justify-center">
              <h3 className="font-montserrat text-xs tracking-[0.25em] text-stone-900 uppercase mb-6">
                Fireside Lounge
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                Gather around the warmth of our fireplace in this inviting lounge, perfect for after-dinner drinks 
                and conversation. The intimate setting features comfortable seating, ambient lighting, and a 
                carefully curated selection of spirits and cocktails.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Whether you're enjoying a nightcap or afternoon tea, the fireside lounge offers a cozy retreat 
                where you can relax and unwind in elegant surroundings.
              </p>
            </div>
            <div className="lg:col-span-8 aspect-[16/10] lg:aspect-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=1200&q=80"
                alt="Fireside Lounge"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Chef's Garden Section */}
      <section className="bg-stone-50 py-12 lg:py-16 animate-on-scroll">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=600&q=80"
                  alt="Chef in Garden"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-sm mt-12">
                <img
                  src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&q=80"
                  alt="Garden Vegetables"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div>
              <p className="font-montserrat text-xs tracking-[0.25em] text-stone-400 uppercase mb-4">
                Grown With Care
              </p>
              <h3 className="font-cormorant text-3xl md:text-4xl text-stone-900 mb-6">
                The Chef's Garden
              </h3>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                Our on-site organic garden supplies fresh herbs, vegetables, and edible flowers directly to our 
                kitchens. This ensures the ultimate in freshness and allows our chefs to harvest ingredients at 
                their peak flavor.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-4">
                Guests are welcome to tour the garden with our head gardener, learning about sustainable growing 
                practices and the varieties we cultivate. It's a unique opportunity to see where your meal begins 
                its journey to your plate.
              </p>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                From heirloom tomatoes to aromatic basil, every plant is nurtured with care to deliver 
                exceptional quality and taste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dietary Requirements Section */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-12 lg:py-16 text-center animate-on-scroll">
        <p className="font-montserrat text-xs tracking-[0.25em] text-stone-400 uppercase mb-6">
          Personalized Service
        </p>
        <h3 className="font-cormorant text-3xl md:text-4xl text-stone-900 mb-8">
          Special Dietary Requirements
        </h3>
        <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-6">
          Our culinary team is experienced in accommodating all dietary preferences and requirements. Whether 
          you follow a vegetarian, vegan, gluten-free, or other specialized diet, we're committed to creating 
          delicious meals that meet your needs.
        </p>
        <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-8">
          Please inform us of any allergies or dietary restrictions at the time of booking, and our chefs will 
          work with you to design a personalized menu that exceeds your expectations.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-stone-900 text-white px-10 py-4 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors"
        >
          Contact Our Team
        </Link>
      </section>
    </div>
  );
};

export default DiningPage;
