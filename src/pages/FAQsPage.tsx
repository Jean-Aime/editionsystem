import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const FAQsPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const faqs: FAQ[] = [
    {
      category: 'Booking',
      question: 'How do I make a reservation?',
      answer: 'You can make a reservation directly through our website by selecting your desired resort, choosing your dates, and completing the booking process. Alternatively, you can contact our reservations team at reservations@mpho-editions.com or call us at +1 (555) 123-4567.'
    },
    {
      category: 'Booking',
      question: 'What is your cancellation policy?',
      answer: 'Our cancellation policy varies by resort and rate. Generally, cancellations made 48 hours before check-in receive a full refund. Please review the specific cancellation terms during the booking process or contact us for details.'
    },
    {
      category: 'Booking',
      question: 'Can I modify my reservation?',
      answer: 'Yes, you can modify your reservation subject to availability. Please contact our reservations team as soon as possible. Modifications may be subject to rate differences and availability.'
    },
    {
      category: 'Payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover), debit cards, and bank transfers. Payment is required at the time of booking to confirm your reservation.'
    },
    {
      category: 'Payment',
      question: 'When will I be charged?',
      answer: 'Your card will be charged at the time of booking. For certain rates, a deposit may be required with the balance due at check-in or check-out.'
    },
    {
      category: 'Payment',
      question: 'Do you offer payment plans?',
      answer: 'For extended stays or group bookings, we may offer flexible payment options. Please contact our reservations team to discuss available payment plans.'
    },
    {
      category: 'Resort',
      question: 'What time is check-in and check-out?',
      answer: 'Standard check-in time is 3:00 PM and check-out is 12:00 PM. Early check-in and late check-out may be available upon request and subject to availability. Please contact the resort directly to arrange.'
    },
    {
      category: 'Resort',
      question: 'Are pets allowed?',
      answer: 'Pet policies vary by resort. Some of our properties are pet-friendly with advance notice. Please check the specific resort details or contact us to confirm pet accommodations.'
    },
    {
      category: 'Resort',
      question: 'Is WiFi available?',
      answer: 'Yes, complimentary high-speed WiFi is available throughout all our resorts, including guest rooms and public areas.'
    },
    {
      category: 'Resort',
      question: 'Do you offer airport transfers?',
      answer: 'Many of our resorts offer airport transfer services. This can be arranged during the booking process or by contacting the resort directly. Additional charges may apply.'
    },
    {
      category: 'Dining',
      question: 'Are meals included in the room rate?',
      answer: 'Meal inclusions vary by resort and rate plan. Some packages include breakfast, half-board, or full-board options. Please review your booking details or contact us for information about dining packages.'
    },
    {
      category: 'Dining',
      question: 'Can you accommodate dietary restrictions?',
      answer: 'Yes, our culinary teams can accommodate most dietary requirements including vegetarian, vegan, gluten-free, and religious dietary needs. Please inform us of any restrictions at the time of booking.'
    },
    {
      category: 'Activities',
      question: 'What activities are available at the resorts?',
      answer: 'Each resort offers unique experiences including spa services, water sports, cultural excursions, fitness facilities, and curated local experiences. Visit the specific resort page for detailed activity information.'
    },
    {
      category: 'Activities',
      question: 'Do I need to book activities in advance?',
      answer: 'We recommend booking popular activities and spa treatments in advance to ensure availability. You can book activities during the reservation process or contact the resort concierge.'
    }
  ];

  const categories = ['All', ...Array.from(new Set(faqs.map(faq => faq.category)))];

  const filteredFaqs = activeCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <div className="bg-stone-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-cormorant text-5xl md:text-6xl tracking-wide uppercase text-center mb-4">
            Frequently Asked Questions
          </h1>
          <p className="font-montserrat text-sm text-stone-300 text-center max-w-2xl mx-auto">
            Find answers to common questions about bookings, payments, and resort amenities
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 font-montserrat text-xs tracking-widest uppercase transition-all ${
                activeCategory === category
                  ? 'bg-stone-900 text-white'
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-stone-200 rounded overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-stone-50 transition-colors"
              >
                <div className="flex-1">
                  <span className="font-montserrat text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                    {faq.category}
                  </span>
                  <h3 className="font-montserrat text-sm font-semibold text-stone-900">
                    {faq.question}
                  </h3>
                </div>
                <div className="ml-4 flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp size={20} className="text-stone-400" />
                  ) : (
                    <ChevronDown size={20} className="text-stone-400" />
                  )}
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 pt-2">
                  <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-stone-100 p-8 rounded text-center">
          <h2 className="font-cormorant text-2xl tracking-wide uppercase mb-4">
            Still Have Questions?
          </h2>
          <p className="font-montserrat text-sm text-stone-600 mb-6 max-w-xl mx-auto">
            Our team is here to help. Contact us and we'll get back to you as soon as possible.
          </p>
          <a
            href="/contact"
            className="inline-block bg-stone-900 text-white px-8 py-3 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQsPage;
