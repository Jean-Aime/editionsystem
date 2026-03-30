const TermsConditionsPage = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <div className="bg-stone-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-cormorant text-5xl md:text-6xl tracking-wide uppercase text-center mb-4">
            Terms & Conditions
          </h1>
          <p className="font-montserrat text-sm text-stone-300 text-center max-w-2xl mx-auto">
            Last updated: March 30, 2026
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-stone-200 p-8 md:p-12 rounded shadow-sm space-y-8">
          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Agreement to Terms
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              By accessing and using the Mpho Editions website and services, you accept and agree to be bound 
              by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Reservations & Bookings
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Booking Confirmation
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  A reservation is confirmed only upon receipt of payment and issuance of a confirmation email. 
                  We reserve the right to refuse or cancel any booking at our discretion.
                </p>
              </div>

              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Pricing
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  All prices are quoted in USD unless otherwise stated. Prices are subject to change without 
                  notice until payment is received. Additional taxes, fees, and resort charges may apply.
                </p>
              </div>

              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Payment
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  Full payment is required at the time of booking unless otherwise specified. We accept major 
                  credit cards and other payment methods as indicated during the booking process.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Cancellation & Refunds
            </h2>
            <div className="space-y-3">
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Cancellation policies vary by resort and rate type. Generally:
              </p>
              <ul className="list-disc list-inside font-montserrat text-sm text-stone-600 space-y-1 ml-4">
                <li>Cancellations made 48+ hours before check-in: Full refund</li>
                <li>Cancellations made 24-48 hours before check-in: 50% refund</li>
                <li>Cancellations made less than 24 hours before check-in: No refund</li>
                <li>No-shows: No refund</li>
              </ul>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mt-3">
                Special rates and packages may have different cancellation terms. Please review your booking 
                confirmation for specific cancellation policies.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Check-In & Check-Out
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              Standard check-in time is 3:00 PM and check-out time is 12:00 PM. Early check-in and late 
              check-out are subject to availability and may incur additional charges. Valid photo identification 
              and credit card are required at check-in.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Guest Conduct
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-3">
              Guests are expected to:
            </p>
            <ul className="list-disc list-inside font-montserrat text-sm text-stone-600 space-y-1 ml-4">
              <li>Respect other guests and resort property</li>
              <li>Comply with resort rules and regulations</li>
              <li>Not engage in illegal activities</li>
              <li>Be responsible for any damages caused during their stay</li>
            </ul>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed mt-3">
              We reserve the right to remove guests who violate these terms without refund.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Liability & Disclaimer
            </h2>
            <div className="space-y-3">
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Mpho Editions is not liable for:
              </p>
              <ul className="list-disc list-inside font-montserrat text-sm text-stone-600 space-y-1 ml-4">
                <li>Loss or damage to personal belongings</li>
                <li>Injuries sustained during activities or excursions</li>
                <li>Service interruptions due to circumstances beyond our control</li>
                <li>Third-party services or products</li>
              </ul>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed mt-3">
                Guests are advised to obtain appropriate travel insurance.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Force Majeure
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              We are not liable for failure to perform our obligations due to circumstances beyond our reasonable 
              control, including but not limited to natural disasters, war, terrorism, pandemics, government 
              actions, or other force majeure events.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Intellectual Property
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              All content on this website, including text, images, logos, and designs, is the property of 
              Mpho Editions and protected by copyright laws. Unauthorized use is prohibited.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Privacy
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              Your use of our services is also governed by our Privacy Policy. Please review our Privacy Policy 
              to understand how we collect, use, and protect your personal information.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Modifications
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              We reserve the right to modify these Terms and Conditions at any time. Changes will be effective 
              immediately upon posting to the website. Continued use of our services constitutes acceptance of 
              modified terms.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Governing Law
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              These Terms and Conditions are governed by and construed in accordance with the laws of the 
              United States. Any disputes shall be resolved in the courts of New York, NY.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Contact Information
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              For questions about these Terms and Conditions, please contact us at:
            </p>
            <div className="mt-4 font-montserrat text-sm text-stone-600">
              <p>Email: legal@mpho-editions.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Address: 123 Luxury Avenue, New York, NY 10001</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsConditionsPage;
