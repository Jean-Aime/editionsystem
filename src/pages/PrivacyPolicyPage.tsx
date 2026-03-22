"use client";

import FadeIn from '../components/FadeIn';

export default function PrivacyPolicyPage() {
  return (
    <FadeIn className="w-full max-w-4xl mx-auto px-6 py-24">
      <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Legal</p>
      <h1 className="font-cormorant text-5xl md:text-6xl font-light text-gray-900 mb-12">Privacy Policy</h1>
      
      <div className="prose prose-stone max-w-none space-y-8 text-sm font-montserrat text-stone-600 leading-relaxed">
        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">1. Introduction</h2>
          <p>Mpho Editions ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or stay at our resorts.</p>
        </section>
        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">2. Information We Collect</h2>
          <p>We collect personal information that you voluntarily provide to us when you make a reservation, subscribe to our newsletter, or contact us.</p>
        </section>
        <p className="pt-12 border-t border-stone-100 text-[10px] uppercase tracking-widest text-stone-400">Last Updated: January 2026</p>
      </div>
    </FadeIn>
  );
}