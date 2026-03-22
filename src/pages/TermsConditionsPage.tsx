"use client";

import FadeIn from '../components/FadeIn';

export default function TermsConditionsPage() {
  return (
    <FadeIn className="w-full max-w-4xl mx-auto px-6 py-24">
      <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Legal</p>
      <h1 className="font-cormorant text-5xl md:text-6xl font-light text-gray-900 mb-12">Terms & Conditions</h1>
      
      <div className="prose prose-stone max-w-none space-y-8 text-sm font-montserrat text-stone-600 leading-relaxed">
        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">1. Acceptance of Terms</h2>
          <p>By accessing or using the Mpho Editions website, you agree to be bound by these Terms & Conditions and all applicable laws and regulations.</p>
        </section>

        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">2. Reservations & Payments</h2>
          <p>All reservations are subject to availability and confirmation. A valid credit card is required to guarantee your booking. Payment terms and cancellation policies vary by resort and will be clearly stated during the booking process.</p>
        </section>

        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">3. Intellectual Property</h2>
          <p>All content on this website, including text, images, logos, and trademarks, is the property of Mpho Editions and is protected by intellectual property laws. You may not use our content without prior written permission.</p>
        </section>

        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">4. Limitation of Liability</h2>
          <p>Mpho Editions shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website or your stay at our resorts, except as required by law.</p>
        </section>

        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">5. Governing Law</h2>
          <p>These Terms & Conditions are governed by and construed in accordance with the laws of South Africa, without regard to its conflict of law principles.</p>
        </section>

        <p className="pt-12 border-t border-stone-100 text-[10px] uppercase tracking-widest text-stone-400">Last Updated: January 2026</p>
      </div>
    </FadeIn>
  );
}