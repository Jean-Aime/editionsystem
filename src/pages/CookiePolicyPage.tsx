"use client";

import FadeIn from '../components/FadeIn';

export default function CookiePolicyPage() {
  return (
    <FadeIn className="w-full max-w-4xl mx-auto px-6 py-24">
      <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Legal</p>
      <h1 className="font-cormorant text-5xl md:text-6xl font-light text-gray-900 mb-12">Cookie Policy</h1>
      
      <div className="prose prose-stone max-w-none space-y-8 text-sm font-montserrat text-stone-600 leading-relaxed">
        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">1. What are Cookies?</h2>
          <p>Cookies are small text files that are stored on your device when you visit a website. They help us recognize your device and remember your preferences to provide a better user experience.</p>
        </section>

        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">2. How We Use Cookies</h2>
          <p>We use cookies for essential website functions, analytics to understand how our site is used, and marketing to provide you with relevant offers. Some cookies are set by third-party services we use.</p>
        </section>

        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">3. Types of Cookies We Use</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Essential Cookies:</strong> Necessary for the website to function properly.</li>
            <li><strong>Performance Cookies:</strong> Help us analyze site traffic and usage.</li>
            <li><strong>Functional Cookies:</strong> Remember your preferences and settings.</li>
            <li><strong>Targeting Cookies:</strong> Used to deliver relevant advertisements.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-cormorant text-2xl text-gray-900 uppercase tracking-widest mb-4">4. Managing Cookies</h2>
          <p>You can manage or disable cookies through your browser settings. However, please note that disabling certain cookies may affect the functionality of our website.</p>
        </section>

        <p className="pt-12 border-t border-stone-100 text-[10px] uppercase tracking-widest text-stone-400">Last Updated: January 2026</p>
      </div>
    </FadeIn>
  );
}